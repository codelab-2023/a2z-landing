import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Star,
  Users,
  Award,
  ChevronDown,
  Phone,
  MessageCircle,
  Sparkles,
  BarChart3,
  Layers,
  Clock,
  Check,
  Zap,
  Globe,
  Target,
  Rocket,
  Database
} from 'lucide-react';

const whyChooseIcons = {
  award: Award,
  clock: Clock,
  trending: TrendingUp,
  shield: ShieldCheck,
  chart: BarChart3,
  sparkles: Sparkles,
  layers: Layers,
  users: Users,
  zap: Zap,
  globe: Globe,
  target: Target,
  rocket: Rocket,
  database: Database,
};
import SEO from './SEO';
import BrandLogoSlider from './BrandLogoSlider';
import ArvianHeroDashboard from './ArvianHeroDashboard';
import PlatformWorkflowVisual from './PlatformWorkflowVisual';
import SocialMediaRoadmap from './SocialMediaRoadmap';
import ShopifyWhyChooseSection from './ShopifyWhyChooseSection';
import ScrollSlideBox from './ScrollSlideBox';
import justdialLogo from '../images/platforms/justdial-logo.webp';

// ── Service-Specific Authentic Platform Themes ──
// Upper 75% is pure white (#FFFFFF), with a soft subtle platform-colored horizon glow at the bottom
const serviceThemes = {
  'amazon-account-management': {
    primary: '#FF9900', // Amazon Warm Amber
    primaryDark: '#E88B00',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBorder: 'border-amber-500/30 dark:border-amber-500/40',
    heroBg: 'bg-white dark:bg-[#0B1017]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FFFDF8 86%, #FFF4E3 100%)',
    heroGradientDark: 'linear-gradient(180deg, #070B11 0%, #0B1017 60%, #070B11 100%)',
    bottomGlowRgba: 'rgba(255, 153, 0, 0.32)',
    badgeBg: 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-500/40',
    buttonGrad: 'from-[#131921] to-[#232F3E] text-white hover:from-[#232F3E] hover:to-[#0D1219] font-black shadow-lg',
    buttonAccent: 'from-[#FF9900] via-[#FF8800] to-[#E67A00] text-slate-950 font-black',
    cardHoverBorder: 'hover:border-amber-400 dark:hover:border-amber-400/60',
    statGlow: 'text-amber-600 dark:text-amber-400',
    pillBg: 'bg-amber-100/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#FF9900] to-[#E67A00] text-slate-950 font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#131921] via-[#1F2A38] to-[#0E141C] border border-amber-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#131921] via-[#232F3E] to-[#131921] border border-amber-500/30',
  },
  'flipkart-account-management': {
    primary: '#2874F0', // Flipkart Electric Blue
    primaryDark: '#1254C2',
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBorder: 'border-blue-500/30 dark:border-blue-500/40',
    heroBg: 'bg-white dark:bg-[#070F24]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F8FBFF 86%, #E3EFFF 100%)',
    heroGradientDark: 'linear-gradient(180deg, #050B17 0%, #070F24 60%, #050B17 100%)',
    bottomGlowRgba: 'rgba(40, 116, 240, 0.32)',
    badgeBg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-900 dark:text-blue-300 border-blue-300 dark:border-blue-500/40',
    buttonGrad: 'from-[#0A1633] to-[#12285E] text-white hover:from-[#12285E] hover:to-[#0A1633] font-bold shadow-lg',
    buttonAccent: 'from-[#2874F0] via-[#1D65DC] to-[#1254C2] text-white font-extrabold',
    cardHoverBorder: 'hover:border-blue-400 dark:hover:border-blue-400/60',
    statGlow: 'text-blue-600 dark:text-blue-400',
    pillBg: 'bg-blue-100/80 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 border border-blue-300 dark:border-blue-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#2874F0] to-[#1254C2] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#0A1633] via-[#12285E] to-[#070F24] border border-blue-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#0A1633] via-[#1C5CC7] to-[#0A1633] border border-blue-500/30',
  },
  'myntra-account-management': {
    primary: '#FF3F6C', // Myntra Sunset Rose
    primaryDark: '#E02D58',
    accentText: 'text-rose-600 dark:text-rose-400',
    accentBorder: 'border-rose-500/30 dark:border-rose-500/40',
    heroBg: 'bg-white dark:bg-[#17050D]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FFF9FA 86%, #FFE6EC 100%)',
    heroGradientDark: 'linear-gradient(180deg, #0D0408 0%, #17050D 60%, #0D0408 100%)',
    bottomGlowRgba: 'rgba(255, 63, 108, 0.32)',
    badgeBg: 'bg-rose-100 dark:bg-rose-500/20 text-rose-900 dark:text-rose-300 border-rose-300 dark:border-rose-500/40',
    buttonGrad: 'from-[#250814] to-[#4A1028] text-white hover:from-[#4A1028] hover:to-[#250814] font-bold shadow-lg',
    buttonAccent: 'from-[#FF3F6C] via-[#FF527B] to-[#F16522] text-white font-extrabold',
    cardHoverBorder: 'hover:border-rose-400 dark:hover:border-rose-400/60',
    statGlow: 'text-rose-600 dark:text-rose-400',
    pillBg: 'bg-rose-100/80 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-300 dark:border-rose-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#FF3F6C] to-[#F16522] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#250814] via-[#4A1028] to-[#17050D] border border-rose-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#250814] via-[#52102C] to-[#250814] border border-rose-500/30',
  },
  'meesho-account-management': {
    primary: '#9F2089', // Meesho Signature Magenta
    primaryDark: '#80146C',
    accentText: 'text-fuchsia-600 dark:text-fuchsia-400',
    accentBorder: 'border-fuchsia-500/30 dark:border-fuchsia-500/40',
    heroBg: 'bg-white dark:bg-[#150412]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FCF8FB 86%, #FBE5F6 100%)',
    heroGradientDark: 'linear-gradient(180deg, #0C030B 0%, #150412 60%, #0C030B 100%)',
    bottomGlowRgba: 'rgba(159, 32, 137, 0.32)',
    badgeBg: 'bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-900 dark:text-fuchsia-300 border-fuchsia-300 dark:border-fuchsia-500/40',
    buttonGrad: 'from-[#24061F] to-[#480E3F] text-white hover:from-[#480E3F] hover:to-[#24061F] font-bold shadow-lg',
    buttonAccent: 'from-[#9F2089] via-[#BD2DA5] to-[#80146C] text-white font-extrabold',
    cardHoverBorder: 'hover:border-fuchsia-400 dark:hover:border-fuchsia-400/60',
    statGlow: 'text-fuchsia-600 dark:text-fuchsia-400',
    pillBg: 'bg-fuchsia-100/80 dark:bg-fuchsia-950/50 text-fuchsia-900 dark:text-fuchsia-200 border border-fuchsia-300 dark:border-fuchsia-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#9F2089] to-[#80146C] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#24061F] via-[#480E3F] to-[#150412] border border-fuchsia-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#24061F] via-[#5C104F] to-[#24061F] border border-fuchsia-500/30',
  },
  'social-media-management': {
    primary: '#833AB4',
    primaryDark: '#6D2B99',
    accentText: 'text-purple-600 dark:text-purple-400',
    accentBorder: 'border-purple-500/30 dark:border-purple-500/40',
    heroBg: 'bg-white dark:bg-[#12061C]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FAF8FD 86%, #F3E8FF 100%)',
    heroGradientDark: 'linear-gradient(180deg, #0A0311 0%, #12061C 60%, #0A0311 100%)',
    bottomGlowRgba: 'rgba(131, 58, 180, 0.32)',
    badgeBg: 'bg-purple-100 dark:bg-purple-500/20 text-purple-900 dark:text-purple-300 border-purple-300 dark:border-purple-500/40',
    buttonGrad: 'from-[#1F0E2E] to-[#381654] text-white hover:from-[#381654] hover:to-[#1F0E2E] font-bold shadow-lg',
    buttonAccent: 'from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white font-extrabold',
    cardHoverBorder: 'hover:border-purple-400 dark:hover:border-purple-400/60',
    statGlow: 'text-purple-600 dark:text-purple-400',
    pillBg: 'bg-purple-100/80 dark:bg-purple-950/50 text-purple-900 dark:text-purple-200 border border-purple-300 dark:border-purple-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#1F0E2E] via-[#381654] to-[#12061C] border border-purple-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#1F0E2E] via-[#481A66] to-[#1F0E2E] border border-purple-500/30',
  },
  'website-development': {
    primary: '#007BFF',
    primaryDark: '#0056B3',
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBorder: 'border-blue-500/30 dark:border-blue-500/40',
    heroBg: 'bg-white dark:bg-[#070A14]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F5F9FF 86%, #E8F2FF 100%)',
    heroGradientDark: 'linear-gradient(180deg, #05070F 0%, #070A14 60%, #05070F 100%)',
    bottomGlowRgba: 'rgba(0, 123, 255, 0.28)',
    badgeBg: 'bg-blue-100 dark:bg-blue-500/20 text-blue-900 dark:text-blue-300 border-blue-300 dark:border-blue-500/40',
    buttonGrad: 'from-[#0B1120] to-[#162447] text-white hover:from-[#162447] hover:to-[#0B1120] font-bold shadow-lg',
    buttonAccent: 'from-[#007BFF] via-[#0069D9] to-[#0056B3] text-white font-extrabold',
    cardHoverBorder: 'hover:border-blue-400 dark:hover:border-blue-400/60',
    statGlow: 'text-blue-600 dark:text-blue-400',
    pillBg: 'bg-blue-100/80 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 border border-blue-300 dark:border-blue-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#007BFF] to-[#0056B3] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#0B1120] via-[#162447] to-[#070A14] border border-blue-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#0B1120] via-[#1E293B] to-[#0B1120] border border-blue-500/30',
  },
  'shopify-development': {
    primary: '#008060',
    primaryDark: '#004C3F',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBorder: 'border-emerald-500/30 dark:border-emerald-500/40',
    heroBg: 'bg-white dark:bg-[#04120D]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F4FBF8 86%, #E3F7EE 100%)',
    heroGradientDark: 'linear-gradient(180deg, #020A07 0%, #04120D 60%, #020A07 100%)',
    bottomGlowRgba: 'rgba(0, 128, 96, 0.28)',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40',
    buttonGrad: 'from-[#004C3F] to-[#008060] text-white hover:from-[#003B31] hover:to-[#006E52] font-bold shadow-lg',
    buttonAccent: 'from-[#008060] via-[#00A47C] to-[#004C3F] text-white font-extrabold',
    cardHoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-400/60',
    statGlow: 'text-emerald-600 dark:text-emerald-400',
    pillBg: 'bg-emerald-100/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#008060] to-[#004C3F] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#031F18] via-[#06382B] to-[#02120E] border border-emerald-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#031F18] via-[#004C3F] to-[#031F18] border border-emerald-500/30',
  },
  'wordpress-development': {
    primary: '#7F54B3',
    primaryDark: '#5E3591',
    accentText: 'text-purple-600 dark:text-purple-400',
    accentBorder: 'border-purple-500/30 dark:border-purple-500/40',
    heroBg: 'bg-white dark:bg-[#0D0716]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F8F3FF 86%, #EFE5FF 100%)',
    heroGradientDark: 'linear-gradient(180deg, #090511 0%, #0D0716 60%, #090511 100%)',
    bottomGlowRgba: 'rgba(127, 84, 179, 0.30)',
    badgeBg: 'bg-purple-100 dark:bg-purple-500/20 text-purple-900 dark:text-purple-300 border-purple-300 dark:border-purple-500/40',
    buttonGrad: 'from-[#7F54B3] to-[#6B3FA0] text-white hover:from-[#8E63C2] hover:to-[#5E3591] font-bold shadow-lg',
    buttonAccent: 'from-[#9333EA] via-[#7F54B3] to-[#5E3591] text-white font-extrabold',
    cardHoverBorder: 'hover:border-purple-400 dark:hover:border-purple-400/60',
    statGlow: 'text-purple-600 dark:text-purple-400',
    pillBg: 'bg-purple-100/80 dark:bg-purple-950/50 text-purple-900 dark:text-purple-200 border border-purple-300 dark:border-purple-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#9333EA] to-[#5E3591] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#130B20] via-[#261647] to-[#0B0714] border border-purple-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#130B20] via-[#261B3B] to-[#130B20] border border-purple-500/30',
  },
  'amazon-brand-store': {
    primary: '#D97706',
    primaryDark: '#B45309',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBorder: 'border-amber-500/30 dark:border-amber-500/40',
    heroBg: 'bg-white dark:bg-[#120D04]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FFFDF7 86%, #FEF3C7 100%)',
    heroGradientDark: 'linear-gradient(180deg, #0A0803 0%, #120D04 60%, #0A0803 100%)',
    bottomGlowRgba: 'rgba(217, 119, 6, 0.32)',
    badgeBg: 'bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-500/40',
    buttonGrad: 'from-[#1C1407] to-[#33250D] text-white hover:from-[#33250D] hover:to-[#1C1407] font-bold shadow-lg',
    buttonAccent: 'from-[#F59E0B] via-[#D97706] to-[#B45309] text-white font-extrabold',
    cardHoverBorder: 'hover:border-amber-400 dark:hover:border-amber-400/60',
    statGlow: 'text-amber-600 dark:text-amber-400',
    pillBg: 'bg-amber-100/80 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#F59E0B] to-[#B45309] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#1C1407] via-[#33250D] to-[#120D04] border border-amber-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#1C1407] via-[#452E0E] to-[#1C1407] border border-amber-500/30',
  },
  'new-seller-setup': {
    primary: '#059669',
    primaryDark: '#047857',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBorder: 'border-emerald-500/30 dark:border-emerald-500/40',
    heroBg: 'bg-white dark:bg-[#03130C]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F7FCF9 86%, #ECFDF5 100%)',
    heroGradientDark: 'linear-gradient(180deg, #020B07 0%, #03130C 60%, #020B07 100%)',
    bottomGlowRgba: 'rgba(5, 150, 105, 0.32)',
    badgeBg: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-900 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40',
    buttonGrad: 'from-[#051C12] to-[#0E3D29] text-white hover:from-[#0E3D29] hover:to-[#051C12] font-bold shadow-lg',
    buttonAccent: 'from-[#059669] via-[#10B981] to-[#047857] text-white font-extrabold',
    cardHoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-400/60',
    statGlow: 'text-emerald-600 dark:text-emerald-400',
    pillBg: 'bg-emerald-100/80 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#059669] to-[#047857] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#051C12] via-[#0E3D29] to-[#03130C] border border-emerald-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#051C12] via-[#0D402B] to-[#051C12] border border-emerald-500/30',
  },
  'account-reinstatement': {
    primary: '#DC2626',
    primaryDark: '#991B1B',
    accentText: 'text-red-600 dark:text-red-400',
    accentBorder: 'border-red-500/30 dark:border-red-500/40',
    heroBg: 'bg-white dark:bg-[#150606]',
    heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #FFF9F9 86%, #FEE2E2 100%)',
    heroGradientDark: 'linear-gradient(180deg, #0C0404 0%, #150606 60%, #0C0404 100%)',
    bottomGlowRgba: 'rgba(220, 38, 38, 0.32)',
    badgeBg: 'bg-red-100 dark:bg-red-500/20 text-red-900 dark:text-red-300 border-red-300 dark:border-red-500/40',
    buttonGrad: 'from-[#200A0A] to-[#3D1414] text-white hover:from-[#3D1414] hover:to-[#200A0A] font-bold shadow-lg',
    buttonAccent: 'from-[#DC2626] via-[#B91C1C] to-[#991B1B] text-white font-extrabold',
    cardHoverBorder: 'hover:border-red-400 dark:hover:border-red-400/60',
    statGlow: 'text-red-600 dark:text-red-400',
    pillBg: 'bg-red-100/80 dark:bg-red-950/50 text-red-900 dark:text-red-200 border border-red-200 dark:border-red-800/60',
    stepNumberBg: 'bg-gradient-to-br from-[#DC2626] to-[#991B1B] text-white font-black',
    caseStudyBg: 'bg-gradient-to-br from-[#200A0A] via-[#3D1414] to-[#150606] border border-red-500/30',
    bottomCtaBg: 'bg-gradient-to-r from-[#200A0A] via-[#4D1515] to-[#200A0A] border border-red-500/30',
  },
};

