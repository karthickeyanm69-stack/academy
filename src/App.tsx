/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AcademiesSection } from './components/AcademiesSection';
import { CtaBannerAndFooter } from './components/CtaBannerAndFooter';
import { DemoModal } from './components/DemoModal';
import { HeroSection } from './components/HeroSection';
import { KpiShowcase } from './components/KpiShowcase';
import { ModulesStrip } from './components/ModulesStrip';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { SampleReportModal } from './components/SampleReportModal';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CohortId, CoreModule } from './data/takshilaData';

export default function App() {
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

  const [reportOpen, setReportOpen] = useState(false);

  const openModal = (source: string, mode: 'demo' | 'login' = 'demo', prefilledEmail = '') => {
    setModalState({
      isOpen: true,
      source,
      mode,
      prefilledEmail,
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSelectModule = (mod: CoreModule) => {
    setActiveModuleId((prev) => (prev === mod.id ? null : mod.id));
    setActiveKpi(mod.linkedKpiIndex);
  };

  const handleExploreKpis = () => {
    document.getElementById('kpi-showcase')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-white text-ink-primary font-sans">
      <Navbar
        onOpenModal={(source, mode = 'demo') => openModal(source, mode)}
        onSelectCohort={setActiveCohort}
        onSelectKpi={setActiveKpi}
        onSelectModule={setActiveModuleId}
        onOpenReport={() => setReportOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreKpis={handleExploreKpis}
          onOpenReport={() => setReportOpen(true)}
        />

        <ModulesStrip
          activeModuleId={activeModuleId}
          onSelectModule={handleSelectModule}
          onInspectReport={() => setReportOpen(true)}
        />

        <KpiShowcase
          activeCohort={activeCohort}
          activeKpi={activeKpi}
          onSelectCohort={setActiveCohort}
          onSelectKpi={setActiveKpi}
          onOpenReport={() => setReportOpen(true)}
        />

        <WhyChooseSection />

        <AcademiesSection />

        <PricingSection onSelectPlan={(planName) => openModal(planName, 'demo')} />

        <CtaBannerAndFooter
          onScheduleAudit={(email) => openModal('Sunday Test Audit Request', 'demo', email)}
          onOpenDemo={(source) => openModal(source, 'demo')}
          onSelectExamTrack={setActiveCohort}
        />
      </main>

      <DemoModal
        isOpen={modalState.isOpen}
        source={modalState.source}
        mode={modalState.mode}
        prefilledEmail={modalState.prefilledEmail}
        onClose={closeModal}
        onOpenReport={() => setReportOpen(true)}
      />

      <SampleReportModal
        isOpen={reportOpen}
        activeCohort={activeCohort}
        onSelectCohort={setActiveCohort}
        onClose={() => setReportOpen(false)}
        onBookDemo={(source) => openModal(source, 'demo')}
      />
    </div>
  );
}
