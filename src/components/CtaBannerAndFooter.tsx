import React from 'react';
import { useTakshila } from '../context/TakshilaContext';
import { PageRoute } from '../router';
import type { CohortId } from '../types/takshila';
import { Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';

interface CtaBannerAndFooterProps {
  onScheduleAudit: (email: string) => void;
  onOpenDemo: (source: string) => void;
  onSelectExamTrack: (cohort: CohortId) => void;
  onNavigate: (route: PageRoute) => void;
}

export const CtaBannerAndFooter: React.FC<CtaBannerAndFooterProps> = ({
  onOpenDemo,
  onSelectExamTrack,
  onNavigate,
}) => {
  const { user } = useTakshila();

  return (
    <>
      {/* Global Admission Banner matching Homepage & Hero Design Palette */}
      <section className="py-8 md:py-14 bg-surface-white">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <Reveal y={20} scale={0.985}>
            <div className="cta-banner-grad rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 text-surface-white flex flex-col lg:flex-row items-center justify-between gap-6 soft-card-shadow">
              <div className="flex flex-col gap-2 text-center lg:text-left max-w-[680px]">
                <span className="type-label-upper text-amber-badge">
                  Admissions Open for Upcoming Batches
                </span>
                <h2 className="type-h2 text-surface-white">
                  Big Dreams Begin with the Right Preparation.
                </h2>
                <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-surface-white/90">
                  Whether your goal is to pursue engineering, medicine or achieve academic
                  excellence, Vel Academy is here to guide you. Join a learning community built
                  on over 25 years of teaching excellence.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('/admissions')}
                  className="px-6 py-3 rounded-full bg-surface-white text-royal-primary text-[14px] font-semibold leading-[1.4] shadow-md hover:bg-[#EEF2FF] transition-colors whitespace-nowrap cursor-pointer text-center"
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="px-6 py-3 rounded-full bg-ink-primary/85 hover:bg-ink-primary text-surface-white border border-surface-white/25 text-[14px] font-semibold leading-[1.4] transition-colors whitespace-nowrap cursor-pointer text-center"
                >
                  Talk to Our Academic Counsellor
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vel Academy Footer (Section 14) */}
      <footer className="pt-10 pb-24 lg:py-12 hero-wash border-t border-border-soft overflow-x-clip">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8">
          <StaggerGrid
            stagger={0.05}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-border-hairline"
          >
            {/* Brand Column */}
            <StaggerItem y={12} className="col-span-2 md:col-span-1 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex items-center gap-2.5 w-fit cursor-pointer"
              >
                <div className="w-8 h-8 rounded-DEFAULT bg-royal-primary flex items-center justify-center text-surface-white">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-base"
                    aria-hidden="true"
                  >
                    school
                  </span>
                </div>
                <span className="text-[16px] font-extrabold text-ink-primary">Vel Academy</span>
              </button>
              <div className="text-[12px] font-semibold text-royal-vivid uppercase tracking-[0.7px]">
                25+ Years of Excellence in Teaching
              </div>
              <p className="text-[13px] text-ink-secondary leading-[1.6]">
                Empowering aspiring engineers, future doctors and school scholars through focused
                JEE, NEET, crash course and academic tuition programmes.
              </p>
            </StaggerItem>

            {/* Quick Links Column */}
            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Quick Links</span>
              {[
                { label: 'Home', route: '/' as PageRoute },
                { label: 'About Us', route: '/about' as PageRoute },
                { label: 'Our Faculty', route: '/faculty' as PageRoute },
                { label: 'Results & Achievements', route: '/results' as PageRoute },
                { label: 'Testimonials', route: '/testimonials' as PageRoute },
                ...(user ? [{ label: 'Blogs & Resources', route: '/resources' as PageRoute }] : []),
                { label: 'Contact Us', route: '/contact' as PageRoute },
              ].map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </StaggerItem>

            {/* Our Programmes Column */}
            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Our Programmes</span>
              <button
                type="button"
                onClick={() => {
                  onSelectExamTrack('jee-main');
                  onNavigate('/courses/jee');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                JEE Coaching
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectExamTrack('neet');
                  onNavigate('/courses/neet');
                }}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                NEET Coaching
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/crash-courses')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Crash Courses
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/tuitions')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Academic Tuitions
              </button>
            </StaggerItem>

            {/* Admissions & Counselling Column */}
            <StaggerItem y={12} className="flex flex-col gap-2">
              <span className="text-[13px] font-bold text-ink-primary mb-1">Admissions</span>
              <button
                type="button"
                onClick={() => onNavigate('/admissions')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Admission Enquiry Form
              </button>
              <button
                type="button"
                onClick={() => onOpenDemo('Vel Academy Admission Enquiry')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Quick Callback Request
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-left text-[13px] text-ink-secondary hover:text-royal-vivid cursor-pointer transition-colors"
              >
                Talk to Our Academic Counsellor
              </button>
              {user && (
                <button
                  type="button"
                  onClick={() => onNavigate('/console')}
                  className="text-left text-[13px] text-royal-vivid font-semibold hover:text-royal-primary cursor-pointer transition-colors"
                >
                  Open Academy Console
                </button>
              )}
            </StaggerItem>
          </StaggerGrid>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-ink-secondary">
            <span>Copyright © 2026 Vel Academy. All Rights Reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="hover:text-royal-primary cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="hover:text-royal-primary cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/results')}
                className="hover:text-royal-primary cursor-pointer"
              >
                Disclaimer
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
