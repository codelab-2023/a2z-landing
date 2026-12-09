import { useRef, useState } from 'react';

const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
const leadApiBase = (import.meta.env.VITE_LEADS_API_URL
  || import.meta.env.VITE_CHAT_API_URL
  || (import.meta.env.DEV || isLocal ? '/chat-api' : 'https://a2z-aaradhya-leads.onrender.com')).replace(/\/$/, '');

export function warmLeadApi() {
  fetch(`${leadApiBase}/api/health`).catch(() => {});
}

export default function useLeadSubmission() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const attempt = useRef(null);

  async function submitLead(fields) {
    if (attempt.current?.busy) return false;

    const payload = { ...fields, page: window.location.pathname };
    const fingerprint = JSON.stringify(payload);
    const id = attempt.current?.fingerprint === fingerprint ? attempt.current.id : crypto.randomUUID();
    attempt.current = { fingerprint, id, busy: true };
    setIsSubmitting(true);
    const startedAt = Date.now();

    try {
      const response = await fetch(`${leadApiBase}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id }),
        signal: AbortSignal.timeout(75000),
      }).catch(() => {
        throw new Error('We could not save your enquiry. Please try again.');
      });
      if (response.status === 429) throw new Error('Too many enquiries. Please wait before trying again.');
      if (!response.ok || (await response.json().catch(() => null))?.ok !== true) {
        throw new Error('We could not save your enquiry. Please try again.');
      }
      const elapsed = Date.now() - startedAt;
      if (elapsed < 350) {
        await new Promise((resolve) => setTimeout(resolve, 350 - elapsed));
      }
      attempt.current = null;
      return true;
    } finally {
      if (attempt.current) attempt.current.busy = false;
      setIsSubmitting(false);
    }
  }

  return { isSubmitting, submitLead };
}
