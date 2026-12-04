/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CtaBannerAndFooter } from './components/CtaBannerAndFooter';
import { DemoModal } from './components/DemoModal';
import { Navbar } from './components/Navbar';
import { CohortId, CoreModule } from './data/takshilaData';
import { AcademiesPage } from './pages/AcademiesPage';
import { HomePage } from './pages/HomePage';
import { KpiStudioPage } from './pages/KpiStudioPage';
import { ModulesPage } from './pages/ModulesPage';
import { PricingPage } from './pages/PricingPage';
import { getRouteTitle, PageRoute, parseRouteFromHash } from './router';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash),
  );
  const [activeCohort, setActiveCohort] = useState<CohortId>('neet');
  const [activeKpi, setActiveKpi] = useState<number>(0);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    source: string;
    mode: 'demo' | 'login';
    prefilledEmail: string;
  }>({
    isOpen: false,
    source: 'Book Academy Demo',
    mode: 'demo',
    prefilledEmail: '',
  });

  useEffect(() => {
    document.title = getRouteTitle(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      setCurrentRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    const targetHash = `#${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = useCallback(
    (source: string, mode: 'demo' | 'login' = 'demo', prefilledEmail = '') => {
      setModalState({
        isOpen: true,
        source,
        mode,
        prefilledEmail,
      });
    },
    [],
  );

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleSelectModule = useCallback((mod: CoreModule) => {
    setActiveModuleId((prev) => (prev === mod.id ? null : mod.id));
    setActiveKpi(mod.linkedKpiIndex);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface-white text-ink-primary font-sans">
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
        onSelectCohort={setActiveCohort}
        onSelectKpi={setActiveKpi}
        onSelectModule={setActiveModuleId}
      />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            activeCohort={activeCohort}
            activeKpi={activeKpi}
            activeModuleId={activeModuleId}
            onSelectCohort={setActiveCohort}
            onSelectKpi={setActiveKpi}
            onSelectModule={handleSelectModule}
            onNavigate={navigate}
            onOpenModal={openModal}
          />
        )}

        {currentRoute === '/modules' && (
          <ModulesPage
            selectedModuleId={activeModuleId}
            onSelectModuleId={setActiveModuleId}
            onSelectKpi={setActiveKpi}
            onNavigate={navigate}
            onOpenModal={(source) => openModal(source, 'demo')}
          />
        )}

        {currentRoute === '/kpi-studio' && (
          <KpiStudioPage
            activeCohort={activeCohort}
            activeKpi={activeKpi}
            onSelectCohort={setActiveCohort}
            onSelectKpi={setActiveKpi}
            onOpenModal={(source) => openModal(source, 'demo')}
          />
        )}

        {currentRoute === '/academies' && (
          <AcademiesPage
            onNavigate={navigate}
            onOpenModal={(source) => openModal(source, 'demo')}
          />
        )}

        {currentRoute === '/pricing' && (
          <PricingPage onSelectPlan={(planName) => openModal(planName, 'demo')} />
        )}

        <CtaBannerAndFooter
          onScheduleAudit={(email) => openModal('Sunday Test Audit Request', 'demo', email)}
          onOpenDemo={(source) => openModal(source, 'demo')}
          onSelectExamTrack={setActiveCohort}
          onNavigate={navigate}
        />
      </main>

      <DemoModal
        isOpen={modalState.isOpen}
        source={modalState.source}
        mode={modalState.mode}
        prefilledEmail={modalState.prefilledEmail}
        onClose={closeModal}
        onOpenReport={() => navigate('/kpi-studio')}
      />
    </div>
  );
}
