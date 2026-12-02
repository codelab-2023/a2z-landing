import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Phone,
  User,
  Building,
  ShoppingBag,
  AlertCircle,
  FileBadge2,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import confetti from 'canvas-confetti';

function sanitizeText(str = '') {
  return str.replace(/[<>'"`;]/g, '').trim();
}

const MODAL_CONFIGS = {
  'amazon-account-management': {
    badge: 'Amazon SPN Partner',
    title: 'Scale Your Amazon India Store',
    subtitle: 'Share your Amazon seller details and GSTIN for a free account audit, PPC review, and Buy Box strategy.',
    panelBg: 'bg-[#232F3E]',
    accentText: 'text-[#D97706] dark:text-[#FF9900]',
    statBorder: 'border-amber-200 dark:border-amber-500/30',
    btnClass: 'bg-[#FF9900] hover:bg-[#E68A00] text-slate-950 shadow-amber-500/30',
    requiresGst: true,
    extraLabel: 'Store / Brand Name',
    extraPlaceholder: 'e.g. Aarav Lifestyle',
    ctaText: 'Get Amazon Growth Plan',
    targetPhone: '919737891687',
  },
  'flipkart-account-management': {
    badge: 'Flipkart Growth Specialist',
    title: 'Boost Your Flipkart Seller Hub Sales',
    subtitle: 'Get dedicated Flipkart cataloging, F-Assured growth, and ROI-driven Flipkart Ads management.',
    panelBg: 'bg-[#091936]',
    accentText: 'text-[#2874F0] dark:text-blue-400',
    statBorder: 'border-blue-200 dark:border-blue-500/30',
    btnClass: 'bg-[#2874F0] hover:bg-[#1D5ED6] text-white shadow-blue-500/30',
    requiresGst: true,
    extraLabel: 'Seller / Brand Name',
    extraPlaceholder: 'e.g. UrbanKart Retail',
    ctaText: 'Get Flipkart Growth Plan',
    targetPhone: '919737891687',
  },
  'meesho-account-management': {
    badge: 'Meesho High-Volume Partner',
    title: 'Grow Daily Orders on Meesho',
    subtitle: 'Optimize catalog pricing, slash RTO returns, and scale daily order volume with Meesho ROI Ads.',
    panelBg: 'bg-[#330616]',
    accentText: 'text-[#E91E63] dark:text-pink-400',
    statBorder: 'border-pink-200 dark:border-pink-500/30',
    btnClass: 'bg-[#E91E63] hover:bg-[#D81B60] text-white shadow-pink-500/30',
    requiresGst: true,
    extraLabel: 'Supplier / Brand Name',
    extraPlaceholder: 'e.g. Surat Ethnic Hub',
    ctaText: 'Get Meesho Growth Plan',
    targetPhone: '919737891687',
  },
  '3months': {
    badge: '3 Months FREE Offer',
    title: 'Apply for 3 Months FREE Management',
    subtitle: 'Valid for new seller accounts registered through A2Z Aaradhya. Complete onboarding + 3 months management at zero fee.',
    panelBg: 'bg-[#291500]',
    accentText: 'text-[#D97706] dark:text-amber-400',
    statBorder: 'border-amber-200 dark:border-amber-500/30',
    btnClass: 'bg-[#D97706] hover:bg-[#B45309] text-white shadow-amber-500/30',
    requiresGst: true,
    isFreeOffer: true,
    extraLabel: 'What Do You Plan to Sell? (Product / Category)',
    extraPlaceholder: 'e.g. Clothing, Electronics, Home Decor...',
    ctaText: 'Apply for 3 Months FREE',
    targetPhone: '919737891687',
  },
  'new-seller-setup': {
    badge: 'New Seller Launch • 3 Months FREE',
    title: 'Launch Your New Seller Account',
    subtitle: 'End-to-end GST compliance, brand approval, listing setup, and 3 months free management for new sellers.',
    panelBg: 'bg-[#291500]',
    accentText: 'text-[#D97706] dark:text-amber-400',
    statBorder: 'border-amber-200 dark:border-amber-500/30',
    btnClass: 'bg-[#D97706] hover:bg-[#B45309] text-white shadow-amber-500/30',
    requiresGst: true,
    isFreeOffer: true,
    extraLabel: 'What Do You Plan to Sell? (Product / Category)',
    extraPlaceholder: 'e.g. Clothing, Electronics, Home Decor...',
    ctaText: 'Claim New Seller Offer',
    targetPhone: '919737891687',
  },
  'amazon-brand-store': {
    badge: 'Amazon Brand Registry',
    title: 'Design Your Amazon Brand Store',
    subtitle: 'Build a conversion-focused multi-page Amazon storefront and modular A+ EBC graphics for higher trust.',
    panelBg: 'bg-[#04211E]',
    accentText: 'text-[#0D9488] dark:text-teal-400',
    statBorder: 'border-teal-200 dark:border-teal-500/30',
    btnClass: 'bg-[#0D9488] hover:bg-[#0F766E] text-white shadow-teal-500/30',
    requiresGst: true,
    extraLabel: 'Registered Brand Name',
    extraPlaceholder: 'e.g. Solara Naturals',
    ctaText: 'Get Brand Store Quote',
    targetPhone: '919737891687',
  },
  'myntra-account-management': {
    badge: 'Myntra Fashion Partner',
    title: 'Scale Your Fashion Brand on Myntra',
    subtitle: 'Specialized Myntra onboarding, photoshoot & catalog QC compliance, and EORS sale growth strategies.',
    panelBg: 'bg-[#330613]',
    accentText: 'text-[#FF3F6C] dark:text-rose-400',
    statBorder: 'border-rose-200 dark:border-rose-500/30',
    btnClass: 'bg-[#FF3F6C] hover:bg-[#E11D48] text-white shadow-rose-500/30',
    requiresGst: true,
    extraLabel: 'Fashion Brand / Category',
    extraPlaceholder: 'e.g. Women Ethnic Wear, Footwear, Menswear',
    ctaText: 'Connect with Myntra Specialist',
    targetPhone: '919737891687',
  },
  'account-reinstatement': {
    badge: 'Urgent Reinstatement Desk',
    title: 'Reinstate Your Seller Account',
    subtitle: 'Root-cause audit, Amazon, Flipkart & Meesho Plan of Action (POA) drafting, and policy compliance escalation.',
    panelBg: 'bg-[#2E0606]',
    accentText: 'text-[#DC2626] dark:text-red-400',
    statBorder: 'border-red-200 dark:border-red-500/30',
    btnClass: 'bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-red-500/30',
    requiresGst: false,
    extraLabel: 'Platform & Suspension Details',
    extraPlaceholder: 'e.g. Amazon / Flipkart / Meesho suspension reason',
    ctaText: 'Get Urgent Reinstatement Help',
    targetPhone: '919737891687',
  },
  'social-media-management': {
    badge: 'Social Media & Meta Ads',
    title: 'Grow With Reels & Meta Ads',
    subtitle: 'End-to-end Instagram & Facebook content calendar, viral reels strategy, and high-ROAS Meta ad campaigns.',
    panelBg: 'bg-[#1D092E]',
    accentText: 'text-[#833AB4] dark:text-purple-400',
    statBorder: 'border-purple-200 dark:border-purple-500/30',
    btnClass: 'bg-[#833AB4] hover:bg-[#6D2B99] text-white shadow-purple-500/30',
    requiresGst: false,
    extraLabel: 'Instagram Handle / Business Name',
    extraPlaceholder: 'e.g. @yourbrand or Brand Name',
    ctaText: 'Get Social Media Plan',
    targetPhone: '919737891687',
  },
  'shopify-development': {
    badge: 'Shopify D2C Experts',
    title: 'Build a High-Converting Shopify Store',
    subtitle: 'Custom Liquid themes, 1-page UPI checkout, Shiprocket integration, and Meta Pixel conversion setup.',
    panelBg: 'bg-[#0F2107]',
    accentText: 'text-[#5E9E2E] dark:text-emerald-400',
    statBorder: 'border-emerald-200 dark:border-emerald-500/30',
    btnClass: 'bg-[#5E9E2E] hover:bg-[#4B8B24] text-white shadow-emerald-500/30',
    requiresGst: false,
    isWebDev: true,
    extraLabel: 'Store / Brand Name & Notes',
    extraPlaceholder: 'e.g. 50 products, Razorpay UPI, Shiprocket...',
    ctaText: 'Get Shopify Quote',
    targetPhone: '919825254810',
  },
  'wordpress-development': {
    badge: 'WooCommerce & WordPress',
    title: 'Launch Your WooCommerce Site',
    subtitle: 'Lightweight, SEO-ready WordPress websites and zero-commission WooCommerce stores engineered for speed.',
    panelBg: 'bg-[#1B0F2B]',
    accentText: 'text-[#7F54B3] dark:text-purple-400',
    statBorder: 'border-purple-200 dark:border-purple-500/30',
    btnClass: 'bg-[#7F54B3] hover:bg-[#6B3FA0] text-white shadow-purple-500/30',
    requiresGst: false,
    isWebDev: true,
    extraLabel: 'Business Name & Project Notes',
    extraPlaceholder: 'e.g. B2B catalog, Razorpay, GST invoicing...',
    ctaText: 'Get WooCommerce Quote',
    targetPhone: '919825254810',
  },
  'website-development': {
    badge: 'Custom Web Development',
    title: 'Build Your Custom Website',
    subtitle: 'High-performance business websites, e-commerce platforms, booking portals, and AI-powered web apps.',
    panelBg: 'bg-[#071830]',
    accentText: 'text-[#007BFF] dark:text-blue-400',
    statBorder: 'border-blue-200 dark:border-blue-500/30',
    btnClass: 'bg-[#007BFF] hover:bg-[#0062CC] text-white shadow-blue-500/30',
    requiresGst: false,
    isWebDev: true,
    extraLabel: 'Project Details / Features Needed',
    extraPlaceholder: 'e.g. Custom UI, payment gateway, admin panel...',
    ctaText: 'Get Website Quote',
    targetPhone: '919825254810',
  },
};

const GST_REQUIRED_SERVICES = new Set([
  '1. Amazon Account Management',
  '2. Myntra Account Management',
  '3. Flipkart Account Management',
  '4. Meesho Account Management',
  '7. Amazon Brand Store',
  '8. New Seller Setup (3 Months Free)',
]);

const STATS = [
  { value: '500+', label: 'Brands Served' },
  { value: '200,000+', label: 'Product Listings Done' },
  { value: '2,000+', label: 'Seller Accounts Managed' },
  { value: '10+', label: 'Marketplace Platforms' },
];

export default function AuditFormModal({ isOpen, onClose, modalType }) {
  const normalizedType =
    modalType === 'shopify'
      ? 'shopify-development'
      : modalType === 'wordpress'
      ? 'wordpress-development'
      : modalType === 'webdev'
      ? 'website-development'
      : modalType === 'social'
      ? 'social-media-management'
      : modalType === 'brandstore'
      ? 'amazon-brand-store'
      : modalType;

  const config = MODAL_CONFIGS[normalizedType] || null;
  const isGenericModal = !config;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    gstNumber: '',
    extraField: '',
    marketplace: '1. Amazon Account Management',
    botTrap: '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg('');
      setSubmitted(false);
      setFormData((prev) => ({
        ...prev,
        gstNumber: '',
        extraField: '',
      }));
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, normalizedType]);

  if (!isOpen) return null;

  const showGstField = isGenericModal
    ? GST_REQUIRED_SERVICES.has(formData.marketplace)
    : Boolean(config?.requiresGst);

  const validateForm = () => {
    setErrorMsg('');
    if (formData.botTrap) return false;

    const cleanName = sanitizeText(formData.name).slice(0, 80);
    const cleanPhone = sanitizeText(formData.phone).replace(/[\s\-()]+/g, '').slice(0, 16);
    const cleanCity = sanitizeText(formData.city).slice(0, 80);
    const cleanGst = sanitizeText(formData.gstNumber).toUpperCase().replace(/\s+/g, '').slice(0, 15);

    if (!cleanName || cleanName.length < 2) {
      setErrorMsg('Please enter a valid Full Name (at least 2 characters).');
      return false;
    }

    if (!cleanPhone || !/^[+]?[0-9]{10,14}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit Phone / WhatsApp Number.');
      return false;
    }

    if (!cleanCity || cleanCity.length < 2) {
      setErrorMsg('Please enter your City.');
      return false;
    }

    if (showGstField) {
      const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (!cleanGst || !gstRegex.test(cleanGst)) {
        setErrorMsg('Please enter a valid 15-character GST Number (e.g. 24ABCDE1234F1Z5).');
        return false;
      }
    }

    return { cleanName, cleanPhone, cleanCity, cleanGst };
  };

  const handleWhatsApp = () => {
    if (isProcessing) return;
    const valid = validateForm();
    if (!valid) return;

    const { cleanName, cleanPhone, cleanCity, cleanGst } = valid;
    setIsProcessing(true);
    try {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    } catch (err) {}

    const serviceLabel = config ? config.title : formData.marketplace;
    const focusLine = isGenericModal ? `\n• Service Required: ${formData.marketplace}` : '';
    const gstLine = showGstField ? `\n• GST Number: ${cleanGst}` : '';
    const extraLine = formData.extraField
      ? `\n• ${config?.extraLabel || 'Details'}: ${sanitizeText(formData.extraField)}`
      : '';

    const msg = `Hello A2Z Aaradhya,\nI would like to enquire about *${serviceLabel}*.\n\n• Name: ${cleanName}\n• Phone: ${cleanPhone}\n• City: ${cleanCity}${gstLine}${focusLine}${extraLine}\n\nKindly share the roadmap and next steps.`;

    const targetPhone = config?.targetPhone || '919737891687';

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: normalizedType || 'General Enquiry',
        content_category: serviceLabel,
        currency: 'INR',
        value: 0,
      });
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'Form',
        event_label: normalizedType || 'General Enquiry',
      });
    }

    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setIsProcessing(false);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg('');
    setFormData({
      name: '',
      phone: '',
      city: '',
      gstNumber: '',
      extraField: '',
      marketplace: '1. Amazon Account Management',
      botTrap: '',
    });
    onClose();
  };

  const panelBg = config?.panelBg || 'bg-[#051D24]';
  const accentText = config?.accentText || 'text-[#0E7490] dark:text-cyan-400';
  const statBorder = config?.statBorder || 'border-cyan-200 dark:border-cyan-500/30';
  const btnClass = config?.btnClass || 'bg-[#0E7490] hover:bg-[#0B5E75] text-white shadow-cyan-600/30';

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={handleReset}
    >
      <div
        className="relative w-full max-w-4xl bg-[#F8FAFC] dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto text-slate-900 dark:text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleReset}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/90 hover:bg-white dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* ── LEFT BRAND & STATS PANEL (Second on mobile so form appears first) ── */}
            <div className="order-2 lg:order-1 lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-center space-y-5 sm:space-y-6 bg-[#F8FAFC] dark:bg-slate-900">
              {/* Brand Identifier */}
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xl font-black tracking-tight ${accentText}`}>
                    A2Z
                  </span>
                  <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                    AARADHYA
                  </span>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {config?.badge || 'E-Commerce Growth Partner'}
                </p>
              </div>

              {/* Headline */}
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
                  We Manage.{' '}
                  <span className={`underline decoration-4 underline-offset-4 ${accentText}`}>
                    You Grow.
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {config?.subtitle || 'From seller onboarding to advertising — we manage everything so you can focus on growing your business.'}
                </p>
              </div>

              {/* 2x2 Stats Cards */}
              <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className={`p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800/80 border ${statBorder} shadow-xs`}
                  >
                    <p className={`text-lg sm:text-xl font-black ${accentText}`}>
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT COLORED PANEL + FLOATING WHITE FORM CARD (First on mobile) ── */}
            <div className={`order-1 lg:order-2 lg:col-span-6 relative ${panelBg} p-4 sm:p-7 lg:p-8 flex items-center justify-center overflow-hidden`}>
              {/* Decorative Curved Accent Shapes */}
              <div className="pointer-events-none absolute -top-12 -left-10 w-36 h-48 bg-white/5 rounded-full blur-md" />
              <div className="pointer-events-none absolute -bottom-12 -left-8 w-32 h-32 bg-white/5 rounded-full blur-md" />

              {/* Floating Form Card */}
              <div className="relative z-10 w-full bg-white dark:bg-slate-950 rounded-2xl p-5 sm:p-6 shadow-2xl dark:border dark:border-slate-800 space-y-4">
                <div className="space-y-1">
                  <h4 className={`text-lg sm:text-xl font-black tracking-tight ${accentText}`}>
                    {config?.title || 'Tell Us Your Requirements'}
                  </h4>
                  {config?.isFreeOffer && (
                    <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                      <span>Valid for new accounts via A2Z with active GSTIN</span>
                    </p>
                  )}
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 p-2.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-xl text-xs font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                  <input
                    type="text"
                    name="website_url_field"
                    value={formData.botTrap}
                    onChange={(e) => setFormData({ ...formData, botTrap: e.target.value })}
                    tabIndex="-1"
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Row 1: Full Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        maxLength={80}
                        placeholder="Full Name *"
                        value={formData.name}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, name: e.target.value });
                        }}
                        className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400"
                      />
                    </div>

                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        maxLength={16}
                        placeholder="Phone / WhatsApp *"
                        value={formData.phone}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, phone: e.target.value });
                        }}
                        className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400"
                      />
                    </div>
                  </div>

                  {/* Row 2: City & Conditional GST Number */}
                  <div className={`grid grid-cols-1 ${showGstField ? 'sm:grid-cols-2' : ''} gap-3`}>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        maxLength={80}
                        placeholder="City *"
                        value={formData.city}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, city: e.target.value });
                        }}
                        className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-slate-400"
                      />
                    </div>

                    {showGstField && (
                      <div className="relative">
                        <FileBadge2 className="w-4 h-4 text-amber-600 dark:text-amber-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          required
                          maxLength={15}
                          placeholder="GST Number (GSTIN) *"
                          value={formData.gstNumber}
                          onChange={(e) => {
                            setErrorMsg('');
                            setFormData({ ...formData, gstNumber: e.target.value.toUpperCase() });
                          }}
                          className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-amber-50/70 dark:bg-slate-900 border border-amber-300 dark:border-amber-600/60 text-slate-900 dark:text-white text-xs sm:text-sm font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                      </div>
                    )}
                  </div>

                  {/* General Modal Service Selector */}
                  {isGenericModal && (
                    <div className="relative">
                      <ShoppingBag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={formData.marketplace}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, marketplace: e.target.value });
                        }}
                        className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-slate-400"
                      >
                        <option value="1. Amazon Account Management">1. Amazon Account Management</option>
                        <option value="2. Myntra Account Management">2. Myntra Account Management</option>
                        <option value="3. Flipkart Account Management">3. Flipkart Account Management</option>
                        <option value="4. Meesho Account Management">4. Meesho Account Management</option>
                        <option value="5. Social Media Management">5. Social Media Management</option>
                        <option value="6. Website Development">6. Website Development</option>
                        <option value="7. Amazon Brand Store">7. Amazon Brand Store</option>
                        <option value="8. New Seller Setup (3 Months Free)">8. New Seller Setup (3 Months Free)</option>
                        <option value="9. Account Reinstatement">9. Account Reinstatement</option>
                      </select>
                    </div>
                  )}

                  {/* Extra Context Field */}
                  <div className="relative">
                    <ShoppingBag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      maxLength={140}
                      placeholder={config?.extraLabel ? `${config.extraLabel} (${config.extraPlaceholder})` : 'Store / Brand Name (Optional)'}
                      value={formData.extraField}
                      onChange={(e) => setFormData({ ...formData, extraField: e.target.value })}
                      className="w-full py-2.5 pl-9 pr-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-slate-400"
                    />
                  </div>

                  {/* Pill CTA Button */}
                  <div className="pt-1.5 space-y-2">
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      disabled={isProcessing}
                      className={`w-full py-3.5 px-6 font-extrabold rounded-full shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-xs sm:text-sm transform hover:-translate-y-0.5 disabled:opacity-75 cursor-pointer ${btnClass}`}
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                      <span>{config?.ctaText || 'Get Free Consultation'}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>

                    <p className="text-[10.5px] text-slate-500 dark:text-slate-400 text-center font-semibold">
                      100% Confidential • NDA Protected • Zero Spam
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 px-6 space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/40 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                Request Received!
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm mx-auto font-medium">
                Thank you <strong className="text-emerald-600 dark:text-emerald-400">{formData.name}</strong>! Your details have been shared with our specialist team.
              </p>
            </div>

            <div className="p-4 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 space-y-1.5 font-semibold text-left max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Phone:</span>
                <span>{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">City:</span>
                <span>{formData.city}</span>
              </div>
              {showGstField && formData.gstNumber && (
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">GSTIN:</span>
                  <span className="font-bold">{formData.gstNumber}</span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400 shrink-0">Service:</span>
                <span className="text-right">{config ? config.title : formData.marketplace}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold rounded-full text-sm shadow-md transition-all cursor-pointer"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
