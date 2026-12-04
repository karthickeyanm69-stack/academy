import React from 'react';
import { CORE_MODULES, CoreModule } from '../data/takshilaData';

interface ModulesStripProps {
  activeModuleId: string | null;
  onSelectModule: (mod: CoreModule) => void;
  onInspectReport: () => void;
  onExploreKpis?: () => void;
}

export const ModulesStrip: React.FC<ModulesStripProps> = ({
  activeModuleId,
  onSelectModule,
  onInspectReport,
  onExploreKpis,
}) => {
  const activeModule = CORE_MODULES.find((m) => m.id === activeModuleId) ?? null;

  return (
    <section id="modules" className="py-12 bg-surface-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-ink-primary">Core Analytics Modules</h2>
            <p className="text-sm text-ink-secondary">
              Purpose-built diagnostic engines for NEET UG, JEE Main, and JEE Advanced.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onExploreKpis
                ? onExploreKpis()
                : document.getElementById('kpi-showcase')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="text-xs font-bold text-royal-vivid hover:text-royal-primary inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>Explore Live KPIs</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {CORE_MODULES.map((mod) => {
            const isActive = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod)}
                aria-pressed={isActive}
                className={`p-4 rounded-md ${mod.bgClass} border ${
                  isActive
                    ? 'border-royal-vivid ring-2 ring-royal-vivid/20 soft-card-shadow'
                    : 'border-border-soft hover:border-royal-vivid/60'
                } flex flex-col items-center text-center gap-2.5 transition-all cursor-pointer`}
              >
                <span
                  className={`w-10 h-10 rounded-full bg-surface-white ${mod.iconColorClass} flex items-center justify-center shadow-sm`}
                >
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {mod.icon}
                  </span>
                </span>
                <span className="text-xs font-bold text-ink-primary">{mod.title}</span>
              </button>
            );
          })}
        </div>

        {activeModule && (
          <div className="p-4 rounded-md bg-surface-subtle border border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3">
              <span
                className={`w-9 h-9 rounded-DEFAULT bg-surface-white border border-border-soft ${activeModule.iconColorClass} flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {activeModule.icon}
                </span>
              </span>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-ink-primary">{activeModule.title}</span>
                  <span className="text-xs font-semibold text-royal-vivid">
                    · {activeModule.metricHighlight}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary">{activeModule.summary}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onInspectReport}
              className="shrink-0 text-xs font-bold text-royal-vivid hover:text-royal-primary whitespace-nowrap cursor-pointer"
            >
              Open Live Module View →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
