import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import {
  WelcomeSection,
  ProgrammesSection,
  MethodologySection,
} from '../components/HomeSections';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { FaqSection } from '../components/FaqSection';
import type { PageRoute } from '../router';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <>
      <HeroSection
        onEnquireNow={() => onOpenModal('Vel Academy Admission Enquiry', 'demo')}
        onExploreCourses={() => onNavigate('/courses')}
        onViewResults={() => onNavigate('/results')}
      />
      <ImpactStatsBanner />
      <WelcomeSection onNavigate={onNavigate} />
      <ProgrammesSection onNavigate={onNavigate} />
      <WhyChooseSection />
      <MethodologySection />
      <FaqSection />
    </>
  );
};
