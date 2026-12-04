import React from 'react';
import { Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

function GmailIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      <path fill="#34A853" d="M18.545 11.73V21h3.819c.904 0 1.636-.732 1.636-1.636V5.457c0-2.023-2.309-3.178-3.927-1.964l-1.528 1.145v7.092z" opacity="0.2" />
    </svg>
  );
}

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-[132px] sm:bottom-[142px] right-4 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">

      {/* WhatsApp Chat Button */}
      <a
        href="https://wa.me/919737891687?text=Hello%20A2Z%20Aaradhya%20Team,%20I%20want%20to%20grow%20my%20e-commerce%20sales!"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-white dark:bg-slate-900 rounded-2xl shadow-lg ring-4 ring-emerald-500/20 hover:ring-emerald-500/40 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105"
        aria-label="WhatsApp Chat"
      >
        <WhatsAppIcon className="w-6 h-6 fill-emerald-500 shrink-0 group-hover:scale-110 transition-transform duration-300" />
        <span className="hidden sm:block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold whitespace-nowrap shadow-md transition-all duration-200">
          Chat on WhatsApp
        </span>
      </a>

      {/* Direct Call Button */}
      <a
        href="tel:9737891687"
        className="pointer-events-auto group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-white dark:bg-slate-900 rounded-2xl shadow-lg ring-4 ring-slate-400/20 hover:ring-[#166B82]/35 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105"
        aria-label="Call Now"
      >
        <span className="w-7 h-7 rounded-full border-2 border-[#0B3B48] dark:border-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Phone className="w-3.5 h-3.5 text-[#0B3B48] dark:text-cyan-400" />
        </span>
        <span className="hidden sm:block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold whitespace-nowrap shadow-md transition-all duration-200">
          Call: +91 97378 91687
        </span>
      </a>

      {/* Email / Gmail Button */}
      <a
        href="mailto:support@a2z-aaradhya.com?subject=Inquiry%20for%20A2Z%20Aaradhya%20Services"
        className="pointer-events-auto group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-white dark:bg-slate-900 rounded-2xl shadow-lg ring-4 ring-rose-500/15 hover:ring-rose-500/35 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-105"
        aria-label="Email A2Z Aaradhya"
      >
        <GmailIcon className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform duration-300" />
        <span className="hidden sm:block pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 absolute right-full mr-3 px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold whitespace-nowrap shadow-md transition-all duration-200">
          Email: support@a2z-aaradhya.com
        </span>
      </a>

    </div>
  );
}
