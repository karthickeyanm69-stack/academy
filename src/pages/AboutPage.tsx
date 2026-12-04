import React from 'react';
import { motion } from 'motion/react';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import type { PageRoute } from '../router';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

const PILLARS = [
  {
    icon: 'speed',
    title: 'Zero-Spreadsheet Academic Ops',
    description:
      'Replace two days of post-Sunday Excel pivots with 18-second OMR & CBT ingestion, instant rank projections, and automated HOD drill queues.',
  },
  {
    icon: 'verified',
    title: '4.2M+ Historical NTA Curves',
    description:
      'Every rank prediction and borderline cutoff alert is calibrated against multi-year NEET UG, JEE Main, and JEE Advanced score distributions.',
  },
  {
    icon: 'lock',
    title: 'Single-Tenant Academy Ownership',
    description:
      'Each institute retains 100% ownership of student records, custom question banks, and parent communications with strict Supabase isolation.',
  },
  {
    icon: 'translate',
    title: 'Built for Pan-India Families',
    description:
      'Automated Sunday WhatsApp scorecards translate complex percentile and negative-marking metrics into English, Hindi, Telugu, Marathi, and Tamil.',
  },
];

const HUBS = [
  {
    city: 'Kota',
    role: 'Academic Research & Rank Calibration Hub',
    detail: 'Partnering with star & repeater IIT/NEET centers on Paper 1/Paper 2 stamina telemetry.',
  },
  {
    city: 'Hyderabad',
    role: 'Medical & Multilingual Parent Ops Hub',
    detail: 'Powering Telugu & bilingual Sunday parent briefings across multi-branch NEET campuses.',
  },
  {
    city: 'Bengaluru',
    role: 'AI Diagnostics & Cloud Engineering HQ',
    detail: 'Building real-time OMR vision pipelines, NCERT knowledge graphs, and Gemini remedial generators.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-surface-white">
      {/* Hero */}
      <section className="hero-wash border-b border-border-soft py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal y={16} className="lg:col-span-7 flex flex-col gap-4">
            <span className="type-label-upper text-royal-vivid">
              ABOUT TAKSHILA IQ
            </span>
            <h1 className="type-h1 text-ink-primary text-balance">
              Built to Turn Every Sunday Mock Test Into Measurable Rank Gain.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] max-w-2xl">
              Coaching directors shouldn&apos;t wait until Wednesday to learn which students guessed
              in Organic Chemistry or fell behind in Rotational Motion. Takshila IQ brings
              AI-calibrated rank forecasting, NCERT heatmaps, and parent communication into one
              command center.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/results')}
                className="px-6 py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_10px_24px_-8px_rgba(29,78,216,0.5)] hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Explore Academy Results →
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('About Page Executive Demo')}
                className="px-6 py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Book Leadership Walkthrough
              </button>
            </div>
          </Reveal>

          <StaggerGrid stagger={0.07} className="lg:col-span-5 grid grid-cols-2 gap-4">
            <StaggerItem y={16}>
              <div className="p-5 rounded-lg bg-surface-white border border-border-soft soft-card-shadow">
                <span className="type-stat text-royal-primary block">
                  140+
                </span>
                <span className="text-[12px] text-ink-secondary font-medium">
                  Active Coaching Centers
                </span>
              </div>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="p-5 rounded-lg bg-surface-white border border-border-soft soft-card-shadow">
                <span className="type-stat text-emerald-pos block">
                  94.2%
                </span>
                <span className="text-[12px] text-ink-secondary font-medium">
                  AIR Band Accuracy
                </span>
              </div>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="p-5 rounded-lg bg-surface-white border border-border-soft soft-card-shadow">
                <span className="type-stat text-royal-vivid block">
                  18 sec
                </span>
                <span className="text-[12px] text-ink-secondary font-medium">
                  500-Sheet OMR Sync
                </span>
              </div>
            </StaggerItem>
            <StaggerItem y={16}>
              <div className="p-5 rounded-lg bg-surface-white border border-border-soft soft-card-shadow">
                <span className="type-stat text-royal-gold block">
                  14 hrs/wk
                </span>
                <span className="text-[12px] text-ink-secondary font-medium">
                  Faculty Time Reclaimed
                </span>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-14 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <Reveal>
            <h2 className="type-h2 text-ink-primary">
              Our Engineering &amp; Academic Principles
            </h2>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] mt-1">
              Designed alongside HODs, test-series coordinators, and branch counselors across India.
            </p>
          </Reveal>

          <StaggerGrid
            stagger={0.08}
            className="-mx-6 pl-6 pr-6 scroll-pl-6 scroll-pr-6 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
          >
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title} y={20} className="min-w-[80%] sm:min-w-[56%] md:min-w-0 snap-start">
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  className="h-full p-6 rounded-lg bg-surface-subtle border border-border-soft flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">
                      {pillar.icon}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base font-bold text-ink-primary">{pillar.title}</h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">{pillar.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Regional Hubs */}
      <section className="py-12 bg-surface-subtle border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <Reveal>
            <h2 className="type-h2 text-ink-primary">
              Operating Across India&apos;s Prep Hubs
            </h2>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7] mt-1">
              Dedicated onboarding specialists supporting single-center academies and multi-city networks.
            </p>
          </Reveal>

          <StaggerGrid
            stagger={0.08}
            className="-mx-6 pl-6 pr-6 scroll-pl-6 scroll-pr-6 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
          >
            {HUBS.map((hub) => (
              <StaggerItem key={hub.city} y={20} className="min-w-[78%] sm:min-w-[54%] md:min-w-0 snap-start">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                    className="h-full p-6 rounded-lg bg-surface-white border border-border-soft hover:border-royal-vivid/50 soft-card-shadow flex flex-col gap-2 transition-colors"
                  >
                    <span className="font-mono text-xs font-bold uppercase text-royal-vivid">
                      {hub.city}
                    </span>
                    <h3 className="text-base font-extrabold text-ink-primary">{hub.role}</h3>
                    <p className="text-xs text-ink-secondary leading-relaxed">{hub.detail}</p>
              </motion.div>
              </StaggerItem>
            ))}
        </StaggerGrid>
    </div>
      </section >

  <ImpactStatsBanner />
    </div >
  );
};

