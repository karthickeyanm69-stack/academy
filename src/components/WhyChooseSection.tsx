import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_FEATURES } from '../data/velAcademyData';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-10 md:py-16 hero-wash border-b border-border-hairline overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6 md:gap-9">
        <Reveal className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="type-label-upper text-royal-vivid">WHY CHOOSE VEL ACADEMY</span>
            <h2 className="type-h2 text-ink-primary">
              Experience That Makes <span className="text-royal-primary">a Difference</span>
            </h2>
            <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-ink-secondary">
              Over 25 years of structured preparation, doubt clarification and student-first mentorship.
            </p>
          </div>
          <span className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink-primary text-surface-white text-[13px] font-semibold shrink-0">
            <span className="text-amber-badge font-bold">25+ Years</span>
            <span>Teaching Legacy</span>
          </span>
        </Reveal>

        {/* Mobile horizontal app cards (< md), Desktop 4x2 grid (>= md) */}
        <StaggerGrid
          stagger={0.05}
          className="-mx-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
        >
          {WHY_CHOOSE_FEATURES.map((item, idx) => (
            <StaggerItem
              key={item.title}
              x={idx % 4 < 2 ? -28 : 28}
              y={16}
              className="min-w-[72%] sm:min-w-[46%] md:min-w-0 snap-start"
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className="h-full p-5 rounded-xl bg-royal-wash/80 border border-border-soft hover:border-royal-vivid/50 hover:bg-surface-white soft-card-shadow flex flex-col gap-3 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-royal-light text-royal-vivid border border-royal-vivid/15 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="type-h4 text-ink-primary">{item.title}</h3>
                  <p className="text-[14px] font-normal text-ink-secondary leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};
