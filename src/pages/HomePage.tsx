import React from 'react';
import { AdmissionBanner } from '../components/CtaBannerAndFooter';
import { FaqSection } from '../components/FaqSection';
import { HeroSection } from '../components/HeroSection';
import {
  HomeBlogsSection,
  HomeContactMapSection,
  HomeTestimonialsSection,
  MethodologySection,
  ProgrammesSection,
  UpcomingBatchesSection,
  WelcomeSection,
} from '../components/HomeSections';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { WhyChooseSection } from '../components/WhyChooseSection';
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
        onViewResults={() => onNavigate('/courses')}
      />
      <ImpactStatsBanner />
      <ProgrammesSection onNavigate={onNavigate} />
      <WelcomeSection onNavigate={onNavigate} />
      <WhyChooseSection />
      <MethodologySection />
      <UpcomingBatchesSection onNavigate={onNavigate} onOpenModal={onOpenModal} />
      <HomeTestimonialsSection onNavigate={onNavigate} />
      <AdmissionBanner onNavigate={onNavigate} />
      <HomeBlogsSection onNavigate={onNavigate} />
      <FaqSection surface="white" compact onNavigate={onNavigate} />
      <HomeContactMapSection onNavigate={onNavigate} />
    </>
  );
};
