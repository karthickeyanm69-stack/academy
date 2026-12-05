import React from 'react';
import { motion } from 'motion/react';
import { FaqSection } from '../components/FaqSection';
import { useTakshila } from '../context/TakshilaContext';
import type { PageRoute } from '../router';

interface ResourcesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login') => void;
}

const BLOG_ARTICLES = [
  {
    badge: 'Study Guide',
    title: 'How to Build Strong PCM Fundamentals for JEE Main & Advanced',
    summary:
      'Balancing NCERT concepts, derivations, numerical practice, and past-year analysis across Physics, Chemistry and Mathematics.',
    icon: 'calculate',
  },
  {
    badge: 'Medical Prep',
    title: 'NCERT Line-by-Line Revision Strategy for NEET UG Biology & Chemistry',
    summary:
      'Structuring daily Botany, Zoology and Organic Chemistry revision cycles for accuracy under examination time limits.',
    icon: 'biotech',
  },
  {
    badge: 'Parent Guide',
    title: 'Supporting Student Confidence & Consistency During Board + Entrance Prep',
    summary:
      'Creating balanced daily study routines, weekly self-assessment checkpoints and calm exam temperament.',
    icon: 'diversity_3',
  },
];

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate, onOpenModal }) => {
  const { user, authLoading } = useTakshila();

  if (authLoading) {
    return (
      <div className="hero-wash min-h-[65vh] py-16 flex items-center justify-center">
        <div className="px-6 py-4 rounded-2xl bg-white border border-[#DBEAFE] text-[15px] font-semibold text-ink-secondary">
          Checking session access...
        </div>
      </div>
    );
  }

  // Resources remain gated until user signs in
  if (!user) {
    return (
      <div className="hero-wash min-h-[75vh] py-16 flex items-center">
        <div className="max-w-lg mx-auto px-5 w-full">
          <div className="p-8 rounded-3xl bg-white border border-[#DBEAFE] soft-card-shadow flex flex-col gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-royal-vivid flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                lock
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="type-label-upper text-royal-vivid">
                MEMBER SIGN IN REQUIRED
              </span>
              <h1 className="type-h2 text-ink-primary">
                Sign In to Access Resources
              </h1>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                Vel Academy Blogs &amp; Study Resources are available after signing in to your
                student or institute account.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('Vel Academy Resources Login', 'login')}
                className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold shadow-sm hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Sign In to View Resources
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Blogs &amp; Study Resources
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Educational Insights &amp; Exam Preparation Guides
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              Practical academic articles, revision strategies and frequently asked guidance for
              students and parents preparing for boards, JEE and NEET.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BLOG_ARTICLES.map((article, idx) => (
              <motion.article
                key={article.title}
                initial={{ opacity: 0, y: 22, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="w-10 h-10 rounded-xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">{article.icon}</span>
                    </span>
                    <span className="type-label-upper bg-white text-royal-vivid px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                      {article.badge}
                    </span>
                  </div>
                  <h2 className="type-h4 text-ink-primary mb-2">{article.title}</h2>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">{article.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions')}
                  className="text-left text-[13px] font-semibold text-royal-vivid hover:text-royal-primary inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Request Academic Guidance</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
};
