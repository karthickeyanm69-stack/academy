/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { CtaBannerAndFooter } from './components/CtaBannerAndFooter';
import { DemoModal } from './components/DemoModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SMOOTH_EASE } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SeoHead } from './components/SeoHead';
import { TakshilaProvider } from './context/TakshilaContext';
import { findBlogArticle } from './data/blogData';
import { AboutPage } from './pages/AboutPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { BlogPage } from './pages/BlogPage';
import { ConsolePage } from './pages/ConsolePage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { KpiStudioPage } from './pages/KpiStudioPage';
import { ModulesPage } from './pages/ModulesPage';
import { PricingPage } from './pages/PricingPage';
import { CrashCoursesPage, TuitionsPage } from './pages/ProgrammesExtraPages';
import { ResourcesPage } from './pages/ResourcesPage';
import {
  FaqPage,
  NotFoundPage,
  PrivacyPolicyPage,
  RefundPolicyPage,
  TermsPage,
  TestimonialsPage,
} from './pages/UtilityPages';
import {
  getBlogSlugFromRoute,
  getCourseTrackFromRoute,
  PageRoute,
  parseRouteFromLocation,
  toCanonicalRoute,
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

  const canonicalRoute = toCanonicalRoute(currentRoute);
  const blogSlug = getBlogSlugFromRoute(canonicalRoute);
  const blogArticleExists = blogSlug ? Boolean(findBlogArticle(blogSlug)) : false;

  useEffect(() => {
    const routeTrack = getCourseTrackFromRoute(canonicalRoute);
    if (routeTrack) {
      setActiveCohort(routeTrack);
    }
  }, [canonicalRoute]);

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
    const target = toCanonicalRoute(route);
    if (window.location.pathname !== target || window.location.hash) {
      window.history.pushState(null, '', target);
    }
    setCurrentRoute(target);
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
    canonicalRoute === '/courses' ||
    canonicalRoute === '/courses/jee-coaching' ||
    canonicalRoute === '/courses/neet-coaching';

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-surface-white text-ink-primary font-sans">
      <SeoHead currentRoute={canonicalRoute} />
      <Navbar
        currentRoute={canonicalRoute}
        onNavigate={navigate}
        onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
        onSelectCohort={setActiveCohort}
        onSelectKpi={setActiveKpi}
        onSelectModule={setActiveModuleId}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={canonicalRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: SMOOTH_EASE }}
          >
            {canonicalRoute === '/' && (
              <HomePage
                onNavigate={navigate}
                onOpenModal={openModal}
              />
            )}

            {canonicalRoute === '/about-us' && (
              <AboutPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {isCoursesRoute && (
              <CoursesPage
                currentRoute={canonicalRoute}
                activeCohort={activeCohort}
                onSelectCohort={setActiveCohort}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {(canonicalRoute === '/courses/jee-crash-course' ||
              canonicalRoute === '/courses/neet-crash-course') && (
              <CrashCoursesPage
                currentRoute={canonicalRoute}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {canonicalRoute === '/courses/academic-tuitions' && (
              <TuitionsPage
                currentRoute={canonicalRoute}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {canonicalRoute === '/modules' && (
              <ModulesPage
                selectedModuleId={activeModuleId}
                onSelectModuleId={setActiveModuleId}
                onSelectKpi={setActiveKpi}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {canonicalRoute === '/testimonials' && (
              <TestimonialsPage
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {canonicalRoute === '/admissions' && <AdmissionsPage onNavigate={navigate} />}

            {canonicalRoute === '/blog' && (
              <BlogPage
                slug={null}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {blogSlug && blogArticleExists && (
              <BlogPage
                slug={blogSlug}
                onNavigate={navigate}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {((blogSlug && !blogArticleExists) || canonicalRoute === '/404') && (
              <NotFoundPage onNavigate={navigate} />
            )}

            {canonicalRoute === '/faq' && <FaqPage onNavigate={navigate} />}

            {canonicalRoute === '/privacy-policy' && <PrivacyPolicyPage onNavigate={navigate} />}
            {canonicalRoute === '/terms-and-conditions' && <TermsPage onNavigate={navigate} />}
            {canonicalRoute === '/refund-policy' && <RefundPolicyPage onNavigate={navigate} />}

            {canonicalRoute === '/resources' && (
              <ResourcesPage
                onNavigate={navigate}
                onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
              />
            )}

            {canonicalRoute === '/kpi-studio' && (
              <KpiStudioPage
                activeCohort={activeCohort}
                activeKpi={activeKpi}
                onSelectCohort={setActiveCohort}
                onSelectKpi={setActiveKpi}
                onOpenModal={(source) => openModal(source, 'demo')}
              />
            )}

            {canonicalRoute === '/pricing' && (
              <PricingPage onSelectPlan={(planName) => openModal(planName, 'demo')} />
            )}

            {canonicalRoute === '/console' && (
              <ConsolePage
                onNavigate={navigate}
                onOpenModal={(source, mode = 'login') => openModal(source, mode)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* 17. Footer (plus Admission Banner on non-Home pages) */}
        <CtaBannerAndFooter
          showBanner={canonicalRoute !== '/'}
          onScheduleAudit={(email) => openModal('Sunday Test Audit Request', 'demo', email)}
          onOpenDemo={(source) => openModal(source, 'demo')}
          onSelectExamTrack={setActiveCohort}
          onNavigate={navigate}
        />
      </main>

      <MobileBottomNav
        currentRoute={canonicalRoute}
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
