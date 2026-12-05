import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';

const FloatingCTA = lazy(() => import('./components/FloatingCTA'));
const AuditFormModal = lazy(() => import('./components/AuditFormModal'));
const A2ZChatAgent = lazy(() => import('./components/A2ZChatAgent'));
const ThemeOverlay = lazy(() => import('./components/ThemeOverlay'));

// Critical Homepage imported eagerly for instant First Contentful Paint
import HomePage from './pages/HomePage';

// Lazy loaded secondary pages to keep initial bundle tiny and fast
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const AwardsPage = lazy(() => import('./pages/AwardsPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const BranchesPage = lazy(() => import('./pages/BranchesPage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const AdminChatPage = lazy(() => import('./pages/AdminChatPage'));

// 9 Dedicated Individual Service Pages (Code-split for instant FCP)
const AmazonServicePage = lazy(() => import('./pages/services/AmazonServicePage'));
const MyntraServicePage = lazy(() => import('./pages/services/MyntraServicePage'));
const FlipkartServicePage = lazy(() => import('./pages/services/FlipkartServicePage'));
const MeeshoServicePage = lazy(() => import('./pages/services/MeeshoServicePage'));
const SocialMediaServicePage = lazy(() => import('./pages/services/SocialMediaServicePage'));
const WebDevelopmentServicePage = lazy(() => import('./pages/services/WebDevelopmentServicePage'));
const ShopifyDevelopmentPage = lazy(() => import('./pages/services/ShopifyDevelopmentPage'));
const WordPressDevelopmentPage = lazy(() => import('./pages/services/WordPressDevelopmentPage'));
const AmazonBrandStorePage = lazy(() => import('./pages/services/AmazonBrandStorePage'));
const NewSellerSetupPage = lazy(() => import('./pages/services/NewSellerSetupPage'));
const AccountReinstatementPage = lazy(() => import('./pages/services/AccountReinstatementPage'));

// Sleek lightweight loading spinner for fast transitions
function PageLoadingFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 border-3 border-[#166B82]/20 border-t-[#166B82] rounded-full animate-spin" />
        <span className="text-xs font-bold text-slate-400 font-outfit uppercase tracking-wider">A2Z Aaradhya</span>
      </div>
    </div>
  );
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('audit');

  const handleOpenModal = (type = 'audit') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <ThemeProvider>
    <Router>
      <ScrollToTop />
      {/* 🎨 Theme Overlay — renders snowfall / other effects */}
      <Suspense fallback={null}>
        <ThemeOverlay />
      </Suspense>
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#166B82] selection:text-white flex flex-col justify-between">
        
        {/* Header Navigation */}
        <Navbar onOpenModal={handleOpenModal} />

        {/* Multi-Page Routes with Suspense code-splitting */}
        <main className="flex-grow">
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage onOpenModal={handleOpenModal} />} />
              <Route path="/services" element={<ServicesPage onOpenModal={handleOpenModal} />} />

              {/* 9 Dedicated Individual Service Pages */}
              <Route path="/services/amazon-account-management" element={<AmazonServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/amazon" element={<Navigate to="/services/amazon-account-management" replace />} />

              <Route path="/services/myntra-account-management" element={<MyntraServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/myntra" element={<Navigate to="/services/myntra-account-management" replace />} />

              <Route path="/services/flipkart-account-management" element={<FlipkartServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/flipkart" element={<Navigate to="/services/flipkart-account-management" replace />} />

              <Route path="/services/meesho-account-management" element={<MeeshoServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/meesho" element={<Navigate to="/services/meesho-account-management" replace />} />

              <Route path="/services/social-media-management" element={<SocialMediaServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/social-media" element={<Navigate to="/services/social-media-management" replace />} />

              <Route path="/services/website-development" element={<WebDevelopmentServicePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/web-development" element={<Navigate to="/services/website-development" replace />} />
              <Route path="/services/shopify-development" element={<ShopifyDevelopmentPage onOpenModal={handleOpenModal} />} />
              <Route path="/services/wordpress-development" element={<WordPressDevelopmentPage onOpenModal={handleOpenModal} />} />

              <Route path="/services/amazon-brand-store" element={<AmazonBrandStorePage onOpenModal={handleOpenModal} />} />
              <Route path="/services/brand-store" element={<Navigate to="/services/amazon-brand-store" replace />} />

              <Route path="/services/new-seller-setup" element={<NewSellerSetupPage onOpenModal={handleOpenModal} />} />
              <Route path="/services/3months-free" element={<Navigate to="/services/new-seller-setup" replace />} />

              <Route path="/services/account-reinstatement" element={<AccountReinstatementPage onOpenModal={handleOpenModal} />} />
              <Route path="/services/reinstatement" element={<Navigate to="/services/account-reinstatement" replace />} />

              <Route path="/about" element={<AboutPage onOpenModal={handleOpenModal} />} />
              <Route path="/about/team" element={<TeamPage />} />
              <Route path="/about/awards" element={<AwardsPage />} />
              <Route path="/about/gallery" element={<GalleryPage />} />
              <Route path="/branches" element={<BranchesPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/blog" element={<BlogPage onOpenModal={handleOpenModal} />} />
              <Route path="/blog/:slug" element={<BlogPage onOpenModal={handleOpenModal} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/faq" element={<FaqPage onOpenModal={handleOpenModal} />} />
              <Route path="/faqs" element={<Navigate to="/faq" replace />} />
              <Route path="/admin" element={<AdminChatPage />} />

              {/* 404 Catch-All & Legacy redirect */}
              <Route path="/cgi-bin" element={<Navigate to="/" replace />} />
              <Route path="/cgi-bin/*" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        {/* Corporate Footer */}
        <Footer onOpenModal={handleOpenModal} />

        {/* Audit Request Modal */}
        <Suspense fallback={null}>
          {modalOpen && (
            <AuditFormModal
              isOpen={modalOpen}
              onClose={handleCloseModal}
              modalType={modalType}
            />
          )}
        </Suspense>

        {/* Floating Helpline Buttons */}
        <Suspense fallback={null}>
          <FloatingCTA onOpenModal={handleOpenModal} />
        </Suspense>

        {/* Live Support Chat Agent */}
        <Suspense fallback={null}>
          <A2ZChatAgent />
        </Suspense>
      </div>
    </Router>
    </ThemeProvider>
  );
}
