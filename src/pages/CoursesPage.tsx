import React from 'react';
import { motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useTakshila } from '../context/TakshilaContext';
import type { PageRoute } from '../router';
import type { CohortId } from '../types/takshila';

interface CoursesPageProps {
  activeCohort: CohortId;
  onSelectCohort: (cohort: CohortId) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

const COURSE_TRACKS: Array<{
  id: CohortId;
  route: PageRoute;
  title: string;
  subtitle: string;
  targetGroup: string;
  scoringModel: string;
  syllabusUnits: string;
  highlights: string[];
}> = [
  {
    id: 'neet',
    route: '/courses/neet',
    title: 'NEET UG Analytics & Batch Track',
    subtitle: 'Full 720-Mark OMR & NCERT Line-Item Mastery',
    targetGroup: 'Class XI, XII & Repeater Medical Batches',
    scoringModel: '+4 Correct / -1 Incorrect (180 Questions)',
    syllabusUnits: '97 NCERT Biology, Chemistry & Physics Units',
    highlights: [
      'Botany & Zoology NCERT line-reference misconception index',
      'Last-25-minute bubbling guess audit for borderline 600–650 scorers',
      'GMC & AIIMS cutoff band velocity tracking across Sunday Grand Tests',
    ],
  },
  {
    id: 'jee-main',
    route: '/courses/jee-main',
    title: 'JEE Main CBT Telemetry Track',
    subtitle: 'NTA Shift-Normalized Percentile & Speed Profiling',
    targetGroup: 'Class XI, XII & Dropper Engineering Batches',
    scoringModel: '+4 / -1 MCQ & Integer Section Calibration (300 Marks)',
    syllabusUnits: '82 NTA Physics, Chemistry & Mathematics Units',
    highlights: [
      'Per-question time quadrant (Fast & Right vs Slow & Wrong)',
      'Sectional attempt-order optimization across Phy, Chem & Math',
      '99+ percentile consistency alerts for Star & Achiever batches',
    ],
  },
  {
    id: 'jee-adv',
    route: '/courses/jee-adv',
    title: 'JEE Advanced Synthesis Track',
    subtitle: 'Paper 1 + Paper 2 Partial-Marking & Stamina Engine',
    targetGroup: 'Top-Ranker & Chanakya IIT Batches',
    scoringModel: 'Multi-Correct (+4/-2), Matrix Match & Numerical (360 Marks)',
    syllabusUnits: 'Cross-Chapter Calculus, Mechanics & Electrochem Synthesis',
    highlights: [
      'Partial-marking risk audit isolating +4/-2 over-attempt drag',
      'Paper 1 morning vs Paper 2 afternoon fatigue drop-off tracking',
      'Top-1,000 and Top-2,500 IIT core-branch probability bands',
    ],
  },
];

export const CoursesPage: React.FC<CoursesPageProps> = ({
  activeCohort,
  onSelectCohort,
  onNavigate,
  onOpenModal,
}) => {
  const { cohorts } = useTakshila();
  const selectedTrack = COURSE_TRACKS.find((t) => t.id === activeCohort) ?? COURSE_TRACKS[0];
  const liveCohort = cohorts[selectedTrack.id];

  const handleSelectTrack = (track: (typeof COURSE_TRACKS)[number]) => {
    onSelectCohort(track.id);
    onNavigate(track.route);
  };

  return (
    <div className="bg-surface-white">
      {/* Header */}
      <section className="hero-wash border-b border-border-soft py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <Reveal y={16} className="flex flex-col gap-3 max-w-2xl">
            <span className="type-label-upper text-royal-vivid">
              EXAM TRACKS &amp; DIAGNOSTIC CURRICULUM
            </span>
            <h1 className="type-h1 text-ink-primary text-balance">
              Purpose-Built Analytics for Every Competitive Exam Track.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              Select a course track below to inspect its scoring architecture, syllabus heatmap
              taxonomy, and live batch metrics—or jump straight into the 8 core diagnostic engines.
            </p>
          </Reveal>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Course exam tracks"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-white border border-border-soft"
            >
              {COURSE_TRACKS.map((track) => {
                const isSelected = track.id === activeCohort;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTrack(track)}
                    className={`px-4 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-royal-vivid text-surface-white font-bold'
                        : 'text-ink-secondary hover:text-royal-primary font-semibold'
                    }`}
                  >
                    {cohorts[track.id].tag}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/modules')}
              className="px-4 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-bold text-royal-primary hover:border-royal-vivid transition-colors cursor-pointer"
            >
              Explore All 8 Diagnostic Modules →
            </button>
          </div>
        </div>
      </section>

      {/* 3 Track Cards + Featured Live Track Inspector */}
      <section className="py-12 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <StaggerGrid
            stagger={0.08}
            className="-mx-6 px-6 lg:mx-0 lg:px-0 flex lg:grid lg:grid-cols-3 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 lg:pb-0"
          >
            {COURSE_TRACKS.map((track) => {
              const isSelected = track.id === activeCohort;
              const cohortMeta = cohorts[track.id];
              return (
                <StaggerItem key={track.id} y={20} className="min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-center">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    onClick={() => handleSelectTrack(track)}
                    className={`h-full p-6 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between gap-5 ${
                      isSelected
                        ? 'bg-royal-light/40 border-2 border-royal-vivid soft-card-shadow'
                        : 'bg-surface-white border-border-soft hover:border-royal-vivid/60'
                    }`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-surface-white border border-border-soft text-[11px] font-bold text-royal-primary">
                          {cohortMeta.tag}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-emerald-pos">
                          {cohortMeta.batchName}
                        </span>
                      </div>
                      <h2 className="text-lg font-extrabold text-ink-primary">{track.title}</h2>
                      <p className="text-xs text-ink-secondary">{track.subtitle}</p>
                      <div className="pt-2 border-t border-border-soft flex flex-col gap-1.5 text-xs">
                        <span className="font-semibold text-ink-primary">{track.targetGroup}</span>
                        <span className="font-mono text-[11px] text-royal-vivid">
                          {track.scoringModel}
                        </span>
                      </div>
                      <ul className="flex flex-col gap-2 pt-2">
                        {track.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2 text-xs text-ink-secondary">
                            <span
                              className="material-symbols-outlined text-sm text-royal-vivid shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              check_circle
                            </span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCohort(track.id);
                        onNavigate('/kpi-studio');
                      }}
                      className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                    >
                      Open {cohortMeta.tag} in KPI Studio →
                    </button>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Active Course Live Snapshot */}
          <Reveal className="p-6 md:p-8 rounded-xl bg-surface-subtle border border-border-soft flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-royal-vivid">
                  ACTIVE TRACK SNAPSHOT · {liveCohort.tag}
                </span>
                <h3 className="text-xl font-extrabold text-ink-primary mt-0.5">
                  {selectedTrack.title} — {liveCohort.testName}
                </h3>
                <p className="text-xs text-ink-secondary mt-1">
                  Syllabus Coverage: {selectedTrack.syllabusUnits}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal(`${liveCohort.tag} Track Walkthrough`)}
                className="px-4 py-2.5 rounded-DEFAULT bg-royal-primary text-surface-white text-xs font-bold hover:bg-royal-vivid transition-colors cursor-pointer whitespace-nowrap"
              >
                Schedule Track Pilot
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {liveCohort.cards.map((card) => (
                <div
                  key={card.id}
                  className="p-4 rounded-md bg-surface-white border border-border-soft flex flex-col gap-1"
                >
                  <span className="text-[11px] font-bold uppercase text-ink-secondary">
                    {card.eyebrow}
                  </span>
                  <span className="font-mono text-2xl font-extrabold text-royal-primary tabular-nums">
                    {card.val}
                  </span>
                  <span className="text-xs font-semibold text-ink-primary">{card.title}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ImpactStatsBanner />
    </div>
  );
};

