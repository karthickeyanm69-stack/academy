import React from 'react';
import { motion } from 'motion/react';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

const REASONS = [
  {
    icon: 'speed',
    title: '18s OMR Ingestion',
    description:
      'Drop raw scanner CSVs or CBT logs and generate batch insights before tea break.',
  },
  {
    icon: 'psychology',
    title: 'AI AIR Predictor',
    description:
      'Calibrated on 4.2M+ historical NEET and JEE answer patterns for accurate rank bands.',
  },
  {
    icon: 'menu_book',
    title: 'NCERT Sub-Topic Map',
    description:
      "Pinpoints exact Class XI & XII units dragging down each batch's average score.",
  },
  {
    icon: 'hub',
    title: 'Multi-Branch Sync',
    description: 'Benchmark faculty impact and student consistency across every city center.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-8 md:py-14 bg-surface-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-5 md:gap-8">
        <Reveal className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="type-h2 text-ink-primary">
              Why Academies Choose <span className="text-royal-primary">Takshila IQ</span>
            </h2>
            <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-ink-secondary">
              Your academic command center for every Sunday test.
            </p>
          </div>
            <span className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink-primary text-surface-white text-[13px] font-semibold">
              <span className="text-amber-badge font-bold">140+</span>
              <span>Kota &amp; Pan-India Centers</span>
            </span>
        </Reveal>

        {/* Mobile horizontal app cards (< md), Desktop 4-col grid (>= md) */}
        <StaggerGrid
          stagger={0.08}
          className="-mx-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
        >
          {REASONS.map((item) => (
            <StaggerItem
              key={item.title}
              y={20}
              className="min-w-[66%] sm:min-w-[46%] md:min-w-0 snap-start"
            >
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="h-full p-4 md:p-3.5 md:-m-3.5 rounded-xl bg-royal-wash/75 md:bg-transparent md:hover:bg-royal-wash/60 border border-border-soft md:border-transparent md:hover:border-border-soft flex flex-col md:flex-row items-start gap-3 md:gap-3.5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-royal-light text-royal-vivid border border-royal-vivid/15 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-lg" aria-hidden="true">
                        {item.icon}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="type-h4 text-ink-primary">{item.title}</h3>
                      <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary leading-[1.65]">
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