const defaultTheme = {
  primary: '#166B82',
  primaryDark: '#0F5265',
  accentText: 'text-[#166B82] dark:text-cyan-400',
  accentBorder: 'border-cyan-500/30 dark:border-cyan-500/40',
  heroBg: 'bg-white dark:bg-[#02050A]',
  heroGradientLight: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 72%, #F6FBFC 86%, #E0F2FE 100%)',
  heroGradientDark: 'linear-gradient(180deg, #02050A 0%, #05161F 60%, #02050A 100%)',
  bottomGlowRgba: 'rgba(22, 107, 130, 0.32)',
  badgeBg: 'bg-cyan-100 dark:bg-cyan-500/15 text-[#0F5265] dark:text-cyan-300 border-cyan-200 dark:border-cyan-500/30',
  buttonGrad: 'from-[#07242D] to-[#0B3B48] text-white font-bold',
  buttonAccent: 'from-[#166B82] to-[#0F5265] text-white font-bold shadow-[#166B82]/25',
  cardHoverBorder: 'hover:border-[#166B82]/40',
  statGlow: 'text-[#166B82] dark:text-cyan-400',
  pillBg: 'bg-cyan-100/80 dark:bg-cyan-950/40 text-cyan-900 dark:text-cyan-200 border border-cyan-200 dark:border-cyan-800/60',
  stepNumberBg: 'bg-[#166B82] text-white',
  caseStudyBg: 'bg-gradient-to-br from-[#0B3B48] via-[#082832] to-[#041419]',
  bottomCtaBg: 'bg-gradient-to-r from-[#166B82] via-[#0F5265] to-[#0B3B48]',
};

