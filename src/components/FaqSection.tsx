import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { VEL_FAQS } from '../data/velAcademyData';
import type { PageRoute } from '../router';
import { Reveal, SMOOTH_EASE } from './MotionPrimitives';

interface FaqSectionProps {
  surface?: 'white' | 'wash';
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  surface = 'wash',
  compact = false,
  onNavigate,
}) => {
  const items = compact ? VEL_FAQS.slice(0, 5) : VEL_FAQS;
  const [openFaqId, setOpenFaqId] = useState<string>(compact ? '' : items[0].id);

  return (
    <section
      className={`py-10 md:py-14 border-t border-border-soft ${
        surface === 'white' ? 'bg-surface-white' : 'hero-wash'
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col gap-5">
        <Reveal className="text-center flex flex-col gap-1">
          <span className="type-label-upper text-royal-vivid">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="type-h2 text-ink-primary">
            Quick Answers About <span className="text-royal-primary">Vel Academy</span>
          </h2>
        </Reveal>

        <Reveal
          delay={0.05}
          className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-2xl bg-surface-white soft-card-shadow overflow-hidden"
        >
          {items.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full px-4 sm:px-6 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-royal-wash/60 transition-colors cursor-pointer"
                >
                  <span className="text-[14.5px] sm:text-[15px] font-semibold text-ink-primary">
                    {faq.question}
                  </span>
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
                      <div className="px-4 sm:px-6 pb-4 text-[13.5px] sm:text-[14.5px] text-ink-secondary leading-[1.65]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>

        {compact && onNavigate && (
          <div className="text-center">
            <a
              href="/faq"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/faq');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-royal-vivid hover:text-royal-primary"
            >
              <span>View All {VEL_FAQS.length} FAQs</span>
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
