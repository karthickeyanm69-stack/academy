import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal } from '../components/MotionPrimitives';
import { RelatedLearningLinks } from '../components/RelatedLearningLinks';
import { resolveSeoInfo } from '../data/seoMetadata';
import { ACADEMIC_TUITIONS, CRASH_COURSES } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface ExtraProgrammePageProps {
  currentRoute?: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

export const CrashCoursesPage: React.FC<ExtraProgrammePageProps> = ({
  currentRoute = '/courses/jee-crash-course',
  onNavigate,
  onOpenModal,
}) => {
  const [selectedSprint, setSelectedSprint] = useState<'jee' | 'neet'>(
    currentRoute === '/courses/neet-crash-course' ? 'neet' : 'jee',
  );

  useEffect(() => {
    if (currentRoute === '/courses/neet-crash-course') {
      setSelectedSprint('neet');
    } else if (
      currentRoute === '/courses/jee-crash-course' ||
      currentRoute === '/crash-courses'
    ) {
      setSelectedSprint('jee');
    }
  }, [currentRoute]);

  const seoInfo = resolveSeoInfo(
    selectedSprint === 'neet' ? '/courses/neet-crash-course' : '/courses/jee-crash-course',
  );

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[760px]">
              <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
                {selectedSprint === 'jee' ? 'JEE CRASH COURSE 2027' : 'NEET CRASH COURSE 2027'}
              </span>
              <h1 className="type-h1 text-ink-primary mb-3">
                {selectedSprint === 'jee'
                  ? 'JEE Crash Course 2027 – Intensive Revision & Problem Solving'
                  : 'NEET Crash Course 2027 – Focused PCB Revision & MCQ Mastery'}
              </h1>
              <p className="text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
                {CRASH_COURSES.intro}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal(CRASH_COURSES.ctaLabel)}
                  className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
                >
                  {CRASH_COURSES.ctaLabel}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions')}
                  className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>

            <div className="inline-flex p-1.5 rounded-full bg-white border border-[#DBEAFE] shadow-sm self-start lg:self-auto">
              <button
                type="button"
                onClick={() => {
                  setSelectedSprint('jee');
                  onNavigate('/courses/jee-crash-course');
                }}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  selectedSprint === 'jee'
                    ? 'bg-royal-vivid text-white shadow-sm'
                    : 'text-ink-secondary hover:text-royal-primary'
                }`}
              >
                JEE Crash 2027
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedSprint('neet');
                  onNavigate('/courses/neet-crash-course');
                }}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  selectedSprint === 'neet'
                    ? 'bg-royal-vivid text-white shadow-sm'
                    : 'text-ink-secondary hover:text-royal-primary'
                }`}
              >
                NEET Crash 2027
              </button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CRASH_COURSES.tracks.map((track, idx) => {
              const isHighlighted =
                (selectedSprint === 'jee' && track.id === 'jee-crash') ||
                (selectedSprint === 'neet' && track.id === 'neet-crash');
              return (
                <Reveal
                  key={track.id}
                  x={idx === 0 ? -40 : 40}
                  y={10}
                  delay={idx * 0.08}
                  className="h-full"
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className={`h-full rounded-3xl hero-wash p-6 sm:p-7 shadow-sm transition-all border ${
                      isHighlighted ? 'border-royal-vivid ring-2 ring-royal-vivid/15' : 'border-[#DBEAFE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="type-label-upper bg-white text-royal-vivid px-3 py-1 rounded-full border border-[#DBEAFE]">
                        {track.badge}
                      </span>
                      <span className="material-symbols-outlined text-royal-vivid text-[22px]">
                        bolt
                      </span>
                    </div>
                    <h2 className="type-h2 text-ink-primary mb-4">{track.title}</h2>
                    <ul className="space-y-2.5">
                      {track.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 bg-white rounded-xl border border-border-hairline px-4 py-2.5 text-[14px] font-medium text-ink-primary"
                        >
                          <span className="material-symbols-outlined text-emerald-pos text-[18px]">
                            check_circle
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 hero-wash border-b border-border-hairline">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[780px] mb-8">
            <span className="type-label-upper text-royal-vivid">Programme Structure</span>
            <h2 className="type-h2 text-ink-primary mt-1 mb-2">
              Why Our Crash Courses Work Effectively
            </h2>
            <p className="text-[15px] text-ink-secondary leading-[1.7]">
              {CRASH_COURSES.effectiveness}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CRASH_COURSES.phases.map((item, idx) => (
              <motion.div
                key={item.phase}
                initial={{ opacity: 0, y: 22, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white border border-[#DBEAFE] p-5 shadow-sm transition-all"
              >
                <span className="inline-flex text-[12px] font-bold text-royal-primary bg-[#EEF2FF] px-3 py-1 rounded-full mb-3">
                  {item.phase}
                </span>
                <p className="text-[14px] font-semibold text-ink-primary leading-[1.55]">
                  {item.focus}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-white border border-[#DBEAFE] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="type-h3 text-ink-primary">{CRASH_COURSES.closingHeading}</h3>
              <p className="text-[14.5px] text-ink-secondary mt-1">
                {CRASH_COURSES.closingBody}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal(CRASH_COURSES.ctaLabel)}
              className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold whitespace-nowrap cursor-pointer"
            >
              {CRASH_COURSES.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      <RelatedLearningLinks
        categories={['Crash Courses', 'Study Strategy']}
        onNavigate={onNavigate}
      />
    </div>
  );
};

export const TuitionsPage: React.FC<ExtraProgrammePageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const seoInfo = resolveSeoInfo('/courses/academic-tuitions');

  return (
    <div className="bg-surface-white">
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-[780px]">
            <span className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              {ACADEMIC_TUITIONS.eyebrow}
            </span>
            <h1 className="type-h1 text-ink-primary mb-3">{ACADEMIC_TUITIONS.heading}</h1>
            <div className="space-y-2.5 text-[15.5px] sm:text-[16px] text-ink-secondary leading-[1.7]">
              {ACADEMIC_TUITIONS.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal(ACADEMIC_TUITIONS.ctaLabel)}
                className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-sm transition-all cursor-pointer"
              >
                {ACADEMIC_TUITIONS.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
              >
                Admission Enquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      <ImpactStatsBanner />

      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-7">
            <span className="type-label-upper text-royal-vivid">Academic Focus Areas</span>
            <h2 className="type-h2 text-ink-primary mt-1">
              Academic Tuition &amp; Board Exam Coaching in Chennai
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACADEMIC_TUITIONS.focusAreas.map((area, idx) => (
              <motion.div
                key={area.programme}
                initial={{ opacity: 0, y: 22, scale: 0.965 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 'some', margin: '-32px 0px -32px 0px' }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl hero-wash border border-[#DBEAFE] p-6 transition-all"
              >
                <span className="w-11 h-11 rounded-2xl bg-white text-royal-vivid flex items-center justify-center border border-[#DBEAFE] mb-4">
                  <span className="material-symbols-outlined text-[22px]">{area.icon}</span>
                </span>
                <h3 className="type-h4 text-ink-primary mb-2">{area.programme}</h3>
                <p className="text-[14px] text-ink-secondary leading-[1.6]">{area.objective}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Reveal x={-40} y={10} className="lg:col-span-5 rounded-3xl hero-wash border border-[#DBEAFE] p-6">
              <div className="type-label-upper text-royal-vivid mb-1">Subjects Offered</div>
              <h3 className="type-h3 text-ink-primary mb-2">Core School &amp; Board Subjects</h3>
              <p className="text-[15px] text-ink-secondary leading-[1.65]">
                {ACADEMIC_TUITIONS.subjectsNote}
              </p>
            </Reveal>

            <Reveal x={40} y={10} delay={0.08} className="lg:col-span-7">
              <h3 className="type-h3 text-ink-primary mb-3">Benefits for Students</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ACADEMIC_TUITIONS.benefits.map((benefit) => (
                  <motion.div
                    key={benefit}
                    whileHover={{ y: -2 }}
                    className="rounded-xl bg-white border border-border-hairline px-4 py-3.5 flex items-center gap-2.5"
                  >
                    <span className="material-symbols-outlined text-emerald-pos text-[19px]">
                      check_circle
                    </span>
                    <span className="text-[14px] font-semibold text-ink-primary">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <RelatedLearningLinks
        categories={['Study Strategy', 'Parent Guidance']}
        onNavigate={onNavigate}
      />
    </div>
  );
};
