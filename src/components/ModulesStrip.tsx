import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CORE_MODULES, CoreModule } from '../data/takshilaData';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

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
    <section id="modules" className="py-7 md:py-12 bg-surface-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-4 md:gap-6">
        <Reveal className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="type-h2 text-ink-primary">
              Core Analytics Modules
            </h2>
            <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-ink-secondary">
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
            className="text-[14px] font-semibold leading-[1.4] tracking-normal text-royal-vivid hover:text-royal-primary inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
          >
            <span>View All</span>
            <span aria-hidden="true">→</span>
          </button>
        </Reveal>

        {/* Mobile Horizontal Circular Story/Category Rail (< md) */}
        <div className="md:hidden -mx-4 px-4 flex items-start gap-3.5 overflow-x-auto no-scrollbar pb-1">
          {CORE_MODULES.map((mod) => {
            const isActive = mod.id === activeModuleId;
            return (
              <button
                key={`mob-${mod.id}`}
                type="button"
                onClick={() => onSelectModule(mod)}
                aria-pressed={isActive}
                className="flex flex-col items-center gap-1.5 min-w-[66px] shrink-0 cursor-pointer"
              >
                <span
                  className={`w-13 h-13 rounded-full flex items-center justify-center transition-all border ${
                    isActive
                      ? 'bg-royal-primary text-surface-white border-royal-primary shadow-md scale-105'
                      : `${mod.bgClass} ${mod.iconColorClass} border-border-soft`
                  }`}
                >
                  <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                    {mod.icon}
                  </span>
                </span>
                <span
                  className={`text-[11px] text-center leading-tight whitespace-nowrap ${
                    isActive ? 'font-bold text-royal-primary' : 'font-medium text-ink-secondary'
                  }`}
                >
                  {mod.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop 8-Column Grid (>= md) */}
        <StaggerGrid
          stagger={0.05}
          className="hidden md:grid md:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {CORE_MODULES.map((mod) => {
            const isActive = mod.id === activeModuleId;
            return (
              <StaggerItem key={mod.id} y={18}>
                <motion.button
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  onClick={() => onSelectModule(mod)}
                  aria-pressed={isActive}
                  className={`w-full h-full p-4 rounded-md ${mod.bgClass} border ${
                    isActive
                      ? 'border-royal-vivid ring-2 ring-royal-vivid/20 soft-card-shadow'
                      : 'border-border-soft hover:border-royal-vivid/60'
                  } flex flex-col items-center text-center gap-2.5 transition-colors cursor-pointer`}
                >
                  <span
                    className={`w-10 h-10 rounded-full bg-surface-white ${mod.iconColorClass} flex items-center justify-center shadow-sm`}
                  >
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {mod.icon}
                    </span>
                  </span>
                  <span className="text-[13px] md:text-[14px] font-semibold text-ink-primary">{mod.title}</span>
                </motion.button>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <AnimatePresence mode="wait">
          {activeModule && (
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: SMOOTH_EASE }}
              className="p-4 rounded-xl bg-surface-subtle border border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3 md:gap-4"
            >
              <div className="flex items-start sm:items-center gap-3">
                <span
                  className={`w-9 h-9 rounded-DEFAULT bg-surface-white border border-border-soft ${activeModule.iconColorClass} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">
                    {activeModule.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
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
                className="shrink-0 text-xs font-bold text-royal-vivid hover:text-royal-primary whitespace-nowrap cursor-pointer text-left sm:text-right"
              >
                Open Live Module View →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
