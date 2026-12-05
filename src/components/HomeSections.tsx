import React from 'react';
import { motion } from 'motion/react';
import { BLOG_ARTICLES } from '../data/blogData';
import {
  COACHING_PROGRAMMES,
  TEACHING_METHODOLOGY_STEPS,
  TESTIMONIAL_SLOTS,
  UPCOMING_BATCHES,
  VEL_CONTACT_DETAILS,
} from '../data/velAcademyData';
import type { PageRoute } from '../router';
import { AdmissionEnquiryForm } from './AdmissionEnquiryForm';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface SectionNavProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal?: (source: string, mode?: 'demo' | 'login') => void;
}

/* 05. JEE, NEET and Crash Course Programmes */
export const ProgrammesSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section
      id="programmes"
      className="py-10 md:py-14 hero-wash border-b border-border-hairline overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-5 md:mb-7 px-5 sm:px-0">
          <Reveal x={-32} y={10}>
            <div className="type-label-upper text-royal-vivid mb-1">Our Coaching Programmes</div>
            <h2 className="type-h2 text-ink-primary">
              JEE, NEET, Crash Courses &amp; Tuitions
            </h2>
          </Reveal>
          <Reveal x={32} y={10} delay={0.05}>
            <a
              href="/courses"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/courses');
              }}
              className="self-start sm:self-auto inline-flex items-center gap-1 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary bg-white px-4 py-1.5 rounded-full border border-[#DBEAFE] transition-colors shrink-0"
            >
              <span>Explore Courses</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </a>
          </Reveal>
        </div>

        <StaggerGrid
          stagger={0.06}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {COACHING_PROGRAMMES.map((item, idx) => (
            <StaggerItem
              key={item.id}
              x={idx < 2 ? -30 : 30}
              y={18}
              className="w-[74vw] max-w-[285px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <motion.article
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                onClick={() => onNavigate(item.route)}
                className="h-full rounded-2xl border border-[#DBEAFE]/80 bg-white p-4 sm:p-5 shadow-[0_6px_20px_-14px_rgba(30,58,138,0.16)] hover:border-[#93C5FD] transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                    </span>
                    <span className="type-label-upper px-2.5 py-0.5 rounded-full bg-[#F4F7FC] text-royal-primary border border-[#DBEAFE]">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="type-h4 text-ink-primary mb-1.5">{item.title}</h3>
                  <p className="text-[13px] sm:text-[13.5px] text-ink-secondary leading-[1.55] line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border-hairline flex items-center justify-between text-[13px] font-semibold text-royal-vivid">
                  <span>{item.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

/* 06. About Vel Academy (Opposing Left & Right Split Glide) */
export const WelcomeSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section
      id="about-home"
      className="py-10 md:py-14 bg-surface-white border-b border-border-hairline/70 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          <Reveal x={-44} y={10} duration={0.58} className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-2.5">
              About Vel Academy
            </div>
            <h2 className="type-h2 text-ink-primary mb-3">
              A Legacy of Excellence. Shaping Your Future.
            </h2>
            <p className="text-[14.5px] sm:text-[15.5px] text-ink-secondary leading-[1.65] max-w-[540px]">
              For over 25 years, Vel Academy has paired trusted academic tuitions with specialised
              JEE Main &amp; Advanced and NEET UG preparation to build confident, lifelong
              learners.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => onNavigate('/about-us')}
                className="inline-flex items-center gap-2 bg-royal-vivid hover:bg-royal-primary text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full shadow-[0_6px_18px_-4px_rgba(29,78,216,0.35)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Discover Our Legacy</span>
                <span className="material-symbols-outlined text-[17px]">arrow_forward</span>
              </button>
            </div>
          </Reveal>

          <Reveal x={44} y={10} delay={0.08} duration={0.58} className="lg:col-span-6">
            <div className="rounded-2xl md:rounded-3xl hero-wash border border-[#DBEAFE] p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-[#DBEAFE]">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-xl bg-royal-vivid text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[19px]">school</span>
                  </span>
                  <div>
                    <div className="type-label-upper text-royal-vivid">Teaching Legacy</div>
                    <div className="text-[15px] font-extrabold text-ink-primary leading-tight">
                      25+ Years of Trust
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline-flex text-[11.5px] font-semibold text-royal-primary bg-white px-3 py-1 rounded-full border border-[#DBEAFE]">
                  Student-First Approach
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon: 'menu_book', title: 'Concept Clarity', sub: 'Strong fundamentals' },
                  { icon: 'fact_check', title: 'Mock Practice', sub: 'Weekly assessments' },
                  { icon: 'support_agent', title: 'Doubt Support', sub: 'Personal guidance' },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    className="rounded-xl bg-white border border-border-hairline px-2.5 py-3 sm:px-3.5 sm:py-3.5 text-center flex flex-col items-center gap-1"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-royal-vivid flex items-center justify-center">
                      <span className="material-symbols-outlined text-[17px]">{item.icon}</span>
                    </span>
                    <div className="text-[12px] sm:text-[13.5px] font-bold text-ink-primary leading-tight mt-0.5">
                      {item.title}
                    </div>
                    <div className="text-[11px] sm:text-[12px] text-ink-secondary leading-tight">
                      {item.sub}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* 08. Teaching Methodology */
export const MethodologySection: React.FC = () => {
  return (
    <section className="py-10 md:py-14 bg-surface-white border-b border-border-hairline overflow-x-clip">
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <Reveal x={-32} y={10} className="mb-5 md:mb-7 px-5 sm:px-0">
          <div className="type-label-upper text-royal-vivid mb-1">Our Teaching Methodology</div>
          <h2 className="type-h2 text-ink-primary">A Systematic Path to Academic Success</h2>
        </Reveal>

        <StaggerGrid
          stagger={0.05}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-2 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:gap-3.5 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {TEACHING_METHODOLOGY_STEPS.map((item, idx) => (
            <StaggerItem
              key={item.step}
              x={idx < 3 ? -24 : 24}
              y={16}
              className="w-[64vw] max-w-[220px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full rounded-2xl hero-wash border border-[#DBEAFE]/80 p-4 hover:border-royal-vivid transition-all"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white text-royal-vivid flex items-center justify-center border border-[#DBEAFE]">
                    <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                  </span>
                  <span className="text-[11px] font-bold text-royal-primary bg-white px-2 py-0.5 rounded-full border border-[#DBEAFE]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-[15px] font-bold text-ink-primary mb-1">{item.title}</h3>
                <p className="text-[12.5px] text-ink-secondary leading-[1.45]">{item.description}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

/* 09. Upcoming Batches */
export const UpcomingBatchesSection: React.FC<SectionNavProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <section className="py-10 md:py-14 hero-wash border-b border-border-hairline overflow-x-clip">
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-5 md:mb-7 px-5 sm:px-0">
          <Reveal x={-32} y={10}>
            <span className="type-label-upper text-royal-vivid">Upcoming Batches</span>
            <h2 className="type-h2 text-ink-primary mt-1">
              Admissions Open for JEE, NEET &amp; Tuitions
            </h2>
          </Reveal>
          <Reveal x={32} y={10} delay={0.05}>
            <button
              type="button"
              onClick={() => onNavigate('/admissions')}
              className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[13px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              Check Batch Availability
            </button>
          </Reveal>
        </div>

        <StaggerGrid
          stagger={0.06}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {UPCOMING_BATCHES.map((batch, idx) => (
            <StaggerItem
              key={batch.id}
              x={idx < 2 ? -30 : 30}
              y={18}
              className="w-[74vw] max-w-[285px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full rounded-2xl bg-white border border-[#DBEAFE] p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-royal-vivid transition-all shadow-xs"
              >
                <div>
                  <span className="inline-flex type-label-upper bg-amber-badge text-[#78350F] px-2.5 py-0.5 rounded-full border border-[#FCD34D]/60 mb-2.5">
                    {batch.badge}
                  </span>
                  <h3 className="text-[15.5px] font-bold text-ink-primary mb-1">{batch.title}</h3>
                  <p className="text-[12.5px] font-semibold text-royal-primary">{batch.audience}</p>
                  <p className="text-[12.5px] text-ink-secondary mt-1 leading-[1.45]">
                    {batch.scheduleStatus}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border-hairline">
                  <a
                    href={batch.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(batch.route);
                    }}
                    className="text-[12.5px] font-semibold text-royal-vivid hover:text-royal-primary"
                  >
                    Syllabus →
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal
                        ? onOpenModal(`Upcoming Batch: ${batch.title}`, 'demo')
                        : onNavigate('/admissions')
                    }
                    className="text-[12.5px] font-semibold text-ink-primary hover:text-royal-vivid cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

/* 10. Student and Parent Testimonials */
export const HomeTestimonialsSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section className="py-10 md:py-14 bg-surface-white border-b border-border-hairline overflow-x-clip">
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-5 md:mb-7 px-5 sm:px-0">
          <Reveal x={-32} y={10}>
            <span className="type-label-upper text-royal-vivid">
              Student &amp; Parent Testimonials
            </span>
            <h2 className="type-h2 text-ink-primary mt-1">
              What Our Families &amp; Learners Say
            </h2>
          </Reveal>
          <Reveal x={32} y={10} delay={0.05}>
            <a
              href="/testimonials"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/testimonials');
              }}
              className="self-start sm:self-auto inline-flex items-center gap-1 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary bg-[#EEF2FF] px-4 py-1.5 rounded-full border border-[#DBEAFE] shrink-0"
            >
              <span>Testimonials</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </a>
          </Reveal>
        </div>

        <StaggerGrid
          stagger={0.06}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <StaggerItem
              key={slot.programme}
              x={idx === 0 ? -30 : idx === 2 ? 30 : 0}
              y={idx === 1 ? 26 : 16}
              className="w-[74vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <motion.blockquote
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full rounded-2xl hero-wash border border-[#DBEAFE] p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="material-symbols-outlined text-royal-vivid text-[20px] mb-1">
                    format_quote
                  </span>
                  <p className="text-[13.5px] sm:text-[14px] font-medium text-ink-primary leading-[1.55]">
                    &ldquo;{slot.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-2.5 border-t border-[#DBEAFE]/70">
                  <div className="text-[13px] font-bold text-ink-primary">{slot.author}</div>
                  <div className="text-[11.5px] font-semibold text-royal-vivid">
                    {slot.programme}
                  </div>
                </footer>
              </motion.blockquote>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

/* 14. Latest Educational Blogs */
export const HomeBlogsSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  const featured = BLOG_ARTICLES.slice(0, 3);

  return (
    <section className="py-10 md:py-14 hero-wash border-y border-border-hairline overflow-x-clip">
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 mb-5 md:mb-7 px-5 sm:px-0">
          <Reveal x={-32} y={10}>
            <span className="type-label-upper text-royal-vivid">Vel Academy Learning Hub</span>
            <h2 className="type-h2 text-ink-primary mt-1">Latest Study Guides &amp; Articles</h2>
          </Reveal>
          <Reveal x={32} y={10} delay={0.05}>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="self-start sm:self-auto inline-flex items-center gap-1 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary bg-white px-4 py-1.5 rounded-full border border-[#DBEAFE] shrink-0"
            >
              <span>All 15 Study Guides</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </a>
          </Reveal>
        </div>

        <StaggerGrid
          stagger={0.06}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-2 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {featured.map((article, idx) => (
            <StaggerItem
              key={article.slug}
              x={idx === 0 ? -30 : idx === 2 ? 30 : 0}
              y={idx === 1 ? 26 : 16}
              className="w-[74vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start"
            >
              <motion.a
                href={`/blog/${article.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${article.slug}`);
                }}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full rounded-2xl bg-white border border-[#DBEAFE] p-4 sm:p-5 flex flex-col justify-between gap-3 hover:border-royal-vivid transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="type-label-upper bg-[#F4F7FC] text-royal-vivid px-2.5 py-0.5 rounded-full border border-[#DBEAFE]">
                      {article.category}
                    </span>
                    <span className="text-[11.5px] text-ink-secondary">{article.readTime}</span>
                  </div>
                  <h3 className="text-[15px] sm:text-[16px] font-bold text-ink-primary leading-[1.35]">
                    {article.title}
                  </h3>
                </div>
                <span className="text-[12.5px] font-semibold text-royal-vivid inline-flex items-center gap-1">
                  <span>Read Guide</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </span>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

/* 16. Contact and Google Maps (Opposing Left & Right Split Glide) */
export const HomeContactMapSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section
      id="home-contact"
      className="py-10 md:py-14 bg-surface-white border-t border-border-hairline overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal x={-32} y={12} className="mb-6">
          <span className="type-label-upper text-royal-vivid">Contact &amp; Campus Access</span>
          <h2 className="type-h2 text-ink-primary mt-1">Connect with Vel Academy Admissions</h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Reveal x={-42} y={10} duration={0.58} className="lg:col-span-5 flex flex-col gap-3.5">
            <div className="rounded-2xl hero-wash border border-[#DBEAFE] p-4 sm:p-5 grid grid-cols-2 gap-3.5">
              {VEL_CONTACT_DETAILS.map((item) => (
                <div key={item.label} className="flex items-start gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.5px] text-royal-vivid">
                      {item.label}
                    </div>
                    <div className="text-[13px] font-bold text-ink-primary truncate">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl hero-wash border border-dashed border-[#93C5FD] px-4 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="material-symbols-outlined text-royal-vivid text-[22px] shrink-0">
                  location_on
                </span>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-ink-primary">
                    Google Maps &amp; Directions
                  </div>
                  <div className="text-[12px] text-ink-secondary truncate">
                    Campus map link to be confirmed
                  </div>
                </div>
              </div>
              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/admissions');
                }}
                className="text-[12.5px] font-semibold text-royal-vivid hover:text-royal-primary whitespace-nowrap shrink-0"
              >
                Admissions →
              </a>
            </div>
          </Reveal>

          <Reveal x={42} y={10} delay={0.08} duration={0.58} className="lg:col-span-7">
            <AdmissionEnquiryForm sourceLabel="Homepage Contact & Maps Enquiry" />
          </Reveal>
        </div>
      </div>
    </section>
  );
};
