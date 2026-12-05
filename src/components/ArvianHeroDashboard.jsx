import React, { useState, useEffect } from 'react';

// Amazon 3D Slides
import Slide1Img from '../images/amazon/slide-ads-3d.webp';
import Slide2Img from '../images/amazon/slide-devices-mockup.webp';
import Slide3Img from '../images/amazon/slide-ecommerce-boxes.webp';

// Flipkart 3D Slides
import FlipkartSlide1Img from '../images/flipkart/flipkart-seller-hub-3d.webp';
import FlipkartSlide2Img from '../images/flipkart/flipkart-devices-mockup.webp';

// Meesho 3D Slides
import MeeshoSlide1Img from '../images/meesho/meesho-supplier-panel-3d.webp';
import MeeshoSlide2Img from '../images/meesho/meesho-devices-mockup.webp';

// Myntra 3D Single Showcase
import MyntraSlide1Img from '../images/myntra/myntra-fashion-sale-showcase.webp';

// Amazon Brand Store Slides
import BrandStoreSlide1Img from '../images/amazon-brand-store/amazon-brand-store-1.webp';
import BrandStoreSlide2Img from '../images/amazon-brand-store/amazon-brand-store-2.webp';

// New Seller Setup Slides
import NewSellerSlide1Img from '../images/new-seller-setup/new-seller-setup-1.webp';
import NewSellerSlide2Img from '../images/new-seller-setup/new-seller-setup-2.webp';

// Account Reinstatement Slides
import ReinstatementSlide1Img from '../images/account-reinstatement/account-reinstatement-1.webp';
import ReinstatementSlide2Img from '../images/account-reinstatement/account-reinstatement-2.webp';

// Social Media Slides
import SocialMediaSlide1Img from '../images/social-media/social-media-1.webp';
import SocialMediaSlide2Img from '../images/social-media/social-media-2.webp';
import SocialMediaSlide3Img from '../images/social-media/social-media-3.webp';

// Web Development Single Showcase
import WebDevSlide1Img from '../images/web-development/web-development-1.webp';

// Shopify Store Development Single Showcase
import ShopifySlide1Img from '../images/web-development/shopify-development-1.webp';

// WooCommerce & WordPress Development Single Showcase
import WooCommerceSlide1Img from '../images/web-development/woocommerce-development-1.webp';

