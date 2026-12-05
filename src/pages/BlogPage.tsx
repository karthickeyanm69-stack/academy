import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { BLOG_ARTICLES, findBlogArticle, LEARNING_HUB_META } from '../data/blogData';
import { resolveSeoInfo } from '../data/seoMetadata';
import type { PageRoute } from '../router';

interface BlogPageProps {
  slug?: string | null;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

const CATEGORIES = [
  'All Articles',
  'JEE Preparation',
  'NEET Preparation',
  'Crash Courses',
  'Study Strategy',
  'Parent Guidance',
] as const;

export const BlogPage: React.FC<BlogPageProps> = ({ slug, onNavigate, onOpenModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All Articles');
  const [searchTerm, setSearchTerm] = useState('');

  const activeArticle = slug ? findBlogArticle(slug) : undefined;
  const seoInfo = resolveSeoInfo(activeArticle ? `/blog/${activeArticle.slug}` : '/blog');

  const filteredArticles = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const catMatch = selectedCategory === 'All Articles' || article.category === selectedCategory;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.targetKeyword.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchTerm]);

  if (slug && activeArticle) {
    const siblingArticles = BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 3);

    return (
      <div className="bg-surface-white">
        <section className="hero-wash border-b border-border-hairline py-10 md:py-14">
          <div className="max-w-[960px] mx-auto px-5 sm:px-6 lg:px-8">
            <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60">
                {activeArticle.category}
              </span>
              <span className="text-[12.5px] font-semibold text-royal-vivid">
                Focus Topic: {activeArticle.targetKeyword}
              </span>
              <span className="text-[12.5px] text-ink-secondary">· {activeArticle.readTime}</span>
            </div>
            <h1 className="type-h1 text-ink-primary mb-3">{activeArticle.title}</h1>
            <p className="text-[16px] text-ink-secondary leading-[1.7]">{activeArticle.excerpt}</p>
          </div>
        </section>

        <article className="py-10 md:py-14 bg-surface-white border-b border-border-hairline">
          <div className="max-w-[960px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {activeArticle.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="type-h2 text-ink-primary">{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.75]"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 rounded-xl hero-wash border border-[#DBEAFE] px-4 py-3 text-[14.5px] text-ink-primary"
                        >
                          <span className="material-symbols-outlined text-emerald-pos text-[19px] shrink-0 mt-0.5">
                            check_circle
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-5 py-4 text-[13.5px] text-[#78350F] leading-[1.6]">
                <strong>Verification Notice:</strong> Official examination schedules, eligibility
                norms and notification circulars should always be verified directly against official
                exam authority portals.
              </div>

              {/* Internal Linking Between Blog Post & Coaching Courses */}
              <div className="rounded-3xl hero-wash border border-[#DBEAFE] p-6 sm:p-7 space-y-4">
                <div className="type-label-upper text-royal-vivid">
                  Related Programmes at Vel Academy
                </div>
                <h2 className="type-h3 text-ink-primary">
                  Turn Preparation Insights into Guided Classroom Practice
                </h2>
                <div className="flex flex-wrap gap-3">
                  {activeArticle.relatedCourses.map((course) => (
                    <a
                      key={course.route}
                      href={course.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(course.route);
                      }}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-[#DBEAFE] hover:border-royal-vivid text-[13.5px] font-semibold text-royal-primary transition-colors"
                    >
                      <span>{course.label}</span>
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => onOpenModal(`Blog Article: ${activeArticle.title}`)}
                    className="px-5 py-2.5 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>

            {/* More Articles */}
            <div className="mt-12 pt-10 border-t border-border-hairline">
              <div className="flex items-center justify-between mb-5">
                <h2 className="type-h3 text-ink-primary">More from {LEARNING_HUB_META.name}</h2>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className="text-[13.5px] font-semibold text-royal-vivid hover:text-royal-primary"
                >
                  All Articles →
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {siblingArticles.map((art) => (
                  <motion.a
                    key={art.slug}
                    href={`/blog/${art.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${art.slug}`);
                    }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl hero-wash border border-[#DBEAFE] p-5 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <span className="type-label-upper text-royal-vivid">{art.category}</span>
                      <h3 className="text-[15px] font-bold text-ink-primary mt-1.5 leading-[1.35]">
                        {art.title}
                      </h3>
                    </div>
                    <span className="text-[13px] font-semibold text-royal-vivid">Read Guide →</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              {LEARNING_HUB_META.name}
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Study Guides, Exam Strategies &amp; Preparation Resources
            </h1>
            <p className="text-[16px] text-ink-secondary leading-[1.7] max-w-[720px]">
              {LEARNING_HUB_META.description}
            </p>
          </div>

          <div className="mt-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-royal-vivid text-white shadow-sm'
                      : 'bg-white text-ink-secondary border border-[#DBEAFE] hover:text-royal-primary'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#DBEAFE] md:w-72">
              <span className="material-symbols-outlined text-[18px] text-ink-secondary">
                search
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search study guides..."
                aria-label="Search Vel Academy Learning Hub articles"
                className="w-full bg-transparent text-[13.5px] text-ink-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredArticles.map((article, idx) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 22, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                transition={{ duration: 0.42, delay: Math.min(idx, 5) * 0.04 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 flex flex-col justify-between gap-4 hover:border-royal-vivid transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="type-label-upper bg-white text-royal-vivid px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                      {article.category}
                    </span>
                    <span className="text-[12px] text-ink-secondary">{article.readTime}</span>
                  </div>
                  <h2 className="type-h4 text-ink-primary mb-2">
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${article.slug}`);
                      }}
                      className="hover:text-royal-vivid transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">{article.excerpt}</p>
                </div>

                <div className="pt-3 border-t border-[#DBEAFE]/70 flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-royal-primary">
                    {article.targetKeyword}
                  </span>
                  <a
                    href={`/blog/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${article.slug}`);
                    }}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary shrink-0"
                  >
                    <span>Read Article</span>
                    <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl hero-wash border border-[#DBEAFE] px-6 py-4 text-[13.5px] text-ink-secondary leading-[1.6]">
            {LEARNING_HUB_META.cadenceNote}
          </div>
        </div>
      </section>
    </div>
  );
};
