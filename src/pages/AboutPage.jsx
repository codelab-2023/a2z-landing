import React from 'react';
import ProcessTimeline from '../components/ProcessTimeline';
import WhyChooseUs from '../components/WhyChooseUs';
import BrandLogoSlider from '../components/BrandLogoSlider';
import AnimateOnScroll from '../components/AnimateOnScroll';
import SEO from '../components/SEO';
import { Users, Award, ShieldCheck } from 'lucide-react';

export default function AboutPage({ onOpenModal }) {
  return (
    <div>
      <SEO
        title="About A2Z Aaradhya | India's Best E-Commerce Service Provider Company"
        description="Learn about A2Z Aaradhya: ISO-certified and Official Amazon Unnati Gold Partner. 70+ specialists and 7 branches helping 20,000+ GST registered sellers and new brands scale on Amazon, Flipkart, Myntra &amp; Meesho."
        keywords="About A2Z Aaradhya, best ecommerce service provider company, GST seller growth agency, Amazon Unnati Gold Partner, marketplace management company India, e-commerce agency Surat Delhi Ahmedabad Rajkot, ecommerce account manager consultants"
        canonicalPath="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-[#0B1322] dark:to-[#070D18] border-b border-slate-200 dark:border-slate-800 pt-20 sm:pt-24 lg:pt-28 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <AnimateOnScroll animation="fade-down" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#166B82]/10 border border-[#166B82]/20 text-[#166B82] text-xs font-extrabold uppercase tracking-wider">
            <span>Corporate Company Profile</span>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={50} as="h1" className="text-4xl sm:text-5xl font-extrabold text-[#0B3B48] font-outfit">
            About A2Z Aaradhya®
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-up" delay={100} as="p" className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto font-medium">
            India's most trusted e-commerce growth partner with 20K+ Accounts managed, 70+ certified platform managers, and local support across the nation.
          </AnimateOnScroll>
        </div>
      </section>

      <section className="py-5 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimateOnScroll animation="fade-up" delay={0} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#166B82] text-white flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 font-outfit">70+ Specialist Staff</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Category experts in cataloging, SEO copywriting, graphic design, PPC ad strategy, and legal reinstatement.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={100} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B3B48] font-outfit">Amazon Gold Partner</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Official Unnati Gold Partner, SOA Champion Winner, and certified Seller Affiliate SSL-2 agency.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-up" delay={200} className="bg-slate-50 rounded-3xl p-8 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0B3B48] font-outfit">100% Policy Guarantee</h3>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Strict adherence to marketplace TOS to protect your account health, Buy Box, and brand reputation.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <WhyChooseUs onOpenModal={onOpenModal} />
      <BrandLogoSlider />
    </div>
  );
}
