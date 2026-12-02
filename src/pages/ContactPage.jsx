import React, { useState } from 'react';
import {
  Phone, Mail, CheckCircle2, ShieldCheck, Clock,
  AlertCircle, AlertTriangle, Instagram, Facebook, Linkedin, Youtube, ExternalLink
} from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import SEO from '../components/SEO';
import confetti from 'canvas-confetti';

// Sanitize user text inputs to prevent XSS / malicious injection
function sanitizeText(str = '') {
  return str.replace(/[<>'"`;]/g, '').trim();
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    marketplace: '1. Amazon Account Management',
    message: '',
    botTrap: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsAppSubmit = (e) => {
    if (e) e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    // Check honeypot spam trap
    if (formData.botTrap) {
      console.warn('Spam bot detected.');
      return;
    }

    const cleanName = sanitizeText(formData.name).slice(0, 80);
    const cleanPhone = sanitizeText(formData.phone).replace(/[\s\-()]+/g, '').slice(0, 16);
    const cleanCity = sanitizeText(formData.city).slice(0, 80);
    const cleanMsg = sanitizeText(formData.message).slice(0, 1000);

    if (!cleanName || cleanName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }

    const phoneRegex = /^[+]?[0-9]{10,14}$/;
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      setErrorMsg('Please enter a valid 10-digit Phone or WhatsApp number.');
      return;
    }

    if (!cleanCity || cleanCity.length < 2) {
      setErrorMsg('Please enter your City / State.');
      return;
    }

    const isWeb = formData.marketplace?.includes('Website Development');
    const targetPhone = isWeb ? '919825254810' : '919737891687';
    const msg = `Hello A2Z Aaradhya,\nI would like to schedule a Free Account Strategy for ${formData.marketplace}!\n\n• Name: ${cleanName}\n• Phone: ${cleanPhone}\n• City: ${cleanCity}${cleanMsg ? `\n• Message: ${cleanMsg}` : ''}\n\nPlease get in touch with me.`;
    // Meta Pixel Lead Event Tracking
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Contact Page Strategy Form',
        content_category: formData.marketplace || 'Marketplace Consultation',
        currency: 'INR',
        value: 0
      });
    }

    // Google Analytics Lead Event Tracking
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'Form',
        event_label: 'Contact Page Strategy Form'
      });
    }

    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    try {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (err) { }
    setSubmitted(true);
  };

  return (
    <div>
      <SEO
        title="Contact Us &amp; Book Free Account Strategy (GST Sellers &amp; New Brands) | A2Z Aaradhya"
        description="Connect with A2Z Aaradhya senior marketplace consultants. Priority onboarding for GST registered businesses, manufacturers &amp; brands + complete setup support for new sellers. Call +91-9737891687."
        keywords="Contact A2Z Aaradhya, best ecommerce service provider company contact, marketplace consultation, Amazon account management with GST, Flipkart seller support, Meesho onboarding, GST seller agency contact, e-commerce support helpline, Surat Delhi Ahmedabad Rajkot offices"
        canonicalPath="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      {/* Page Header */}
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-[#0B1322] dark:to-[#070D18] border-b border-slate-200 dark:border-slate-800 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#166B82]/10 border border-[#166B82]/20 text-[#166B82] text-xs font-extrabold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Direct Client Support &amp; Audits</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B3B48] font-outfit">
            Contact A2Z Aaradhya Executive Team
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto font-medium">
            Schedule a 1-on-1 strategy session with our senior marketplace manager or request an instant seller account audit.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left Column: Direct Helpline & Social Media Cards with balanced spacing */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 order-2 lg:order-1">

            {/* Card 1: Official Support Hotline */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0B3B48] font-outfit">Official Support Hotline</h2>

              <div className="space-y-3">
                <a
                  href="tel:9737891687"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#166B82] transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#166B82] text-white flex items-center justify-center font-bold shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Direct Phone / WhatsApp</span>
                    <div className="text-lg font-extrabold text-[#0B3B48] font-outfit group-hover:text-[#166B82]">
                      +91 97378 91687
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Official Email</span>
                    <div className="text-sm font-extrabold text-[#0B3B48] font-outfit">
                      support@a2z-aaradhya.com
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Working Hours</span>
                    <div className="text-xs font-bold text-slate-800">
                      Mon - Sat: 9:00 AM - 6:00 PM (IST)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Official Social Media & Community Channels */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-4">
              <div>
                <h3 className="text-2xl font-extrabold text-[#0B3B48] font-outfit">Connect on Social</h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Daily marketplace tips &amp; seller updates</p>
              </div>

              <div className="grid grid-cols-2 gap-3">

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/a2z_aaradhya_pvt.ltd?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-2xl border border-pink-100 dark:border-slate-800 bg-gradient-to-br from-pink-50/80 to-white dark:from-[#0E1726] dark:to-[#0A0F1D] hover:border-pink-300 dark:hover:border-pink-500/40 hover:shadow-sm transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white block truncate">Instagram</span>
                    <span className="text-[10px] text-pink-600 dark:text-pink-400 font-bold block truncate">A2Z Aaradhya</span>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/a2zaaradhya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-2xl border border-blue-100 dark:border-slate-800 bg-gradient-to-br from-blue-50/80 to-white dark:from-[#0E1726] dark:to-[#0A0F1D] hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-sm transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                    <Facebook className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white block truncate">Facebook</span>
                    <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold block truncate">A2Z Aaradhya</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/a2z-aaradhya-pvt-ltd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-2xl border border-sky-100 dark:border-slate-800 bg-gradient-to-br from-sky-50/80 to-white dark:from-[#0E1726] dark:to-[#0A0F1D] hover:border-sky-300 dark:hover:border-sky-500/40 hover:shadow-sm transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#0A66C2] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white block truncate">LinkedIn</span>
                    <span className="text-[10px] text-[#0A66C2] dark:text-sky-400 font-bold block truncate">A2Z Aaradhya</span>
                  </div>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@a2zaaradhya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 rounded-2xl border border-red-100 dark:border-slate-800 bg-gradient-to-br from-red-50/80 to-white dark:from-[#0E1726] dark:to-[#0A0F1D] hover:border-red-300 dark:hover:border-red-500/40 hover:shadow-sm transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white block truncate">YouTube</span>
                    <span className="text-[10px] text-red-600 dark:text-red-400 font-bold block truncate">@A2ZAaradhya</span>
                  </div>
                </a>

              </div>

              {/* WhatsApp Community Direct Action Banner */}
              <a
                href="https://wa.me/919737891687?text=Hello%20A2Z%20Aaradhya,%20I%20want%20to%20get%20e-commerce%20growth%20updates!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-[#166B82] hover:from-emerald-700 hover:to-[#0F5265] text-white shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-extrabold font-outfit">WhatsApp Seller Community</div>
                    <div className="text-[10px] text-emerald-100 font-medium">Daily algorithm updates &amp; growth hacks</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-200 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Form (Top on mobile) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6 flex flex-col justify-between order-1 lg:order-2">

            {!submitted ? (
              <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3B48] font-outfit">
                    Schedule Free Account Strategy
                  </h2>
                  <p className="text-xs text-slate-600 font-medium mt-1">
                    Fill out the form below. A senior marketplace manager will analyze your store and contact you within 15 minutes.
                  </p>
                </div>

                {/* Validation Error Message */}
                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-bold animate-in fade-in">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Bot Honeypot */}
                <input
                  type="text"
                  name="user_website_url"
                  value={formData.botTrap}
                  onChange={(e) => setFormData({ ...formData, botTrap: e.target.value })}
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  style={{ display: 'none' }}
                  aria-hidden="true"
                />

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      placeholder="e.g. Vikram Mehta"
                      value={formData.name}
                      onChange={(e) => {
                        setErrorMsg('');
                        setFormData({ ...formData, name: e.target.value });
                      }}
                      className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#166B82]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Phone / WhatsApp Number *</label>
                      <input
                        type="tel"
                        required
                        maxLength={16}
                        placeholder="e.g. 9737891687"
                        value={formData.phone}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, phone: e.target.value });
                        }}
                        className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#166B82]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">City / State *</label>
                      <input
                        type="text"
                        required
                        maxLength={80}
                        placeholder="e.g. Surat / Ahmedabad"
                        value={formData.city}
                        onChange={(e) => {
                          setErrorMsg('');
                          setFormData({ ...formData, city: e.target.value });
                        }}
                        className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#166B82]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Target Marketplace / Service *</label>
                    <select
                      value={formData.marketplace}
                      onChange={(e) => setFormData({ ...formData, marketplace: e.target.value })}
                      className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-bold focus:outline-none focus:border-[#166B82]"
                    >
                      <option value="1. Amazon Account Management">1. Amazon Account Management</option>
                      <option value="2. Myntra Account Management">2. Myntra Account Management</option>
                      <option value="3. Flipkart Account Management">3. Flipkart Account Management</option>
                      <option value="4. Meesho Account Management">4. Meesho Account Management</option>
                      <option value="5. Social Media Management">5. Social Media Management</option>
                      <option value="6. Website Development">6. Website Development</option>
                      <option value="7. Amazon Brand Store">7. Amazon Brand Store</option>
                      <option value="8. New Seller Setup (3 Months Free Offer)">8. New Seller Setup (3 Months Free Offer)</option>
                      <option value="9. Account Reinstatement (Suspension & PoA Recovery)">9. Account Reinstatement (Suspension & PoA Recovery)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Message / Current Seller Challenges</label>
                    <textarea
                      rows={3}
                      maxLength={1000}
                      placeholder="Tell us about your brand, current monthly sales, or any specific account issues..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full py-3 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm font-semibold focus:outline-none focus:border-[#166B82]"
                    />
                  </div>
                </div>

                {/* Mandatory GST Notice Banner */}
                <div className="flex items-start gap-2.5 p-3.5 bg-amber-50/90 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 rounded-xl text-amber-950 dark:text-amber-200 text-xs shadow-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-left">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-extrabold text-amber-950 dark:text-amber-200 text-xs">GST Number Compulsory (अनिवार्य)</span>
                      <span className="bg-amber-200/90 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 text-[10px] px-1.5 py-0.5 rounded font-black uppercase tracking-wide">
                        MANDATORY
                      </span>
                    </div>
                    <p className="text-[11.5px] text-amber-900/95 dark:text-amber-200/90 leading-snug font-medium">
                      Marketplace account management aur seller onboarding ke liye <strong className="text-amber-950 dark:text-amber-100">Active GST Number hona compulsory hai</strong>. GST ke bina koi bhi service provide nahi ki jayegi.
                    </p>
                  </div>
                </div>

                {/* Submit on WhatsApp */}
                <button
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-base rounded-2xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2.5 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  <span>Submit Strategy Request on WhatsApp</span>
                </button>

                <p className="text-[11px] text-slate-500 text-center font-medium">
                  🔒 100% Confidential. ISO Certified Data Security &amp; NDA Protection.
                </p>
              </form>
            ) : (
              <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-300 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 font-outfit">Strategy Request Received!</h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto font-medium">
                  Thank you <strong className="text-[#166B82]">{formData.name}</strong>! Your senior platform manager has been assigned.
                </p>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1.5 font-semibold text-left max-w-sm mx-auto">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone:</span>
                    <span className="text-slate-900">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">City:</span>
                    <span className="text-slate-900">{formData.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Target Marketplace:</span>
                    <span className="text-slate-900">{formData.marketplace}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/919737891687?text=${encodeURIComponent(`Hello A2Z Aaradhya, I just submitted a contact request for ${formData.marketplace}! Name: ${formData.name}, Phone: ${formData.phone}, City: ${formData.city}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-md text-sm transition-all"
                  >
                    <span>Instant WhatsApp Connect</span>
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        city: '',
                        marketplace: 'Amazon',
                        message: '',
                        botTrap: ''
                      });
                    }}
                    className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold rounded-xl text-sm transition-all"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}

