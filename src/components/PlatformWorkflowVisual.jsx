import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EcommerceImg from '../images/dashboard/ecommerce-growth-dashboard.webp';

// Amazon Seller Central Verified Sales Dashboard Results
import AmazonResult1 from '../images/amazon/amazon-sales-dashboard-1.webp';
import AmazonResult2 from '../images/amazon/amazon-sales-dashboard-2.webp';
import AmazonResult3 from '../images/amazon/amazon-sales-dashboard-3.webp';
import AmazonResult4 from '../images/amazon/amazon-sales-dashboard-4.webp';
import AmazonResult5 from '../images/amazon/amazon-sales-dashboard-5.webp';

// Flipkart Seller Hub Verified NXT Insights Sales Dashboard Results
import FlipkartResult1 from '../images/flipkart/flipkart-sales-dashboard-1.webp';
import FlipkartResult2 from '../images/flipkart/flipkart-sales-dashboard-2.webp';
import FlipkartResult3 from '../images/flipkart/flipkart-sales-dashboard-3.webp';
import FlipkartResult4 from '../images/flipkart/flipkart-sales-dashboard-4.webp';
import FlipkartResult5 from '../images/flipkart/flipkart-sales-dashboard-5.webp';
import FlipkartResult6 from '../images/flipkart/flipkart-sales-dashboard-6.webp';

// Meesho Supplier Hub Verified Business & Ads Dashboard Results
import MeeshoResult1 from '../images/meesho/meesho-sales-dashboard-1.webp';
import MeeshoResult2 from '../images/meesho/meesho-sales-dashboard-2.webp';
import MeeshoResult3 from '../images/meesho/meesho-sales-dashboard-3.webp';
import MeeshoResult4 from '../images/meesho/meesho-sales-dashboard-4.webp';
import MeeshoResult5 from '../images/meesho/meesho-sales-dashboard-5.webp';
import MeeshoResult6 from '../images/meesho/meesho-sales-dashboard-6.webp';

export default function PlatformWorkflowVisual({ data, scrollExpand = false }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(scrollExpand ? 0 : 1);
  const containerRef = useRef(null);

  const platform = data?.platform || 'Marketplace';
  const isAmazon = data?.slug === 'amazon-account-management';
  const isFlipkart = data?.slug === 'flipkart-account-management';
  const isMeesho = data?.slug === 'meesho-account-management';

  const images = isAmazon
    ? [
        { src: AmazonResult1, alt: 'Amazon Seller Central Sales Dashboard Result 1' },
        { src: AmazonResult2, alt: 'Amazon Seller Central Sales Dashboard Result 2' },
        { src: AmazonResult3, alt: 'Amazon Seller Central Sales Dashboard Result 3' },
        { src: AmazonResult4, alt: 'Amazon Seller Central Sales Dashboard Result 4' },
        { src: AmazonResult5, alt: 'Amazon Seller Central Sales Dashboard Result 5' },
      ]
    : isFlipkart
    ? [
        { src: FlipkartResult1, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 1' },
        { src: FlipkartResult2, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 2' },
        { src: FlipkartResult3, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 3' },
        { src: FlipkartResult4, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 4' },
        { src: FlipkartResult5, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 5' },
        { src: FlipkartResult6, alt: 'Flipkart Seller Hub NXT Insights Sales Dashboard Result 6' },
      ]
    : isMeesho
    ? [
        { src: MeeshoResult1, alt: 'Meesho Supplier Hub Business Dashboard Result 1' },
        { src: MeeshoResult2, alt: 'Meesho Supplier Hub Business Dashboard Result 2' },
        { src: MeeshoResult3, alt: 'Meesho Supplier Hub Business Dashboard Result 3' },
        { src: MeeshoResult4, alt: 'Meesho Supplier Hub Business Dashboard Result 4' },
        { src: MeeshoResult5, alt: 'Meesho Supplier Hub Business Dashboard Result 5' },
        { src: MeeshoResult6, alt: 'Meesho Supplier Hub Ads Dashboard Result 6' },
      ]
    : [
        {
          src: data?.dashboardImage || EcommerceImg,
          alt: `${platform} Client Work Results`,
        },
      ];

  useEffect(() => {
    setActiveIdx(0);
    if (images.length <= 1) return undefined;

    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [data?.slug, images.length]);

  // Smooth 60fps scroll-driven expansion to full-screen width
  useEffect(() => {
    if (!scrollExpand) return undefined;

    let rafId = null;
    const updateProgress = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress 0 when top is at 90% of viewport, reaches 1 when top reaches 18% of viewport
      const raw = (vh * 0.9 - rect.top) / (vh * 0.72);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollExpand]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % images.length);
  };

  // Interpolate scale from 0.68 -> 1.0 as user scrolls down
  const currentScale = scrollExpand ? 0.68 + scrollProgress * 0.32 : 1;

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      <div
        className="w-full max-w-[96vw] xl:max-w-[1440px] relative group rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1322] shadow-2xl p-2 sm:p-3 transition-transform duration-150 ease-out will-change-transform"
        style={{
          transform: `scale(${currentScale})`,
          transformOrigin: 'center top',
        }}
      >
        <div className="relative w-full aspect-[16/9] max-h-[82vh] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950">
          {/* Horizontal Sliding Track */}
          <div
            className="flex w-full h-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${activeIdx * 100}%)` }}
          >
            {images.map((img, idx) => (
              <div key={idx} className="w-full h-full shrink-0 flex items-center justify-center">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          {/* Left / Right Slide Controls & Dots (when multiple images) */}
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous result slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next result slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/70 backdrop-blur-xs z-20">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeIdx ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
