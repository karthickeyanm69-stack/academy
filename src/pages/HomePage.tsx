import React from 'react';
import { AcademiesSection } from '../components/AcademiesSection';
import { HeroSection } from '../components/HeroSection';
import { KpiShowcase } from '../components/KpiShowcase';
import { ModulesStrip } from '../components/ModulesStrip';
import { PricingSection } from '../components/PricingSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { CohortId, CoreModule } from '../data/takshilaData';
import { PageRoute } from '../router';

interface HomePageProps {
  activeCohort: CohortId;
  activeKpi: number;
  activeModuleId: string | null;
  onSelectCohort: (cohort: CohortId) => void;
  onSelectKpi: (idx: number) => void;
  onSelectModule: (mod: CoreModule) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login', email?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  activeCohort,
  activeKpi,
  activeModuleId,
  onSelectCohort,
  onSelectKpi,
  onSelectModule,
  onNavigate,
  onOpenModal,
}) => {
  return (
    <>
      <HeroSection
        onExploreKpis={() => onNavigate('/kpi-studio')}
        onOpenReport={() => onNavigate('/kpi-studio')}
      />

      <ModulesStrip
        activeModuleId={activeModuleId}
        onSelectModule={onSelectModule}
        onInspectReport={() => onNavigate('/modules')}
        onExploreKpis={() => onNavigate('/kpi-studio')}
      />

      <KpiShowcase
        activeCohort={activeCohort}
        activeKpi={activeKpi}
        onSelectCohort={onSelectCohort}
        onSelectKpi={onSelectKpi}
        onOpenReport={() => onNavigate('/kpi-studio')}
      />

      <WhyChooseSection />

      <AcademiesSection />

      <PricingSection onSelectPlan={(planName) => onOpenModal(planName, 'demo')} />
    </>
  );
};
