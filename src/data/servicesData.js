// ── Data Configuration for All 9 Dedicated Service Pages ────────────────────
// Detailed platform metrics, deliverables, case studies, processes & FAQs
import dashboardImg from '../images/dashboard/ecommerce-growth-dashboard.webp';
import flipkartDashboardImg from '../images/flipkart/flipkart-seller-hub-3d.webp';
import meeshoDashboardImg from '../images/meesho/meesho-supplier-panel-3d.webp';
import myntraDashboardImg from '../images/myntra/myntra-fashion-sale-showcase.webp';
import brandStoreDashboardImg from '../images/amazon-brand-store/amazon-brand-store-1.webp';
import newSellerDashboardImg from '../images/new-seller-setup/new-seller-setup-1.webp';
import reinstatementDashboardImg from '../images/account-reinstatement/account-reinstatement-1.webp';
import socialMediaDashboardImg from '../images/social-media/social-media-2.webp';
import webDevDashboardImg from '../images/web-development/web-development-1.webp';
import shopifyDashboardImg from '../images/web-development/shopify-development-1.webp';
import wooDashboardImg from '../images/web-development/woocommerce-development-1.webp';
import amazonPartnerLogo from '../images/platforms/amazon-official-partner-logo.webp';
import flipkartPartnerLogo from '../images/platforms/flipkart-growth-specialist-logo.webp';
import myntraPartnerLogo from '../images/platforms/myntra-official-partner-logo.webp';
import meeshoPartnerLogo from '../images/platforms/meesho-high-volume-partner-logo.webp';

