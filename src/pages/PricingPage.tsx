import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal, SMOOTH_EASE } from '../components/MotionPrimitives';
import { PricingSection } from '../components/PricingSection';
import { PRICING_COMPARISON, PRICING_FAQS } from '../data/pagesData';

interface PricingPageProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onSelectPlan }) => {
  const [studentCount, setStudentCount] = useState<number>(850);
  const [branchCount, setBranchCount] = useState<number>(2);
  const [openFaqId, setOpenFaqId] = useState<string>(PRICING_FAQS[0].id);

  const recommendation = useMemo(() => {
    if (studentCount <= 400 && branchCount === 1) {
      return {
        plan: 'Foundation Center',
        monthly: '₹14,999 / mo (annual)',
        hoursSaved: Math.round(studentCount * 0.014 + 4),
        note: 'Ideal for a focused single-branch coaching center automating Sunday OMR scoring and NCERT heatmaps.',
      };
    }
    if (studentCount <= 2000 && branchCount <= 3) {
      return {
        plan: 'Growth Academy',
        monthly: '₹34,999 / mo (annual)',
        hoursSaved: Math.round(studentCount * 0.016 + branchCount * 4),
        note: 'Includes AI Top-1K AIR Predictor, Negative-Marking Guess Audits, and automated bilingual WhatsApp briefs.',
      };
    }
    return {
      plan: 'Multi-City Network',
      monthly: 'Custom annual plan',
      hoursSaved: Math.round(studentCount * 0.018 + branchCount * 6),
      note: 'Includes cross-branch faculty benchmarking, white-labeled student portal, and dedicated data engineer SLA.',
    };
  }, [studentCount, branchCount]);

  const renderCell = (value: string | boolean) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center justify-center text-emerald-pos" aria-label="Included">
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            check_circle
          </span>
        </span>
      );
    }
    if (value === false) {
      return (
        <span className="text-ink-secondary/50 font-mono text-xs" aria-label="Not included">
          —
        </span>
      );
    }
    return <span className="text-xs font-semibold text-ink-primary">{value}</span>;
  };

  return (
    <div className="bg-surface-white">
      {/* Pricing Page Hero + Interactive Estimator */}
      <section className="hero-wash border-b border-border-soft py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <span className="type-label-upper text-royal-vivid">
              TRANSPARENT INSTITUTE PLANS
            </span>
            <h1 className="type-h1 text-ink-primary text-balance">
              Predictable Pricing Built for Coaching Batches.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              No per-scan OMR surcharges or hidden WhatsApp setup surprises. Start with a 14-day
              live pilot using your existing Sunday mock tests.
            </p>
          </div>

          {/* Interactive Plan & Weekly Hours Saved Estimator */}
          <div className="lg:col-span-6 p-6 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2 border-b border-border-soft pb-3">
              <span className="text-sm font-extrabold text-ink-primary">
                Academy Plan &amp; Time-Saved Estimator
              </span>
              <span className="font-mono text-xs font-bold text-royal-vivid tabular-nums">
                {studentCount.toLocaleString('en-IN')} students · {branchCount}{' '}
                {branchCount === 1 ? 'branch' : 'branches'}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="students-slider" className="font-semibold text-ink-primary">
                    Active NEET / JEE Students
                  </label>
                  <span className="font-mono font-bold text-royal-primary tabular-nums">
                    {studentCount.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="students-slider"
                  type="range"
                  min={150}
                  max={3500}
                  step={50}
                  value={studentCount}
                  onChange={(e) => setStudentCount(Number(e.target.value))}
                  className="w-full accent-royal-vivid cursor-pointer"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="branches-slider" className="font-semibold text-ink-primary">
                    Coaching Branches / Centers
                  </label>
                  <span className="font-mono font-bold text-royal-primary tabular-nums">
                    {branchCount}
                  </span>
                </div>
                <input
                  id="branches-slider"
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={branchCount}
                  onChange={(e) => setBranchCount(Number(e.target.value))}
                  className="w-full accent-royal-vivid cursor-pointer"
                />
              </div>
            </div>

            <div className="p-4 rounded-md bg-royal-light/60 border border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-bold uppercase text-royal-vivid">
                  Recommended Plan · Saves ~{recommendation.hoursSaved} hrs/week
                </span>
                <span className="text-base font-extrabold text-ink-primary">
                  {recommendation.plan}{' '}
                  <span className="font-mono text-sm font-bold text-royal-primary">
                    ({recommendation.monthly})
                  </span>
                </span>
                <p className="text-xs text-ink-secondary mt-0.5">{recommendation.note}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectPlan(`${recommendation.plan} (${studentCount} students, ${branchCount} branches)`)
                }
                className="shrink-0 px-4 py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Proposal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core 3-Tier Cards (Reused from Home) */}
      <PricingSection onSelectPlan={onSelectPlan} />

      {/* Full Feature Comparison Matrix */}
      <section className="py-12 bg-surface-subtle border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <Reveal>
              <h2 className="type-h2 text-ink-primary">
                Full Capability Comparison
              </h2>
                <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] mt-1">
                  Every plan includes secure single-tenant student data isolation and zero-hardware OMR
                  CSV compatibility.
                </p>
              </Reveal>

              <Reveal delay={0.08} className="overflow-x-auto rounded-lg bg-surface-white border border-border-soft">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-subtle border-b border-border-soft text-xs font-bold text-ink-primary">
                      <th className="py-3.5 px-5">Platform Capability</th>
                      <th className="py-3.5 px-4 text-center">Foundation Center</th>
                      <th className="py-3.5 px-4 text-center text-royal-primary bg-royal-light/40">
                        Growth Academy
                      </th>
                      <th className="py-3.5 px-4 text-center">Multi-City Network</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft text-xs">
                    {PRICING_COMPARISON.map((row) => (
                      <tr key={row.feature} className="hover:bg-surface-subtle/50">
                        <td className="py-3.5 px-5">
                          <span className="font-semibold text-ink-primary block">{row.feature}</span>
                          <span className="text-[11px] text-ink-secondary">{row.category}</span>
                        </td>
                        <td className="py-3.5 px-4 text-center">{renderCell(row.foundation)}</td>
                        <td className="py-3.5 px-4 text-center bg-royal-light/20">
                          {renderCell(row.growth)}
                        </td>
                        <td className="py-3.5 px-4 text-center">{renderCell(row.network)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            </div>
          </section>

          {/* Animated Impact Boxes */}
          <ImpactStatsBanner />

          {/* Interactive Pricing FAQs */}
          <section className="py-14 bg-surface-white">
            <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6">
              <Reveal className="text-center flex flex-col gap-1">
                  <h2 className="type-h2 text-ink-primary">
                    Frequently Asked Academy Questions
                  </h2>
                    <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
                      Everything academic directors and IT coordinators ask before their first Sunday pilot.
                    </p>
                  </Reveal>

                  <Reveal delay={0.08} className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-lg bg-surface-white overflow-hidden">
                    {PRICING_FAQS.map((faq) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div key={faq.id} className="flex flex-col">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                            className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-surface-subtle/60 transition-colors cursor-pointer"
                          >
                            <span className="text-sm font-bold text-ink-primary">{faq.question}</span>
                            <span
                              className={`material-symbols-outlined text-lg text-royal-vivid shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                                }`}
                              aria-hidden="true"
                            >
                              expand_more
                            </span>
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                key="faq-body"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 pb-5 text-xs text-ink-secondary leading-relaxed">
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
            </div>
            );
};
