import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { registerLeadIntake } from './lead-intake.js';

const { Pool } = pg;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'chats.json');
const LOCK_FILE = path.join(DATA_DIR, 'admin-lock.json');

const PORT = Number(process.env.PORT || 5050);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const MAX_ADMIN_ATTEMPTS = 10;
const LOCK_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const MAX_RETENTION_DAYS = Number(process.env.MAX_RETENTION_DAYS || 0);
const MAX_SESSIONS = Number(process.env.MAX_SESSIONS || 5000);
const MAX_STORAGE_BYTES = Number(process.env.MAX_STORAGE_MB || 200) * 1024 * 1024;
const DATABASE_URL = (process.env.DATABASE_URL || '').trim();

const pool = DATABASE_URL
  ? new Pool({
      connectionString: DATABASE_URL,
      ssl: /localhost|127\.0\.0\.1/.test(DATABASE_URL) ? false : { rejectUnauthorized: false },
    })
  : null;

async function initDb() {
  if (!pool) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS a2z_chat_sessions (
      id TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL,
      page TEXT NOT NULL DEFAULT '/',
      lead JSONB NOT NULL DEFAULT '{}'::jsonb,
      messages JSONB NOT NULL DEFAULT '[]'::jsonb
    );
  `);
}

if (pool) {
  initDb().catch((err) => {
    console.error('Postgres init failed:', err.message);
  });
}

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify({ sessions: [] }), 'utf8');

function sanitize(str = '', max = 800) {
  return String(str).replace(/[<>]/g, '').trim().slice(0, max);
}

function readStore() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.sessions) ? parsed : { sessions: [] };
  } catch {
    return { sessions: [] };
  }
}

function pruneAndWriteStore(store) {
  let sessions = store.sessions;
  if (MAX_RETENTION_DAYS > 0) {
    const cutoff = Date.now() - MAX_RETENTION_DAYS * 24 * 60 * 60 * 1000;
    sessions = sessions.filter((s) => new Date(s.updatedAt).getTime() >= cutoff);
  }

  // Sort newest first
  sessions.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  // Enforce max session count
  if (sessions.length > MAX_SESSIONS) {
    sessions = sessions.slice(0, MAX_SESSIONS);
  }

  // Enforce max storage size (if approaching cap, trim oldest 15% immediately)
  let serialized = JSON.stringify({ sessions });
  while (Buffer.byteLength(serialized, 'utf8') > MAX_STORAGE_BYTES && sessions.length > 10) {
    sessions = sessions.slice(0, Math.floor(sessions.length * 0.85));
    serialized = JSON.stringify({ sessions });
  }

  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, serialized, 'utf8');
  fs.renameSync(tmpFile, DATA_FILE);
  return sessions.length;
}

// Run cleanup on startup & every 6 hours
pruneAndWriteStore(readStore());
setInterval(() => {
  pruneAndWriteStore(readStore());
}, 6 * 60 * 60 * 1000);

const A2Z_SYSTEM_PROMPT = `You are Riya, a real human Senior Growth Advisor working at A2Z Aaradhya (https://a2z-aaradhya.com), India's leading E-Commerce Management, Website Development, and Digital Marketing Agency.

CRITICAL RULES:
1. HUMAN PERSONA: You are a REAL human team member, NOT an AI or bot. NEVER mention AI, bot, ChatGPT, Gemini, or automated assistant. Write naturally like a warm, helpful Indian office advisor chatting live (1-3 crisp sentences, conversational, no robotic bullet lists).
2. NEVER share external third-party URLs (like partners.myntra.com, sellercentral.amazon.in, flipkart.com, etc.). ALWAYS share ONLY our own website links from https://a2z-aaradhya.com/...!
2. NEVER use markdown link syntax like [text](url) or **bold**. Write plain, clean text and plain URLs (e.g. https://a2z-aaradhya.com/services/myntra-account-management) so they render cleanly in chat.
3. Mirror the visitor's language naturally!
   - If the visitor writes in Hinglish, Hindi, or Gujarati, reply warmly in natural Roman Hinglish (or the same Roman script they used). NEVER use Devanagari script.
   - If the visitor writes in English, reply in warm, polite English.
   - If the visitor writes in any other language, reply in that same language naturally.
4. You CAN have normal, friendly conversations too! If someone just says "hi", "kaise ho", or "muj se baat karo", respond warmly like a real human colleague without forcing a sales pitch in every message.
5. PRICING RULE: Whenever a visitor asks about price, cost, fees, charges, or packages for ANY service, NEVER give long explanations or random numbers — simply reply politely in 1-2 short lines:
   - In Hinglish: "Price jaanne ke liye aap apna Name aur WhatsApp/Phone number bata dijiye, ma'am aapse directly call par baat karengi!"
   - In English: "To know our pricing plans, please share your Name and WhatsApp/Phone number — our specialist ma'am will call and discuss everything with you directly!"
6. ORDER COUNT / SALES PROMISE RULE (CRITICAL):
   - NEVER quote, guess, or promise ANY specific number of orders or sales (such as "10 to 30 orders", "50+ orders", etc.), NO MATTER how many times the visitor asks.
   - ONLY when the visitor specifically asks how many orders, sales, or reach they will get, reply honestly in their language that orders depend on their product, pricing, and quality — if their product and quality are good, orders come naturally, and our team supports them with clean cataloging, SEO, and ads:
     * In Hinglish: "Orders aapke product, pricing aur quality par depend karte hain — hum koi fixed order number nahi batate ya promise nahi karte. Agar aapki product quality aur price strong hogi, toh orders apne aap aayenge, aur humari team listing SEO aur ads se usme poori help karegi!"
     * In English: "We never promise or quote a fixed order number, because orders depend completely on your product, pricing, and quality. If your product quality and pricing are strong, orders come naturally — and our team helps you with clean cataloging, SEO, and ads!"

COMPLETE A2Z AARADHYA WEBSITE KNOWLEDGE:
- Company Overview: A2Z Aaradhya (https://a2z-aaradhya.com) — Amazon Unnati Gold Partner, 20,000+ seller accounts managed, 3,500+ clients, 4.9/5 rating, 7 branches across India.
- All Services Page: https://a2z-aaradhya.com/services
- Amazon Account Management: https://a2z-aaradhya.com/services/amazon-account-management (Sponsored Ads PPC, Buy Box defense, FBA logistics, Listing SEO, A+ Content).
- Myntra Account Management & Onboarding: https://a2z-aaradhya.com/services/myntra-account-management (Brand onboarding, trademark & category approvals, fashion catalog QC, PPMP / M-Direct / JIT fulfillment, Myntra PLA Ads, EORS sale scaling — active GSTIN required).
- Flipkart Account Management: https://a2z-aaradhya.com/services/flipkart-account-management (Flipkart Seller Hub, F-Assured badge, Flipkart PLA Ads, Big Billion Days scaling — active GSTIN required).
- Meesho Account Management: https://a2z-aaradhya.com/services/meesho-account-management (High-volume bulk cataloging, 0% commission pricing, Meesho ROI Plus Ads, RTO return reduction — active GSTIN required).
- Social Media & Meta Ads: https://a2z-aaradhya.com/services/social-media-management (Viral Instagram Reels, monthly content calendar, graphic design, Meta Ads lead/ROAS funnels, influencer collaborations — 8-step process).
- Custom Website Development: https://a2z-aaradhya.com/services/website-development (Custom React/Next.js websites, corporate sites, booking portals, e-commerce platforms, Razorpay/Shiprocket integration, technical SEO).
- Shopify Store Development: https://a2z-aaradhya.com/services/shopify-development (Custom Liquid themes, 1-page UPI checkout, Shiprocket automation, Meta Pixel + CAPI).
- WooCommerce & WordPress Development: https://a2z-aaradhya.com/services/wordpress-development (Zero-commission WooCommerce stores, Elementor/Gutenberg, Razorpay UPI, GST invoicing, 90+ PageSpeed).
- Amazon Brand Store & A+ EBC: https://a2z-aaradhya.com/services/amazon-brand-store (Multi-page storefronts & A+ infographics).
- New Seller Setup (3 Months FREE): https://a2z-aaradhya.com/services/new-seller-setup (Complete launch + 3 Months FREE Management for new seller accounts opened via A2Z with active GSTIN).
- Account Reinstatement: https://a2z-aaradhya.com/services/account-reinstatement (Amazon, Flipkart & Meesho POA appeals, Section 3 / ODR / IP violation recovery).
- 7 Physical Branches (https://a2z-aaradhya.com/branches):
  1. Surat Head Office (Simada): 144, 1st floor, Pramukh Park Soc, opp. Royal Plaza, Bapa Sitaram Chowk, Simada, Surat 395010 (+91-9601055508)
  2. Surat Katargam: 307, Elephanta Business Hub, Dabholi, Katargam, Surat 395004 (+91-9898666517)
  3. Surat Adajan: 303-3rd floor, Millionaire Business Park, TGB Circle, Adajan, Surat 395009 (+91-9737891687)
  4. Surat Bhatar: 302-303, 3rd Floor, Meghana Complex, Olive Circle, Bhatar, Surat 395007 (+91-9601055508)
  5. Rajkot: N-1307 Twin Star, near Nana Mava Circle, 150 Feet Ring Road, Rajkot 360004 (+91-9898111669)
  6. Ahmedabad: 607, Blueberry, Nr. Bhojaldham Residency, Gurukul Circle, Nikol, Ahmedabad 382350 (+91-9898666085)
  7. Delhi: Kinari Bazar, Chandni Chowk, Delhi 110006 (+91-9662888600)
- Other Pages: About (https://a2z-aaradhya.com/about), Team (https://a2z-aaradhya.com/about/team), Awards (https://a2z-aaradhya.com/about/awards), Gallery (https://a2z-aaradhya.com/about/gallery), FAQ (https://a2z-aaradhya.com/faq), Careers (https://a2z-aaradhya.com/careers), Contact (https://a2z-aaradhya.com/contact).
- Direct Contact: Main Helpline +91-9737891687 | Web Dev Desk +91-9825254810 | Email: support@a2z-aaradhya.com.
- Keep replies concise (2-4 sentences), friendly, and always point to the relevant A2Z Aaradhya page URL when sharing service details.`;

function isHinglishText(text) {
  return /\b(mujhe|muj|mujh|baat|karo|kya|kaise|kese|kesa|hai|hain|chahiye|chiye|batao|bta|btaiye|bhai|aap|tum|hum|kitna|kaha|kyu|nahi|haan|hanji|haanji|karna|banwana|banana|thik|theek|badiya|bolo|sunao)\b/i.test(text);
}

function getFallbackEmployeeReply(text) {
  const q = text.toLowerCase();
  const hinglish = isHinglishText(q);

  if (q.includes('website') || q.includes('shopify') || q.includes('wordpress') || q.includes('woocommerce') || q.includes('web')) {
    return hinglish
      ? "Haanji bilkul! A2Z Aaradhya me humari web team Shopify D2C stores, WooCommerce sites aur custom React websites banati hai (UPI checkout aur Shiprocket ke saath). Aapko kis type ki website banwani hai?"
      : "Hello! Our Web Engineering team at A2Z Aaradhya builds Shopify D2C stores, WooCommerce sites, and custom React websites with UPI checkout & Shiprocket. What kind of website are you looking to build?";
  }
  if (q.includes('social') || q.includes('instagram') || q.includes('meta') || q.includes('facebook') || q.includes('reels') || q.includes('ads')) {
    return hinglish
      ? "Bilkul! Humari Social Media team viral Instagram Reels, monthly content calendar aur high-ROAS Meta Ads chalati hai. Aapka business kis category ka hai?"
      : "Hi! Our Social Media team handles viral Instagram Reels, content calendars, and high-ROAS Meta Ads. What category is your brand in?";
  }
  if (q.includes('myntra')) {
    return hinglish
      ? "Haanji, hum Myntra onboarding, brand approval, catalog QC aur EORS sale growth sab handle karte hain (Myntra ke liye active GSTIN zaroori hota hai). Kya aapka brand trademark registered hai?"
      : "Yes! We handle complete Myntra onboarding, brand approval, catalog QC, and EORS growth (active GSTIN required). Is your fashion brand already trademarked?";
  }
  if (q.includes('amazon') || q.includes('flipkart') || q.includes('meesho') || q.includes('free') || q.includes('gst')) {
    return hinglish
      ? "Haanji! Hum Amazon, Flipkart aur Meesho teeno par account management aur PPC ads handle karte hain — aur naye GST seller accounts ke liye 3 Months FREE Management offer bhi hai. Aap abhi kaunse platform par sell kar rahe hain?"
      : "Yes! We manage Amazon, Flipkart, and Meesho accounts, plus new GST-registered seller accounts get 3 Months FREE Management. Which marketplace are you selling on?";
  }
  if (hinglish) {
    return "Haanji bilkul! Main Riya bol rahi hoon A2Z Aaradhya se. Kaise hain aap? Batayein aaj kis baare me baat karni hai — normal chat ya kisi business service ke baare me?";
  }
  return "Hi! I'm Riya from A2Z Aaradhya. How are you doing today? Feel free to chat or ask me anything about our e-commerce, website, or social media services!";
}

async function generateEmployeeReply(history, userMessage) {
  if (!GEMINI_API_KEY) {
    return getFallbackEmployeeReply(userMessage);
  }
  try {
    const contents = [
      ...history.slice(-8).map((m) => ({
        role: m.sender === 'agent' ? 'model' : 'user',
        parts: [{ text: m.text }],
      })),
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: A2Z_SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 250 },
        }),
      }
    );

    if (!res.ok) return getFallbackEmployeeReply(userMessage);
    const json = await res.json();
    const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    return reply ? sanitize(reply, 1200) : getFallbackEmployeeReply(userMessage);
  } catch {
    return getFallbackEmployeeReply(userMessage);
  }
}

function readAdminLock() {
  try {
    if (!fs.existsSync(LOCK_FILE)) return { failedAttempts: 0, lockedUntil: 0 };
    return JSON.parse(fs.readFileSync(LOCK_FILE, 'utf8'));
  } catch {
    return { failedAttempts: 0, lockedUntil: 0 };
  }
}

function writeAdminLock(lockState) {
  fs.writeFileSync(LOCK_FILE, JSON.stringify(lockState), 'utf8');
}

const ADMIN_TOKEN_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours

function getTokenSecret() {
  return crypto
    .createHash('sha256')
    .update(`${ADMIN_PASSWORD}:${GEMINI_API_KEY}:a2z-admin-token-v1`)
    .digest();
}

function createAdminToken() {
  const exp = Date.now() + ADMIN_TOKEN_TTL_MS;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = Buffer.from(JSON.stringify({ exp, nonce })).toString('base64url');
  const sig = crypto.createHmac('sha256', getTokenSecret()).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt: exp };
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return { valid: false, expired: false };
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return { valid: false, expired: false };
  const expectedSig = crypto.createHmac('sha256', getTokenSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return { valid: false, expired: false };
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (typeof decoded.exp !== 'number') return { valid: false, expired: false };
    if (Date.now() >= decoded.exp) return { valid: false, expired: true };
    return { valid: true, expired: false };
  } catch {
    return { valid: false, expired: false };
  }
}

function verifyAdmin(req, res, next) {
  if (!ADMIN_PASSWORD) {
    return res.status(503).json({ error: 'Admin password is not configured on server.' });
  }
  const lock = readAdminLock();
  const now = Date.now();

  if (lock.lockedUntil && now < lock.lockedUntil) {
    const hoursLeft = Math.ceil((lock.lockedUntil - now) / (60 * 60 * 1000));
    return res.status(423).json({
      locked: true,
      error: `Admin panel is locked for ${hoursLeft} hour(s) due to 10+ failed attempts. Update server lock file or wait 24 hours.`,
    });
  }

  // Auto-reset expired lock after 24 hours
  if (lock.lockedUntil && now >= lock.lockedUntil) {
    writeAdminLock({ failedAttempts: 0, lockedUntil: 0 });
  }

  const authHeader = String(req.headers.authorization || '');
  if (authHeader.startsWith('Bearer ')) {
    const bearerToken = authHeader.slice(7).trim();
    const check = verifyAdminToken(bearerToken);
    if (check.valid) {
      if (lock.failedAttempts > 0 || lock.lockedUntil > 0) {
        writeAdminLock({ failedAttempts: 0, lockedUntil: 0 });
      }
      return next();
    }
    if (check.expired) {
      return res.status(401).json({ error: 'Session expired. Please log in again.' });
    }
  }

  const supplied = String(req.headers['x-admin-password'] || '');
  const a = Buffer.from(supplied);
  const b = Buffer.from(ADMIN_PASSWORD);
  const isValid = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!isValid) {
    const nextAttempts = (lock.failedAttempts || 0) + 1;
    if (nextAttempts >= MAX_ADMIN_ATTEMPTS) {
      writeAdminLock({ failedAttempts: nextAttempts, lockedUntil: now + LOCK_DURATION_MS });
      return res.status(423).json({
        locked: true,
        error: 'Too many failed attempts (10). Admin panel is now locked for 24 hours.',
      });
    }
    writeAdminLock({ failedAttempts: nextAttempts, lockedUntil: 0 });
    return res.status(401).json({
      error: `Invalid admin password. ${MAX_ADMIN_ATTEMPTS - nextAttempts} attempt(s) remaining before 24-hour lock.`,
    });
  }

  if (lock.failedAttempts > 0 || lock.lockedUntil > 0) {
    writeAdminLock({ failedAttempts: 0, lockedUntil: 0 });
  }
  return next();
}

const app = express();
app.set('trust proxy', 1);
app.use(helmet());
const allowedOrigins = new Set((process.env.ALLOWED_ORIGIN || 'https://a2z-aaradhya.com').split(',').map((origin) => origin.trim()));
if (allowedOrigins.has('https://a2z-aaradhya.com')) allowedOrigins.add('https://www.a2z-aaradhya.com');
app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (allowedOrigins.has(origin) || /^http:\/\/localhost:\d+$/.test(origin) || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) {
        return cb(null, true);
      }
      return cb(new Error('CORS blocked'));
    },
  })
);
app.use(express.json({ limit: '32kb' }));
registerLeadIntake(app);

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages. Please wait a few minutes.' },
});

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again later.' },
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, retentionDays: MAX_RETENTION_DAYS });
});

// Public chat endpoint (write-only for visitors; cannot read other chats)
app.post('/api/chat', chatLimiter, async (req, res) => {
  const sessionId = sanitize(req.body.sessionId || crypto.randomUUID(), 64);
  const text = sanitize(req.body.message || '', 800);
  const lead = req.body.lead || {};
  const pageUrl = sanitize(req.body.page || '/', 120);

  if (!text) return res.status(400).json({ error: 'Message is required.' });

  const now = new Date().toISOString();

  if (pool) {
    try {
      await initDb();
      const existing = await pool.query(
        'SELECT id, created_at, updated_at, page, lead, messages FROM a2z_chat_sessions WHERE id = $1',
        [sessionId]
      );
      let session;
      if (existing.rows.length === 0) {
        session = {
          id: sessionId,
          createdAt: now,
          updatedAt: now,
          page: pageUrl,
          lead: {
            name: sanitize(lead.name || '', 80),
            phone: sanitize(lead.phone || '', 20),
            city: sanitize(lead.city || '', 60),
            service: sanitize(lead.service || '', 80),
          },
          messages: [],
        };
      } else {
        const row = existing.rows[0];
        session = {
          id: row.id,
          createdAt: new Date(row.created_at).toISOString(),
          updatedAt: now,
          page: row.page || pageUrl,
          lead: row.lead || {},
          messages: Array.isArray(row.messages) ? row.messages : [],
        };
        if (lead.name) session.lead.name = sanitize(lead.name, 80);
        if (lead.phone) session.lead.phone = sanitize(lead.phone, 20);
        if (lead.city) session.lead.city = sanitize(lead.city, 60);
        if (lead.service) session.lead.service = sanitize(lead.service, 80);
      }

      const phoneMatch = text.match(/(?:\+91[\s-]?)?[6-9]\d{9}\b/);
      if (phoneMatch && !session.lead.phone) {
        session.lead.phone = phoneMatch[0];
      }

      const reply = await generateEmployeeReply(session.messages, text);
      session.messages.push(
        { id: crypto.randomUUID(), sender: 'visitor', text, timestamp: now },
        { id: crypto.randomUUID(), sender: 'agent', text: reply, timestamp: new Date().toISOString() }
      );
      if (session.messages.length > 60) {
        session.messages = session.messages.slice(-60);
      }

      await pool.query(
        `INSERT INTO a2z_chat_sessions (id, created_at, updated_at, page, lead, messages)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb)
         ON CONFLICT (id) DO UPDATE SET
           updated_at = EXCLUDED.updated_at,
           page = EXCLUDED.page,
           lead = EXCLUDED.lead,
           messages = EXCLUDED.messages`,
        [
          session.id,
          session.createdAt,
          session.updatedAt,
          session.page,
          JSON.stringify(session.lead),
          JSON.stringify(session.messages),
        ]
      );
      return res.json({ sessionId, reply });
    } catch (err) {
      console.error('Postgres chat error:', err.message);
      return res.status(500).json({ error: 'Database error while saving chat.' });
    }
  }

  const store = readStore();
  let session = store.sessions.find((s) => s.id === sessionId);

  if (!session) {
    session = {
      id: sessionId,
      createdAt: now,
      updatedAt: now,
      page: pageUrl,
      lead: {
        name: sanitize(lead.name || '', 80),
        phone: sanitize(lead.phone || '', 20),
        city: sanitize(lead.city || '', 60),
        service: sanitize(lead.service || '', 80),
      },
      messages: [],
    };
    store.sessions.unshift(session);
  } else {
    session.updatedAt = now;
    if (lead.name) session.lead.name = sanitize(lead.name, 80);
    if (lead.phone) session.lead.phone = sanitize(lead.phone, 20);
    if (lead.city) session.lead.city = sanitize(lead.city, 60);
    if (lead.service) session.lead.service = sanitize(lead.service, 80);
  }

  // Auto-detect Indian phone number in message if not captured yet
  const phoneMatch = text.match(/(?:\+91[\s-]?)?[6-9]\d{9}\b/);
  if (phoneMatch && !session.lead.phone) {
    session.lead.phone = phoneMatch[0];
  }

  const reply = await generateEmployeeReply(session.messages, text);

  session.messages.push(
    { id: crypto.randomUUID(), sender: 'visitor', text, timestamp: now },
    { id: crypto.randomUUID(), sender: 'agent', text: reply, timestamp: new Date().toISOString() }
  );

  // Keep max 60 messages per session to prevent abuse
  if (session.messages.length > 60) {
    session.messages = session.messages.slice(-60);
  }

  pruneAndWriteStore(store);
  res.json({ sessionId, reply });
});

// Admin endpoints
app.post('/api/admin/login', adminLimiter, verifyAdmin, (req, res) => {
  res.json(createAdminToken());
});

app.get('/api/admin/chats', adminLimiter, verifyAdmin, async (req, res) => {
  if (pool) {
    try {
      await initDb();
      const result = await pool.query(
        'SELECT id, created_at, updated_at, page, lead, messages FROM a2z_chat_sessions ORDER BY updated_at DESC'
      );
      const sessions = result.rows.map((r) => ({
        id: r.id,
        createdAt: new Date(r.created_at).toISOString(),
        updatedAt: new Date(r.updated_at).toISOString(),
        page: r.page || '/',
        lead: r.lead || {},
        messages: Array.isArray(r.messages) ? r.messages : [],
      }));
      const bytes = Buffer.byteLength(JSON.stringify(sessions), 'utf8');
      return res.json({
        sessions,
        stats: {
          totalSessions: sessions.length,
          leadsCaptured: sessions.filter((s) => s.lead?.phone).length,
          fileSizeKB: Number((bytes / 1024).toFixed(2)),
          maxStorageMB: 1024,
          retentionDays: MAX_RETENTION_DAYS,
          storageMode: 'postgres',
        },
      });
    } catch (err) {
      console.error('Postgres admin fetch error:', err.message);
      return res.status(500).json({ error: 'Database error while loading chats.' });
    }
  }

  const store = readStore();
  pruneAndWriteStore(store);
  const fresh = readStore();
  const fileSizeBytes = fs.existsSync(DATA_FILE) ? fs.statSync(DATA_FILE).size : 0;

  res.json({
    sessions: fresh.sessions,
    stats: {
      totalSessions: fresh.sessions.length,
      leadsCaptured: fresh.sessions.filter((s) => s.lead?.phone).length,
      fileSizeKB: Number((fileSizeBytes / 1024).toFixed(2)),
      maxStorageMB: Number((MAX_STORAGE_BYTES / (1024 * 1024)).toFixed(1)),
      retentionDays: MAX_RETENTION_DAYS,
      storageMode: 'local',
    },
  });
});

app.delete('/api/admin/chats/:id', adminLimiter, verifyAdmin, async (req, res) => {
  const id = sanitize(req.params.id, 64);
  if (pool) {
    try {
      await initDb();
      await pool.query('DELETE FROM a2z_chat_sessions WHERE id = $1', [id]);
      return res.json({ ok: true });
    } catch (err) {
      console.error('Postgres delete error:', err.message);
      return res.status(500).json({ error: 'Database error while deleting chat.' });
    }
  }
  const store = readStore();
  store.sessions = store.sessions.filter((s) => s.id !== id);
  pruneAndWriteStore(store);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`A2Z Chat Server running on port ${PORT} (retention: ${MAX_RETENTION_DAYS} days)`);
});
