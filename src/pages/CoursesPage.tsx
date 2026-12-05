import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal } from '../components/MotionPrimitives';
import { RelatedLearningLinks } from '../components/RelatedLearningLinks';
import { resolveSeoInfo } from '../data/seoMetadata';
import {
  COACHING_PROGRAMMES,
  JEE_PROGRAMME,
  NEET_PROGRAMME,
} from '../data/velAcademyData';
import type { PageRoute } from '../router';
import type { CohortId } from '../types/takshila';

interface CoursesPageProps {
  currentRoute?: PageRoute;
  activeCohort: CohortId;
  onSelectCohort: (cohort: CohortId) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  currentRoute = '/courses',
  activeCohort,
  onSelectCohort,
  onNavigate,
  onOpenModal,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'jee' | 'neet'>(
    currentRoute === '/courses/neet-coaching' ||
      currentRoute === '/courses/neet' ||
      activeCohort === 'neet'
      ? 'neet'
      : 'jee',
  );

  useEffect(() => {
    if (currentRoute === '/courses/neet-coaching' || currentRoute === '/courses/neet') {
      setSelectedTrack('neet');
    } else if (
      currentRoute === '/courses/jee-coaching' ||
      currentRoute === '/courses/jee' ||
      currentRoute === '/courses/jee-main' ||
      currentRoute === '/courses/jee-adv'
    ) {
      setSelectedTrack('jee');
    }
  }, [currentRoute]);

  const programme = selectedTrack === 'jee' ? JEE_PROGRAMME : NEET_PROGRAMME;
  const seoInfo = resolveSeoInfo(
    selectedTrack === 'jee' ? '/courses/jee-coaching' : '/courses/neet-coaching',
  );

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[760px]">
              <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
                {programme.eyebrow}
              </span>
              <h1 className="type-h1 text-ink-primary mb-3">{programme.heading}</h1>
              <p className="text-[15px] sm:text-[16px] text-ink-secondary leading-[1.7]">
                {programme.intro[0]} {programme.intro[1]}
              </p>
            </div>

            <div className="inline-flex p-1.5 rounded-full bg-white border border-[#DBEAFE] shadow-sm self-start lg:self-auto">
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack('jee');
                  onSelectCohort('jee-main');
                  onNavigate('/courses/jee-coaching');
                }}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  selectedTrack === 'jee'
                    ? 'bg-royal-vivid text-white shadow-sm'
                    : 'text-ink-secondary hover:text-royal-primary'
                }`}
              >
                JEE Coaching
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedTrack('neet');
                  onSelectCohort('neet');
                  onNavigate('/courses/neet-coaching');
                }}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  selectedTrack === 'neet'
                    ? 'bg-royal-vivid text-white shadow-sm'
                    : 'text-ink-secondary hover:text-royal-primary'
                }`}
              >
                NEET Coaching
              </button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal x={-40} y={10} className="lg:col-span-5 space-y-4">
              <span className="type-label-upper text-royal-vivid">Programme Overview</span>
              <h2 className="type-h2 text-ink-primary">
                {selectedTrack === 'jee'
                  ? 'JEE Main & Advanced Coaching in Chennai'
                  : 'NEET UG Medical Coaching in Chennai'}
              </h2>
              <div className="space-y-3 text-[15px] text-ink-secondary leading-[1.7]">
                {programme.intro.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="rounded-2xl hero-wash border border-[#DBEAFE] p-5 mt-4">
                <div className="text-[13px] font-bold text-royal-primary mb-1.5 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">group</span>
                  Who Should Join?
                </div>
                <p className="text-[13.5px] sm:text-[14px] text-ink-secondary leading-[1.6]">
                  {programme.audience}
                </p>
              </div>
            </Reveal>

            <Reveal x={40} y={10} delay={0.08} className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="type-h3 text-ink-primary mb-4">Subjects Covered</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {programme.subjects.map((sub, idx) => (
                    <motion.div
                      key={sub.subject}
                      initial={{ opacity: 0, y: 22, scale: 0.965 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                      transition={{ duration: 0.42, delay: idx * 0.05 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl hero-wash border border-[#DBEAFE] p-5 transition-all"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-[16px] font-bold text-ink-primary">{sub.subject}</h3>
                        <span className="type-label-upper text-royal-vivid bg-white px-2.5 py-1 rounded-full border border-[#DBEAFE]">
                          Core Focus
                        </span>
                      </div>
                      <p className="text-[13.5px] sm:text-[14px] text-ink-secondary leading-[1.6]">
                        {sub.focus}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="type-h3 text-ink-primary mb-4">Key Programme Highlights</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {programme.highlights.map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{ y: -2 }}
                      className="rounded-xl bg-white border border-border-hairline px-4 py-3 flex items-start gap-2.5 hover:border-[#93C5FD] transition-all"
                    >
                      <span className="material-symbols-outlined text-emerald-pos text-[19px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span className="text-[13.5px] sm:text-[14px] font-medium text-ink-primary leading-[1.5]">
                        {item}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <RelatedLearningLinks
        categories={[
          selectedTrack === 'jee' ? 'JEE Preparation' : 'NEET Preparation',
          'Study Strategy',
        ]}
        onNavigate={onNavigate}
      />

      <section className="py-12 md:py-16 hero-wash border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#DBEAFE] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 shadow-sm">
            <div className="max-w-[680px]">
              <h2 className="type-h2 text-ink-primary mb-2 capitalize">
                {programme.closingHeading}
              </h2>
              <p className="text-[15px] text-ink-secondary leading-[1.65]">
                {programme.closingBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal(programme.ctaLabel)}
                className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
              >
                {programme.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
              >
                Full Admission Form
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COACHING_PROGRAMMES.map((item) => (
              <motion.a
                key={item.id}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                whileHover={{ y: -4 }}
                className="text-left rounded-2xl bg-white border border-[#DBEAFE] p-5 hover:border-royal-vivid transition-all cursor-pointer block"
              >
                <span className="type-label-upper text-royal-vivid">{item.badge}</span>
                <div className="text-[15px] font-bold text-ink-primary mt-1">{item.title}</div>
                <div className="text-[13px] font-semibold text-royal-vivid mt-2 flex items-center gap-1">
                  <span>{item.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
