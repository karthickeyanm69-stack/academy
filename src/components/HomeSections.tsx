import React from 'react';
import { motion } from 'motion/react';
import {
  COACHING_PROGRAMMES,
  TEACHING_METHODOLOGY_STEPS,
} from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface SectionNavProps {
  onNavigate: (route: PageRoute) => void;
}

export const WelcomeSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline/70">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Welcome to Vel Academy
            </div>
            <h2 className="type-h2 text-ink-primary mb-4">
              A Legacy of Excellence. A Commitment to Your Future.
            </h2>
            <div className="space-y-3.5 text-[15px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              <p>
                For over 25 years, Vel Academy has been committed to academic
                excellence and quality education. Our journey is built on a
                simple belief: every student has the potential to achieve
                extraordinary things with the right guidance, discipline and
                learning environment.
              </p>
              <p>
                With a strong foundation in academic tuitions, Vel Academy is
                now focused on empowering aspiring engineers and doctors through
                specialised JEE and NEET coaching programmes.
              </p>
              <p>
                Our approach combines conceptual understanding, structured
                preparation, consistent practice and academic guidance to help
                students overcome challenges and achieve their educational goals.
              </p>
              <p className="text-ink-primary font-medium">
                At Vel Academy, we don&apos;t just prepare students for
                examinations. We help them develop the knowledge, confidence and
                mindset needed for lifelong success.
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold px-6 py-3 rounded-full shadow-[0_6px_18px_-4px_rgba(29,78,216,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <span>Discover Our Legacy</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl hero-wash border border-[#DBEAFE] p-6 sm:p-7 shadow-[0_12px_36px_-18px_rgba(30,58,138,0.16)]">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-11 h-11 rounded-2xl bg-royal-vivid text-white flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-[22px]">
                    school
                  </span>
                </span>
                <div>
                  <div className="type-label-upper text-royal-vivid">
                    Academic Foundation
                  </div>
                  <div className="type-h4 text-ink-primary">
                    25+ Years of Teaching Trust
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {[
                  {
                    icon: 'menu_book',
                    title: 'Conceptual Understanding',
                    desc: 'Deep clarity from school fundamentals to entrance mastery.',
                  },
                  {
                    icon: 'fact_check',
                    title: 'Consistent Practice & Assessment',
                    desc: 'Regular evaluations to identify learning gaps early.',
                  },
                  {
                    icon: 'support_agent',
                    title: 'Personal Academic Guidance',
                    desc: 'Supportive environment built around confidence and discipline.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white border border-border-hairline px-4 py-3.5 flex items-start gap-3 hover:border-[#93C5FD] transition-colors"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[19px]">
                        {pillar.icon}
                      </span>
                    </span>
                    <div>
                      <div className="text-[14px] font-bold text-ink-primary">
                        {pillar.title}
                      </div>
                      <p className="text-[13px] text-ink-secondary leading-[1.45] mt-0.5">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const ProgrammesSection: React.FC<SectionNavProps> = ({ onNavigate }) => {
  return (
    <section
      id="programmes"
      className="py-12 md:py-16 hero-wash border-b border-border-hairline"
    >
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 px-5 sm:px-0">
          <div>
            <div className="type-label-upper text-royal-vivid mb-1">
              Our Coaching Programmes
            </div>
            <h2 className="type-h2 text-ink-primary">
              Focused Preparation Across Every Stage
            </h2>
            <p className="text-[14px] sm:text-[15px] text-ink-secondary mt-1.5 max-w-[660px] leading-[1.6]">
              Explore specialised JEE, NEET, crash course and school academic
              tuition programmes shaped by 25+ years of educational experience.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/courses')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary bg-white px-4 py-2 rounded-full border border-[#DBEAFE] transition-colors cursor-pointer shrink-0"
          >
            <span>Explore Courses</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0">
          {COACHING_PROGRAMMES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => onNavigate(item.route)}
              className="w-[78vw] max-w-[310px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl border border-[#DBEAFE]/80 bg-white p-5 sm:p-6 shadow-[0_8px_24px_-16px_rgba(30,58,138,0.18)] hover:border-[#93C5FD] hover:shadow-[0_18px_36px_-18px_rgba(29,78,216,0.28)] transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">
                      {item.icon}
                    </span>
                  </span>
                  <span className="type-label-upper px-2.5 py-1 rounded-full bg-[#F4F7FC] text-royal-primary border border-[#DBEAFE]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="type-h4 text-ink-primary mb-2">{item.title}</h3>
                <p className="text-[13.5px] sm:text-[14px] text-ink-secondary leading-[1.6]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border-hairline flex items-center justify-between text-[13.5px] font-semibold text-royal-vivid">
                <span>{item.ctaLabel}</span>
                <span className="material-symbols-outlined text-[17px]">
                  arrow_forward
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const MethodologySection: React.FC = () => {
  return (
    <section className="py-12 md:py-16 hero-wash border-b border-border-hairline">
      <div className="max-w-[1280px] mx-auto sm:px-6 lg:px-8">
        <div className="mb-7 px-5 sm:px-0">
          <div className="type-label-upper text-royal-vivid mb-1">
            Our Teaching Methodology
          </div>
          <h2 className="type-h2 text-ink-primary">
            A Systematic Approach to Academic Success
          </h2>
          <p className="text-[14px] sm:text-[15px] text-ink-secondary mt-1.5 max-w-[620px] leading-[1.6]">
            Six clear stages guide every learner from foundational understanding
            to examination readiness.
          </p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pl-5 pr-4 scroll-pl-5 scroll-pr-4 no-scrollbar pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
          {TEACHING_METHODOLOGY_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4 }}
              className="w-[74vw] max-w-[290px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-2xl bg-white border border-[#DBEAFE]/80 p-5 shadow-[0_6px_20px_-14px_rgba(30,58,138,0.16)] hover:border-royal-vivid transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    {item.icon}
                  </span>
                </span>
                <span className="text-[12px] font-extrabold text-royal-primary bg-[#EEF2FF] px-2.5 py-1 rounded-full">
                  Step {item.step}
                </span>
              </div>
              <h3 className="type-h4 text-ink-primary mb-1.5">{item.title}</h3>
              <p className="text-[13.5px] sm:text-[14px] text-ink-secondary leading-[1.55]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

