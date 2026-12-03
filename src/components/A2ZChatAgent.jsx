import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Phone, CheckCircle2 } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

function renderMessageText(text, navigate) {
  const parts = String(text || '').split(/(https:\/\/a2z-aaradhya\.com[^\s),.!?;:]*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('https://a2z-aaradhya.com')) {
      const path = part.replace('https://a2z-aaradhya.com', '') || '/';
      return (
        <button
          key={idx}
          type="button"
          onClick={() => navigate(path)}
          className="underline font-bold text-cyan-700 dark:text-cyan-300 hover:opacity-80 break-all text-left cursor-pointer"
        >
          {part}
        </button>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const API_BASE =
  import.meta.env.VITE_CHAT_API_URL ||
  (window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1' ||
  /^192\.168\.|^10\./.test(window.location.hostname)
    ? `http://${window.location.hostname}:5050`
    : 'https://a2z-chat-api.onrender.com');

const QUICK_PROMPTS = [
  'Website & Shopify Development',
  'Social Media & Meta Ads',
  'Myntra Brand Onboarding',
  'Amazon / Flipkart / Meesho Growth',
];

function getLocalFallbackReply(text) {
  const q = text.toLowerCase();
  const hinglish = /\b(mujhe|muj|mujh|baat|karo|kya|kaise|kese|kesa|hai|hain|chahiye|chiye|batao|bta|btaiye|bhai|aap|tum|hum|kitna|kaha|kyu|nahi|haan|hanji|haanji|karna|banwana|banana|thik|theek|badiya|bolo|sunao)\b/i.test(q);
  if (q.includes('website') || q.includes('shopify') || q.includes('wordpress') || q.includes('web')) {
    return hinglish
      ? "Haanji bilkul! A2Z Aaradhya me humari web team Shopify D2C stores, WooCommerce sites aur custom React websites banati hai. Aapko kis type ki website banwani hai?"
      : "Hello! Our Web Engineering team at A2Z Aaradhya builds Shopify D2C stores, WooCommerce sites, and custom React websites. What kind of website are you looking for?";
  }
  if (q.includes('social') || q.includes('meta') || q.includes('instagram') || q.includes('reels')) {
    return hinglish
      ? "Bilkul! Humari Social Media team viral Instagram Reels, content calendar aur high-ROAS Meta Ads chalati hai. Aapka business kis category ka hai?"
      : "Hi! Our Social Media team handles viral Instagram Reels, content calendars, and high-ROAS Meta Ads. What category is your brand in?";
  }
  if (q.includes('myntra')) {
    return hinglish
      ? "Haanji, hum Myntra onboarding, brand approval, catalog QC aur EORS sale growth sab handle karte hain (active GSTIN zaroori hota hai). Kya aapka brand trademark registered hai?"
      : "Yes! We handle complete Myntra onboarding, brand approval, catalog QC, and EORS growth (active GSTIN required). Is your brand trademarked?";
  }
  if (q.includes('amazon') || q.includes('flipkart') || q.includes('meesho')) {
    return hinglish
      ? "Haanji! Hum Amazon, Flipkart aur Meesho teeno par account management aur PPC ads handle karte hain — aur naye GST seller accounts ke liye 3 Months FREE Management offer bhi hai. Aap abhi kaunse platform par sell kar rahe hain?"
      : "Yes! We manage Amazon, Flipkart, and Meesho accounts, plus new GST-registered seller accounts get 3 Months FREE Management. Which marketplace are you selling on?";
  }
  if (hinglish) {
    return "Haanji bilkul! Main Riya bol rahi hoon A2Z Aaradhya se. Kaise hain aap? Batayein aaj kis baare me baat karni hai?";
  }
  return "Hi! I'm Riya from A2Z Aaradhya. How are you doing today? Feel free to chat or ask me anything!";
}

const STORAGE_KEY = 'a2z-chat-widget-state';

const DEFAULT_WELCOME = [
  {
    id: 'welcome',
    sender: 'agent',
    text: "Hi! I'm Riya from A2Z Aaradhya. Looking to build a Website/Shopify store, scale Social Media & Meta Ads, or grow on Myntra, Amazon, Flipkart & Meesho? Ask me anything!",
  },
];

function loadSavedChatState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function A2ZChatAgent() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const initial = loadSavedChatState();
  const [sessionId] = useState(() => {
    if (initial?.sessionId) return initial.sessionId;
    const id = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    return id;
  });

  const [messages, setMessages] = useState(() =>
    Array.isArray(initial?.messages) && initial.messages.length > 0
      ? initial.messages
      : DEFAULT_WELCOME
  );
  const [input, setInput] = useState('');
  const [leadName, setLeadName] = useState(() => initial?.leadName || '');
  const [leadPhone, setLeadPhone] = useState(() => initial?.leadPhone || '');
  const [leadSaved, setLeadSaved] = useState(() => Boolean(initial?.leadSaved));
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          sessionId,
          messages: messages.slice(-60),
          leadName,
          leadPhone,
          leadSaved,
        })
      );
    } catch {}
  }, [sessionId, messages, leadName, leadPhone, leadSaved]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Hide widget on /admin page
  if (location.pathname.startsWith('/admin')) return null;

  const sendMessage = async (textToSend) => {
    const cleanText = textToSend.trim();
    if (!cleanText || sending) return;

    const userMsg = { id: `u_${Date.now()}`, sender: 'visitor', text: cleanText };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setSending(true);

    const startedAt = Date.now();
    const minTypingMs = 1300;
    let replyText = '';

    try {
      const res = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          message: cleanText,
          page: location.pathname,
          lead: {
            name: leadName.trim(),
            phone: leadPhone.trim(),
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        replyText = data.reply;
      } else {
        replyText = getLocalFallbackReply(cleanText);
      }
    } catch {
      replyText = getLocalFallbackReply(cleanText);
    }

    // Natural human-like typing pause before displaying reply
    const elapsed = Date.now() - startedAt;
    if (elapsed < minTypingMs) {
      await new Promise((r) => setTimeout(r, minTypingMs - elapsed));
    }

    setMessages((prev) => [
      ...prev,
      { id: `a_${Date.now()}`, sender: 'agent', text: replyText },
    ]);
    setSending(false);
  };

  const handleSaveLead = (e) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    setLeadSaved(true);
    sendMessage(`My name is ${leadName.trim()} and my WhatsApp/Phone number is ${leadPhone.trim()}. Please connect me with a specialist.`);
  };

  return (
    <div className="fixed left-4 sm:left-6 bottom-5 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#166B82] hover:bg-[#0F5265] text-white shadow-xl shadow-cyan-900/25 border border-cyan-400/30 transition-all hover:-translate-y-0.5 cursor-pointer"
          aria-label="Chat with A2Z Specialist"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
          </span>
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span className="text-xs sm:text-sm font-extrabold tracking-tight">
            Chat with A2Z Expert
          </span>
        </button>
      ) : (
        <div className="w-[calc(100vw-2rem)] sm:w-[370px] h-[520px] max-h-[82vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0B3B48] to-[#166B82] px-4 py-3.5 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-black text-sm">
                R
              </div>
              <div>
                <p className="text-sm font-extrabold leading-tight flex items-center gap-1.5">
                  Riya • A2Z Aaradhya
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                </p>
                <p className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Growth Advisor • Online
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Contact Bar */}
          {!leadSaved ? (
            <form
              onSubmit={handleSaveLead}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center gap-1.5 shrink-0"
            >
              <div className="relative flex-1">
                <User className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Your Name"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-800 dark:text-white focus:outline-none"
                />
              </div>
              <div className="relative flex-1">
                <Phone className="w-3 h-3 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="WhatsApp No."
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  className="w-full pl-6 pr-2 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-800 dark:text-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shrink-0 cursor-pointer"
              >
                Save
              </button>
            </form>
          ) : (
            <div className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 border-b border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Connected as {leadName} ({leadPhone})</span>
            </div>
          )}

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/50 dark:bg-slate-950/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'visitor' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed font-medium ${
                    m.sender === 'visitor'
                      ? 'bg-[#166B82] text-white rounded-br-sm'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {m.sender === 'agent' ? renderMessageText(m.text, navigate) : m.text}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="px-3.5 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-400 font-semibold">
                  Riya is typing...
                </div>
              </div>
            )}

            {/* Quick Prompts when conversation just started */}
            {messages.length <= 2 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => sendMessage(qp)}
                    className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 hover:bg-cyan-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-[#166B82] dark:text-cyan-400 transition-colors cursor-pointer"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              placeholder="Ask about Website, Social Media, Myntra..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={800}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || sending}
              className="p-2.5 rounded-xl bg-[#166B82] hover:bg-[#0F5265] text-white disabled:opacity-50 transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