export default function ArvianHeroDashboard({ data }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const isAmazon = data?.slug === 'amazon-account-management';
  const isBrandStore = data?.slug === 'amazon-brand-store';
  const isFlipkart = data?.slug === 'flipkart-account-management';
  const isMeesho = data?.slug === 'meesho-account-management';
  const isMyntra = data?.slug === 'myntra-account-management';
  const isNewSeller = data?.slug === 'new-seller-setup';
  const isReinstatement = data?.slug === 'account-reinstatement';
  const isSocialMedia = data?.slug === 'social-media-management';
  const isWebDev = data?.slug === 'website-development';
  const isShopify = data?.slug === 'shopify-development';
  const isWooCommerce = data?.slug === 'wordpress-development';

  const slides = (data?.heroSlides && data.heroSlides.length > 0)
    ? data.heroSlides
    : isWooCommerce
      ? [
        {
          id: 0,
          image: WooCommerceSlide1Img,
          alt: 'WooCommerce & WordPress Store Development Showcase',
        },
      ]
      : isShopify
      ? [
        {
          id: 0,
          image: ShopifySlide1Img,
          alt: 'Shopify Store Development & D2C E-Commerce Growth Showcase',
        },
      ]
      : isWebDev
      ? [
        {
          id: 0,
          image: WebDevSlide1Img,
          alt: 'Custom Web Development Responsive Storefront & Business Website Showcase',
        },
      ]
      : isSocialMedia
        ? [
          {
            id: 0,
            image: SocialMediaSlide1Img,
            alt: 'Glossy 3D Social Media Growth Icons & Brand Engagement',
          },
          {
            id: 1,
            image: SocialMediaSlide2Img,
            alt: '3D Social Media Analytics & Performance Dashboard',
          },
          {
            id: 2,
            image: SocialMediaSlide3Img,
            alt: 'Meta & Instagram Ads Growth Analytics Showcase',
          },
        ]
        : isBrandStore
          ? [
            {
              id: 0,
              image: BrandStoreSlide1Img,
              alt: 'Amazon Brand Store Custom Storefront Laptop Mockup',
            },
            {
              id: 1,
              image: BrandStoreSlide2Img,
              alt: 'Amazon Brand Store & A+ Content Multi-Device Showcase',
            },
          ]
          : isNewSeller
            ? [
              {
                id: 0,
                image: NewSellerSlide1Img,
                alt: 'New Seller Setup & Multi-Marketplace Launch 3D Showcase',
              },
              {
                id: 1,
                image: NewSellerSlide2Img,
                alt: 'Amazon GST Compliance & Seller Onboarding Promotion',
              },
            ]
            : isReinstatement
              ? [
                {
                  id: 0,
                  image: ReinstatementSlide1Img,
                  alt: 'Seller Account Reinstatement & Policy Appeal Support',
                },
                {
                  id: 1,
                  image: ReinstatementSlide2Img,
                  alt: 'Account Health Recovery & Plan of Action (POA) Dashboard',
                },
              ]
              : isMyntra
                ? [
                  {
                    id: 0,
                    image: MyntraSlide1Img,
                    alt: 'Myntra End of Reason Sale Fashion Brand App & Web Showcase',
                  },
                ]
                : isMeesho
                  ? [
                    {
                      id: 0,
                      image: MeeshoSlide1Img,
                      alt: 'Meesho Supplier Panel Advertisement and Order Fulfillment 3D Dashboard',
                    },
                    {
                      id: 1,
                      image: MeeshoSlide2Img,
                      alt: 'Meesho Product Storefront across Laptop, Tablet and Mobile Phone',
                    },
                  ]
                  : isFlipkart
                    ? [
                      {
                        id: 0,
                        image: FlipkartSlide1Img,
                        alt: 'Flipkart Seller Hub Listings Management 3D Dashboard with Verified Metrics',
                      },
                      {
                        id: 1,
                        image: FlipkartSlide2Img,
                        alt: 'Flipkart Product Listing across Laptop, Tablet and Mobile Phone',
                      },
                    ]
                    : isAmazon
                      ? [
                        {
                          id: 0,
                          image: Slide1Img,
                          alt: 'Amazon Ads 3D Dashboard with Growth Graph and Metrics',
                        },
                        {
                          id: 1,
                          image: Slide2Img,
                          alt: 'Amazon Product Listing across Laptop, Tablet and Mobile Phone',
                        },
                        {
                          id: 2,
                          image: Slide3Img,
                          alt: 'Amazon 3D Shopping Cart, Smartphone Storefront and Delivery Boxes',
                        },
                      ]
                      : [
                        {
                          id: 0,
                          image: Slide1Img,
                          alt: `${data?.platform || 'E-Commerce'} Growth Analytics`,
                        },
                        {
                          id: 1,
                          image: Slide2Img,
                          alt: `${data?.platform || 'E-Commerce'} Multi-Device Storefront`,
                        },
                        {
                          id: 2,
                          image: Slide3Img,
                          alt: `${data?.platform || 'E-Commerce'} Orders & Fulfillment`,
                        },
                      ];

  const totalSlides = slides.length;
  const isSingleSlide = totalSlides <= 1;

  // Auto-play carousel every 3 seconds ONLY when multiple slides exist
  useEffect(() => {
    if (isSingleSlide) {
      setActiveSlide(0);
      return undefined;
    }

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 3000);

    return () => clearInterval(timer);
  }, [totalSlides, isSingleSlide]);

  return (
    <div className="relative w-full max-w-3xl mx-auto lg:max-w-none select-none">
      {/* ── PURE 3D SLIDE VIEWPORT (Single image enters once + gentle bobbing; multi-slide auto-cycles) ── */}
      <div className="relative h-[280px] sm:h-[330px] md:h-[370px] lg:h-[410px] xl:h-[440px] w-full flex items-center justify-center overflow-visible">
        {isSingleSlide ? (
          <div className="absolute inset-0 flex items-center justify-center animate-hero-enter">
            <img
              src={slides[0].image}
              alt={slides[0].alt}
              loading="eager"
              decoding="async"
              className="max-h-full max-w-full object-contain filter drop-shadow-[0_22px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_28px_50px_rgba(0,0,0,0.65)] animate-hero-bob"
            />
          </div>
        ) : (
          slides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${isActive
                  ? 'opacity-100 scale-100 pointer-events-auto z-10'
                  : 'opacity-0 scale-95 pointer-events-none z-0'
                  }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="max-h-full max-w-full object-contain filter drop-shadow-[0_22px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_28px_50px_rgba(0,0,0,0.65)] scale-105 sm:scale-110 transition-transform duration-300"
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
