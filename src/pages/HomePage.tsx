import React from 'react';
import { AcademiesSection } from '../components/AcademiesSection';
import { HeroSection } from '../components/HeroSection';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { PricingSection } from '../components/PricingSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { PageRoute } from '../router';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login', email?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <>
      <HeroSection
        onExploreKpis={() => onNavigate('/kpi-studio')}
        onOpenReport={() => onNavigate('/kpi-studio')}
        onViewResults={() => onNavigate('/results')}
      />

      <WhyChooseSection />

      <ImpactStatsBanner />

      <AcademiesSection />

      <PricingSection onSelectPlan={(planName) => onOpenModal(planName, 'demo')} />
    </>
  );
};
