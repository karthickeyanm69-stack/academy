import React from 'react';
import { motion } from 'motion/react';
import { BLOG_ARTICLES } from '../data/blogData';
import type { PageRoute } from '../router';

interface RelatedLearningLinksProps {
  categories?: Array<'JEE Preparation' | 'NEET Preparation' | 'Crash Courses' | 'Study Strategy' | 'Parent Guidance'>;
  onNavigate: (route: PageRoute) => void;
}

export const RelatedLearningLinks: React.FC<RelatedLearningLinksProps> = ({
  categories,
  onNavigate,
}) => {
  const articles = (
    categories && categories.length > 0
      ? BLOG_ARTICLES.filter((a) => categories.includes(a.category))
      : BLOG_ARTICLES
  ).slice(0, 3);

  return (
    <section className="py-10 md:py-14 bg-surface-white border-b border-border-hairline">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <span className="type-label-upper text-royal-vivid">Vel Academy Learning Hub</span>
            <h2 className="type-h3 text-ink-primary mt-1">
              Recommended Study Guides &amp; Exam Strategies
            </h2>
          </div>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="text-[13.5px] font-semibold text-royal-vivid hover:text-royal-primary inline-flex items-center gap-1"
          >
            <span>Browse All 15 Articles</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {articles.map((article) => (
            <motion.a
              key={article.slug}
              href={`/blog/${article.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${article.slug}`);
              }}
              whileHover={{ y: -4 }}
              className="rounded-2xl hero-wash border border-[#DBEAFE] p-5 hover:border-royal-vivid transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="type-label-upper bg-white text-royal-vivid px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                    {article.category}
                  </span>
                  <span className="text-[12px] text-ink-secondary">{article.readTime}</span>
                </div>
                <h3 className="text-[15.5px] font-bold text-ink-primary leading-[1.35] mb-1.5">
                  {article.title}
                </h3>
                <p className="text-[13.5px] text-ink-secondary leading-[1.55] line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
              <span className="text-[13px] font-semibold text-royal-vivid inline-flex items-center gap-1">
                <span>Read Guide</span>
                <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
