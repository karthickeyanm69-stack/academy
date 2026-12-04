import React from 'react';
import { COHORT_DATA, CohortId } from '../data/takshilaData';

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
  const cohort = COHORT_DATA[activeCohort];
  const cards = cohort.cards;
  const currentReadout = cards[activeKpi]?.readout ?? cards[0].readout;

  return (
    <section id="kpi-showcase" className="py-12 bg-surface-subtle border-y border-border-soft">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-ink-primary">Interactive KPI Previews</h2>
            <p className="text-sm text-ink-secondary">
              Switch exam tracks and click any KPI card to inspect batch-level insights.
            </p>
          </div>

          {/* Cohort Switcher */}
          <div
            role="tablist"
            aria-label="Exam tracks"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft w-fit"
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
                  className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-royal-vivid text-surface-white font-bold'
                      : 'text-ink-secondary hover:text-royal-primary font-semibold'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* KPI Card 1: AIR Forecast */}
          <article
            onClick={() => onSelectKpi(0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectKpi(0);
              }
            }}
            tabIndex={0}
            className={`cursor-pointer rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
              activeKpi === 0
                ? 'border-2 border-royal-vivid soft-card-shadow'
                : 'border border-border-soft hover:border-royal-vivid'
            }`}
          >
            <div>
              <div className="h-36 bg-royal-light p-4 flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-royal-primary uppercase">
                    {cards[0].eyebrow}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-white text-emerald-pos font-mono text-[11px] font-bold tabular-nums">
                    {cards[0].badge}
                  </span>
                </div>
                {cards[0].sparkline && (
                  <svg viewBox="0 0 220 48" className="w-full h-12 overflow-visible" aria-hidden="true">
                    <path d={cards[0].sparkline.areaPath} fill="#1D4ED8" fillOpacity="0.14" />
                    <path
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
              <div className="p-4 flex flex-col gap-1.5">
                <h3 className="text-sm font-bold text-ink-primary">{cards[0].title}</h3>
                <p className="text-xs text-ink-secondary">{cards[0].sub}</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-border-soft flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">{cards[0].footerLabel}</span>
              <span className="font-mono text-base font-extrabold text-royal-primary tabular-nums">
                {cards[0].val}
              </span>
            </div>
          </article>

          {/* KPI Card 2: Negative Drag */}
          <article
            onClick={() => onSelectKpi(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectKpi(1);
              }
            }}
            tabIndex={0}
            className={`cursor-pointer rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
              activeKpi === 1
                ? 'border-2 border-royal-vivid soft-card-shadow'
                : 'border border-border-soft hover:border-royal-vivid'
            }`}
          >
            <div>
              <div className="h-36 bg-amber-badge/40 p-4 flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-text uppercase">
                    {cards[1].eyebrow}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-royal-primary text-surface-white text-[10px] font-bold">
                    Most Popular
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {cards[1].dragBars?.map((bar) => (
                    <React.Fragment key={bar.label}>
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-primary">
                        <span>{bar.label}</span>
                        <span>{bar.value}</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-surface-white overflow-hidden">
                        <div
                          className={`h-full ${
                            bar.tone === 'gold' ? 'bg-royal-gold' : 'bg-royal-primary'
                          }`}
                          style={{ width: `${bar.widthPct}%` }}
                        />
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1.5">
                <h3 className="text-sm font-bold text-ink-primary">{cards[1].title}</h3>
                <p className="text-xs text-ink-secondary">{cards[1].sub}</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-border-soft flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">{cards[1].badge}</span>
              <span className="font-mono text-base font-extrabold text-rose-700 tabular-nums">
                {cards[1].val}
              </span>
            </div>
          </article>

          {/* KPI Card 3: NCERT Mastery */}
          <article
            onClick={() => onSelectKpi(2)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectKpi(2);
              }
            }}
            tabIndex={0}
            className={`cursor-pointer rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
              activeKpi === 2
                ? 'border-2 border-royal-vivid soft-card-shadow'
                : 'border border-border-soft hover:border-royal-vivid'
            }`}
          >
            <div>
              <div className="h-36 bg-emerald-50 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-pos uppercase">
                    {cards[2].eyebrow}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-white text-royal-gold font-mono text-[11px] font-bold">
                    {cards[2].badge}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {cards[2].subjectTiles?.map((tile) => (
                    <div key={tile.subject} className="p-2 rounded-sm bg-surface-white text-center">
                      <span
                        className={`font-mono text-xs font-bold block tabular-nums ${
                          tile.tone === 'primary'
                            ? 'text-royal-primary'
                            : tile.tone === 'gold'
                              ? 'text-royal-gold'
                              : 'text-emerald-pos'
                        }`}
                      >
                        {tile.score}
                      </span>
                      <span className="text-[10px] text-ink-secondary">{tile.subject}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1.5">
                <h3 className="text-sm font-bold text-ink-primary">{cards[2].title}</h3>
                <p className="text-xs text-ink-secondary">{cards[2].sub}</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-border-soft flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">{cards[2].footerLabel}</span>
              <span className="font-mono text-base font-extrabold text-emerald-pos tabular-nums">
                {cards[2].val}
              </span>
            </div>
          </article>

          {/* KPI Card 4: Parent Briefing SLA */}
          <article
            onClick={() => onSelectKpi(3)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectKpi(3);
              }
            }}
            tabIndex={0}
            className={`cursor-pointer rounded-md bg-surface-white overflow-hidden flex flex-col justify-between transition-colors ${
              activeKpi === 3
                ? 'border-2 border-royal-vivid soft-card-shadow'
                : 'border border-border-soft hover:border-royal-vivid'
            }`}
          >
            <div>
              <div className="h-36 bg-indigo-50 p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-royal-primary uppercase">
                    {cards[3].eyebrow}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-surface-white text-emerald-pos font-mono text-[11px] font-bold">
                    {cards[3].badge}
                  </span>
                </div>
                <div className="p-3 rounded-sm bg-surface-white border border-border-soft flex items-center gap-2.5">
                  <span
                    className="material-symbols-outlined text-lg text-emerald-pos"
                    aria-hidden="true"
                  >
                    mark_chat_read
                  </span>
                  <span className="text-xs font-semibold text-ink-primary">
                    {cards[3].dispatchSummary}
                  </span>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-1.5">
                <h3 className="text-sm font-bold text-ink-primary">{cards[3].title}</h3>
                <p className="text-xs text-ink-secondary">{cards[3].sub}</p>
              </div>
            </div>
            <div className="px-4 py-3 border-t border-border-soft flex items-center justify-between">
              <span className="text-xs font-medium text-ink-secondary">{cards[3].footerLabel}</span>
              <span className="font-mono text-base font-extrabold text-royal-primary tabular-nums">
                {cards[3].val}
              </span>
            </div>
          </article>
        </div>

        {/* Live Diagnostic Readout Strip */}
        <div className="p-4 rounded-md bg-surface-white border border-border-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-sm bg-royal-light text-royal-primary text-xs font-bold whitespace-nowrap">
              {cohort.tag}
            </span>
            <p className="text-sm text-ink-primary">{currentReadout}</p>
          </div>
          <button
            type="button"
            onClick={onOpenReport}
            className="shrink-0 text-xs font-bold text-royal-vivid hover:text-royal-primary whitespace-nowrap cursor-pointer"
          >
            Inspect Sample Report →
          </button>
        </div>
      </div>
    </section>
  );
};