export default function ServicePageTemplate({ data, onOpenModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  if (!data) return null;

  const theme = serviceThemes[data.slug] || defaultTheme;

  return (
    <div className="selection:bg-[#166B82] selection:text-white">
      {/* ── 1. SEO & Breadcrumbs Schema ── */}
      <SEO
        title={data.seoTitle || `${data.title} | Top Rated Agency in India | A2Z Aaradhya`}
        description={data.seoDescription || data.subtitle}
        keywords={data.seoKeywords || `${data.platform}, ${data.title}, ecommerce account management, A2Z Aaradhya`}
        canonicalPath={`/services/${data.slug}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: data.title, path: `/services/${data.slug}` },
        ]}
        faqs={data.faqs}
      />

      {/* ── 2. HERO SECTION (Exact Arvian Minimal Pure White Architecture) ── */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-8 sm:pb-10 lg:pb-12 bg-white dark:bg-[#070F24] transition-colors duration-500">

        {/* Platform Theme Ambient Gradient Background (Light Mode: 100% Crisp White on top 72%, soft platform glow at bottom) */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 dark:hidden"
          style={{ background: theme.heroGradientLight }}
        />

        {/* Platform Theme Ambient Gradient Background (Dark Mode) */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500 hidden dark:block"
          style={{ background: theme.heroGradientDark }}
        />

        {/* Bottom Horizon Glow Bar (Soft warm platform-colored glow at horizon, exact Arvian screenshot) */}
        <div
          className="dark:hidden absolute bottom-0 left-0 right-0 h-28 sm:h-40 pointer-events-none transition-opacity duration-500"
          style={{
            background: `linear-gradient(to top, ${theme.bottomGlowRgba || 'rgba(255, 153, 0, 0.32)'} 0%, rgba(255, 255, 255, 0) 100%)`,
          }}
        />

        {/* Dark Mode Bottom Horizon Glow Bar (Rich subtle platform-colored depth at bottom) */}
        <div
          className="hidden dark:block absolute bottom-0 left-0 right-0 h-28 sm:h-44 pointer-events-none transition-opacity duration-500 opacity-50"
          style={{
            background: `linear-gradient(to top, ${theme.bottomGlowRgba || 'rgba(255, 153, 0, 0.32)'} 0%, transparent 100%)`,
          }}
        />

        {/* Soft Ambient Radial Glow behind Visual */}
        <div
          className="absolute bottom-4 right-10 w-[300px] sm:w-[450px] h-[200px] sm:h-[300px] rounded-full blur-[110px] pointer-events-none opacity-25 dark:opacity-30"
          style={{ backgroundColor: theme.primary }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">

            {/* Left Column: Heading, Subtitle, Review Badges & Book Now (Exact Compact Arvian Structure) */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-left">

              {/* Dynamic Platform-Specific Heading */}
              {data.heroHeadline?.accentLine1 ? (
                <div className="space-y-3">
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.55rem] xl:text-[2.85rem] font-extrabold tracking-tight leading-[1.15] font-heading hero-headline max-w-2xl [text-wrap:unset]">
                    <span className={`block ${theme.accentText}`}>
                      {data.heroHeadline.accentLine1}
                    </span>
                    <span className="block">
                      <span className={theme.accentText}>{data.heroHeadline.accentLine2}</span>{' '}
                      <span className="text-slate-900 dark:text-white">{data.heroHeadline.plainSuffix}</span>
                    </span>
                  </h1>

                  {data.heroSubheading && (
                    <h2 className="text-lg sm:text-xl lg:text-[1.4rem] font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-snug">
                      {data.heroSubheading}
                    </h2>
                  )}

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed font-normal max-w-2xl">
                    {data.subtitle}
                  </p>

                  {data.heroPillars && data.heroPillars.length > 0 && (
                    <div className="pt-2 pb-1 grid grid-cols-3 divide-x divide-slate-300 dark:divide-slate-700 max-w-xl">
                      {data.heroPillars.map((pillar, idx) => (
                        <div key={idx} className={idx === 0 ? 'pr-4' : 'px-4 sm:px-5'}>
                          <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                            {pillar.title}
                          </div>
                          <div className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 font-medium mt-0.5 leading-snug">
                            {pillar.subtitle}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <h1 className="text-2xl sm:text-3xl lg:text-[2.2rem] xl:text-[2.45rem] font-black tracking-tight text-slate-900 dark:text-white leading-[1.2] sm:leading-[1.22] font-heading hero-headline max-w-2xl [text-wrap:unset]">
                    {data.heroHeadline?.line1 ? (
                      <>
                        <span className="block">{data.heroHeadline.line1}</span>
                        {data.heroHeadline.line2 && <span className="block">{data.heroHeadline.line2}</span>}
                        {data.heroHeadline.line3 && <span className="block">{data.heroHeadline.line3}</span>}
                      </>
                    ) : (
                      <span>{data.heroHeadline?.full || data.title}</span>
                    )}
                  </h1>

                  {/* Short, crisp minimal Subtitle in Italic (Exact Arvian format) */}
                  <p className="text-slate-600 dark:text-slate-300 italic text-sm sm:text-base leading-relaxed font-normal max-w-xl">
                    {data.subtitle}
                  </p>
                </>
              )}

              {/* ── Review Badges Row: Google | Justdial | AmbitionBox (Minimal & Clean) ── */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-700 dark:text-slate-300">

                {/* Google Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 shadow-xs">
                  <span className="font-extrabold text-[#4285F4]">G<span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span></span>
                  <div className="flex text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">4.9</span>
                </div>

                {/* Justdial Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 shadow-xs">
                  <img
                    src={justdialLogo}
                    alt="Justdial"
                    className="h-3.5 w-auto object-contain"
                    draggable={false}
                  />
                  <div className="flex text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">4.8</span>
                </div>

                {/* AmbitionBox Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 shadow-xs">
                  <span className="font-extrabold text-[#1B5E20] dark:text-emerald-400">AmbitionBox</span>
                  <div className="flex text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                  </div>
                  <span className="font-black text-slate-900 dark:text-white">4.9</span>
                </div>

              </div>

              {/* ── CTA Action Row ── */}
              <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenModal && onOpenModal(data.slug)}
                  className={`w-full sm:w-auto whitespace-nowrap px-5 sm:px-6 py-3 text-white font-extrabold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer text-xs sm:text-sm uppercase tracking-wide hover:-translate-y-0.5 ${data.heroHeadline?.accentLine1
                    ? `bg-gradient-to-r ${theme.buttonAccent}`
                    : 'bg-slate-900 hover:bg-slate-800 dark:bg-[#166B82] dark:hover:bg-[#197B96]'
                    }`}
                >
                  <span>{data.heroCtaText || 'Book Now'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1.5 transition-transform" />
                </button>

                <a
                  href={`https://wa.me/919737891687?text=Hello%20A2Z%20Aaradhya,%20I%20am%20interested%20in%20your%20${encodeURIComponent(data.title)}%20services.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto whitespace-nowrap px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Expert</span>
                </a>

                <a
                  href="tel:9737891687"
                  className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2 py-2.5"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+91 97378 91687</span>
                </a>
              </div>

            </div>

            {/* Right Column: Visual 1 (Arvian Frameless 3D Slide Carousel) */}
            <div className="lg:col-span-5 relative">
              <ArvianHeroDashboard data={data} theme={theme} />
            </div>

          </div>
        </div>
      </section>

      {/* ── 3. CLIENT BRAND LOGOS MARQUEE ── */}
      <BrandLogoSlider />

      {/* ── 4. WHAT IS THIS SERVICE? (Overview + Full-Screen Scroll-Expand Results) ── */}
      <section className="py-8 sm:py-14 bg-white dark:bg-[#070D18] overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left: Overview heading & description */}
            <div className="lg:col-span-7 space-y-4">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${theme.badgeBg}`}>
                Overview & Strategic Impact
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl lg:text-4xl">
                {data.overview.heading}
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {data.overview.description}
              </p>
            </div>

            {/* Right: Key highlights & SLA commitment */}
            <div className="lg:col-span-5 space-y-5 lg:pt-8">
              <div className="space-y-2.5">
                {data.overview.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                    <Check className={`w-4 h-4 ${theme.accentText} shrink-0 mt-0.5`} />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              {/* SLA Guarantee Callout Card */}
              <div className={`p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border ${theme.accentBorder} space-y-2`}>
                <div className="flex items-center gap-2.5">
                  <Award className={`w-5 h-5 ${theme.accentText}`} />
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">A2Z Guaranteed SLA Commitment</h4>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Dedicated certified lead specialist, daily Buy Box & PPC monitoring, weekly sprint reporting, and transparent metric tracking.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Full-Width Scroll-Driven Expanding Results Showcase */}
        {data.slug === 'social-media-management' ? (
          <div className="mt-10 sm:mt-14 px-2 sm:px-4">
            <SocialMediaRoadmap />
          </div>
        ) : data.slug === 'shopify-development' ? (
          <div className="mt-10 sm:mt-14 px-2 sm:px-4">
            <ShopifyWhyChooseSection />
          </div>
        ) : data.slug !== 'wordpress-development' && (
          <div className="mt-10 sm:mt-14 px-2 sm:px-4">
            <PlatformWorkflowVisual data={data} theme={theme} scrollExpand={true} />
          </div>
        )}
      </section>

      {/* ── 5. CORE DELIVERABLES GRID (6 Detailed Cards) ── */}
      <section className="py-8 sm:py-16 bg-slate-50 dark:bg-[#050914] overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${theme.badgeBg}`}>
              Everything Included
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl lg:text-4xl">
              Comprehensive Service Deliverables
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-base">
              From daily cataloging and algorithmic rank optimization to high-ROAS advertising campaigns — here is exactly what our specialized team executes for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.deliverables.map((item, index) => (
              <ScrollSlideBox
                key={index}
                direction={index % 3 === 0 ? 'left' : index % 3 === 2 ? 'right' : 'none'}
                distance={380}
                className="h-full"
              >
                <div className={`p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0B1322] border border-slate-200 dark:border-slate-800 shadow-sm ${theme.cardHoverBorder} hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between group`}>
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md ${theme.pillBg}`}>
                        {item.badge}
                      </span>
                      <span className="text-xs font-black text-slate-400 dark:text-slate-600">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className={`text-lg font-extrabold text-slate-900 dark:text-white group-hover:${theme.accentText} transition-colors`}>
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className={`pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center text-xs font-bold ${theme.accentText} gap-1.5`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Included in Monthly Management</span>
                  </div>
                </div>
              </ScrollSlideBox>
            ))}
          </div>

        </div>
      </section>

      {/* ── 8. WHY CHOOSE US (Unique Per Service, 3+2 Centered Grid) ── */}
      <section className="py-10 sm:py-16 bg-white dark:bg-[#070D18] overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="section-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white">
              {data.whyChoose?.heading || `Why Choose Us for ${data.platform}?`}
            </h2>
            {data.whyChoose?.subtitle && (
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
                {data.whyChoose.subtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {(data.whyChoose?.items || [
              { icon: 'award', title: 'Official Partner Status', desc: 'Direct escalation privileges with marketplace merchant relations teams for fast resolution.' },
              { icon: 'clock', title: 'Time Efficiency', desc: 'We handle daily operations, cataloging, and reporting so you can focus on core manufacturing.' },
              { icon: 'trending', title: 'Increase in Sales Performance', desc: 'Strategic advertising and SEO optimization designed to maximize revenue and profitability.' },
              { icon: 'shield', title: 'Active Issue Resolution', desc: 'Proactive account health defense and swift ticket escalation to prevent business disruption.' },
              { icon: 'database', title: 'Data-Operated Strategies', desc: 'Advanced analytics and competitor tracking to keep your brand ahead of market trends.' },
            ]).map((item, idx) => {
              const IconComp = whyChooseIcons[item.icon] || Award;
              const styleVariant = data.whyChoose?.cardStyle || 'classic';
              const cardClasses =
                styleVariant === 'soft-tint'
                  ? 'bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-lg'
                  : styleVariant === 'top-accent'
                    ? 'bg-white dark:bg-[#0B1322] border border-slate-200 dark:border-slate-800 border-t-4 rounded-2xl shadow-sm hover:shadow-lg'
                    : 'bg-white dark:bg-[#0B1322] border border-slate-800/80 dark:border-slate-700 rounded-xl shadow-sm hover:shadow-md';

              return (
                <ScrollSlideBox
                  key={idx}
                  direction={idx === 1 ? 'none' : idx === 0 || idx === 3 ? 'left' : 'right'}
                  distance={380}
                  className={`w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] p-6 sm:p-7 text-center space-y-3 transition-shadow duration-300 hover:-translate-y-1 ${cardClasses} ${theme.cardHoverBorder}`}
                  style={styleVariant === 'top-accent' ? { borderTopColor: theme.primary } : undefined}
                >
                  <div className="flex justify-center">
                    <IconComp
                      className={`w-10 h-10 stroke-[1.5] ${styleVariant === 'classic'
                        ? 'text-slate-800 dark:text-slate-100'
                        : theme.accentText
                        }`}
                    />
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </ScrollSlideBox>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 9. FREQUENTLY ASKED QUESTIONS ── */}
      <section className="py-8 sm:py-16 bg-slate-50 dark:bg-[#050914]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

          <div className="text-center space-y-3">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${theme.badgeBg}`}>
              Got Questions?
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl lg:text-4xl">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {data.faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1322] overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between font-bold text-left text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                  >
                    <span>{faq.q || faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? `rotate-180 ${theme.accentText}` : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {faq.a || faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 10. HIGH-CONVERTING BOTTOM CTA ── */}
      <section className="py-6 sm:py-12 bg-white dark:bg-[#070D18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`p-8 sm:p-14 rounded-3xl ${theme.bottomCtaBg} text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left`}>
            <div className="space-y-3 max-w-2xl">
              <span className={`text-xs uppercase font-extrabold tracking-wider ${theme.statGlow}`}>
                Ready to Dominate {data.platform}?
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
                Get Your Free Growth Audit Today
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                Our certified platform specialists will analyze your competitor gaps, identify wasted ad spend, and deliver an actionable revenue roadmap.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                onClick={() => onOpenModal && onOpenModal(data.slug)}
                className={`w-full sm:w-auto px-8 py-4 bg-white text-slate-950 hover:bg-slate-100 font-black rounded-2xl shadow-xl transition-all cursor-pointer text-sm`}
              >
                Claim Free Audit
              </button>
              <a
                href={`https://wa.me/919737891687?text=Hi%20A2Z%20Aaradhya,%20I%20want%20to%20audit%20my%20${encodeURIComponent(data.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl shadow-xl transition-all text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