export const servicesData = {
  'amazon-account-management': {
    slug: 'amazon-account-management',
    heroHeadline: {
      line1: 'Amazon Account Management',
      line2: 'Services – Maximize Your Seller',
      line3: 'Success'
    },
    badge: 'Official Amazon Unnati Gold Partner',
    partnerLogo: amazonPartnerLogo,
    platform: 'Amazon India & Global',
    title: 'Amazon Account Management Services',
    subtitle: "Maximize Amazon success with A2Z's expert Amazon account management services. Optimize listings, PPC, inventory, and more to boost sales and ensure long-term growth.",
    heroStat: '+185%',
    heroStatLabel: 'Average 90-Day Revenue Surge',
    rating: '4.9/5 (3,500+ Verified Sellers)',
    dashboardImage: dashboardImg,
    highlights: [
      'Dedicated Certified Account Manager',
      'Daily Order Tracking & Buy Box Defense',
      'ACoS-Optimized PPC Sponsored Ads',
      'FBA Inventory & Restock Planning',
    ],
    overview: {
      heading: 'What Are Amazon Account Management Services?',
      description: 'Amazon Account Management is an end-to-end strategic and operational growth service designed for manufacturers, D2C brands, and retail sellers. From setting up Seller Central, cataloging with A+ content, keyword SEO indexing, and running high-ROAS PPC advertising campaigns to managing daily orders, FBA inbound shipments, and maintaining healthy account performance metrics — A2Z Aaradhya handles every single aspect of your Amazon store so you can focus entirely on manufacturing and inventory.',
      points: [
        'Complete Seller Central daily operations & case log management',
        'Advanced Amazon SEO with backend search terms & browse node indexing',
        'High-converting A+ Content (EBC) & Multi-Page Brand Store design',
        'FBA inbound shipment creation, barcode labeling & stock optimization',
      ]
    },
    deliverables: [
      {
        title: 'Listing Optimization & Amazon SEO',
        desc: 'Keyword-indexed titles, conversion-engineered bullet points, search terms, and image compliance that maximize organic search ranking.',
        badge: 'Visibility'
      },
      {
        title: 'Amazon PPC & Sponsored Ads Management',
        desc: 'Structured campaigns across Sponsored Products, Sponsored Brands, and Display. Aggressive negative keyword harvesting and target ACoS bidding.',
        badge: 'High ROAS'
      },
      {
        title: 'FBA Inventory & Inbound Logistics',
        desc: 'Avoid costly stockouts and long-term storage fees. Accurate sales velocity forecasting, shipment creation, and warehouse replenishment alerts.',
        badge: 'Fulfillment'
      },
      {
        title: 'Buy Box Monitoring & Price Strategy',
        desc: 'Real-time monitoring against unauthorized hijackers, algorithmic pricing rules to win the Buy Box, and brand gating support.',
        badge: 'Profit Defense'
      },
      {
        title: 'Brand Store & A+ Content Design',
        desc: 'Immersive multi-page Brand Stores and modular A+ Content (EBC) that build buyer trust and increase conversion rates by up to 28%.',
        badge: 'Conversions'
      },
      {
        title: 'Account Health & Policy Defense',
        desc: 'Strict monitoring of Order Defect Rate (ODR), Late Shipment Rate (LSR), and customer voice metrics to protect against account suspensions.',
        badge: '100% Compliant'
      },
    ],
    caseStudy: {
      brandCategory: 'Home & Kitchen Essentials Brand',
      timeline: '90 Days with A2Z Aaradhya',
      initialMonthlySales: '₹2.8 Lakhs / Month',
      scaledMonthlySales: '₹18.4 Lakhs / Month',
      acosReduction: 'Reduced from 42% to 14.8%',
      roasIncrease: '4.8x Return on Ad Spend',
      story: 'By restructuring non-performing auto campaigns into targeted exact-match single-keyword ad groups, redesigning A+ content modules, and moving fast-moving SKUs into Amazon FBA, this seller achieved a 6.5x sales lift within one business quarter.'
    },
    process: [
      { step: '01', title: 'Deep Account & Competitor Audit', desc: 'We inspect your current listings, ACoS, Buy Box loss, and review competitor gaps.' },
      { step: '02', title: 'Listing & SEO Overhaul', desc: 'Complete revamp of product titles, bullet points, backend keywords, and high-res infographics.' },
      { step: '03', title: 'PPC Restructuring & Bidding', desc: 'Eliminate wasted ad spend, harvest high-converting search queries, and scale top ASINs.' },
      { step: '04', title: 'FBA Scale & Weekly Reviews', desc: 'Daily operational management, restock notifications, and weekly transparent KPI reports.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Amazon Account Manager?',
      subtitle: 'For higher Amazon rankings, it is important to choose the right Amazon account management services. Having the right account manager is the key to success for an e-commerce business. Here is why sellers trust A2Z Aaradhya:',
      cardStyle: 'classic',
      items: [
        { icon: 'award', title: 'Special Expertise', desc: 'Our experienced Amazon Account Managers specialize in Amazon Seller Central, combining deep platform knowledge with data-driven strategies to optimize your account.' },
        { icon: 'clock', title: 'Time Efficiency', desc: 'By handling the daily complexities of Seller Central, FBA shipments, and cataloging, we save your time so you can focus on manufacturing and inventory.' },
        { icon: 'trending', title: 'Increase in Sales Performance', desc: 'Through strategic keyword SEO and targeted Sponsored Ads, we boost organic visibility, Buy Box share, and overall profitability.' },
        { icon: 'shield', title: 'Active Issue Resolution', desc: 'Our Unnati Gold Partner communication channels facilitate resolving account health, listing suppression, and buyer claim issues without business disruption.' },
        { icon: 'database', title: 'Data-Operated Strategies', desc: 'We use advanced search-term analytics and competitor tracking to inform bidding decisions and keep your brand ahead of market trends.' },
      ]
    },
    faqs: [
      { q: 'How does A2Z Aaradhya help increase my Amazon sales?', a: 'As an official Amazon Unnati Gold Partner, our team optimizes your entire conversion funnel: organic keyword ranking (Amazon SEO), high-converting A+ Content, competitive pricing to win the Buy Box, and AI-driven PPC advertising that brings targeted buyer traffic with low ACoS.' },
      { q: 'Do you manage FBA shipments and inventory?', a: 'Yes. We guide you through FBA barcode generation, packaging requirements, inbound shipment booking, and inventory replenishment forecasting to prevent stockouts and avoid excess storage fees.' },
      { q: 'Can you help if my Amazon account is suspended?', a: 'Yes. We have dedicated reinstatement specialists who analyze the suspension notice, draft a customized Plan of Action (POA), and work through Seller Support to get your selling privileges restored.' },
      { q: 'What is the 3 Months Free Management offer?', a: 'For new sellers launching on Amazon through A2Z Aaradhya, we provide 3 months of comprehensive account management services free of agency fees so you gain traction before paying retainers.' },
    ]
  },

  'myntra-account-management': {
    slug: 'myntra-account-management',
    seoTitle: 'Best Myntra Account Management & Seller Onboarding Agency in India | A2Z Aaradhya',
    seoDescription: 'Scale your fashion brand on Myntra with A2Z Aaradhya. Expert Myntra seller onboarding, brand approval, PPMP / M-Direct setup, fashion catalog QC, PLA Ads & EORS growth across India.',
    seoKeywords: 'myntra account management, myntra seller onboarding agency, how to sell on myntra, myntra brand approval agency, myntra ppmp m-direct setup, myntra pla ads agency surat india, fashion marketplace management india, A2Z Aaradhya',
    heroHeadline: {
      line1: 'Myntra Brand Management',
      line2: 'Services – Scale Your Fashion',
      line3: 'Label With Expert'
    },
    badge: 'Curated Fashion Growth Specialist',
    partnerLogo: myntraPartnerLogo,
    platform: 'Myntra Marketplace',
    title: 'Myntra Account Management Services',
    subtitle: "Scale your fashion brand on Myntra with A2Z's expert services. PPMP onboarding, curated lookbook cataloging, visibility ads, & mega EORS sales growth.",
    heroStat: '2.8x',
    heroStatLabel: 'Average Fashion Category GMV Growth',
    rating: '4.9/5 (1,200+ Fashion Brands)',
    dashboardImage: myntraDashboardImg,
    highlights: [
      'Official Brand Approval & PPMP Onboarding',
      'Curated Fashion Cataloging & Lookbook Guidelines',
      'Myntra Campaign & Big Fashion Festival Spikes',
      'M-Direct / JIT Order Fulfillment Management',
    ],
    overview: {
      heading: 'Why Specialized Myntra Account Management Matters',
      description: 'Myntra is India’s premier destination for fashion, beauty, and lifestyle. Unlike open marketplaces, Myntra maintains strict brand gating, rigorous aesthetic lookbook photography standards, and specific fulfillment models like JIT (Just-In-Time) and PPMP (Partner Portal Marketplace). A2Z Aaradhya bridges this gap by managing brand approvals, size-chart structuring, promotional participation in End of Reason Sale (EORS), and daily operational fulfillment.',
      points: [
        'Brand brand-registry approvals and onboarding verification',
        'High-fashion cataloging matching Myntra’s premium aesthetic standards',
        'Participation in Myntra EORS, BFF, and seasonal fashion campaigns',
        'Return rate (RTO) reduction strategies through accurate size specs',
      ]
    },
    deliverables: [
      {
        title: 'Brand Gating & Category Approval',
        desc: 'Complete documentation, trademark verification, and brand authority submission to get approved on Myntra’s curated marketplace.',
        badge: 'Onboarding'
      },
      {
        title: 'Curated Cataloging & Size Structuring',
        desc: 'Strict adherence to Myntra’s image pixel, model shoot, and fabric composition guidelines with standardized Indian size charts.',
        badge: 'Cataloging'
      },
      {
        title: 'End of Reason Sale (EORS) Strategy',
        desc: 'Inventory allocation, aggressive pricing tiers, and promotional discount setup during Myntra’s multi-million order spike events.',
        badge: 'Mega Events'
      },
      {
        title: 'Myntra Ads (PLA & Visibility Banners)',
        desc: 'Sponsored search ads, brand days, and category banner optimization that place your collection in front of high-intent fashion shoppers.',
        badge: 'Traffic'
      },
      {
        title: 'JIT & PPMP Order Operations',
        desc: 'Daily order processing, dispatch SLA compliance, manifest generation, and inventory sync across Surat/India warehouses.',
        badge: 'Operations'
      },
      {
        title: 'RTO & Return Rate Reduction',
        desc: 'Detailed analysis of return reasons, customer feedback, and fitment corrections to protect your gross profit margins.',
        badge: 'Margin Defense'
      },
    ],
    caseStudy: {
      brandCategory: 'Women’s Ethnic Wear & Kurti Brand (Surat)',
      timeline: '120 Days on Myntra',
      initialMonthlySales: '₹1.5 Lakhs / Month',
      scaledMonthlySales: '₹22.7 Lakhs / Month',
      acosReduction: 'Return rate reduced by 8.4%',
      roasIncrease: '5.2x Campaign ROI',
      story: 'By optimizing size chart fitment descriptions, shooting compliant lifestyle model imagery, and securing prime slots during EORS, this Surat manufacturer scaled to over 250 orders daily on Myntra.'
    },
    process: [
      { step: '01', title: 'Brand Verification', desc: 'Verify trademark, brand registration, and submit documents for Myntra PPMP portal approval.' },
      { step: '02', title: 'Lookbook & Cataloging', desc: 'Create professional model listings, fabric details, and upload via Myntra bulk templates.' },
      { step: '03', title: 'Logistics & Warehouse Sync', desc: 'Configure JIT / omni-channel dispatch, label printers, and packaging compliance.' },
      { step: '04', title: 'EORS & Daily Scaling', desc: 'Drive promotional campaigns, sponsored search placements, and monitor daily metrics.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Myntra Brand Growth Partner?',
      subtitle: 'Scaling a fashion label on Myntra demands curated lookbooks, strict PPMP compliance, and smart seasonal inventory planning. Here is what sets our fashion specialists apart:',
      cardStyle: 'top-accent',
      items: [
        { icon: 'sparkles', title: 'Curated Fashion Expertise', desc: 'Our Myntra team understands high-fashion lookbook guidelines, model shoot standards, and category-specific merchandising.' },
        { icon: 'layers', title: 'Faster PPMP & Brand Approvals', desc: 'We handle trademark verification, brand gating documentation, and portal onboarding so your label goes live faster.' },
        { icon: 'trending', title: 'EORS & BFF Mega-Sale Scaling', desc: 'Strategic pricing locks, inventory allocation, and visibility banners to maximize order spikes during End of Reason Sale.' },
        { icon: 'target', title: 'RTO & Return Reduction', desc: 'Standardized Indian size charts and accurate fabric specs reduce sizing-related returns and protect your margins.' },
        { icon: 'clock', title: 'Seamless JIT & Dispatch SLA', desc: 'Daily order manifest tracking and warehouse sync keep your Myntra seller scorecard consistently high.' },
      ]
    },
    faqs: [
      { q: 'What are the requirements to sell on Myntra?', a: 'You need a registered business (GST & PAN), a registered Trademark or brand authorization letter, and high-quality product images complying with Myntra model photography guidelines.' },
      { q: 'How does A2Z Aaradhya reduce return rates on Myntra?', a: 'Our catalog team standardizes accurate Indian measurements, adds detailed fabric descriptions, and includes fit recommendations, which significantly lowers sizing-related customer returns.' },
      { q: 'Can you help with Myntra JIT / PPMP fulfillment?', a: 'Yes. We manage your daily dispatch schedule, packaging compliance, courier coordination, and stock updates so your seller scorecard stays high.' },
    ]
  },

  'flipkart-account-management': {
    slug: 'flipkart-account-management',
    heroHeadline: {
      line1: 'Flipkart Seller Account',
      line2: 'Management Services – Boost',
      line3: 'F-Assured Orders & Sales'
    },
    badge: 'Flipkart Official Growth Specialist',
    partnerLogo: flipkartPartnerLogo,
    platform: 'Flipkart Seller Hub',
    title: 'Flipkart Account Management Services',
    subtitle: "Scale your Flipkart seller business with A2Z's certified growth specialists. Unlock F-Assured, optimize PLA ads, elevate seller tier, & multiply festive revenue.",
    heroStat: '3.2x',
    heroStatLabel: 'Average Festive Season Sales Spike',
    rating: '4.9/5 (2,800+ Flipkart Sellers)',
    dashboardImage: flipkartDashboardImg,
    highlights: [
      'Flipkart Assured (F-Assured) Badge Acceleration',
      'Bronze to Gold Seller Tier Upgradation',
      'Product Listing Ads (PLA) & Smart ROI Bidding',
      'Big Billion Days (BBD) Inventory & Event Execution',
    ],
    overview: {
      heading: 'Maximize Revenue on India’s Largest Marketplace Ecosystem',
      description: 'Flipkart commands over 50% of India’s festive e-commerce market. To win on Flipkart, sellers must navigate Flipkart Seller Hub metrics, PLA advertising auctions, Smart Fulfillment, and qualify for the coveted F-Assured badge. A2Z Aaradhya provides 360° Flipkart account management to elevate your seller tier, optimize listings, and drive non-stop wholesale and retail sales.',
      points: [
        'End-to-end management of Flipkart Seller Hub portal & daily orders',
        'PLA ads campaign creation, negative keyword targeting, and CPC bidding',
        'F-Assured compliance for 2x higher search visibility and customer trust',
        'Big Billion Days & festive promotion enrollment with pricing locks',
      ]
    },
    deliverables: [
      {
        title: 'Flipkart Assured (F-Assured) Onboarding',
        desc: 'Meet strict quality benchmarks, packaging standards, and fast dispatch SLAs to unlock the F-Assured badge for your top listings.',
        badge: 'Trust Badge'
      },
      {
        title: 'PLA & PCA Advertising Management',
        desc: 'High-ROI Product Listing Ads and Product Contextual Ads that position your products at the top of category browse pages.',
        badge: 'Paid Traffic'
      },
      {
        title: 'Seller Tier Elevation (Gold Tier)',
        desc: 'Improve your cancellation rate, SLA breaches, and customer ratings to elevate your tier from Bronze/Silver to Gold with lower commission fees.',
        badge: 'Fee Savings'
      },
      {
        title: 'Big Billion Days (BBD) Strategy',
        desc: 'Exclusive discount event planning, deal-of-the-day submissions, and volume buffer management for high-velocity festive sales.',
        badge: 'Spike Sales'
      },
      {
        title: 'Cataloging & Rich Snippet SEO',
        desc: 'Optimize attributes, search tags, specifications, and comparison charts to capture maximum organic search traffic on Flipkart app.',
        badge: 'Organic Rank'
      },
      {
        title: 'Payment & Return Reconciliation',
        desc: 'Track marketplace remittances, deduct TDS/TCS correctly, and file claims for courier-damaged or wrong return items.',
        badge: 'Fund Recovery'
      },
    ],
    caseStudy: {
      brandCategory: 'Consumer Electronics & Accessories Seller',
      timeline: 'Flipkart Big Billion Days Campaign',
      initialMonthlySales: '₹4.2 Lakhs / Month',
      scaledMonthlySales: '₹31.5 Lakhs / Month',
      acosReduction: 'ROAS increased to 6.1x',
      roasIncrease: 'Gold Tier Achieved in 60 Days',
      story: 'By qualifying 18 key SKUs for F-Assured, restructuring PLA keyword bids, and locking aggressive lightning deals during Big Billion Days, this seller generated ₹31+ Lakhs with healthy profit margins.'
    },
    process: [
      { step: '01', title: 'Tier & SLA Health Audit', desc: 'Identify SLA breach risks, returns, and optimize dispatch cut-off timings.' },
      { step: '02', title: 'F-Assured Preparation', desc: 'Streamline warehouse processes and packaging to earn the F-Assured quality mark.' },
      { step: '03', title: 'PLA Campaign Optimization', desc: 'Target high-intent search terms, prune wasted ad spend, and boost ROI.' },
      { step: '04', title: 'Daily Fulfillment & Reviews', desc: 'Handle order processing, review collection, and SPF claim reconciliations.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Flipkart Growth Specialist?',
      subtitle: 'Winning on Flipkart requires F-Assured readiness, Gold Tier SLA discipline, and high-ROAS PLA bidding. Here is why thousands of Flipkart sellers partner with us:',
      cardStyle: 'soft-tint',
      items: [
        { icon: 'award', title: 'F-Assured Badge Acceleration', desc: 'We structure your packaging, dispatch cut-offs, and Smart Fulfillment metrics to qualify and retain the Flipkart Assured badge.' },
        { icon: 'trending', title: 'Bronze to Gold Tier Upgrade', desc: 'Strict cancellation and breach control elevates your seller tier to Gold, reducing marketplace commission fees.' },
        { icon: 'chart', title: 'High-ROAS PLA & PCA Ads', desc: 'Precision keyword targeting and negative keyword pruning ensure your Flipkart ad spend converts into profitable orders.' },
        { icon: 'shield', title: '100% SPF Claim Recovery', desc: 'We file timely Seller Protection Fund claims with video proof for damaged or wrong returns so you never lose capital.' },
        { icon: 'zap', title: 'Big Billion Days Readiness', desc: 'Proactive stock forecasting, deal submissions, and flash-sale pricing strategies built for festive volume spikes.' },
      ]
    },
    faqs: [
      { q: 'How do I get the Flipkart Assured (F-Assured) badge?', a: 'F-Assured requires maintaining strict dispatch metrics (under 0.5% cancellation, low dispatch breach), quality packaging, and using Flipkart Fulfillment or Smart Fulfillment. A2Z Aaradhya structures your operations to qualify and maintain the badge.' },
      { q: 'Can you handle SPF (Seller Protection Fund) claims on Flipkart?', a: 'Yes. If a customer returns a damaged, used, or different product, our team captures video evidence, files SPF claims within the SLA window, and recovers your reimbursement.' },
      { q: 'Do you manage Flipkart PLA advertising campaigns?', a: 'Yes. We build custom PLA campaigns, set optimal CPC bids, and manage promotional budgets for maximum conversion with minimal wasted spend.' },
    ]
  },

  'meesho-account-management': {
    slug: 'meesho-account-management',
    heroHeadline: {
      line1: 'Meesho Seller Account',
      line2: 'Management Services – Boost',
      line3: 'Sale With Expert'
    },
    badge: 'High-Volume Scaling Partner',
    partnerLogo: meeshoPartnerLogo,
    platform: 'Meesho Supplier Panel',
    title: 'Meesho Account Management Services',
    subtitle: "Boost your Meesho seller account with A2Z's expert services. Optimize listings, manage inventory, run ads, & increase sales. Call now to know more!",
    heroStat: '10K+',
    heroStatLabel: 'Monthly Orders Scaled per Client',
    rating: '4.9/5 (4,000+ Meesho Suppliers)',
    dashboardImage: meeshoDashboardImg,
    highlights: [
      'Bulk Catalog Uploads & Smart Tagging',
      'Meesho Price Recommendation Engine Mastery',
      'RTO & Return Reduction Protocols',
      'Zero Penalty & Fast Payment Reconciliation',
    ],
    overview: {
      heading: 'Dominate India’s Fastest Growing Mass-Market Platform',
      description: 'Meesho offers zero commission to sellers, unlocking unmatched wholesale and retail order volumes from Tier-2, Tier-3, and Tier-4 towns across India. However, winning on Meesho requires deep understanding of price elasticity, bulk cataloging, regional demand cycles, and strict RTO management. A2Z Aaradhya manages over 4,000 Meesho supplier accounts, ensuring your listings win top visibility and consistent 500+ daily orders.',
      points: [
        'High-velocity catalog uploads across fashion, lifestyle, and home goods',
        'Strategic use of Meesho Price Recommendation tool for algorithmic rank',
        'Daily dispatch management with low cancellation penalty risk',
        'RTO reduction strategies and courier dispute tracking',
      ]
    },
    deliverables: [
      {
        title: 'Bulk Cataloging & Variation Grouping',
        desc: 'Upload hundreds of SKUs rapidly with optimized descriptions, variation combos, and high-CTR primary thumbnails.',
        badge: 'Mass Catalog'
      },
      {
        title: 'Price Recommendation Optimization',
        desc: 'Leverage Meesho’s algorithmic price recommendations to trigger high-volume exposure without sacrificing profit margins.',
        badge: 'Top Ranking'
      },
      {
        title: 'Meesho Ads & Keyword Boost',
        desc: 'Laser-focused ad campaigns on Meesho’s in-app banners and search feeds to capture top page placements for new catalogs.',
        badge: 'Instant Traffic'
      },
      {
        title: 'RTO & Return Rate Defense',
        desc: 'Analyze return reasons, blacklist high-RTO pincodes, and ensure tamper-proof packaging to protect your bottom line.',
        badge: 'Loss Prevention'
      },
      {
        title: 'Daily Dispatch & Order SLA',
        desc: 'Fast manifest generation, handover verification with courier partners (Shadowfax, Delhivery, XpressBees), and zero late dispatch penalties.',
        badge: 'SLA Zero Error'
      },
      {
        title: 'Payment Reconciliation & Deductions',
        desc: 'Track weekly payouts, courier freight charges, and dispute unfair deductions through Meesho supplier support tickets.',
        badge: 'Accurate Payouts'
      },
    ],
    caseStudy: {
      brandCategory: 'Apparel & Dress Material Manufacturer (Surat)',
      timeline: '60 Days Scale on Meesho',
      initialMonthlySales: '40 Orders / Day',
      scaledMonthlySales: '680+ Orders / Day',
      acosReduction: 'Zero Commission Maximized',
      roasIncrease: 'Monthly Turnover: ₹38 Lakhs',
      story: 'By grouping 60+ fabric variations, pricing with Meesho Smart Price benchmarks, and running weekend ad bursts, this Surat textile seller achieved 680+ shipments daily with an active customer rating of 4.3★.'
    },
    process: [
      { step: '01', title: 'Catalog Ingestion', desc: 'Bulk upload products with attractive lifestyle photos and accurate variation details.' },
      { step: '02', title: 'Pricing & Visibility Setup', desc: 'Align prices with Meesho recommendations to unlock maximum algorithmic placement.' },
      { step: '03', title: 'Ad Scaling & Spikes', desc: 'Run budget-friendly keyword ads to kickstart order velocity on fresh catalogs.' },
      { step: '04', title: 'Daily Order Fulfillment', desc: 'Fast processing, label printing, courier handover, and RTO tracking.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Meesho Scaling Partner?',
      subtitle: 'Succeeding on Meesho’s 0% commission marketplace requires smart price positioning, bulk cataloging, and tight RTO control. Here is how we scale suppliers to 500+ daily orders:',
      cardStyle: 'top-accent',
      items: [
        { icon: 'layers', title: 'High-Velocity Bulk Cataloging', desc: 'Rapid SKU uploads with attractive primary thumbnails and smart variation grouping to capture Tier-2/3 shoppers.' },
        { icon: 'target', title: 'Smart Price Recommendation', desc: 'We align your pricing with Meesho’s algorithmic benchmarks to unlock top organic feed placement without losing margin.' },
        { icon: 'shield', title: 'Aggressive RTO Defense', desc: 'Pincode-level return analysis, clear product expectations, and tamper-proof packaging norms to minimize courier losses.' },
        { icon: 'zap', title: 'Zero-Penalty Dispatch SLA', desc: 'Daily manifest tracking and courier handover coordination ensure zero late-dispatch penalties.' },
        { icon: 'database', title: 'Weekly Payout Reconciliation', desc: 'Complete tracking of supplier settlements, freight charges, and ticket escalations for unfair deductions.' },
      ]
    },
    faqs: [
      { q: 'Is Meesho really 0% commission?', a: 'Yes, Meesho charges 0% commission from suppliers. You only incur product manufacturing/procurement cost, packaging, and applicable GST, making it ideal for high-volume growth.' },
      { q: 'How do you control high RTO on Meesho?', a: 'We optimize product listings to set clear expectations, improve quality packaging, monitor pin-code level return patterns, and participate in Meesho verified buyer programs to mitigate unnecessary returns.' },
      { q: 'Can non-GST sellers sell on Meesho?', a: 'Yes, sellers with turnover below ₹40 Lakhs can sell within their state using an Enrolment ID. Our team assists with complete onboarding.' },
    ]
  },

  'social-media-management': {
    slug: 'social-media-management',
    seoTitle: 'Best Social Media Marketing, Viral Reels & Meta Ads Agency in Surat & India | A2Z Aaradhya',
    seoDescription: 'Grow your brand with A2Z Aaradhya — India’s performance-driven social media management & Meta Ads agency. Viral Instagram Reels, Facebook lead funnels, influencer marketing & high-ROAS D2C campaigns.',
    seoKeywords: 'social media marketing agency in surat, best social media management company india, meta ads agency india, instagram reels marketing agency, facebook ads for ecommerce, performance marketing agency surat, lead generation agency gujarat, A2Z Aaradhya',
    heroHeadline: {
      line1: 'Social Media & Meta Ads',
      line2: 'Services – Drive Viral Reach',
      line3: '& 5x+ Verified ROAS'
    },
    badge: 'Meta Certified Agency Partner',
    platform: 'Instagram, Facebook & Meta Ads',
    title: 'Social Media Management & Meta Ads Services',
    subtitle: "Scale your D2C brand on Instagram & Facebook with A2Z's performance marketing team. 4K viral reel scripting, creator collaborations, & high-converting ad funnels.",
    heroStat: '5.4x',
    heroStatLabel: 'Average E-Commerce Ad ROAS',
    rating: '4.9/5 (850+ Brand Campaigns)',
    dashboardImage: socialMediaDashboardImg,
    highlights: [
      'Viral Instagram Reels Scripting & 4K Production',
      'Meta Performance Ads (Facebook & Instagram Funnels)',
      'Influencer Marketing & Creator Collaborations',
      'B2B Wholesale Lead Generation for Manufacturers',
    ],
    overview: {
      heading: 'Transform Social Media from a Cost Center to a Profit Machine',
      description: 'In today’s digital landscape, modern consumers discover brands on Instagram and Facebook before they buy. A2Z Aaradhya provides full-funnel social media marketing combining organic viral reels production with precision Meta Ads management. Whether you are a D2C brand selling direct-to-consumer or a manufacturer seeking B2B buyer leads, we craft compelling creative assets, configure tracking pixels, and scale your daily revenue.',
      points: [
        'End-to-end Meta Ads management (Lookalike audiences, Advantage+ funnels, CBO)',
        'Viral Instagram reels scripting, filming aesthetics, and trend curation',
        'Daily aesthetic graphic design, stories, and monthly content calendars',
        'WhatsApp direct messaging integration and automated lead qualification',
      ]
    },
    deliverables: [
      {
        title: 'Meta Performance Ads (FB & IG)',
        desc: 'Advanced full-funnel paid campaigns structured for high ROAS. Retargeting website visitors, abandoned carts, and scaling winning ad sets.',
        badge: 'High ROAS'
      },
      {
        title: 'Viral Instagram Reels Production',
        desc: 'Scripting, hook formulation, trending audio alignment, and aesthetic video editing that rack up organic reach and consumer engagement.',
        badge: 'Organic Growth'
      },
      {
        title: 'Content Calendar & Creative Design',
        desc: 'Monthly schedules of custom graphic posts, carousel educational carousels, customer review highlights, and festive promos.',
        badge: 'Brand Curation'
      },
      {
        title: 'Influencer Marketing & Outreach',
        desc: 'Identify, negotiate, and execute campaigns with niche micro and macro fashion/lifestyle influencers for authentic social proof.',
        badge: 'Social Proof'
      },
      {
        title: 'B2B Wholesale Lead Funnels',
        desc: 'High-converting Meta lead forms and WhatsApp click-to-chat ads connecting Indian manufacturers directly with verified wholesale buyers.',
        badge: 'Direct Leads'
      },
      {
        title: 'Analytics & Pixel Tracking',
        desc: 'Full Meta Pixel, Conversions API (CAPI), and Google Analytics 4 integration to track every rupee spent against verified sales.',
        badge: 'Data Driven'
      },
    ],
    caseStudy: {
      brandCategory: 'D2C Sustainable Skincare & Beauty Brand',
      timeline: '60 Days Paid Meta Campaign',
      initialMonthlySales: '₹1.1 Lakhs Ad Revenue',
      scaledMonthlySales: '₹14.8 Lakhs Ad Revenue',
      acosReduction: 'Average CAC Dropped 38%',
      roasIncrease: 'Maintained 5.2x Verified ROAS',
      story: 'By testing 12 hook-based reel creatives, implementing Conversions API for accurate tracking, and setting up dynamic product retargeting for cart abandoners, this brand scaled profitable daily ad spend from ₹2,000 to ₹30,000.'
    },
    process: [
      { step: '01', title: 'Brand Audit & Audience Profiling', desc: 'Identify your target demographic, competitor ad angles, and customer psychology.' },
      { step: '02', title: 'Creative Production & Scripting', desc: 'Shoot and edit 4K reels, design graphic templates, and craft persuasive ad copy.' },
      { step: '03', title: 'Campaign Setup & Pixel Tracking', desc: 'Configure Meta Business Manager, custom conversions, and test multiple ad angles.' },
      { step: '04', title: 'Budget Scaling & Optimization', desc: 'Scale winning ad sets with CBO rules, prune losing creatives, and deliver weekly ROAS reports.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us for Social Media & Meta Ads?',
      subtitle: 'Turning Instagram and Facebook into a predictable revenue channel takes scroll-stopping creatives and accurate conversion tracking. Here is why D2C brands trust our performance team:',
      cardStyle: 'soft-tint',
      items: [
        { icon: 'sparkles', title: 'Viral Reels & Creative Studio', desc: 'Hook-driven reel scripting, trending audio edits, and high-converting ad creatives crafted for mobile feeds.' },
        { icon: 'target', title: 'Full-Funnel Meta Campaigns', desc: 'Prospecting, Lookalike, Advantage+, and dynamic cart retargeting funnels engineered for 4x–8x ROAS.' },
        { icon: 'database', title: 'Meta Pixel & CAPI Accuracy', desc: 'Server-side Conversions API setup so every rupee of ad spend is tracked against verified purchases and leads.' },
        { icon: 'users', title: 'B2B & WhatsApp Lead Funnels', desc: 'Direct Click-to-WhatsApp ads and instant lead forms connecting manufacturers with verified wholesale buyers.' },
        { icon: 'chart', title: 'Transparent Weekly Scaling', desc: 'Clear CAC, ROAS, and creative performance reports every week with zero guesswork.' },
      ]
    },
    faqs: [
      { q: 'What is the minimum budget required for Meta Ads?', a: 'You can start with as little as ₹500 to ₹1,000 per day to test creatives and audience segments. Once a winning creative and positive ROAS are established, budgets can be scaled profitably.' },
      { q: 'Do you provide reel scripts and video editing?', a: 'Yes. Our creative team handles complete reel conceptualization, hooks, trend research, professional motion graphics, and audio sync.' },
      { q: 'Can you generate B2B wholesale leads for manufacturers?', a: 'Yes. We specialize in WhatsApp Click-to-Chat campaigns and Instant Lead forms that deliver phone numbers of verified shop owners and bulk buyers directly to your sales team.' },
    ]
  },

  'website-development': {
    slug: 'website-development',
    seoTitle: 'Best Custom Website Development Company in Surat & India | React & E-Commerce | A2Z Aaradhya',
    seoDescription: 'Partner with A2Z Aaradhya, Surat & India’s top-rated website development company. Custom React/Next.js websites, high-converting e-commerce stores, booking portals & SEO-ready business sites.',
    seoKeywords: 'website development company in surat, best web development agency india, custom website design surat, ecommerce website development india, react nextjs development company, corporate website agency gujarat, A2Z Aaradhya',
    heroHeadline: {
      accentLine1: 'Best Custom Web',
      accentLine2: 'Development Company',
      plainSuffix: 'in India'
    },
    heroSubheading: 'For High-Performance Business Websites',
    heroPillars: [
      { title: 'Custom', subtitle: 'Website Solutions' },
      { title: 'Responsive', subtitle: '& User-Friendly Design' },
      { title: 'Scalable', subtitle: 'Development Solutions' },
    ],
    badge: 'Modern E-Commerce Engineering',
    platform: 'Shopify, WordPress & Custom Web',
    title: 'Custom Website Development Services',
    subtitle: 'Partner with a trusted Custom Web Development Company in India to build professional, responsive, secure, and scalable websites tailored to your business goals, brand identity, target audience, and specific functionality requirements.',
    heroStat: '<1.8s',
    heroStatLabel: 'Average Mobile Page Load Speed',
    rating: '4.9/5 (600+ Web Projects Delivered)',
    dashboardImage: webDevDashboardImg,
    highlights: [
      'Custom Shopify & WooCommerce Store Development',
      'Razorpay, PhonePe, Paytm & Cashfree Payment Gateways',
      'Sub-2-Second Load Speed & 100% Mobile Responsive',
      'Automated Courier & Shiprocket Tracking Sync',
    ],
    overview: {
      heading: 'Your Own Digital Storefront — 100% Owned, 0% Marketplace Dependency',
      description: 'While marketplace channels are vital, owning your independent e-commerce website gives you total control over customer data, higher repeat purchase rates, zero marketplace commission fees, and freedom from platform policy changes. A2Z Aaradhya engineers cutting-edge e-commerce platforms using Shopify, WooCommerce, React, and Next.js — engineered for instant load speeds, one-page checkouts, and seamless payment integration.',
      points: [
        'Custom Shopify theme design, Liquid customization & app integrations',
        'WordPress & WooCommerce development with custom catalog architecture',
        'Modern React / Next.js web applications for unmatched speed and security',
        'Integrated courier tracking, automated WhatsApp order notifications, and SSL security',
      ]
    },
    deliverables: [
      {
        title: 'Shopify Store Development',
        desc: 'Custom theme design, product variation setups, collection pages, and high-converting app configurations (reviews, bundles, upsells).',
        badge: 'Shopify Experts'
      },
      {
        title: 'WooCommerce & WordPress',
        desc: 'Flexible, open-source e-commerce stores with unlimited product scaling, custom plugin development, and easy admin dashboards.',
        badge: 'WooCommerce'
      },
      {
        title: '7 Specialized Website Types',
        desc: 'Single Product D2C stores, Multi-Category Megastores, Corporate Portals, B2B Catalogs, Service Booking, and Custom Web Applications.',
        badge: 'Tailored Solutions'
      },
      {
        title: 'Payment Gateway Integration',
        desc: 'Frictionless checkout with Razorpay, PhonePe, Paytm, Cashfree, Stripe, UPI QR, Netbanking, Credit/Debit cards, and COD verification.',
        badge: '1-Click Pay'
      },
      {
        title: 'Logistics & Automated Courier Sync',
        desc: 'Integration with Shiprocket, Delhivery, and Blue Dart for automatic label generation, weight reconciliation, and WhatsApp tracking.',
        badge: 'Automated Dispatch'
      },
      {
        title: 'Technical SEO & Speed Optimization',
        desc: 'Schema.org JSON-LD markup, Google Search Console setup, sitemap indexing, image WebP compression, and sub-2-second load times.',
        badge: 'Google Rank #1'
      },
    ],
    caseStudy: {
      brandCategory: 'Fashion & Handcrafted Footwear Brand',
      timeline: 'Shopify Store Launch in 14 Days',
      initialMonthlySales: 'Depended 100% on Marketplaces',
      scaledMonthlySales: '₹12.5 Lakhs Direct D2C Revenue',
      acosReduction: 'Zero Marketplace Commission Paid',
      roasIncrease: 'Customer Repeat Rate: 26%',
      story: 'We designed a custom mobile-first Shopify store with one-page checkout, Razorpay UPI quick-pay, and WhatsApp abandoned cart recovery, driving ₹12.5 Lakhs in first 60 days with 0% marketplace commission.'
    },
    process: [
      { step: '01', title: 'UX Wireframe & Store Architecture', desc: 'Design mobile-first wireframes, color palettes, and catalog taxonomies.' },
      { step: '02', title: 'Theme Development & Coding', desc: 'Build responsive templates, custom product pages, and sticky add-to-cart buttons.' },
      { step: '03', title: 'Payment & Logistics Integration', desc: 'Connect payment gateways, Shiprocket shipping APIs, and domain DNS setup.' },
      { step: '04', title: 'Speed Audit & Live Launch', desc: 'Conduct multi-device QA testing, SSL installation, and handover with client training.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Custom Web Development Partner?',
      subtitle: 'Your website is your owned digital flagship. We engineer fast, secure, and conversion-focused web experiences tailored to your brand identity and business goals:',
      cardStyle: 'classic',
      items: [
        { icon: 'globe', title: '100% Custom Architecture', desc: 'Bespoke React, Next.js, and e-commerce builds crafted around your brand identity rather than generic templates.' },
        { icon: 'zap', title: 'Sub-2-Second Load Speed', desc: 'Optimized code, WebP assets, and clean Core Web Vitals for instant mobile loading and higher Google rankings.' },
        { icon: 'shield', title: 'Secure Payment & Checkout', desc: 'Seamless Razorpay, PhonePe, UPI QR, and SSL encryption with frictionless 1-page checkout flows.' },
        { icon: 'layers', title: 'Automated Courier & CRM Sync', desc: 'Built-in Shiprocket, Delhivery, and WhatsApp order notifications to automate post-purchase operations.' },
        { icon: 'trending', title: 'Scalable & SEO-Ready Code', desc: 'Structured JSON-LD schema, clean URLs, and modular components ready to scale as your catalog grows.' },
      ]
    },
    faqs: [
      { q: 'Should I choose Shopify or WooCommerce for my store?', a: 'Shopify is ideal for businesses wanting an all-in-one, maintenance-free, highly secure platform with easy app integrations. WooCommerce is best if you want full customization freedom, lower recurring software costs, and complete code control.' },
      { q: 'How long does it take to launch an e-commerce website?', a: 'Standard Shopify and WooCommerce stores are built, tested, and launched within 7 to 14 business days, complete with payment gateway and logistics integrations.' },
      { q: 'Will my website work smoothly on mobile phones?', a: 'Yes! 100% of our websites are engineered mobile-first, ensuring sub-2-second loading, thumb-friendly navigation, and frictionless 1-click mobile checkout.' },
    ]
  },

  'shopify-development': {
    slug: 'shopify-development',
    seoTitle: 'Best Shopify Store Development Company in India | D2C E-Commerce Experts | A2Z Aaradhya',
    seoDescription: 'Launch a high-converting D2C brand with A2Z Aaradhya, India’s premier Shopify store development company. Custom Liquid themes, 1-page UPI checkout, Shiprocket automation & Meta Pixel setup.',
    seoKeywords: 'shopify development company in india, best shopify experts surat, shopify store design agency, d2c shopify developer india, shopify liquid customization, shopify upi checkout setup, A2Z Aaradhya',
    heroHeadline: {
      accentLine1: 'Best Shopify Store',
      accentLine2: 'Development Company',
      plainSuffix: 'in India'
    },
    heroSubheading: 'For High-Converting D2C & E-Commerce Stores',
    heroPillars: [
      { title: '300+', subtitle: 'Shopify Stores Built' },
      { title: '99%', subtitle: 'Client Satisfaction' },
      { title: '100+', subtitle: 'D2C Brands Scaled' },
    ],
    heroCtaText: 'GET A FREE SHOPIFY CONSULTATION',
    badge: 'Shopify Plus & Liquid Experts',
    platform: 'Shopify & Shopify Plus',
    title: 'Shopify Store Development Services',
    subtitle: 'Partner with a trusted Shopify Store Development Company in India to build lightning-fast, mobile-first, high-converting D2C stores with custom Liquid themes, 1-page UPI checkout, and automated Shiprocket fulfillment.',
    heroStat: '<1.5s',
    heroStatLabel: 'Average Store Load Speed',
    rating: '4.9/5 (300+ Shopify Stores Launched)',
    dashboardImage: shopifyDashboardImg,
    highlights: [
      'Custom Liquid Theme Design & Conversion UX',
      '1-Click UPI, Razorpay, PhonePe & COD Verification',
      'Automated Shiprocket, Delhivery & WhatsApp Alerts',
      'Upsell Bundles, Reviews & Meta CAPI Pixel Integration',
    ],
    overview: {
      heading: 'Launch a High-Converting Shopify Store Built for Indian D2C Growth',
      description: 'Shopify powers India’s fastest-growing D2C brands. A2Z Aaradhya designs and engineers custom Shopify stores from the ground up — tailored Liquid sections, mobile-first product pages, fast 1-page checkouts (Razorpay Magic, GoKwik, Shiprocket Checkout), and seamless WhatsApp order notifications to maximize conversion rates and repeat customer revenue.',
      points: [
        'Custom Shopify Liquid theme customization & responsive mobile layouts',
        'Prepaid UPI discount rules, COD OTP verification & abandoned cart recovery',
        'Meta Pixel + Conversions API (CAPI) & Google Analytics 4 e-commerce tracking',
        'Bulk CSV product migration from Amazon, Flipkart, or WooCommerce',
      ]
    },
    deliverables: [
      { title: 'Custom Shopify Theme & UI/UX', desc: 'Tailored storefront design with sticky add-to-cart, mega menus, and collection filters engineered for mobile shoppers.', badge: 'Custom UX' },
      { title: '1-Page Checkout & Payment Sync', desc: 'Seamless integration with Razorpay, Cashfree, PhonePe, Paytm, and instant UPI QR for frictionless prepaid orders.', badge: 'High Prepaid %' },
      { title: 'Logistics & Courier Automation', desc: 'Auto-sync orders with Shiprocket, Delhivery, and Blue Dart for instant AWB labels and WhatsApp tracking updates.', badge: 'Auto Dispatch' },
      { title: 'Conversion Apps & Upsells', desc: 'Product bundles, quantity breaks, verified buyer reviews, and smart cart drawers that boost Average Order Value (AOV).', badge: 'Higher AOV' },
      { title: 'Meta CAPI & Ad Pixel Setup', desc: 'Server-side tracking for Facebook & Instagram Ads so every ad rupee is accurately attributed to Shopify purchases.', badge: 'Ad Ready' },
      { title: 'Speed & Technical SEO Audit', desc: 'WebP image optimization, clean URL structures, and JSON-LD product schema for top Google Shopping rankings.', badge: 'Fast & SEO' },
    ],
    caseStudy: {
      brandCategory: 'D2C Apparel & Lifestyle Brand',
      timeline: 'Shopify Store Launch in 10 Days',
      initialMonthlySales: 'Zero Direct Website Sales',
      scaledMonthlySales: '₹14.2 Lakhs Monthly D2C Revenue',
      acosReduction: 'Prepaid Share Increased to 68%',
      roasIncrease: 'Store Conversion Rate: 3.4%',
      story: 'We migrated their 180-SKU catalog onto a custom Shopify store with Razorpay UPI quick-pay, bundle upsells, and WhatsApp cart recovery, scaling direct D2C sales past ₹14 Lakhs/month.'
    },
    process: [
      { step: '01', title: 'Store Blueprint & Wireframe', desc: 'Map brand identity, collection hierarchy, and mobile conversion flow.' },
      { step: '02', title: 'Liquid Theme & App Setup', desc: 'Build responsive product pages, cart upsells, and review widgets.' },
      { step: '03', title: 'Payments, Courier & Pixel', desc: 'Connect Razorpay/UPI, Shiprocket APIs, and Meta Conversions API.' },
      { step: '04', title: 'QA Testing & Live Launch', desc: 'Test live test orders, configure domain SSL, and train your team.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us as Your Shopify Store Partner?',
      subtitle: 'Building a profitable D2C Shopify store goes beyond installing a theme. Here is how we engineer high-converting Shopify storefronts for Indian brands:',
      cardStyle: 'top-accent',
      items: [
        { icon: 'sparkles', title: 'Custom Liquid Theme Design', desc: 'Tailored product pages, mega menus, and sticky add-to-cart flows built specifically for mobile shoppers.' },
        { icon: 'zap', title: '1-Click UPI & Prepaid Boost', desc: 'Razorpay Magic, GoKwik, and prepaid UPI discount rules that lift prepaid order share and cut COD RTO.' },
        { icon: 'trending', title: 'Higher AOV Conversion Apps', desc: 'Smart cart drawers, product bundles, quantity breaks, and verified review widgets that maximize order value.' },
        { icon: 'database', title: 'Meta CAPI & GA4 Tracking', desc: 'Server-side pixel tracking ensures accurate attribution for your Instagram and Facebook performance ads.' },
        { icon: 'rocket', title: '7–12 Day Fast Launch', desc: 'Complete catalog migration, Shiprocket courier sync, and live QA testing delivered on a rapid timeline.' },
      ]
    },
    faqs: [
      { q: 'How long does it take to build a complete Shopify store?', a: 'A custom-designed, mobile-first Shopify store with payment gateways, courier integration, and up to 50 products is launched within 7 to 12 business days.' },
      { q: 'Can you migrate my existing products from Amazon or WooCommerce?', a: 'Yes, we handle complete catalog migration including titles, descriptions, variants, pricing, and high-resolution images.' },
      { q: 'Do you set up WhatsApp abandoned cart recovery and UPI discounts?', a: 'Yes, we configure automated WhatsApp reminders and prepaid UPI incentives to boost conversion rates and reduce COD RTO.' },
    ]
  },

  'wordpress-development': {
    slug: 'wordpress-development',
    seoTitle: 'Best WooCommerce & WordPress Development Company in India | A2Z Aaradhya',
    seoDescription: 'Build fast, SEO-friendly WordPress websites and zero-commission WooCommerce stores with A2Z Aaradhya. Custom themes, Razorpay UPI, GST invoicing, Shiprocket tracking & 90+ PageSpeed scores.',
    seoKeywords: 'woocommerce development company india, wordpress website developer surat, custom woocommerce store design, wordpress speed optimization india, zero commission ecommerce website, A2Z Aaradhya',
    heroHeadline: {
      accentLine1: 'Best WooCommerce',
      accentLine2: 'Development Company',
      plainSuffix: 'in India'
    },
    heroSubheading: 'For High-Performance Online Stores',
    heroPillars: [
      { title: '500+', subtitle: 'Websites Developed' },
      { title: '100+', subtitle: 'Ecommerce Projects' },
      { title: '98%', subtitle: 'Client Satisfaction' },
    ],
    heroCtaText: 'GET A FREE WOOCOMMERCE CONSULTATION',
    badge: 'WooCommerce & WordPress Experts',
    platform: 'WooCommerce & WordPress',
    title: 'WooCommerce & WordPress Development Services',
    subtitle: 'Partner with a trusted WooCommerce Development Company in India to build a professional, responsive, secure, and scalable ecommerce website designed around your products, brand, customers, and business goals.',
    heroStat: '500+',
    heroStatLabel: 'WordPress & WooCommerce Sites Built',
    rating: '4.9/5 (98% Client Satisfaction)',
    dashboardImage: wooDashboardImg,
    highlights: [
      'Custom WordPress Themes & Elementor / Gutenberg Builds',
      'WooCommerce Multi-Category E-Commerce Storefronts',
      'Core Web Vitals Speed & Technical SEO Optimization',
      'Hardened Security, SSL & Automated Cloud Backups',
    ],
    overview: {
      heading: 'Scalable WordPress & WooCommerce Websites Engineered for Speed & SEO',
      description: 'WordPress powers over 40% of the web thanks to its unmatched flexibility, SEO control, and zero platform transaction fees. A2Z Aaradhya builds custom WordPress corporate websites, B2B product catalogs, and full-featured WooCommerce online stores optimized for Core Web Vitals, mobile responsiveness, and effortless content management.',
      points: [
        'Custom responsive WordPress websites with zero bloated templates',
        'Complete WooCommerce store setup with GST invoicing & Indian payment gateways',
        'On-page SEO architecture, schema markup, and sub-2-second caching setup',
        'Malware protection, firewall hardening, and automated daily backups',
      ]
    },
    deliverables: [
      { title: 'Custom WordPress Design', desc: 'Clean, brand-aligned layouts built with lightweight blocks and responsive mobile-first grids.', badge: 'Custom UI' },
      { title: 'WooCommerce Store Setup', desc: 'Full online store with product variations, coupons, GST invoices, and zero recurring platform commissions.', badge: 'E-Commerce' },
      { title: 'Speed & Core Web Vitals', desc: 'Object caching, WebP image compression, and asset minification for 90+ PageSpeed scores.', badge: '90+ Speed' },
      { title: 'Payment & Shipping APIs', desc: 'Razorpay, PhonePe, Paytm, Stripe, plus Shiprocket and Delhivery courier tracking plugins.', badge: 'India Ready' },
      { title: 'Technical SEO Foundation', desc: 'Clean permalinks, XML sitemaps, RankMath/Yoast setup, and structured JSON-LD schema.', badge: 'SEO Friendly' },
      { title: 'Security & Maintenance', desc: 'SSL encryption, brute-force protection, automated off-site backups, and plugin updates.', badge: '100% Secure' },
    ],
    caseStudy: {
      brandCategory: 'B2B Manufacturer & D2C WooCommerce Store',
      timeline: 'Launched in 12 Days',
      initialMonthlySales: 'Slow Legacy Site (6s Load Time)',
      scaledMonthlySales: '1.4s Load Time & 3.1x Leads',
      acosReduction: '94 Desktop PageSpeed Score',
      roasIncrease: 'Zero Monthly SaaS Platform Fee',
      story: 'We rebuilt their outdated site on a clean lightweight WordPress + WooCommerce stack with instant WhatsApp quote forms and UPI checkout, tripling inbound B2B and retail orders.'
    },
    process: [
      { step: '01', title: 'Architecture & Wireframing', desc: 'Plan page hierarchy, SEO keywords, and WooCommerce catalog structure.' },
      { step: '02', title: 'Custom Theme Development', desc: 'Develop responsive pages with clean code and fast mobile UX.' },
      { step: '03', title: 'Plugins, Gateways & SEO', desc: 'Configure payment gateways, shipping APIs, caching, and SEO schema.' },
      { step: '04', title: 'Security Hardening & Launch', desc: 'Run speed audits, activate SSL & backups, and hand over admin training.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us for WooCommerce & WordPress?',
      subtitle: 'Get 100% ownership, zero marketplace commissions, and search-engine-ready performance with our custom WooCommerce & WordPress engineering:',
      cardStyle: 'classic',
      items: [
        { icon: 'globe', title: '100% Owned Platform', desc: 'Zero monthly SaaS platform fees or per-order commissions — you own your entire codebase and customer data.' },
        { icon: 'zap', title: '90+ PageSpeed Optimization', desc: 'Lightweight blocks, WebP image compression, and server-level caching for ultra-fast browsing.' },
        { icon: 'layers', title: 'India-Ready WooCommerce', desc: 'Seamless Razorpay, PhonePe, GST PDF invoicing, and Shiprocket courier tracking built right in.' },
        { icon: 'chart', title: 'Technical SEO Architecture', desc: 'Clean permalinks, XML sitemaps, and structured schema markup to help your store rank on Google.' },
        { icon: 'shield', title: 'Hardened Security & Backups', desc: 'SSL encryption, firewall protection, and automated cloud backups keep your business safe 24/7.' },
      ]
    },
    faqs: [
      { q: 'Why choose WordPress / WooCommerce for my business website?', a: 'WordPress gives you 100% ownership of your website and code, unlimited SEO customization, zero monthly platform commissions, and easy editing from a simple dashboard.' },
      { q: 'Will my WordPress site be fast and secure?', a: 'Yes! We use lightweight themes, WebP image optimization, server-level caching, SSL, and security hardening so your site loads fast and stays protected.' },
      { q: 'Can you integrate Indian payment gateways and GST invoices?', a: 'Yes, we integrate Razorpay, PhonePe, Paytm, and Cashfree along with automated PDF GST invoicing and courier tracking.' },
    ]
  },

  'amazon-brand-store': {
    slug: 'amazon-brand-store',
    heroHeadline: {
      line1: 'Amazon Brand Store & A+',
      line2: 'Content Services – Turn Browsers',
      line3: 'Into Loyal Brand Buyers'
    },
    badge: 'Amazon Brand Registry Specialist',
    partnerLogo: amazonPartnerLogo,
    platform: 'Amazon Brand Registry',
    title: 'Amazon Brand Store & A+ Content (EBC) Services',
    subtitle: "Boost your Amazon brand conversion with A2Z's premium storefront design. Modular A+ EBC graphics, comparison charts, & brand storytelling that drive 28% higher sales.",
    heroStat: '+28%',
    heroStatLabel: 'Average Conversion Rate Increase',
    rating: '4.9/5 (1,500+ Brand Stores Built)',
    dashboardImage: brandStoreDashboardImg,
    highlights: [
      'Multi-Page Immersive Brand Storefront Architecture',
      'Premium A+ Content (EBC) Modules with Lifestyle Visuals',
      'Product Comparison Charts & Cross-Selling Carousels',
      'Amazon Brand Registry Enrollment & Trademark Protection',
    ],
    overview: {
      heading: 'Elevate Your Brand Identity Above the Noise on Amazon',
      description: 'Generic product listings bleed sales to competitors. An Amazon Brand Store functions as a dedicated digital flagship boutique within Amazon, free of competitor advertisements. Combined with modular A+ Content (Enhanced Brand Content), your products showcase premium lifestyle photography, technical specification charts, and brand stories that convert browsing visitors into loyal buyers.',
      points: [
        'Custom multi-tab Brand Store design customized to your product collections',
        'High-resolution modular A+ content with comparison grids and benefit callouts',
        'Direct destination for Amazon Sponsored Brands advertising traffic',
        'Complete protection against counterfeiters through Amazon Brand Registry',
      ]
    },
    deliverables: [
      {
        title: 'Multi-Page Brand Store Architecture',
        desc: 'Custom multi-tab storefront layout organizing your entire catalog into curated collections, bestsellers, and new arrivals.',
        badge: 'Flagship Store'
      },
      {
        title: 'Premium Modular A+ Content (EBC)',
        desc: 'Visually stunning graphic modules, lifestyle imagery, benefit icons, and mobile-optimized layouts for your top ASINs.',
        badge: 'High Conversion'
      },
      {
        title: 'Interactive Comparison Grids',
        desc: 'Cross-selling comparison charts allowing shoppers to easily compare product variants and purchase higher-ticket bundles.',
        badge: 'Higher AOV'
      },
      {
        title: 'Sponsored Brand Traffic Destination',
        desc: 'Direct Sponsored Brand headline ads and video ads straight to your Brand Store to maximize ad ROAS without competitor distractions.',
        badge: 'Zero Ad Leaks'
      },
      {
        title: 'Brand Registry Assistance',
        desc: 'Guidance through Amazon Brand Registry submission, trademark verification, and IP protection to lock listing edit rights.',
        badge: 'Brand Protection'
      },
      {
        title: 'Store Insights & Analytics Tracking',
        desc: 'Track sales, visitor footfall, page views, and traffic sources inside your Brand Store dashboard to continually optimize performance.',
        badge: 'Data Insights'
      },
    ],
    caseStudy: {
      brandCategory: 'Organic Nutrition & Health Supplements',
      timeline: 'Brand Store & A+ Content Revamp',
      initialMonthlySales: 'Conversion Rate: 8.2%',
      scaledMonthlySales: 'Conversion Rate: 13.9%',
      acosReduction: 'Total Revenue Lift: +44%',
      roasIncrease: 'Sponsored Brand ROAS: 5.8x',
      story: 'By designing a 4-page Brand Storefront and deploying 6 modular A+ pages with clinical verification infographics and dosage charts, customer drop-off decreased and average order value jumped by 24%.'
    },
    process: [
      { step: '01', title: 'Brand Registry Verification', desc: 'Ensure active trademark registration and connect your Amazon Brand Registry account.' },
      { step: '02', title: 'Creative Wireframe & Copy', desc: 'Plan layout wireframes, write persuasive benefit copy, and organize collection tabs.' },
      { step: '03', title: 'Graphic Asset Production', desc: 'Design high-res banners, comparison grids, infographics, and mobile crops.' },
      { step: '04', title: 'Amazon Submission & Approval', desc: 'Submit to Amazon moderation team, resolve compliance notes, and push live.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us for Amazon Brand Store & A+ Content?',
      subtitle: 'Stand out from generic listings with an immersive Amazon flagship storefront and conversion-engineered A+ modules:',
      cardStyle: 'soft-tint',
      items: [
        { icon: 'sparkles', title: 'Custom Multi-Page Storefronts', desc: 'Dedicated brand tabs for bestsellers, new arrivals, and collections with zero competitor ad leaks.' },
        { icon: 'layers', title: 'Modular A+ (EBC) Graphics', desc: 'High-resolution lifestyle banners, benefit icons, and mobile-first layouts that boost conversion up to 28%.' },
        { icon: 'chart', title: 'Interactive Comparison Grids', desc: 'Cross-selling comparison tables that guide shoppers toward higher-ticket bundles and variants.' },
        { icon: 'shield', title: 'Brand Registry & IP Defense', desc: 'Full assistance with Amazon Brand Registry enrollment to lock listing edit rights against hijackers.' },
        { icon: 'clock', title: 'Fast Moderation Approval', desc: 'Strict adherence to Amazon creative guidelines ensures smooth 24–72 hour approval with zero rejections.' },
      ]
    },
    faqs: [
      { q: 'Do I need a Trademark to create an Amazon Brand Store?', a: 'Yes. Amazon requires an active or pending registered Trademark (in Class of your goods) to enroll in Amazon Brand Registry, which unlocks Brand Stores and A+ Content.' },
      { q: 'How long does Amazon take to approve a Brand Store?', a: 'Once our design team submits your store, Amazon review typically takes 24 to 72 hours. We handle all moderation guidelines to ensure fast approval.' },
      { q: 'Does A+ content increase product sales?', a: 'Yes! Amazon’s official data confirms that well-structured A+ Content increases conversion rates by an average of 5% to 20%, reduces customer queries, and lowers product returns.' },
    ]
  },

  'new-seller-setup': {
    slug: 'new-seller-setup',
    heroHeadline: {
      line1: 'New Seller Setup & Launch',
      line2: 'Services – Start With 3 Months',
      line3: 'Free Management'
    },
    badge: 'Startup & Entrepreneur Launchpad',
    platform: 'Amazon, Flipkart, Myntra & Meesho',
    title: 'New Seller Setup & Onboarding Services',
    subtitle: "Launch your e-commerce business across Amazon, Flipkart, Meesho, & Myntra. Hassle-free GST setup, GTIN exemptions, cataloging, & 90 days of free expert management.",
    heroStat: '100%',
    heroStatLabel: 'Onboarding & Verification Success Rate',
    rating: '4.9/5 (5,000+ New Sellers Launched)',
    dashboardImage: newSellerDashboardImg,
    highlights: [
      'Complete Account Registration (With or Without GST)',
      'Brand Approvals & GTIN / Barcode Exemptions',
      'Exclusive 3 Months Free Account Management Program',
      'Bank Account, Tax & Shipping Settings Configuration',
    ],
    overview: {
      heading: 'Go from Zero to Your First 100 Online Orders Seamlessly',
      description: 'Starting out on e-commerce marketplaces can feel overwhelming with complex GST requirements, GTIN barcode exemptions, brand name approvals, and seller verification policies. A2Z Aaradhya removes all friction. We set up your verified seller accounts across Amazon, Flipkart, Meesho, and Myntra, list your first batch of products, and guide you through packaging, dispatch, and our exclusive 3 Months Free Management initiative.',
      points: [
        'Complete registration on Amazon Seller Central, Flipkart Seller Hub, and Meesho Supplier Panel',
        'Assistance for both GST-registered businesses and non-GST intra-state sellers',
        'GTIN / EAN barcode exemption filings so you don’t need to purchase expensive barcodes',
        'Step-by-step guidance on shipping labels, packaging material, and order dispatching',
      ]
    },
    deliverables: [
      {
        title: 'Multi-Marketplace Registration',
        desc: 'Accurate account creation with PAN, GST, bank details, and business addresses across Amazon, Flipkart, Meesho, and Myntra.',
        badge: 'Full Launch'
      },
      {
        title: 'GTIN / Barcode Exemptions',
        desc: 'Save thousands of rupees. We file GTIN/UPC exemptions directly with marketplaces so you can list products without purchasing barcodes.',
        badge: 'Cost Savings'
      },
      {
        title: 'Brand Approval & Whitelisting',
        desc: 'Submit invoices, packaging proofs, and trademark documents to get your brand name whitelisted and approved for listing.',
        badge: 'Gating Clear'
      },
      {
        title: 'First 20 Product Listings',
        desc: 'Professional title writing, bullet points, categorization, and image uploads for your initial product catalog.',
        badge: 'Fast Catalog'
      },
      {
        title: 'Shipping & Tax Settings Setup',
        desc: 'Configure shipping templates, easy-ship / self-ship pickup addresses, holiday calendars, and tax invoicing preferences.',
        badge: 'Operational'
      },
      {
        title: '3 Months Free Management Program',
        desc: 'Benefit from 90 days of professional hands-on account management with zero agency retainers to build initial sales traction.',
        badge: 'Exclusive Offer'
      },
    ],
    caseStudy: {
      brandCategory: 'First-Time Textile Entrepreneur (Surat)',
      timeline: 'First 30 Days from Zero Launch',
      initialMonthlySales: 'Zero Online Presence',
      scaledMonthlySales: '140 Orders in First 30 Days',
      acosReduction: 'First Order Received in 72 Hours',
      roasIncrease: 'Turnover: ₹1.8 Lakhs in Month 1',
      story: 'A traditional offline textile shop in Surat partnered with A2Z Aaradhya. We secured brand approval, obtained GTIN exemptions, listed 15 saree designs, and achieved their first 140 orders within month one.'
    },
    process: [
      { step: '01', title: 'Document Collection', desc: 'Collect GST, PAN, cancelled cheque, and brand name details.' },
      { step: '02', title: 'Portal Registrations', desc: 'Create verified accounts on chosen marketplaces within 24 to 48 hours.' },
      { step: '03', title: 'Approvals & Exemptions', desc: 'Secure brand whitelisting, category un-gating, and GTIN barcode exemptions.' },
      { step: '04', title: 'Listing & 3-Month Free Onboarding', desc: 'Upload initial listings, initiate advertising tests, and manage daily sales.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us for New Seller Setup & Launch?',
      subtitle: 'Go from offline business to verified multi-marketplace seller in days, backed by our exclusive 3 Months Free Management launchpad:',
      cardStyle: 'top-accent',
      items: [
        { icon: 'rocket', title: '3 Months Free Management', desc: '90 days of hands-on account management with zero agency retainer fees to build your initial sales momentum.' },
        { icon: 'shield', title: 'GTIN & Barcode Exemptions', desc: 'We file GTIN/UPC exemptions directly with marketplaces so you save thousands on barcode purchases.' },
        { icon: 'award', title: 'Fast Brand Whitelisting', desc: 'Complete packaging proof and invoice documentation to get your brand name approved without delays.' },
        { icon: 'layers', title: 'First 20 Listings Included', desc: 'SEO-optimized titles, bullet points, categorization, and compliant product imagery uploaded for you.' },
        { icon: 'users', title: 'Step-by-Step Dispatch Training', desc: 'Practical guidance on shipping labels, packaging material, and courier handovers for first-time sellers.' },
      ]
    },
    faqs: [
      { q: 'What documents are required to start selling on Amazon or Flipkart?', a: 'You need a GST Certificate (or Enrolment ID for non-GST Meesho), PAN Card, Active Bank Account with Cancelled Cheque, and an email address and mobile number not previously registered on Seller Central.' },
      { q: 'How does the 3 Months Free Management offer work?', a: 'When you open your new Amazon/marketplace seller account through A2Z Aaradhya, we provide our complete account management services for 90 days with zero management fees to help you establish momentum.' },
      { q: 'Do I need my own brand trademark to start?', a: 'No. You can start selling under an unregistered brand name using a Brand Whitelisting process, which we handle for you at zero extra hassle.' },
    ]
  },

  'account-reinstatement': {
    slug: 'account-reinstatement',
    heroHeadline: {
      line1: 'Account Reinstatement Services –',
      line2: 'Restore Suspended Selling',
      line3: 'Privileges Fast & Safely'
    },
    badge: 'Policy & Appeals Specialist',
    platform: 'Amazon, Flipkart & Marketplace Portals',
    title: 'Account Reinstatement & Suspension Recovery',
    subtitle: "Recover suspended seller accounts with A2Z's specialized appeals team. Forensic root-cause analysis, customized evidence-backed POAs, & locked funds disbursement.",
    heroStat: '94%',
    heroStatLabel: 'Successful Reinstatement Track Record',
    rating: '4.9/5 (1,800+ Accounts Recovered)',
    dashboardImage: reinstatementDashboardImg,
    highlights: [
      'Customized Root-Cause Plan of Action (POA) Drafting',
      'Order Defect Rate (ODR) & Late Shipment Rate (LSR) Recovery',
      'IP Violation, Inauthentic & Section 3 Appeal Resolution',
      'Assistance with Locked Seller Account Balance Release',
    ],
    overview: {
      heading: 'Protect Your Livelihood — Fast & Compliant Account Recovery',
      description: 'Account suspensions can instantly paralyze an e-commerce business, freezing inventory and holding millions in cash flow. Generic copy-paste appeal letters almost always get rejected by algorithmic compliance systems. A2Z Aaradhya’s specialized reinstatement legal and operational experts conduct root-cause forensic investigations, craft customized 3-part Plans of Action (POA), and liaise directly with marketplace escalation teams to restore your selling privileges.',
      points: [
        'Detailed diagnosis of the suspension notification and account health metrics',
        'Custom Plan of Action (POA) addressing Root Cause, Immediate Actions, and Preventative Measures',
        'Resolution for Section 3, Inauthentic Items, ODR breach, LSR, and IP Complaints',
        'Escalation handling through executive seller relations and appeals committees',
      ]
    },
    deliverables: [
      {
        title: 'Forensic Account Health Audit',
        desc: 'Comprehensive review of performance notifications, defect reports, customer return reasons, and policy flags to pinpoint exact root causes.',
        badge: 'Diagnosis'
      },
      {
        title: 'Custom Root-Cause POA Drafting',
        desc: 'Tailored 3-pillar Plan of Action: Root Cause, Corrective Actions Taken, and Long-Term Preventative Measures backed by documentation.',
        badge: 'High Acceptance'
      },
      {
        title: 'Supply Chain & Invoice Verification',
        desc: 'Review and format supplier invoices, authorization letters, and supply chain chains of custody to satisfy authentic item verifications.',
        badge: 'Invoice Proof'
      },
      {
        title: 'Intellectual Property (IP) Retractions',
        desc: 'Coordinate with trademark and copyright complainants to resolve infringement notices and secure official retraction confirmations.',
        badge: 'IP Resolution'
      },
      {
        title: 'Section 3 & Complex Escalations',
        desc: 'Escalate stubborn or repeated rejections to marketplace executive seller relations and merchant risk operations teams.',
        badge: 'Executive Level'
      },
      {
        title: 'Locked Funds Disbursement Help',
        desc: 'Help eligible suspended sellers navigate the 90-day post-suspension funds release process to retrieve locked capital.',
        badge: 'Capital Release'
      },
    ],
    caseStudy: {
      brandCategory: 'Footwear & Apparel Seller (Surat)',
      timeline: 'Reinstated in 6 Days after 3 Failed DIY Attempts',
      initialMonthlySales: 'Account Suspended under Section 3',
      scaledMonthlySales: 'Account Fully Reinstated in 6 Days',
      acosReduction: '₹14.2 Lakhs Locked Funds Released',
      roasIncrease: 'Selling Privileges 100% Restored',
      story: 'After 3 automated rejections by Amazon compliance, the seller turned to A2Z Aaradhya. We identified a supplier invoice discrepancy, reformatted verified manufacturer documentation, submitted a targeted 5-page POA, and had selling privileges restored in under a week.'
    },
    process: [
      { step: '01', title: 'Suspension Notice Review', desc: 'Send us your suspension email, performance notices, and account health metrics.' },
      { step: '02', title: 'Root Cause Investigation', desc: 'Identify operational defects, supplier invoice issues, or policy infractions.' },
      { step: '03', title: 'Tailored POA Formulation', desc: 'Draft a compliant, evidence-backed Plan of Action adhering to marketplace standards.' },
      { step: '04', title: 'Submission & Reinstatement', desc: 'Submit through Seller Central appeal channel and manage follow-up queries until restored.' },
    ],
    whyChoose: {
      heading: 'Why Choose Us for Account Reinstatement?',
      subtitle: 'Generic copy-paste appeal templates get auto-rejected. Our policy specialists conduct forensic audits to restore suspended accounts and locked funds:',
      cardStyle: 'classic',
      items: [
        { icon: 'database', title: 'Forensic Root-Cause Audit', desc: 'Deep inspection of performance notifications, ODR/LSR metrics, and ASIN complaints to pinpoint exact triggers.' },
        { icon: 'shield', title: 'Custom 3-Pillar POA Drafting', desc: 'Evidence-backed Plans of Action covering Root Cause, Immediate Actions, and Long-Term Preventative Measures.' },
        { icon: 'layers', title: 'Invoice & Supply Chain Proof', desc: 'Verification and formatting of manufacturer invoices and authorization letters to clear Inauthentic flags.' },
        { icon: 'award', title: 'Section 3 & IP Escalations', desc: 'Structured appeals and trademark retraction coordination for complex or previously rejected suspensions.' },
        { icon: 'trending', title: '94% Recovery & Funds Release', desc: 'Proven track record of restoring selling privileges and guiding post-suspension locked capital disbursement.' },
      ]
    },
    faqs: [
      { q: 'Why do generic appeal letters get rejected?', a: 'Marketplace compliance teams and AI screeners look for specific operational admissions, concrete steps already implemented, and preventative supply chain proofs. Generic templates fail because they do not address the account’s unique defect history.' },
      { q: 'How long does account reinstatement take?', a: 'Most standard ODR, LSR, or invoice verification appeals are resolved within 3 to 7 business days. Complex Section 3 investigations may take 1 to 2 weeks.' },
      { q: 'Can you help retrieve funds locked in a suspended account?', a: 'Yes. Marketplaces typically hold funds for 90 days following suspension to cover customer refunds. We guide sellers through the post-90-day funds disbursement interview and appeal process.' },
    ]
  }
};
