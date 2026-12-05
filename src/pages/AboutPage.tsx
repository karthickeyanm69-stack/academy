import React from 'react';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ImpactStatsBanner } from '../components/ImpactStatsBanner';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { resolveSeoInfo } from '../data/seoMetadata';
import { CORE_VALUES, MISSION_POINTS } from '../data/velAcademyData';
import type { PageRoute } from '../router';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenModal }) => {
  const seoInfo = resolveSeoInfo('/about-us');

  return (
    <div className="bg-surface-white">
      {/* Page Hero Wash Header */}
      <section className="hero-wash border-b border-border-hairline py-12 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <Breadcrumbs items={seoInfo.breadcrumbs} onNavigate={onNavigate} />
          <div className="max-w-[820px]">
            <div className="inline-flex items-center gap-2 bg-amber-badge text-[#78350F] type-label-upper px-3 py-1 rounded-full border border-[#FCD34D]/60 mb-3">
              About Vel Academy
            </div>
            <h1 className="type-h1 text-ink-primary mb-4">
              25+ Years of Inspiring Minds and Transforming Futures
            </h1>
            <p className="text-[16px] sm:text-[17px] text-ink-secondary leading-[1.7] max-w-[700px]">
              Education is more than achieving marks. It is about building knowledge, developing
              confidence and creating opportunities for a successful future.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('About Us Admission Enquiry')}
                className="px-6 py-3 rounded-full bg-royal-vivid hover:bg-royal-primary text-white text-[14px] font-semibold shadow-[0_8px_20px_-6px_rgba(29,78,216,0.45)] transition-all cursor-pointer"
              >
                Enquire Now
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#F8FAFC] text-royal-primary border border-[#CBD5E1] text-[14px] font-semibold transition-all cursor-pointer"
              >
                Explore Our Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Frosted-Glass Boxes Banner */}
      <ImpactStatsBanner />

      {/* Our Story */}
      <section className="py-12 md:py-16 bg-surface-white border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <Reveal x={-40} y={10} className="lg:col-span-7 space-y-4">
              <span className="type-label-upper text-royal-vivid">Our Story</span>
              <h2 className="type-h2 text-ink-primary">
                Rooted in Tuition. Built for Competitive Excellence.
              </h2>
              <div className="space-y-4 text-[15px] sm:text-[16px] text-ink-secondary leading-[1.75]">
                <p>
                  For over 25 years, Vel Academy has been dedicated to delivering quality education
                  through effective teaching methodologies, academic guidance and a student-focused
                  learning environment.
                </p>
                <p>
                  Rooted in a legacy of academic tuition and teaching excellence, Vel Academy
                  continues to evolve with the changing educational landscape. Today, our
                  specialised JEE and NEET coaching programmes aim to equip students with the
                  skills, knowledge and preparation required to pursue their engineering and
                  medical aspirations.
                </p>
                <p className="font-medium text-ink-primary">
                  Our commitment remains the same — to nurture talent, encourage curiosity and help
                  every student realise their true potential.
                </p>
              </div>
            </Reveal>

            {/* Vision & Mission Box */}
            <Reveal x={40} y={10} delay={0.08} className="lg:col-span-5 flex flex-col gap-5">
              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl hero-wash border border-[#DBEAFE] p-6 sm:p-7 shadow-[0_10px_30px_-18px_rgba(30,58,138,0.18)] transition-all"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-royal-vivid text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </span>
                  <h3 className="type-h3 text-ink-primary">Our Vision</h3>
                </div>
                <p className="text-[14.5px] sm:text-[15px] text-ink-secondary leading-[1.68]">
                  To become a trusted centre of educational excellence that empowers students to
                  achieve their academic aspirations and become confident, knowledgeable and
                  responsible individuals.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -4 }}
                className="rounded-3xl bg-white border border-border-hairline p-6 sm:p-7 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.1)] transition-all"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">flag</span>
                  </span>
                  <h3 className="type-h3 text-ink-primary">Our Mission</h3>
                </div>
                <ul className="space-y-2.5">
                  {MISSION_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14px] text-ink-secondary leading-[1.55]"
                    >
                      <span className="material-symbols-outlined text-emerald-pos text-[18px] shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 md:py-16 hero-wash border-b border-border-hairline overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="type-label-upper text-royal-vivid">Our Core Values</span>
            <h2 className="type-h2 text-ink-primary mt-1">Principles That Guide Every Classroom</h2>
          </div>

          <StaggerGrid stagger={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((val, idx) => (
              <StaggerItem key={val.title} x={idx % 3 === 0 ? -28 : idx % 3 === 2 ? 28 : 0} y={18}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="h-full rounded-2xl bg-white border border-[#DBEAFE]/80 p-6 shadow-[0_8px_24px_-16px_rgba(30,58,138,0.16)] hover:border-royal-vivid transition-all"
                >
                  <span className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-royal-vivid flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-[22px]">{val.icon}</span>
                  </span>
                  <h3 className="type-h4 text-ink-primary mb-1.5">{val.title}</h3>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">{val.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
};
