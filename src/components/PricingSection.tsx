import React, { useState } from 'react';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [billing, setBilling] = useState<'annual' | 'quarterly'>('annual');

  const tier1Price = billing === 'annual' ? '₹14,999' : '₹18,750';
  const tier2Price = billing === 'annual' ? '₹34,999' : '₹43,500';

  return (
    <section id="pricing" className="py-14 bg-surface-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-ink-primary">
              Simple, Transparent Academy Pricing
            </h2>
            <p className="text-sm text-ink-secondary">
              Scale from a single coaching branch to a multi-city institute network.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-subtle border border-border-soft w-fit">
            <button
              type="button"
              onClick={() => setBilling('annual')}
              className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                billing === 'annual'
                  ? 'bg-royal-vivid text-surface-white font-bold'
                  : 'text-ink-secondary hover:text-ink-primary font-semibold'
              }`}
            >
              Annual (Save 20%)
            </button>
            <button
              type="button"
              onClick={() => setBilling('quarterly')}
              className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                billing === 'quarterly'
                  ? 'bg-royal-vivid text-surface-white font-bold'
                  : 'text-ink-secondary hover:text-ink-primary font-semibold'
              }`}
            >
              Quarterly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Tier 1 */}
          <article className="p-7 rounded-lg bg-surface-white border border-border-soft flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-bold text-ink-primary">Foundation Center</h3>
                <p className="text-xs text-ink-secondary">Up to 400 NEET &amp; JEE students</p>
              </div>
              <div className="flex items-baseline gap-1.5 pb-4 border-b border-border-soft">
                <span className="font-mono text-3xl font-extrabold text-royal-primary tabular-nums">
                  {tier1Price}
                </span>
                <span className="text-xs text-ink-secondary">/ month</span>
              </div>
              <ul className="flex flex-col gap-2.5 text-xs text-ink-primary">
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
              className="w-full py-2.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
            >
              Start 14-Day Pilot
            </button>
          </article>

          {/* Tier 2 */}
          <article className="p-7 rounded-lg bg-royal-primary text-surface-white border-2 border-royal-vivid soft-card-shadow flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-surface-white">Growth Academy</h3>
                  <p className="text-xs text-surface-white/80">400 to 2,000 active students</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-badge text-amber-text text-[11px] font-bold whitespace-nowrap shrink-0">
                  Most Popular
                </span>
              </div>
              <div className="flex items-baseline gap-1.5 pb-4 border-b border-surface-white/20">
                <span className="font-mono text-3xl font-extrabold text-surface-white tabular-nums">
                  {tier2Price}
                </span>
                <span className="text-xs text-surface-white/80">/ month</span>
              </div>
              <ul className="flex flex-col gap-2.5 text-xs text-surface-white">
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
              className="w-full py-2.5 rounded-DEFAULT bg-surface-white text-royal-primary text-xs font-bold hover:bg-amber-badge hover:text-amber-text transition-colors cursor-pointer"
            >
              Book Academy Demo
            </button>
          </article>

          {/* Tier 3 */}
          <article className="p-7 rounded-lg bg-surface-white border border-border-soft flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="text-lg font-bold text-ink-primary">Multi-City Network</h3>
                <p className="text-xs text-ink-secondary">2,000+ students across branches</p>
              </div>
              <div className="flex items-baseline gap-1.5 pb-4 border-b border-border-soft">
                <span className="font-mono text-3xl font-extrabold text-royal-primary tabular-nums">
                  Custom
                </span>
                <span className="text-xs text-ink-secondary">annual plan</span>
              </div>
              <ul className="flex flex-col gap-2.5 text-xs text-ink-primary">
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
              className="w-full py-2.5 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer"
            >
              Contact Enterprise Team
            </button>
          </article>
        </div>
      </div>
    </section>
  );
};
