import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useTakshila } from '../context/TakshilaContext';
import type { CohortId } from '../types/takshila';
import { Reveal, SCROLL_VIEWPORT, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface KpiShowcaseProps {
  activeCohort: CohortId;
  activeKpi: number;
  onSelectCohort: (cohort: CohortId) => void;
  onSelectKpi: (idx: number) => void;
  onOpenReport: () => void;
}

const COHORT_TABS: Array<{ id: CohortId; label: string }> = [
  { id: 'neet', label: 'NEET UG' },
  { id: 'jee-main', label: 'JEE Main' },
  { id: 'jee-adv', label: 'JEE Advanced' },
];

export const KpiShowcase: React.FC<KpiShowcaseProps> = ({
  activeCohort,
  activeKpi,
  onSelectCohort,
  onSelectKpi,
  onOpenReport,
}) => {
  const { cohorts } = useTakshila();
  const cohort = cohorts[activeCohort];
  const cards = cohort.cards;
  const currentReadout = cards[activeKpi]?.readout ?? cards[0].readout;

  return (
    <section id="kpi-showcase" className="py-8 md:py-12 bg-surface-subtle border-y border-border-soft overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-4 md:gap-8">
        <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h2 className="type-h2 text-ink-primary">
                Interactive KPI Previews
              </h2>
              <p className="hidden md:block text-[16px] font-normal leading-[1.7] text-ink-secondary">
                Switch exam tracks and click any KPI card to inspect batch-level insights.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenReport}
              className="md:hidden text-[14px] font-semibold leading-[1.4] text-royal-vivid whitespace-nowrap cursor-pointer"
            >
              View All →
            </button>
          </div>

          {/* Cohort Switcher */}
          <div
            role="tablist"
            aria-label="Exam tracks"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft w-fit overflow-x-auto no-scrollbar"
          >
            {COHORT_TABS.map((tab) => {
              const isSelected = tab.id === activeCohort;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCohort(tab.id)}
                  className={`px-3.5 md:px-4 py-1 md:py-1.5 rounded-full text-[14px] font-semibold leading-[1.4] tracking-normal transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-royal-vivid text-surface-white'
                      : 'text-ink-secondary hover:text-royal-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile horizontal 2.2-card snap carousel (< md) + Desktop 4-col grid (>= md) */}
        <StaggerGrid
          stagger={0.08}
          className="-mx-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
        >
          {/* KPI Card 1: AIR Forecast */}
          <StaggerItem y={22} className="min-w-[46%] sm:min-w-[38%] md:min-w-0 snap-start">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={() => onSelectKpi(0)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectKpi(0);
                }
              }}
              tabIndex={0}
              className={`h-full cursor-pointer rounded-xl md:rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
                activeKpi === 0
                  ? 'border-2 border-royal-vivid soft-card-shadow'
                  : 'border border-border-soft hover:border-royal-vivid'
              }`}
            >
              <div>
                <div className="h-24 md:h-36 bg-royal-light p-3 md:p-4 flex flex-col justify-between relative">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] md:text-xs font-bold text-royal-primary uppercase truncate">
                      {cards[0].eyebrow}
                    </span>
                    <span className="px-1.5 md:px-2 py-0.5 rounded-full bg-surface-white text-emerald-pos font-mono text-[10px] md:text-[11px] font-bold tabular-nums shrink-0">
                      {cards[0].badge}
                    </span>
                  </div>
                  {cards[0].sparkline && (
                    <svg viewBox="0 0 220 48" className="w-full h-9 md:h-12 overflow-visible" aria-hidden="true">
                      <path d={cards[0].sparkline.areaPath} fill="#1D4ED8" fillOpacity="0.14" />
                      <motion.path
                        key={activeCohort}
                        initial={{ pathLength: 0.2, opacity: 0.6 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        viewport={SCROLL_VIEWPORT}
                        transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                        d={cards[0].sparkline.linePath}
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={cards[0].sparkline.endX}
                        cy={cards[0].sparkline.endY}
                        r="4"
                        fill="#B45309"
                      />
                    </svg>
                  )}
                </div>
                <div className="p-3 md:p-4 flex flex-col gap-1">
                  <h3 className="text-[16px] md:text-[18px] font-semibold text-ink-primary line-clamp-1">
                    {cards[0].title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary line-clamp-2">
                    {cards[0].sub}
                  </p>
                </div>
              </div>
              <div className="px-3 md:px-4 py-2.5 md:py-3 border-t border-border-soft flex items-center justify-between gap-2">
                <span className="hidden md:inline text-xs font-medium text-ink-secondary">
                  {cards[0].footerLabel}
                </span>
                <span className="font-mono text-sm md:text-base font-extrabold text-royal-primary tabular-nums">
                  {cards[0].val}
                </span>
                <span className="md:hidden w-6 h-6 rounded-full bg-royal-primary text-surface-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    add
                  </span>
                </span>
              </div>
            </motion.article>
          </StaggerItem>

          {/* KPI Card 2: Negative Drag */}
          <StaggerItem y={22} className="min-w-[46%] sm:min-w-[38%] md:min-w-0 snap-start">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={() => onSelectKpi(1)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectKpi(1);
                }
              }}
              tabIndex={0}
              className={`h-full cursor-pointer rounded-xl md:rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
                activeKpi === 1
                  ? 'border-2 border-royal-vivid soft-card-shadow'
                  : 'border border-border-soft hover:border-royal-vivid'
              }`}
            >
              <div>
                <div className="h-24 md:h-36 bg-amber-badge/40 p-3 md:p-4 flex flex-col justify-between relative">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] md:text-xs font-bold text-amber-text uppercase truncate">
                      {cards[1].eyebrow}
                    </span>
                    <span className="px-1.5 md:px-2 py-0.5 rounded-full bg-royal-primary text-surface-white text-[9px] md:text-[10px] font-bold shrink-0">
                      Popular
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5 md:gap-2">
                    {cards[1].dragBars?.map((bar) => (
                      <React.Fragment key={bar.label}>
                        <div className="flex items-center justify-between text-[10px] md:text-[11px] font-mono text-ink-primary">
                          <span className="truncate">{bar.label}</span>
                          <span className="shrink-0">{bar.value}</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-surface-white overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${bar.widthPct}%` }}
                            viewport={SCROLL_VIEWPORT}
                            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                            className={`h-full ${
                              bar.tone === 'gold' ? 'bg-royal-gold' : 'bg-royal-primary'
                            }`}
                          />
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="p-3 md:p-4 flex flex-col gap-1">
                  <h3 className="text-[16px] md:text-[18px] font-semibold text-ink-primary line-clamp-1">
                    {cards[1].title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary line-clamp-2">
                    {cards[1].sub}
                  </p>
                </div>
              </div>
              <div className="px-3 md:px-4 py-2.5 md:py-3 border-t border-border-soft flex items-center justify-between gap-2">
                <span className="hidden md:inline text-xs font-medium text-ink-secondary">
                  {cards[1].badge}
                </span>
                <span className="font-mono text-sm md:text-base font-extrabold text-rose-700 tabular-nums">
                  {cards[1].val}
                </span>
                <span className="md:hidden w-6 h-6 rounded-full bg-royal-primary text-surface-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    add
                  </span>
                </span>
              </div>
            </motion.article>
          </StaggerItem>

          {/* KPI Card 3: NCERT Mastery */}
          <StaggerItem y={22} className="min-w-[46%] sm:min-w-[38%] md:min-w-0 snap-start">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={() => onSelectKpi(2)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectKpi(2);
                }
              }}
              tabIndex={0}
              className={`h-full cursor-pointer rounded-xl md:rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
                activeKpi === 2
                  ? 'border-2 border-royal-vivid soft-card-shadow'
                  : 'border border-border-soft hover:border-royal-vivid'
              }`}
            >
              <div>
                <div className="h-24 md:h-36 bg-emerald-50 p-3 md:p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] md:text-xs font-bold text-emerald-pos uppercase truncate">
                      {cards[2].eyebrow}
                    </span>
                    <span className="px-1.5 md:px-2 py-0.5 rounded-full bg-surface-white text-royal-gold font-mono text-[10px] md:text-[11px] font-bold shrink-0">
                      {cards[2].badge}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 md:gap-2">
                    {cards[2].subjectTiles?.map((tile) => (
                      <div key={tile.subject} className="p-1.5 md:p-2 rounded-sm bg-surface-white text-center">
                        <span
                          className={`font-mono text-[11px] md:text-xs font-bold block tabular-nums ${
                            tile.tone === 'primary'
                              ? 'text-royal-primary'
                              : tile.tone === 'gold'
                                ? 'text-royal-gold'
                                : 'text-emerald-pos'
                          }`}
                        >
                          {tile.score}
                        </span>
                        <span className="text-[9px] md:text-[10px] text-ink-secondary">
                          {tile.subject}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-3 md:p-4 flex flex-col gap-1">
                  <h3 className="text-[16px] md:text-[18px] font-semibold text-ink-primary line-clamp-1">
                    {cards[2].title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary line-clamp-2">
                    {cards[2].sub}
                  </p>
                </div>
              </div>
              <div className="px-3 md:px-4 py-2.5 md:py-3 border-t border-border-soft flex items-center justify-between gap-2">
                <span className="hidden md:inline text-xs font-medium text-ink-secondary">
                  {cards[2].footerLabel}
                </span>
                <span className="font-mono text-sm md:text-base font-extrabold text-emerald-pos tabular-nums">
                  {cards[2].val}
                </span>
                <span className="md:hidden w-6 h-6 rounded-full bg-royal-primary text-surface-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    add
                  </span>
                </span>
              </div>
            </motion.article>
          </StaggerItem>

          {/* KPI Card 4: Parent Briefing SLA */}
          <StaggerItem y={22} className="min-w-[46%] sm:min-w-[38%] md:min-w-0 snap-start">
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: SMOOTH_EASE }}
              onClick={() => onSelectKpi(3)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectKpi(3);
                }
              }}
              tabIndex={0}
              className={`h-full cursor-pointer rounded-xl md:rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
                activeKpi === 3
                  ? 'border-2 border-royal-vivid soft-card-shadow'
                  : 'border border-border-soft hover:border-royal-vivid'
              }`}
            >
              <div>
                <div className="h-24 md:h-36 bg-indigo-50 p-3 md:p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] md:text-xs font-bold text-royal-primary uppercase truncate">
                      {cards[3].eyebrow}
                    </span>
                    <span className="px-1.5 md:px-2 py-0.5 rounded-full bg-surface-white text-emerald-pos font-mono text-[10px] md:text-[11px] font-bold shrink-0">
                      {cards[3].badge}
                    </span>
                  </div>
                  <div className="p-2 md:p-3 rounded-sm bg-surface-white border border-border-soft flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-base md:text-lg text-emerald-pos shrink-0"
                      aria-hidden="true"
                    >
                      mark_chat_read
                    </span>
                    <span className="text-[10px] md:text-xs font-semibold text-ink-primary line-clamp-1">
                      {cards[3].dispatchSummary}
                    </span>
                  </div>
                </div>
                <div className="p-3 md:p-4 flex flex-col gap-1">
                  <h3 className="text-[16px] md:text-[18px] font-semibold text-ink-primary line-clamp-1">
                    {cards[3].title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] font-normal text-ink-secondary line-clamp-2">
                    {cards[3].sub}
                  </p>
                </div>
              </div>
              <div className="px-3 md:px-4 py-2.5 md:py-3 border-t border-border-soft flex items-center justify-between gap-2">
                <span className="hidden md:inline text-xs font-medium text-ink-secondary">
                  {cards[3].footerLabel}
                </span>
                <span className="font-mono text-sm md:text-base font-extrabold text-royal-primary tabular-nums">
                  {cards[3].val}
                </span>
                <span className="md:hidden w-6 h-6 rounded-full bg-royal-primary text-surface-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm" aria-hidden="true">
                    add
                  </span>
                </span>
              </div>
            </motion.article>
          </StaggerItem>
        </StaggerGrid>

        {/* Live Diagnostic Readout Strip */}
        <Reveal delay={0.1}>
          <div className="p-3.5 md:p-4 rounded-xl md:rounded-md bg-surface-white border border-border-soft flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCohort}-${activeKpi}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className="flex items-start md:items-center gap-2.5 md:gap-3"
              >
                <span className="px-2 py-0.5 md:px-2.5 md:py-1 rounded-sm bg-royal-light text-royal-primary text-[11px] md:text-xs font-bold whitespace-nowrap shrink-0">
                  {cohort.tag}
                </span>
                <p className="text-xs md:text-sm text-ink-primary">{currentReadout}</p>
              </motion.div>
            </AnimatePresence>
            <button
              type="button"
              onClick={onOpenReport}
              className="shrink-0 text-xs font-bold text-royal-vivid hover:text-royal-primary whitespace-nowrap cursor-pointer text-left md:text-right"
            >
              Inspect Sample Report →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
