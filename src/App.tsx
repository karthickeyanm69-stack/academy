/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { CtaBannerAndFooter } from './components/CtaBannerAndFooter';
import { DemoModal } from './components/DemoModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ScrollProgressBar, SMOOTH_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { TakshilaProvider } from './context/TakshilaContext';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ConsolePage } from './pages/ConsolePage';
import { ContactPage } from './pages/ContactPage';
import { CoursesPage } from './pages/CoursesPage';
import { FacultyPage } from './pages/FacultyPage';
import { HomePage } from './pages/HomePage';
import { KpiStudioPage } from './pages/KpiStudioPage';
import { ModulesPage } from './pages/ModulesPage';
import { ResultsPage, TestimonialsPage } from './pages/OutcomesPages';
import { PricingPage } from './pages/PricingPage';
import { CrashCoursesPage, TuitionsPage } from './pages/ProgrammesExtraPages';
import { ResourcesPage } from './pages/ResourcesPage';
import {
  getCourseTrackFromRoute,
  getRouteTitle,
  PageRoute,
  parseRouteFromLocation,
} from './router';
import type { CohortId } from './types/takshila';

function AppShell() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [activeCohort, setActiveCohort] = useState<CohortId>(
    () => getCourseTrackFromRoute(parseRouteFromLocation()) ?? 'neet',
  );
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
    const routeTrack = getCourseTrackFromRoute(currentRoute);
    if (routeTrack) {
      setActiveCohort(routeTrack);
    }
  }, [currentRoute]);

  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const normalized = parseRouteFromLocation(window.location.pathname, window.location.hash);
      window.history.replaceState(null, '', normalized);
      setCurrentRoute(normalized);
    }

    const handlePopState = () => {
      const nextRoute = parseRouteFromLocation();
      setCurrentRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    if (window.location.pathname !== route || window.location.hash) {
      window.history.pushState(null, '', route);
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

  const isCoursesRoute =
    currentRoute === '/courses' || currentRoute.startsWith('/courses/');

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-surface-white text-ink-primary font-sans">
      <ScrollProgressBar />
      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
        onSelectCohort={setActiveCohort}
        onSelectKpi={setActiveKpi}
        onSelectModule={setActiveModuleId}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: SMOOTH_EASE }}
          >
            {currentRoute === '/' && (
              <HomePage
                onNavigate={navigate}
                onOpenModal={openModal}
              />
            )}

            {currentRoute === '/about' && (
              <AboutPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {isCoursesRoute && (
              <CoursesPage
                currentRoute={currentRoute}
                activeCohort={activeCohort}
                onSelectCohort={setActiveCohort}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {currentRoute === '/crash-courses' && (
              <CrashCoursesPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {currentRoute === '/tuitions' && (
              <TuitionsPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {currentRoute === '/faculty' && (
              <FacultyPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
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

            {(currentRoute === '/results' || currentRoute === '/academies') && (
              <ResultsPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {currentRoute === '/testimonials' && (
              <TestimonialsPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {currentRoute === '/admissions' && <AdmissionsPage />}

            {currentRoute === '/resources' && (
              <ResourcesPage
                onNavigate={navigate}
                onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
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

            {currentRoute === '/pricing' && (
              <PricingPage onSelectPlan={(planName) => openModal(planName, 'demo')} />
            )}

            {currentRoute === '/contact' && <ContactPage />}

            {currentRoute === '/console' && (
              <ConsolePage
                onNavigate={navigate}
                onOpenModal={(source, mode = 'login') => openModal(source, mode)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <CtaBannerAndFooter
          onScheduleAudit={(email) => openModal('Sunday Test Audit Request', 'demo', email)}
          onOpenDemo={(source) => openModal(source, 'demo')}
          onSelectExamTrack={setActiveCohort}
          onNavigate={navigate}
        />
      </main>

      <MobileBottomNav
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenLogin={() => openModal('Vel Academy Portal Login', 'login')}
      />

      <DemoModal
        isOpen={modalState.isOpen}
        source={modalState.source}
        mode={modalState.mode}
        prefilledEmail={modalState.prefilledEmail}
        onClose={closeModal}
        onOpenReport={() => navigate('/admissions')}
        onOpenConsole={() => navigate('/console')}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <TakshilaProvider>
        <AppShell />
      </TakshilaProvider>
    </MotionConfig>
  );
}
