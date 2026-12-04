import React from 'react';
import { motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { FACULTY_PROFILES } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface FacultyPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

const FACULTY_QUALITIES = [
  'Deep subject expertise',
  'Student-friendly teaching approach',
  'Structured lesson delivery',
  'Supportive academic guidance',
  'Focus on clarity and confidence',
];

export const FacultyPage: React.FC<FacultyPageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Our Faculty
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Guided by Knowledge. Driven by Commitment.
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7] max-w-[700px]">
              &ldquo;Great teachers don&apos;t just teach subjects — they inspire curiosity, build
              confidence and guide students towards excellence.&rdquo;
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('Faculty Academic Guidance Enquiry')}
                className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
              >
                Talk to Our Academic Counsellor
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
              >
                Explore Our Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[760px] mb-8">
            <span className="type-label-upper text-royal-vivid">Subject Leadership</span>
            <h2 className="type-h2 text-ink-primary mt-1 mb-2">
              Teaching Philosophy &amp; Academic Departments
            </h2>
            <p className="text-[15px] text-ink-secondary leading-[1.7]">
              At Vel Academy, we believe that effective teaching combines strong subject knowledge
              with empathy, communication and consistent student support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FACULTY_PROFILES.map((item, idx) => (
              <motion.article
                key={item.subject}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-2xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                    </span>
                    <span className="type-label-upper text-royal-vivid bg-white px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                      {item.subject}
                    </span>
                  </div>
                  <h3 className="type-h4 text-ink-primary">{item.name}</h3>
                  <p className="text-[12.5px] font-semibold text-royal-primary mt-1">
                    {item.qualification}
                  </p>
                  <p className="text-[12px] text-ink-secondary">{item.experience}</p>
                  <p className="text-[14px] text-ink-secondary leading-[1.6] mt-3">{item.intro}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl hero-wash border border-[#DBEAFE] p-6 sm:p-7">
            <h3 className="type-h3 text-ink-primary mb-4">Key Faculty Qualities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {FACULTY_QUALITIES.map((quality) => (
                <div
                  key={quality}
                  className="rounded-xl bg-white border border-border-hairline px-4 py-3 flex items-center gap-2 text-[13.5px] font-semibold text-ink-primary"
                >
                  <span className="material-symbols-outlined text-emerald-pos text-[18px]">
                    verified
                  </span>
                  <span>{quality}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

