import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Sparkles,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Moon,
  Sun,
  Store,
  ShieldCheck,
  Share2,
  TrendingUp,
  Globe,
  ShoppingBag,
  Layers,
  Rocket,
  PhoneCall
} from 'lucide-react';
import { AmazonIcon, FlipkartIcon, MeeshoIcon, MyntraIcon } from './PlatformLogos';
import { useTheme } from '../contexts/ThemeContext';

const LogoSvg = '/logo/a2z-aaradhya-logo.svg';

export default function Navbar({ onOpenModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const aboutMenuTimer = useRef(null);
  const servicesMenuTimer = useRef(null);
  const location = useLocation();
  const { darkMode, toggleDarkMode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on page navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileAboutOpen(false);
    setMobileServicesOpen(false);
    setServicesMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      if (aboutMenuTimer.current) clearTimeout(aboutMenuTimer.current);
      if (servicesMenuTimer.current) clearTimeout(servicesMenuTimer.current);
    };
  }, []);

  const openAboutMenu = () => {
    if (aboutMenuTimer.current) clearTimeout(aboutMenuTimer.current);
    setAboutMenuOpen(true);
  };

  const closeAboutMenu = () => {
    if (aboutMenuTimer.current) clearTimeout(aboutMenuTimer.current);
    aboutMenuTimer.current = setTimeout(() => {
      setAboutMenuOpen(false);
    }, 150);
  };

  const openServicesMenu = () => {
    if (servicesMenuTimer.current) clearTimeout(servicesMenuTimer.current);
    setServicesMenuOpen(true);
  };

  const closeServicesMenu = () => {
    if (servicesMenuTimer.current) clearTimeout(servicesMenuTimer.current);
    servicesMenuTimer.current = setTimeout(() => {
      setServicesMenuOpen(false);
    }, 180);
  };

  const isActive = (path) => {
    if (path === '/about') {
      return location.pathname === '/about' || location.pathname.startsWith('/about/');
    }
    if (path === '/services') {
      return location.pathname === '/services' || location.pathname.startsWith('/services/');
    }
    return location.pathname === path;
  };

  const aboutMenuItems = [
    { label: 'About Us', path: '/about' },
    { label: 'Team', path: '/about/team' },
    { label: 'Awards', path: '/about/awards' },
    { label: 'Gallery', path: '/about/gallery' },
  ];

  // ─── 4-Column Mega-Menu Structure (Modeled like Arvian with A2Z Excellence) ───
  const servicesMegaMenu = [
    {
      category: 'MARKETPLACE MANAGEMENT',
      color: 'text-rose-600 dark:text-rose-400',
      tagColor: 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300',
      items: [
        {
          name: 'Amazon Account Management',
          path: '/services/amazon-account-management',
          Icon: AmazonIcon,
          desc: 'Unnati Gold Partner • FBA & ACoS PPC',
          badge: 'Gold Partner'
        },
        {
          name: 'Flipkart Account Management',
          path: '/services/flipkart-account-management',
          Icon: FlipkartIcon,
          desc: 'F-Assured Growth • PLA Ads & BBD Spike',
          badge: 'F-Assured'
        },
        {
          name: 'Myntra Account Management',
          path: '/services/myntra-account-management',
          Icon: MyntraIcon,
          desc: 'PPMP Portal • Fashion Lookbook Catalog',
          badge: 'Fashion'
        },
        {
          name: 'Meesho Account Management',
          path: '/services/meesho-account-management',
          Icon: MeeshoIcon,
          desc: '0% Commission • Tier 2/3 Bulk Volume',
          badge: 'High Volume'
        },
      ]
    },
    {
      category: 'BRAND ASSETS & COMPLIANCE',
      color: 'text-cyan-700 dark:text-cyan-400',
      tagColor: 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300',
      items: [
        {
          name: 'Amazon Brand Store & A+ Content',
          path: '/services/amazon-brand-store',
          Icon: Store,
          desc: 'Multi-Page Flagship Storefront & EBC',
          badge: '+28% Conv.'
        },
        {
          name: 'Account Reinstatement & POA',
          path: '/services/account-reinstatement',
          Icon: ShieldCheck,
          desc: 'Section 3, ODR & Policy Suspension Recovery',
          badge: '94% Success'
        },
        {
          name: 'New Seller Setup & Onboarding',
          path: '/services/new-seller-setup',
          Icon: Rocket,
          desc: 'GTIN Exemptions, Brand Approval & Launch',
          badge: '3 Mo. Free'
        },
      ]
    },
    {
      category: 'DIGITAL MARKETING & ADS',
      color: 'text-purple-600 dark:text-purple-400',
      tagColor: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300',
      items: [
        {
          name: 'Social Media Management',
          path: '/services/social-media-management',
          Icon: Share2,
          desc: 'Monthly Content Calendar & Brand Growth',
          badge: 'Viral Reach'
        },
        {
          name: 'Meta Ads (Facebook & Instagram)',
          path: '/services/social-media-management#meta-ads',
          Icon: TrendingUp,
          desc: 'High-ROAS E-Commerce Performance Funnels',
          badge: '5x+ ROAS'
        },
        {
          name: 'Viral Reels & Video Production',
          path: '/services/social-media-management#reels',
          Icon: Sparkles,
          desc: 'Scripting, 4K Filming & Trending Audio',
          badge: 'Creative'
        },
      ]
    },
    {
      category: 'WEB DEVELOPMENT',
      color: 'text-blue-600 dark:text-blue-400',
      tagColor: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
      items: [
        {
          name: 'Custom Website Development',
          path: '/services/website-development',
          Icon: Globe,
          desc: '100% Mobile Responsive • Sub-2s Speed',
          badge: 'Fast & Secure'
        },
        {
          name: 'Shopify Store Development',
          path: '/services/shopify-development',
          Icon: ShoppingBag,
          desc: 'Liquid Theme Design & 1-Page Checkout',
          badge: 'Shopify'
        },
        {
          name: 'WooCommerce & WordPress',
          path: '/services/wordpress-development',
          Icon: Layers,
          desc: 'Custom E-Commerce Portals & Gateways',
          badge: 'WordPress'
        },
      ]
    }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'glass-nav-light shadow-lg shadow-slate-900/5' : 'bg-white/95 dark:bg-[#0A0F1D]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-16 sm:h-20 flex items-center justify-between">

        {/* Official Brand Logo */}
        <Link to="/" className="flex items-center group">
          <div className="relative flex items-center">
            <img
              src={LogoSvg}
              alt="A2Z Aaradhya Official Logo"
              width="200"
              height="64"
              loading="eager"
              decoding="async"
              fetchpriority="high"
              className="h-11 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link
            to="/"
            className={`text-base font-extrabold transition-colors ${isActive('/') ? 'text-[#166B82] dark:text-cyan-400' : 'text-slate-700 dark:text-slate-200 hover:text-[#166B82] dark:hover:text-cyan-400'
              }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={openServicesMenu}
            onMouseLeave={closeServicesMenu}
          >
            <button
              type="button"
              onClick={() => setServicesMenuOpen((prev) => !prev)}
              className={`text-base font-extrabold transition-colors flex items-center gap-1.5 py-2 cursor-pointer ${isActive('/services') ? 'text-[#166B82] dark:text-cyan-400' : 'text-slate-700 dark:text-slate-200 hover:text-[#166B82] dark:hover:text-cyan-400'
                }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${servicesMenuOpen ? 'rotate-180 text-[#166B82] dark:text-cyan-400' : 'text-slate-400'}`}
              />
            </button>

            {/* Arvian-Style Mega Menu Dropdown */}
            {servicesMenuOpen && (
              <>
                {/* Backdrop dim overlay so content behind never interferes */}
                <div
                  className="fixed inset-0 top-16 sm:top-20 bg-slate-950/70 backdrop-blur-[2px] z-[90] animate-in fade-in duration-150"
                  onClick={() => setServicesMenuOpen(false)}
                  aria-hidden="true"
                />

                <div
                  className="fixed left-1/2 -translate-x-1/2 top-16 sm:top-20 w-[96vw] max-w-6xl rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.5)] p-6 sm:p-7 z-[100] bg-white dark:bg-[#070D18] animate-in fade-in slide-in-from-top-2 duration-200"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={closeServicesMenu}
                >
                  {/* 4 Column Services Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
                    {servicesMegaMenu.map((column, colIdx) => (
                      <div key={colIdx} className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-3.5 bg-gradient-to-b from-[#166B82] to-cyan-500 rounded-full" />
                          <h4 className={`text-[11px] font-black tracking-wider uppercase ${column.color}`}>
                            {column.category}
                          </h4>
                        </div>

                        <div className="space-y-1.5">
                          {column.items.map((item, itemIdx) => {
                            const IconComp = item.Icon;
                            return (
                              <Link
                                key={itemIdx}
                                to={item.path}
                                onClick={() => setServicesMenuOpen(false)}
                                className="group flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all duration-150 cursor-pointer"
                              >
                                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-[#166B82]/10 dark:group-hover:bg-cyan-500/20 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                                  {IconComp && (
                                    <IconComp className="w-7 h-7 text-slate-700 dark:text-slate-300 group-hover:text-[#166B82] dark:group-hover:text-cyan-400 transition-colors" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#166B82] dark:group-hover:text-cyan-400 transition-colors">
                                      {item.name}
                                    </span>
                                    {item.badge && (
                                      <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-md bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/40">
                                        {item.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                    {item.desc}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Bar: Quick CTAs & Direct Contact */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4 flex-wrap">
                      <Link
                        to="/services"
                        onClick={() => setServicesMenuOpen(false)}
                        className="font-bold text-[#166B82] dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>Explore All 9 Services Overview</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
                      <button
                        type="button"
                        onClick={() => { setServicesMenuOpen(false); onOpenModal('3months'); }}
                        className="inline-flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-400 hover:text-amber-800 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Special: Claim 3 Months Free Management</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <a
                        href="tel:+919737891687"
                        className="font-semibold text-slate-600 dark:text-slate-300 hover:text-[#166B82] dark:hover:text-cyan-400 flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Talk to Expert: <strong>+91 97378 91687</strong></span>
                      </a>
                      <button
                        type="button"
                        onClick={() => { setServicesMenuOpen(false); onOpenModal('audit'); }}
                        className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#166B82] to-[#0F5265] text-white font-extrabold hover:shadow-md transition-all text-xs cursor-pointer"
                      >
                        Book Free Audit
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={openAboutMenu}
            onMouseLeave={closeAboutMenu}
          >
            <button
              type="button"
              onClick={() => setAboutMenuOpen((prev) => !prev)}
              className={`text-base font-extrabold transition-colors flex items-center gap-2 ${isActive('/about') ? 'text-[#166B82]' : 'text-slate-700 hover:text-[#166B82]'
                }`}
            >
              <span>About Us</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform duration-200 ${aboutMenuOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
              </svg>
            </button>

            {aboutMenuOpen && (
              <div
                className="absolute left-0 top-full mt-3 w-56 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#0A0F1D]/95 shadow-[0_18px_45px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.5)] backdrop-blur-sm p-2 z-50"
                onMouseEnter={openAboutMenu}
                onMouseLeave={closeAboutMenu}
              >
                {aboutMenuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setAboutMenuOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${isActive(item.path)
                      ? 'bg-[#166B82]/10 dark:bg-cyan-500/20 text-[#166B82] dark:text-cyan-300 font-bold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-[#166B82] dark:hover:text-white'
                      }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/branches"
            className={`text-base font-extrabold transition-colors ${isActive('/branches') ? 'text-[#166B82]' : 'text-slate-700 hover:text-[#166B82]'
              }`}
          >
            Branches
          </Link>

          <Link
            to="/careers"
            className={`text-base font-extrabold transition-colors ${isActive('/careers') ? 'text-[#166B82]' : 'text-slate-700 hover:text-[#166B82]'
              }`}
          >
            Careers
          </Link>

          <Link
            to="/blog"
            className={`text-base font-extrabold transition-colors ${location.pathname.startsWith('/blog') ? 'text-[#166B82]' : 'text-slate-700 hover:text-[#166B82]'
              }`}
          >
            Blog
          </Link>

          <Link
            to="/contact"
            className={`text-base font-extrabold transition-colors ${isActive('/contact') ? 'text-[#166B82]' : 'text-slate-700 hover:text-[#166B82]'
              }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Action CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* 🌙 Dark / Light Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => onOpenModal('3months')}
            className="px-5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-sm transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
            <span>3 Months Free</span>
          </button>

          <button
            onClick={() => onOpenModal('audit')}
            className="bg-gradient-to-r from-[#166B82] to-[#0F5265] hover:from-[#0F5265] hover:to-[#0B3B48] text-white font-extrabold text-sm px-6 py-2 rounded-xl shadow-md shadow-[#166B82]/25 hover:shadow-lg transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>Get Account Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          {/* 🌙 Dark mode toggle for mobile */}
          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={() => onOpenModal('audit')}
            className="text-xs font-extrabold bg-[#166B82] text-white px-3 py-1.5 rounded-lg shadow-sm"
          >
            Audit
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 sm:top-20 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Drawer (Drops down full-width below navbar) */}
      {mobileMenuOpen && (
        <div className="relative z-50 lg:hidden w-full bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-2xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-bold text-sm ${isActive('/') ? 'bg-[#166B82]/10 text-[#166B82]' : 'text-slate-800'}`}
            >
              Home Page
            </Link>

            {/* Mobile Services Accordion */}
            <div className="space-y-1">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg font-bold text-sm bg-slate-50 dark:bg-slate-800/50">
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex-1 font-bold ${isActive('/services') ? 'text-[#166B82] dark:text-cyan-400' : 'text-slate-800 dark:text-white'}`}
                >
                  All 9 Services Overview
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="p-1 text-slate-500 dark:text-slate-400 hover:text-[#166B82] cursor-pointer"
                  aria-label="Toggle services list"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#166B82]' : ''}`} />
                </button>
              </div>

              {mobileServicesOpen && (
                <div className="ml-2 pl-3 border-l-2 border-[#166B82]/30 space-y-1.5 py-1.5 max-h-72 overflow-y-auto">
                  {servicesMegaMenu.map((group, gIdx) => (
                    <div key={gIdx} className="pt-1">
                      <span className="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-wider block px-2 mb-1">
                        {group.category}
                      </span>
                      {group.items.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <span className="truncate">{item.name}</span>
                          {item.badge && (
                            <span className="text-[9px] font-bold px-1 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/50">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile About Accordion with Arrow toggle */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-bold text-sm transition-all ${isActive('/about')
                  ? 'bg-[#166B82]/10 text-[#166B82]'
                  : 'text-slate-800 hover:bg-slate-50'
                  }`}
                aria-expanded={mobileAboutOpen}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${mobileAboutOpen ? 'rotate-180 text-[#166B82]' : ''
                    }`}
                />
              </button>

              {mobileAboutOpen && (
                <div className="ml-3 pl-3 border-l-2 border-[#166B82]/20 space-y-1 py-1 animate-in slide-in-from-top-1 duration-150">
                  {aboutMenuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${isActive(item.path)
                        ? 'bg-[#166B82]/15 dark:bg-cyan-500/20 text-[#166B82] dark:text-cyan-300 font-bold'
                        : 'text-slate-700 dark:text-slate-300 hover:text-[#166B82] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/branches"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-bold text-sm ${isActive('/branches') ? 'bg-[#166B82]/10 text-[#166B82]' : 'text-slate-800'}`}
            >
              Our Branches
            </Link>

            <Link
              to="/careers"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-bold text-sm ${isActive('/careers') ? 'bg-[#166B82]/10 text-[#166B82]' : 'text-slate-800'}`}
            >
              Careers
            </Link>

            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-bold text-sm ${location.pathname.startsWith('/blog') ? 'bg-[#166B82]/10 text-[#166B82]' : 'text-slate-800'}`}
            >
              Growth Blog
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded-lg font-bold text-sm ${isActive('/contact') ? 'bg-[#166B82]/10 text-[#166B82]' : 'text-slate-800'}`}
            >
              Contact Us & Offices
            </Link>
          </nav>

          <div className="pt-2">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenModal('audit'); }}
              className="w-full py-3 bg-[#166B82] text-white font-extrabold rounded-xl text-center shadow-md text-sm"
            >
              Book Free Account Audit
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
