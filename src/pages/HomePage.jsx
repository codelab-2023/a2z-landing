import React, { Suspense, lazy, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import TrustStats from '../components/TrustStats';
import AnimateOnScroll from '../components/AnimateOnScroll';
import SEO from '../components/SEO';
import { defaultFaqs } from '../components/FaqSection';
import EcommerceDashboardImg from '../images/dashboard/ecommerce-growth-dashboard.webp';
import WebsiteDevImg from '../images/dashboard/website-development-showcase.webp';
import SocialMediaImg from '../images/dashboard/social-media-marketing-showcase.webp';

const FreeOfferBanner = lazy(() => import('../components/FreeOfferBanner'));
const SecuritySection = lazy(() => import('../components/SecuritySection'));
const ReviewsSlider = lazy(() => import('../components/ReviewsSlider'));
const BrandLogoSlider = lazy(() => import('../components/BrandLogoSlider'));
import {
  ArrowRight, Layers, ChevronRight, Share2, Globe, Store, UserPlus, ShieldAlert
} from 'lucide-react';
import {
  AmazonLogo, FlipkartLogo, MeeshoLogo, MyntraLogo
} from '../components/PlatformLogos';

export default function HomePage({ onOpenModal }) {
  const aboutSlides = [
    {
      src: WebsiteDevImg,
      alt: 'A2Z Aaradhya Custom Website Development — Shopify, WordPress & React',
    },
    {
      src: EcommerceDashboardImg,
      alt: 'A2Z Aaradhya E-commerce Growth Dashboard across Amazon, Myntra, Flipkart & Meesho',
    },
    {
      src: SocialMediaImg,
      alt: 'A2Z Aaradhya Social Media Management — Instagram, Facebook & Meta Ads',
    },
  ];
  const [aboutSlideIdx, setAboutSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAboutSlideIdx((prev) => (prev + 1) % aboutSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [aboutSlides.length]);

  const quickLinks = [
    {
      orderNum: '01',
      category: 'MARKETPLACE ACCELERATION',
      logo: AmazonLogo,
      logoStyle: { height: '52px', width: 'auto', maxWidth: '120px', transform: 'scale(1.6) translateY(3px)' },
      label: 'Amazon Account Management',
      desc: 'Full-funnel Amazon growth: Sponsored Ads ROAS optimization, FBA inventory forecasting, A+ Content & Buy Box defense.',
      tags: ['Sponsored Ads', 'Buy Box Mastery', 'FBA Logistics'],
      href: '/services/amazon-account-management'
    },
    {
      orderNum: '02',
      category: 'FASHION & LIFESTYLE',
      logo: MyntraLogo,
      logoStyle: { height: '30px', width: 'auto' },
      label: 'Myntra Account Management',
      desc: 'Exclusive fashion onboarding, catalog curation, tier 1 sale participation (EORS), lookbook styling & sponsored visibility.',
      tags: ['Brand Onboarding', 'EORS Campaign', 'Fashion Catalog'],
      href: '/services/myntra-account-management'
    },
    {
      orderNum: '03',
      category: 'MARKETPLACE REACH',
      logo: FlipkartLogo,
      logoStyle: { height: '54px', width: 'auto', maxWidth: '130px', transform: 'scale(1.75)' },
      darkFilter: 'dark:brightness-110',
      label: 'Flipkart Account Management',
      desc: 'PLA advertising strategy, Smart Fulfillment compliance, Big Billion Days preparation & seller tier acceleration to Gold.',
      tags: ['PLA Campaigns', 'Smart Fulfillment', 'Tier Growth'],
      href: '/services/flipkart-account-management'
    },
    {
      orderNum: '04',
      category: 'VALUE COMMERCE',
      logo: MeeshoLogo,
      logoStyle: { height: '26px', width: 'auto', maxWidth: '105px' },
      label: 'Meesho Account Management',
      desc: 'High-volume tier 2/3/4 penetration, zero-commission price engineering, automated cataloging & return rate mitigation.',
      tags: ['Bulk Cataloging', '0% Commission', 'Return Defense'],
      href: '/services/meesho-account-management'
    },
    {
      orderNum: '05',
      category: 'PERFORMANCE MARKETING',
      lucideIcon: Share2,
      specialistText: 'SOCIAL SPECIALIST',
      label: 'Social Media & Meta Ads',
      desc: 'High-converting viral Instagram reels, Facebook & WhatsApp funnel ads, D2C customer acquisition & creator collaborations.',
      iconColor: 'text-purple-600 dark:text-purple-400',
      tags: ['Meta Ads Funnels', 'Viral Reels', 'Influencer Collabs'],
      href: '/services/social-media-management'
    },
    {
      orderNum: '06',
      category: 'D2C ENGINEERING',
      lucideIcon: Globe,
      specialistText: 'CUSTOM SPECIALIST',
      label: 'Website Development',
      desc: 'High-speed custom web & e-commerce development with integrated Indian payment gateways, courier tracking & 95+ mobile speed.',
      iconColor: 'text-[#166B82] dark:text-cyan-400',
      tags: ['Custom Web', 'Razorpay & Shiprocket', 'Speed 95+'],
      href: '/services/website-development'
    },
    {
      orderNum: '07',
      category: 'CREATIVE & BRANDING',
      lucideIcon: Store,
      specialistText: 'AMAZON SPECIALIST',
      label: 'Amazon Brand Store & A+ EBC',
      desc: 'Multi-page immersive storefronts, premium lifestyle visual storyboards, comparison charts & high-converting brand collateral.',
      iconColor: 'text-amber-600 dark:text-amber-400',
      tags: ['Multi-Page Store', 'Premium A+ EBC', 'Lifestyle 3D'],
      href: '/services/amazon-brand-store'
    },
    {
      orderNum: '08',
      category: 'SELLER ONBOARDING',
      lucideIcon: UserPlus,
      specialistText: 'NEW SPECIALIST',
      label: 'New Seller Setup & Launch',
      desc: 'Fast-track GST marketplace launch, brand registry approval, category ungating, barcode GTIN exemption + 3 months full management.',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      tags: ['Fast GST Launch', 'Category Ungating', '3 Months Free'],
      href: '/services/new-seller-setup'
    },
    {
      orderNum: '09',
      category: 'POLICY & COMPLIANCE',
      lucideIcon: ShieldAlert,
      specialistText: 'ACCOUNT SPECIALIST',
      label: 'Account Reinstatement & Legal',
      desc: 'Expert Plan of Action (PoA) drafting, Section 3 suspension appeal, policy strike defense & full marketplace account recovery.',
      iconColor: 'text-rose-600 dark:text-rose-400',
      tags: ['PoA Action Plan', 'Section 3 Defense', '100% Legal'],
      href: '/services/account-reinstatement'
    },
  ];

  return (
    <div className="space-y-0">
      <SEO
        title="A2Z Aaradhya | Website Development, Social Media Marketing & E-Commerce Agency"
        description="A2Z Aaradhya is India's leading Website Development, Social Media Marketing & E-Commerce Management agency. Custom Shopify, WordPress & React websites, Meta Ads & viral Reels, plus Amazon, Flipkart, Myntra & Meesho growth across 7 branches in India."
        keywords="website development company in surat, best web development agency gujarat, ecommerce website development india, shopify store developer india, wordpress woocommerce developer, custom react website development, business website design surat, d2c store development, social media marketing agency surat, best digital marketing agency surat, instagram reels marketing agency, meta ads agency india, facebook ads lead generation, performance marketing agency gujarat, influencer marketing india, digital marketing agency surat ahmedabad rajkot vadodara mumbai delhi, best ecommerce service provider company, amazon seller central management, flipkart seller growth, meesho cataloging, myntra fashion onboarding, A2Z Aaradhya"
        canonicalPath="/"
        breadcrumbs={[
          { name: 'Home', path: '/' },
        ]}
        faqs={defaultFaqs}
      />

      {/* Hero Section */}
      <Hero onOpenModal={onOpenModal} />

      {/* Trust Stats */}
      <TrustStats />

      {/* About Company / Services Split Section */}
      <section className="py-10 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[28px] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 aspect-[16/9]">
              {aboutSlides.map((slide, idx) => (
                <img
                  key={idx}
                  src={slide.src}
                  alt={slide.alt}
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 w-full h-full object-contain object-center transition-opacity duration-700 ease-in-out ${
                    idx === aboutSlideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/90 px-3 py-1.5 rounded-full shadow-md border border-slate-200">
                {aboutSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAboutSlideIdx(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === aboutSlideIdx ? 'w-6 bg-[#166B82]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-5 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#166B82]/20 bg-[#166B82]/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#166B82]">
                About Company
              </div>
              <h2 className="text-3xl font-extrabold leading-tight text-[#0B3B48] sm:text-4xl">
                Website Development, Social Media &amp; Marketplace Growth
              </h2>
              <p className="text-base leading-7 text-slate-600 font-medium">
                We build high-converting <span className="font-bold text-[#166B82]">Shopify, WordPress &amp; custom React websites</span>, run ROI-focused <span className="font-bold text-[#166B82]">Social Media &amp; Meta Ads</span> campaigns, and manage seller accounts across <span className="font-bold text-[#166B82]">Amazon, Myntra, Flipkart &amp; Meesho</span>.
              </p>
              <p className="text-base leading-7 text-slate-600 font-medium">
                Our transparent approach and quality service have earned the trust of our customers, many of whom recommend us to others.
              </p>
              <p className="text-base leading-7 text-slate-600 font-medium">
                We focus on <span className="font-bold text-[#0B3B48]">safe account management, business growth, and consistent results</span>, ensuring every client receives reliable support and a smooth experience.
              </p>
              <div className="pt-2 text-lg font-extrabold text-[#0B3B48] tracking-tight">
                Your growth. Our responsibility.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Offer Banner */}
      <Suspense fallback={<div className="min-h-[120px]" />}>
        <FreeOfferBanner onOpenModal={onOpenModal} />
      </Suspense>

      {/* ── Quick Navigation Cards ── */}
      <section className="py-10 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <AnimateOnScroll animation="fade-up" className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166B82]/10 border border-[#166B82]/20 text-[#166B82] text-xs font-extrabold uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>Our Platform Expertise</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B48] font-heading leading-tight">
              End-to-End Marketplace Solutions
            </h2>
            <p className="text-slate-500 text-base font-medium">
              Specialized teams for every platform — explore our full service menu.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {quickLinks.map((item, i) => {
              const LogoComp = item.logo;
              const LucideIcon = item.lucideIcon;
              return (
                <AnimateOnScroll
                  key={i}
                  animation="fade-up"
                  delay={i * 60}
                  as={Link}
                  to={item.href}
                  className="group bg-white dark:bg-[#070C16] rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Top Row: Category & Service Number */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#166B82] dark:text-cyan-400">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-400 dark:text-slate-500">
                        {item.orderNum}
                      </span>
                    </div>

                    {/* Logo or Icon Stage — Clean Architectural Container */}
                    <div className="h-[52px] rounded-lg bg-slate-50 dark:bg-[#0A101D] border border-slate-200/80 dark:border-slate-800 flex items-center justify-center overflow-hidden px-3 w-full">
                      {LogoComp ? (
                        <LogoComp
                          className={`object-contain transition-all ${item.darkFilter || ''}`}
                          style={item.logoStyle}
                          draggable={false}
                        />
                      ) : (
                        <div className="flex items-center gap-2">
                          <LucideIcon className={`w-5 h-5 ${item.iconColor || 'text-[#166B82] dark:text-cyan-400'}`} />
                          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                            {item.specialistText}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-extrabold text-[#0B3B48] dark:text-white text-base leading-snug group-hover:text-[#166B82] dark:group-hover:text-cyan-400 transition-colors">
                        {item.label}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-normal mt-2 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    {/* Grounded Tags */}
                    {item.tags && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-[#0B1322] text-slate-600 dark:text-slate-400 border border-slate-200/60 dark:border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Clean Interactive Footer */}
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#166B82] dark:text-cyan-400 group-hover:gap-2.5 transition-all pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    Explore Service Roadmap <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </AnimateOnScroll>
              );
            })}
          </div>

          {/* CTA Row */}
          <AnimateOnScroll animation="fade-up" delay={200} className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#166B82] hover:bg-[#0F5265] text-white font-extrabold text-sm rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#0B3B48] font-extrabold text-sm rounded-2xl border border-slate-200 shadow-sm hover:border-[#166B82]/30 hover:shadow-md transition-all duration-300"
            >
              About Our Company
              <ArrowRight className="w-4 h-4 text-[#166B82]" />
            </Link>
          </AnimateOnScroll>

        </div>
      </section>

      {/* Security / Trust Footer Strip */}
      <Suspense fallback={<div className="min-h-[160px]" />}>
        <SecuritySection />
      </Suspense>

      {/* Brand & Marketplaces We Have Scaled Slider */}
      <Suspense fallback={<div className="min-h-[160px]" />}>
        <BrandLogoSlider />
      </Suspense>

      {/* Reviews Slider */}
      <Suspense fallback={<div className="min-h-[260px]" />}>
        <ReviewsSlider />
      </Suspense>
    </div>
  );
}
