import React from 'react';
import businessDiscoveryIcon from '../images/social-media/image 28.webp';
import competitorAnalysisIcon from '../images/social-media/image 29.webp';
import audienceResearchIcon from '../images/social-media/image 30.webp';
import strategyDevIcon from '../images/social-media/image 31.webp';
import creativePlanningIcon from '../images/social-media/image 32.webp';
import graphicDesignIcon from '../images/social-media/image 33.webp';
import hashtagResearchIcon from '../images/social-media/image 34.webp';
import contentCalendarIcon from '../images/social-media/image 35.webp';

const STEPS = [
  {
    id: 1,
    title: 'Business Discovery',
    iconSrc: businessDiscoveryIcon,
    x: '10%',
    y: '34%',
  },
  {
    id: 2,
    title: 'Brand & Competitor Analysis',
    iconSrc: competitorAnalysisIcon,
    x: '24%',
    y: '62%',
  },
  {
    id: 3,
    title: 'Audience Research',
    iconSrc: audienceResearchIcon,
    x: '35%',
    y: '22%',
  },
  {
    id: 4,
    title: 'Monthly Content Calendar',
    iconSrc: contentCalendarIcon,
    x: '42%',
    y: '78%',
  },
  {
    id: 5,
    title: 'Social Media Strategy Development',
    iconSrc: strategyDevIcon,
    x: '52%',
    y: '45%',
  },
  {
    id: 6,
    title: 'Creative Planning',
    iconSrc: creativePlanningIcon,
    x: '59%',
    y: '17%',
  },
  {
    id: 7,
    title: 'Graphic Design',
    iconSrc: graphicDesignIcon,
    x: '74%',
    y: '45%',
  },
  {
    id: 8,
    title: 'Hashtag Research',
    iconSrc: hashtagResearchIcon,
    x: '90%',
    y: '67%',
  },
];

function PinNode({ step }) {
  return (
    <div className="group flex flex-col items-center text-center select-none">
      {/* Blue Pin Circle + Pure White Inner Circle + Bottom Pointer */}
      <div className="relative transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105">
        <div className="w-20 h-20 rounded-full bg-[#0066FF] p-[6px] shadow-[0_10px_25px_-5px_rgba(0,102,255,0.45)] dark:shadow-[0_10px_28px_-4px_rgba(0,102,255,0.65)] flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center shadow-inner">
            <img
              src={step.iconSrc}
              alt={step.title}
              className="w-10 h-10 object-contain"
              draggable={false}
            />
          </div>
        </div>
        {/* Pin Pointer */}
        <div
          className="w-0 h-0 mx-auto -mt-[2px] border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[11px] border-t-[#0066FF]"
        />
      </div>

      {/* Step Title */}
      <p className="mt-2 max-w-[145px] text-xs sm:text-[13px] font-bold leading-snug text-slate-800 dark:text-slate-100">
        {step.title}
      </p>
    </div>
  );
}

export default function SocialMediaRoadmap() {
  return (
    <div className="max-w-7xl mx-auto py-4 sm:py-6">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
          Our 8-Step Social Media Process
        </span>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Strategic Roadmap to Viral Brand Growth
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Every campaign follows a proven workflow from discovery and competitor analysis to creative design and hashtag optimization.
        </p>
      </div>

      {/* Desktop Winding S-Curve Roadmap */}
      <div className="hidden lg:block relative w-full h-[540px] rounded-3xl bg-white/70 dark:bg-[#0B1120]/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden">
        {/* Background Winding Ribbon SVG */}
        <svg
          viewBox="0 0 1200 540"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M 48 165 C 145 165, 225 320, 290 335 C 370 355, 425 430, 505 422 C 630 410, 680 265, 620 240 C 555 215, 385 150, 430 115 C 475 80, 610 80, 710 95 C 830 115, 855 235, 900 250 C 980 278, 1045 362, 1140 362"
            stroke="currentColor"
            strokeWidth="26"
            strokeLinecap="round"
            className="text-blue-100/90 dark:text-blue-950/60"
          />
        </svg>

        {/* Positioned Pin Nodes */}
        {STEPS.map((step) => (
          <div
            key={step.id}
            style={{ left: step.x, top: step.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <PinNode step={step} />
          </div>
        ))}
      </div>

      {/* Mobile & Tablet Clean Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:hidden p-5 rounded-3xl bg-white/70 dark:bg-[#0B1120]/70 border border-slate-200/80 dark:border-slate-800/80">
        {STEPS.map((step) => (
          <div key={step.id} className="flex justify-center">
            <PinNode step={step} />
          </div>
        ))}
      </div>
    </div>
  );
}
