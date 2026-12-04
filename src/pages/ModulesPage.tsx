import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { MODULE_DETAILS } from '../data/pagesData';
import { CORE_MODULES, CoreModule } from '../data/takshilaData';
import { PageRoute } from '../router';

interface ModulesPageProps {
  selectedModuleId: string | null;
  onSelectModuleId: (id: string) => void;
  onSelectKpi: (idx: number) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

type CategoryFilter = 'All' | 'Ingestion' | 'Rank AI' | 'Faculty & Parents';

const CATEGORY_TABS: CategoryFilter[] = ['All', 'Ingestion', 'Rank AI', 'Faculty & Parents'];

const SUNDAY_TIMELINE = [
  {
    time: '02:00 PM',
    title: 'OMR & CBT Ingestion',
    detail: 'Drop raw scanner CSVs or CBT shift logs from 500+ students — validated in 18 seconds.',
    icon: 'document_scanner',
  },
  {
    time: '02:01 PM',
    title: 'AIR & Negative Drag Engine',
    detail: 'Predicts Top-1,000 AIR bands and isolates last-25-minute impulsive guesses automatically.',
    icon: 'psychology',
  },
  {
    time: '02:05 PM',
    title: 'WhatsApp Parent Scorecards',
    detail: 'Dispatches bilingual rank & chapter briefs to every parent with 98.4% read confirmation.',
    icon: 'mark_chat_read',
  },
  {
    time: 'Monday 07:00 AM',
    title: 'HOD Remedial Drills',
    detail: 'Physics, Chemistry, Biology & Math HODs open targeted NCERT drill sheets for weak units.',
    icon: 'assignment',
  },
];

export const ModulesPage: React.FC<ModulesPageProps> = ({
  selectedModuleId,
  onSelectModuleId,
  onSelectKpi,
  onNavigate,
  onOpenModal,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('All');

  const filteredModules = useMemo(() => {
    if (category === 'All') return CORE_MODULES;
    return CORE_MODULES.filter((m) => MODULE_DETAILS[m.id]?.category === category);
  }, [category]);

  const activeModule: CoreModule =
    filteredModules.find((m) => m.id === selectedModuleId) ??
    CORE_MODULES.find((m) => m.id === selectedModuleId) ??
    filteredModules[0] ??
    CORE_MODULES[0];

  const activeDetail = MODULE_DETAILS[activeModule.id];

  const handleLaunchInStudio = (mod: CoreModule) => {
    onSelectKpi(mod.linkedKpiIndex);
    onNavigate('/kpi-studio');
  };

  return (
    <div className="bg-surface-white">
      {/* Page Hero Header */}
      <section className="hero-wash border-b border-border-soft py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <Reveal y={16} className="flex flex-col gap-3 max-w-2xl">
            <span className="type-label-upper text-royal-vivid">
              8 PURPOSE-BUILT DIAGNOSTIC ENGINES
            </span>
            <h1 className="type-h1 text-ink-primary text-balance">
              Every Module Needed to Turn Sunday Tests Into Top Ranks.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              From 18-second OMR ingestion to bilingual WhatsApp parent briefs, explore how each
              Takshila IQ engine powers NEET UG, JEE Main, and JEE Advanced coaching batches.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div
              role="tablist"
              aria-label="Filter analytics modules"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${isSelected
                        ? 'bg-royal-vivid text-surface-white font-bold'
                        : 'text-ink-secondary hover:text-royal-primary font-semibold'
                      }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/kpi-studio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Try Modules in Live KPI Studio</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Module Explorer (Grid + Deep Inspector) */}
      <section className="py-12 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Module Cards Grid (Horizontal snap rail on mobile) */}
          <StaggerGrid
            stagger={0.05}
            className="lg:col-span-7 -mx-6 px-6 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 gap-3.5 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 sm:pb-0"
          >
            {filteredModules.map((mod) => {
              const detail = MODULE_DETAILS[mod.id];
              const isSelected = mod.id === activeModule.id;
              return (
                <StaggerItem key={mod.id} y={18} className="min-w-[74%] sm:min-w-0 snap-start">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    onClick={() => onSelectModuleId(mod.id)}
                    className={`w-full h-full text-left p-5 rounded-md border transition-colors flex flex-col justify-between gap-4 cursor-pointer ${isSelected
                        ? 'bg-royal-light/40 border-2 border-royal-vivid soft-card-shadow'
                        : 'bg-surface-white border-border-soft hover:border-royal-vivid/60'
                      }`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`w-10 h-10 rounded-full ${mod.bgClass} ${mod.iconColorClass} flex items-center justify-center shrink-0`}
                        >
                          <span className="material-symbols-outlined text-xl" aria-hidden="true">
                            {mod.icon}
                          </span>
                        </span>
                        <span className="text-[11px] font-mono font-bold text-ink-secondary">
                          {detail.latency}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-ink-primary">{mod.title}</h2>
                        <p className="text-xs text-ink-secondary mt-1 leading-relaxed">
                          {mod.summary}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border-soft flex items-center justify-between text-xs">
                      <span className="font-semibold text-royal-primary">{detail.category}</span>
                      <span className="font-bold text-royal-vivid">Inspect →</span>
                    </div>
                  </motion.button>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Right: Deep Module Inspector Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg bg-surface-white border border-border-soft soft-card-shadow overflow-hidden">
            <div className={`p-6 ${activeModule.bgClass} border-b border-border-soft flex flex-col gap-3`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-11 h-11 rounded-full bg-surface-white ${activeModule.iconColorClass} flex items-center justify-center shadow-sm`}
                  >
                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                      {activeModule.icon}
                    </span>
                  </span>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                      {activeDetail.category} · {activeDetail.latency}
                    </span>
                    <h2 className="text-xl font-extrabold text-ink-primary">{activeModule.title}</h2>
                  </div>
                </div>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">{activeModule.summary}</p>
              <div className="text-xs font-bold text-royal-primary">
                Tracks: {activeDetail.supportedTracks.join(' · ')}
              </div>
            </div>

            <div className="p-6 flex flex-col gap-5">
              <div className="p-3.5 rounded-md bg-surface-subtle border border-border-soft flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-emerald-pos shrink-0" aria-hidden="true">
                  verified
                </span>
                <span className="text-xs font-bold text-ink-primary">{activeDetail.impactStat}</span>
              </div>

              <div className="flex flex-col gap-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  How It Works Every Sunday
                </h3>
                <ol className="flex flex-col gap-2.5">
                  {activeDetail.workflowSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-xs text-ink-primary">
                      <span className="font-mono font-bold text-royal-vivid shrink-0 tabular-nums">
                        0{i + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-border-soft">
                <h3 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                  Included Deliverables
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {activeDetail.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-ink-secondary">
                      <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handleLaunchInStudio(activeModule)}
                  className="flex-1 py-2.5 px-4 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap"
                >
                  Open in Live KPI Studio
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal(`${activeModule.title} Walkthrough`)}
                  className="py-2.5 px-4 rounded-DEFAULT bg-royal-light text-royal-primary text-xs font-bold hover:bg-royal-vivid hover:text-surface-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Book Walkthrough
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Sunday Test-to-Monday Remediation Pipeline */}
      <section className="py-12 bg-surface-subtle border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <h2 className="type-h2 text-ink-primary">
                  The Sunday Test Automation Loop
                </h2>
                  <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] mt-1">
                    All 8 modules connect into a single zero-spreadsheet workflow from OMR scan to Monday morning class.
                  </p>
                </div>
                  <span className="text-[15px] font-semibold text-royal-primary whitespace-nowrap">
                    Zero Manual Excel Macros
                  </span>
                </Reveal>

                <StaggerGrid
                  stagger={0.08}
                  className="-mx-6 pl-6 pr-6 scroll-pl-6 scroll-pr-6 sm:mx-0 sm:px-0 sm:scroll-px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 sm:pb-0"
                >
                  {SUNDAY_TIMELINE.map((step) => (
                    <StaggerItem key={step.title} y={20} className="min-w-[74%] sm:min-w-0 snap-start">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                        className="h-full p-5 rounded-md bg-surface-white border border-border-soft hover:border-royal-vivid/50 soft-card-shadow flex flex-col gap-3 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="w-9 h-9 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center">
                            <span className="material-symbols-outlined text-lg" aria-hidden="true">
                              {step.icon}
                            </span>
                          </span>
                          <span className="font-mono text-xs font-bold text-royal-primary tabular-nums">
                            {step.time}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-ink-primary">{step.title}</h3>
                        <p className="text-xs text-ink-secondary leading-relaxed">{step.detail}</p>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
            </div>
          </section>

          <ImpactStatsBanner />
        </div>
        );
};
