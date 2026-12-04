import React from 'react';
import { motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { ACHIEVEMENT_CATEGORIES, TESTIMONIAL_SLOTS } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface OutcomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

export const ResultsPage: React.FC<OutcomePageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Results &amp; Achievements
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              Celebrating Effort, Dedication and Achievement
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7] max-w-[700px]">
              For over 25 years, Vel Academy has supported students in building strong academic
              foundations and achieving meaningful academic milestones. Student results reflect
              consistent effort, guidance and preparation across authentic, consent-verified records.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/testimonials')}
                className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
              >
                Read Student Testimonials
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('Results Page Admission Enquiry')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-[720px]">
            <span className="type-label-upper text-royal-vivid">
              Student Achievements Showcase
            </span>
            <h2 className="type-h2 text-ink-primary mt-1">
              Authentic Achievement Record Categories
            </h2>
            <p className="text-[15px] text-ink-secondary mt-1.5 leading-[1.65]">
              Vel Academy publishes only authentic student results, scores, ranks and photographs
              provided with explicit student and parent consent.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ACHIEVEMENT_CATEGORIES.map((item, idx) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-11 h-11 rounded-2xl bg-white text-royal-vivid border border-[#DBEAFE] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                  </span>
                  <span className="type-label-upper bg-white text-royal-primary px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                    Verified Record
                  </span>
                </div>
                <h3 className="type-h4 text-ink-primary mb-1.5">{item.category}</h3>
                <p className="text-[13.5px] sm:text-[14px] text-ink-secondary leading-[1.6]">
                  Details displayed upon verified batch release: {item.fields}.
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const TestimonialsPage: React.FC<OutcomePageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[820px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              Student &amp; Parent Voices
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">
              What Students and Parents Say About Vel Academy
            </h1>
            <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7] max-w-[700px]">
              Stories of commitment, conceptual clarity and personal growth shared directly by our
              verified learners and families.
            </p>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <motion.blockquote
                key={slot.programme}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <span className="material-symbols-outlined text-royal-vivid text-[28px] mb-2">
                    format_quote
                  </span>
                  <p className="text-[15px] text-ink-primary font-medium leading-[1.65]">
                    &ldquo;{slot.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-4 border-t border-[#DBEAFE]/70">
                  <div className="text-[14px] font-bold text-ink-primary">{slot.author}</div>
                  <div className="text-[12.5px] font-semibold text-royal-vivid">{slot.programme}</div>
                  <div className="text-[11.5px] text-ink-secondary">{slot.year}</div>
                </footer>
              </motion.blockquote>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('Testimonials Admission Enquiry')}
              className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/results')}
              className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold cursor-pointer"
            >
              View Results &amp; Achievements
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

