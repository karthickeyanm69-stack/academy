import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VEL_FAQS } from '../data/velAcademyData';
import { Reveal, SMOOTH_EASE } from './MotionPrimitives';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(VEL_FAQS[0].id);

  return (
    <section className="py-12 md:py-16 hero-wash border-t border-border-soft">
      <div className="max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-6">
        <Reveal className="text-center flex flex-col gap-1.5">
          <span className="type-label-upper text-royal-vivid">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="type-h2 text-ink-primary">
            Everything You Need to Know About <span className="text-royal-primary">Vel Academy</span>
          </h2>
          <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
            Answers for parents and students regarding JEE, NEET, crash courses, academic tuitions and admissions.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-xl bg-surface-white soft-card-shadow overflow-hidden">
          {VEL_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full px-5 md:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-royal-wash/60 transition-colors cursor-pointer"
                >
                  <span className="text-[15px] font-semibold text-ink-primary">{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-lg text-royal-vivid shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`faq-${faq.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 md:px-6 pb-5 text-[14px] md:text-[15px] text-ink-secondary leading-[1.7]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

