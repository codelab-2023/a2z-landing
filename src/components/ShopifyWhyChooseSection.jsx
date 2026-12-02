import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import shopifyWhyChooseLeft from '../images/web-development/shopify-why-choose-left.webp';
import shopifyWhyChooseRight from '../images/web-development/shopify-why-choose-right.webp';

const CHECKLIST = [
  'Business-First Development Approach',
  'Customized Shopify Solutions',
  'Responsive Ecommerce Development',
  'SEO-Friendly Store Structure',
  'Performance-Focused Development',
  'User-Friendly Shopping Experience',
  'Scalable Shopify Solutions',
  'Shopify App Integration Expertise',
  'Transparent Communication',
  'Dedicated Project Support',
  'Long-Term Ecommerce Growth Focus',
];

export default function ShopifyWhyChooseSection() {
  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-8">
      <div className="rounded-3xl bg-gradient-to-br from-[#F4FAF0] via-white to-[#EEF7E8] dark:from-[#07150E] dark:via-[#0B1B12] dark:to-[#07150E] border border-emerald-200/80 dark:border-emerald-500/25 p-5 sm:p-8 lg:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ── LEFT IMAGE SHOWCASE ── */}
          <div className="lg:col-span-5 flex justify-center">
            <img
              src={shopifyWhyChooseLeft}
              alt="Shopify Store Development, Theme Customization, App Integration and SEO Optimization"
              className="w-full max-w-[440px] h-auto object-contain drop-shadow-xl"
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>

          {/* ── RIGHT CONTENT, CHECKLIST & PERFORMANCE IMAGE ── */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#5E9E2E] text-white shadow-sm">
              Top-Rated Shopify Development Company
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              Why Choose A2Z Aaradhya as Your Shopify Development Company in India?
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              As a professional Shopify development company in India,{' '}
              <span className="font-bold text-[#4B8B24] dark:text-emerald-400">A2Z Aaradhya</span>{' '}
              helps businesses build reliable, responsive, and high-performance Shopify stores through customized development strategies and business-focused ecommerce solutions.
            </p>

            {/* 11-Point Checklist + Bottom-Right Image */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <ul className="sm:col-span-7 space-y-2">
                {CHECKLIST.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2.5 text-xs sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-[#5E9E2E] dark:text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="sm:col-span-5 flex justify-center sm:justify-end">
                <img
                  src={shopifyWhyChooseRight}
                  alt="Shopify Store Performance 3.5X More Sales and +68% Orders"
                  className="w-full max-w-[270px] h-auto object-contain drop-shadow-lg"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
