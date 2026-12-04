import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [billing, setBilling] = useState<'annual' | 'quarterly'>('annual');

  const tier1Price = billing === 'annual' ? '₹14,999' : '₹18,750';
  const tier2Price = billing === 'annual' ? '₹34,999' : '₹43,500';

  return (
    <section id="pricing" className="py-8 md:py-14 bg-surface-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6 md:gap-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="type-h2 text-ink-primary">
              Simple, Transparent <span className="text-royal-primary">Academy Pricing</span>
            </h2>
            <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-ink-secondary">
              Scale from a single coaching branch to a multi-city institute network.
            </p>
          </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-royal-wash border border-border-soft w-fit">
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-4 py-1.5 rounded-full text-[14px] font-semibold leading-[1.4] tracking-normal transition-colors whitespace-nowrap cursor-pointer ${billing === 'annual'
                    ? 'bg-royal-vivid text-surface-white'
                    : 'text-ink-secondary hover:text-ink-primary'
                  }`}
              >
                Annual (Save 20%)
              </button>
              <button
                type="button"
                onClick={() => setBilling('quarterly')}
                className={`px-4 py-1.5 rounded-full text-[14px] font-semibold leading-[1.4] tracking-normal transition-colors whitespace-nowrap cursor-pointer ${billing === 'quarterly'
                    ? 'bg-royal-vivid text-surface-white'
                    : 'text-ink-secondary hover:text-ink-primary'
                  }`}
              >
                Quarterly
              </button>
            </div>
        </Reveal>

        <StaggerGrid
          stagger={0.09}
          className="-mx-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 lg:mx-0 lg:px-0 lg:scroll-px-0 flex lg:grid lg:grid-cols-3 gap-3.5 lg:gap-6 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 lg:pb-0"
        >
          {/* Tier 1 */}
          <StaggerItem y={24} className="min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-center">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              className="h-full p-7 rounded-lg bg-surface-white border border-border-soft flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="type-h3 text-ink-primary">Foundation Center</h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary">Up to 400 NEET &amp; JEE students</p>
                </div>
                <div className="flex items-baseline gap-1.5 pb-4 border-b border-border-soft">
                  <motion.span
                    key={tier1Price}
                    initial={{ opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="type-stat font-extrabold text-royal-primary"
                  >
                    {tier1Price}
                  </motion.span>
                  <span className="text-[13px] md:text-[14px] text-ink-secondary">/ month</span>
                </div>
                <ul className="flex flex-col gap-2.5 text-[14px] font-normal text-ink-primary">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Instant OMR &amp; CBT ingestion</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>NCERT chapter heatmaps</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Weekly faculty PDFs</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onSelectPlan(`Foundation Center (${billing})`)}
                className="w-full py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Start 14-Day Pilot
              </button>
            </motion.article>
          </StaggerItem>

          {/* Tier 2 */}
          <StaggerItem y={24} className="min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-center">
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              className="h-full p-7 rounded-lg bg-royal-primary text-surface-white border-2 border-royal-vivid soft-card-shadow flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="type-h3 text-surface-white">Growth Academy</h3>
                    <p className="text-[13px] md:text-[14px] font-normal text-surface-white/80">400 to 2,000 active students</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-badge text-amber-text text-[12px] font-semibold leading-[1.4] whitespace-nowrap shrink-0">
                    Most Popular
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5 pb-4 border-b border-surface-white/20">
                  <motion.span
                    key={tier2Price}
                    initial={{ opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                    className="type-stat font-extrabold text-surface-white"
                  >
                    {tier2Price}
                  </motion.span>
                  <span className="text-[13px] md:text-[14px] text-surface-white/80">/ month</span>
                </div>
                <ul className="flex flex-col gap-2.5 text-[14px] font-normal text-surface-white">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-amber-badge" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Everything in Foundation Center</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-amber-badge" aria-hidden="true">
                      check_circle
                    </span>
                    <span>AI All-India Rank &amp; cutoff predictor</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-amber-badge" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Negative-marking &amp; guess audit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-amber-badge" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Automated WhatsApp parent briefs</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onSelectPlan(`Growth Academy (${billing})`)}
                className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white border border-surface-white/25 text-[14px] font-semibold leading-[1.4] tracking-normal hover:bg-surface-white hover:text-royal-primary shadow-[0_10px_24px_-8px_rgba(29,78,216,0.5)] transition-colors cursor-pointer"
              >
                Book Academy Demo
              </button>
            </motion.article>
          </StaggerItem>

          {/* Tier 3 */}
          <StaggerItem y={24} className="min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-center">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              className="h-full p-7 rounded-lg bg-surface-white border border-border-soft flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <h3 className="type-h3 text-ink-primary">Multi-City Network</h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary">2,000+ students across branches</p>
                </div>
                <div className="flex items-baseline gap-1.5 pb-4 border-b border-border-soft">
                  <span className="type-stat font-extrabold text-royal-primary">
                    Custom
                  </span>
                  <span className="text-[13px] md:text-[14px] text-ink-secondary">annual plan</span>
                </div>
                <ul className="flex flex-col gap-2.5 text-[14px] font-normal text-ink-primary">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Cross-branch rank benchmarking</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>White-labeled student portal</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Dedicated data engineer &amp; API</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onSelectPlan('Multi-City Network')}
                className="w-full py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Contact Enterprise Team
              </button>
            </motion.article>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
};
