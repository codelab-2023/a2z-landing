import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ArrowLeft,
  Clock,
  User,
  CheckCircle2,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/SEO';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { BLOG_CATEGORIES, blogPosts } from '../data/blogPosts';

export default function BlogPage({ onOpenModal }) {
  const { slug } = useParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activePost = useMemo(
    () => (slug ? blogPosts.find((p) => p.slug === slug) : null),
    [slug]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  // Single Blog Article View
  if (slug) {
    if (!activePost) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center space-y-4">
          <SEO title="Article Not Found | A2Z Aaradhya Blog" noindex />
          <h1 className="text-2xl sm:text-3xl font-black text-[#0B3B48] dark:text-white">
            Article Not Found
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            The blog post you are looking for may have moved. Explore all 42 growth guides below.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#166B82] text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Growth Blog
          </Link>
        </div>
      );
    }

    const relatedPosts = blogPosts
      .filter((p) => p.slug !== activePost.slug && p.category === activePost.category)
      .slice(0, 3);

    return (
      <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#F8FAFC] dark:bg-slate-950 min-h-screen">
        <SEO
          title={`${activePost.title} | A2Z Aaradhya Blog`}
          description={activePost.excerpt}
          keywords={`${activePost.category}, ${activePost.title}, A2Z Aaradhya, website development surat, social media marketing india, ecommerce agency`}
          canonicalPath={`/blog/${activePost.slug}`}
          ogType="article"
          article={{
            headline: activePost.title,
            description: activePost.excerpt,
            author: activePost.author,
            datePublished: activePost.publishedAt,
            category: activePost.category,
          }}
          breadcrumbs={[
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: activePost.title, path: `/blog/${activePost.slug}` },
          ]}
        />

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#166B82] dark:text-cyan-400 hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Growth Guides
          </Link>

          <header className="space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-[#166B82]/10 border border-[#166B82]/20 text-[#166B82] dark:text-cyan-300 text-xs font-extrabold uppercase tracking-wider">
              {activePost.category}
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B3B48] dark:text-white leading-tight font-outfit">
              {activePost.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#166B82]" />
                {activePost.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#166B82]" />
                {activePost.readTime}
              </span>
              <span>Published {activePost.publishedAt}</span>
            </div>
          </header>

          <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
            <p className="text-base sm:text-lg font-bold text-slate-700 dark:text-slate-200 leading-relaxed border-l-4 border-[#166B82] pl-4">
              {activePost.excerpt}
            </p>

            <div className="space-y-5">
              {activePost.content.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-7 sm:leading-8 font-medium"
                >
                  {para}
                </p>
              ))}
            </div>

            {activePost.takeaways?.length > 0 && (
              <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                <h2 className="text-base sm:text-lg font-extrabold text-[#0B3B48] dark:text-white">
                  Practical Key Takeaways
                </h2>
                <ul className="space-y-2.5">
                  {activePost.takeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Direct Service CTA */}
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0B3B48] to-[#166B82] p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xl">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                Need Our Team To Handle This For You?
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold !text-white">
                Grow Faster With A2Z Aaradhya
              </h3>
              <p className="text-xs sm:text-sm text-cyan-100 max-w-xl">
                Get a free 1-on-1 audit with our Surat, Ahmedabad, Rajkot, or Delhi specialists for your Website, Social Media, or Marketplace accounts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={activePost.servicePath}
                className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                {activePost.serviceLabel}
              </Link>
              <button
                type="button"
                onClick={() => onOpenModal?.('audit')}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 text-xs sm:text-sm font-extrabold shadow-md cursor-pointer transition-colors"
              >
                Book Free Consultation
              </button>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <section className="pt-6 space-y-5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3B48] dark:text-white">
                More in {activePost.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    to={`/blog/${rp.slug}`}
                    className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-[#166B82] hover:shadow-md transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#166B82] dark:text-cyan-400">
                        {rp.readTime}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0B3B48] dark:text-white group-hover:text-[#166B82] leading-snug">
                        {rp.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#166B82] dark:text-cyan-400">
                      Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    );
  }

  // Main Blog Directory View (/blog)
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 bg-[#F8FAFC] dark:bg-slate-950 min-h-screen">
      <SEO
        title="A2Z Aaradhya Growth Blog | Website Development, Social Media, Amazon & Flipkart Guides"
        description="Read 42 practical, real-world guides from A2Z Aaradhya on Shopify & WordPress Website Development, Social Media & Meta Ads, Amazon PPC, Myntra onboarding, Flipkart, and Meesho growth."
        keywords="ecommerce blog india, website development blog surat, shopify growth tips, social media marketing meta ads guide, amazon seller ppc guide, myntra onboarding guide, meesho rto tips, A2Z Aaradhya blog"
        canonicalPath="/blog"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <AnimateOnScroll animation="fade-down">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166B82]/10 border border-[#166B82]/20 text-[#166B82] dark:text-cyan-300 text-xs font-extrabold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              <span>A2Z Aaradhya Growth Journal • {blogPosts.length} Practical Guides</span>
            </span>
          </AnimateOnScroll>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B3B48] dark:text-white font-outfit leading-tight">
            Practical Playbooks for Websites, Social Media &amp; Marketplaces
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            Real lessons from managing 20,000+ seller accounts, 500+ Shopify &amp; WordPress stores, and high-ROAS Meta Ads campaigns across India.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4">
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Shopify, Meta Ads, Amazon, Myntra, Meesho..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-white shadow-xs focus:outline-none focus:border-[#166B82]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? blogPosts.length
                  : blogPosts.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#166B82] text-white shadow-md'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#166B82]'
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-500">
              No articles matched your search. Try another keyword or select "All".
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs hover:shadow-xl hover:border-[#166B82]/50 transition-all duration-300 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-[#166B82]/10 text-[#166B82] dark:text-cyan-300">
                      {post.category}
                    </span>
                    <span className="text-slate-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h2 className="text-lg font-extrabold text-[#0B3B48] dark:text-white group-hover:text-[#166B82] transition-colors leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 font-medium">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 truncate">
                    By {post.author}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#166B82] dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform shrink-0"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Agency CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0B3B48] to-[#166B82] p-8 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-4 h-4" /> Free Growth Consultation
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold !text-white">
              Want Our Team to Build Your Website, Run Meta Ads, or Scale Marketplaces?
            </h2>
            <p className="text-xs sm:text-sm text-cyan-100">
              Talk directly with our specialists online or visit any of our 7 offices across Surat, Ahmedabad, Rajkot, and Delhi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenModal?.('audit')}
            className="px-6 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-extrabold text-sm shadow-lg shrink-0 cursor-pointer transition-colors"
          >
            Book Free Account Audit
          </button>
        </div>
      </div>
    </div>
  );
}
