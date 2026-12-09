import { createHmac } from 'node:crypto';
import rateLimit from 'express-rate-limit';

const sources = new Set(['Contact form', 'Service enquiry', 'Website chat']);
const leadLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries from this IP. Please try again after 24 hours.' },
});

function text(value, length) {
  return typeof value === 'string' ? value.trim().slice(0, length) : '';
}

export function registerLeadIntake(app) {
  const endpoint = process.env.LEADS_SHEET_WEBHOOK_URL?.trim();
  const secret = process.env.LEADS_SHEET_WEBHOOK_SECRET?.trim();
  const configured = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+\/|macros\/)s\/[\w-]+\/exec$/.test(endpoint || '')
    && secret?.length >= 32;
  const recentLeadIds = new Set();

  async function deliverLeadToSheet(lead, attempt = 1) {
    try {
      const data = JSON.stringify({ ...lead, receivedAt: new Date().toISOString() });
      const signature = createHmac('sha256', secret).update(data).digest('base64');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, signature }),
        signal: AbortSignal.timeout(18000),
      });
      if (!response.ok) throw new Error(`Sheet webhook returned HTTP ${response.status}`);
      if ((await response.json().catch(() => null))?.ok !== true) {
        throw new Error('The sheet did not acknowledge the lead');
      }
    } catch (error) {
      if (attempt < 2) {
        setTimeout(() => deliverLeadToSheet(lead, attempt + 1), 1500);
        return;
      }
      console.error('Sales lead could not be saved:', error.message);
    }
  }

  app.post('/api/leads', leadLimiter, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    const input = req.body;
    if (!input || !req.is('application/json') || input.botTrap) {
      return res.status(400).json({ error: 'Please check your enquiry and try again.' });
    }

    const lead = {
      id: text(input.id, 64),
      source: text(input.source, 30),
      name: text(input.name, 80),
      phone: text(input.phone, 24).replace(/[\s\-()]/g, ''),
      city: text(input.city, 80),
      service: text(input.service, 140),
      gstStatus: text(input.gstStatus, 8),
      details: text(input.details, 1000),
      page: text(input.page, 250).split(/[?#]/, 1)[0],
    };

    const isChat = lead.source === 'Website chat';
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(lead.id)
      || !sources.has(lead.source) || lead.name.length < 2 || !/^\+?[0-9]{10,14}$/.test(lead.phone)
      || (!isChat && (lead.city.length < 2 || !lead.service))
      || !['', 'Yes', 'No'].includes(lead.gstStatus)
      || !lead.page.startsWith('/') || lead.page.startsWith('//')) {
      return res.status(400).json({ error: 'Please check your enquiry and try again.' });
    }

    if (!configured) {
      return res.status(503).json({ error: 'The enquiry service is temporarily unavailable. Please try again.' });
    }

    if (!recentLeadIds.has(lead.id)) {
      if (recentLeadIds.size >= 5000) recentLeadIds.clear();
      recentLeadIds.add(lead.id);
      deliverLeadToSheet(lead);
    }

    return res.status(202).json({ ok: true, queued: true });
  });
}
