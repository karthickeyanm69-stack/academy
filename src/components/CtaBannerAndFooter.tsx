import React, { useState } from 'react';
import { useTakshila } from '../context/TakshilaContext';
import { api } from '../lib/api';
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
  onScheduleAudit,
  onOpenDemo,
  onSelectExamTrack,
  onNavigate,
}) => {
  const { user } = useTakshila();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [auditReceipt, setAuditReceipt] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitting(true);
    try {
      const res = await api.submitLead({
        kind: 'audit',
        source: 'Footer Sunday Test Audit',
        email: trimmed,
        notes: 'Submitted directly from footer audit banner.',
      });
      setAuditReceipt(`Audit scheduled (${res.lead.id}) for ${trimmed}`);
      setEmail('');
    } catch {
      onScheduleAudit(trimmed);
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleExamJump = (cohort: CohortId) => {
    onSelectExamTrack(cohort);
    onNavigate('/kpi-studio');
  };

  return (
    <>
      {/* Rounded Royal Blue CTA Banner (Promo Card Style on Mobile) */}
      <section className="py-8 md:py-14 bg-surface-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Reveal y={24} scale={0.985}>
            <div className="cta-banner-grad rounded-2xl md:rounded-xl p-5 md:p-10 text-surface-white flex flex-col lg:flex-row items-center justify-between gap-4 md:gap-6 soft-card-shadow">
              <div className="flex flex-col gap-1.5 text-center lg:text-left">
                <span className="type-label-upper text-amber-badge">
                  Audit Your Next Sunday Test · 15 Min Setup
                </span>
                <h2 className="type-h2 text-surface-white">
                  Get a live AIR &amp; negative-marking diagnostic for your academy.
                </h2>
                <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-surface-white/85">
                  Upload one sample OMR CSV and see your batch insights in 15 minutes.
                </p>
                {auditReceipt && (
                  <p className="text-xs font-mono font-bold text-amber-badge pt-1">
                    ✓ {auditReceipt}
                  </p>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Director email address"
                  placeholder="Enter director email address"
                  className="w-full sm:w-64 px-4 py-2.5 rounded-full bg-surface-white text-ink-primary text-[14px] border-0 focus:outline-none focus:ring-2 focus:ring-amber-badge"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-ink-primary text-surface-white border border-surface-white/20 text-[14px] font-semibold leading-[1.4] tracking-normal hover:bg-royal-primary transition-colors whitespace-nowrap cursor-pointer disabled:opacity-70"
                >
                  {submitting ? 'Scheduling...' : 'Schedule Audit →'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clean Multi-Column Light Footer (extra bottom clearance on mobile for fixed app tab bar) */}
      <footer className="pt-10 pb-24 lg:py-12 hero-wash border-t border-border-soft overflow-x-clip">
          <StaggerGrid
            stagger={0.06}
            className={`max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-2 ${user ? 'md:grid-cols-5' : 'md:grid-cols-4'
              } gap-7 md:gap-8`}
          >
            <StaggerItem y={14} className="col-span-2 md:col-span-1 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex items-center gap-2 w-fit cursor-pointer"
              >
                <div className="w-7 h-7 rounded-DEFAULT bg-royal-primary flex items-center justify-center text-surface-white">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-sm"
                    aria-hidden="true"
                  >
                    school
                  </span>
                </div>
                <span className="text-base font-extrabold text-royal-primary">Takshila IQ</span>
              </button>
              <p className="text-xs text-ink-secondary">
                Precision AI analytics for NEET &amp; JEE coaching centers.
              </p>
            </StaggerItem>

            <StaggerItem y={14} className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-ink-primary">Company</span>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/results')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                Results
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/pricing')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                Pricing
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/console')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                Director Console
              </button>
            </StaggerItem>

            <StaggerItem y={14} className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-ink-primary">Courses</span>
              <button
                type="button"
                onClick={() => {
                  onSelectExamTrack('neet');
                  onNavigate('/courses/neet');
                }}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                NEET UG
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectExamTrack('jee-main');
                  onNavigate('/courses/jee-main');
                }}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                JEE Main
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectExamTrack('jee-adv');
                  onNavigate('/courses/jee-adv');
                }}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                JEE Advanced
              </button>
            </StaggerItem>

            {user && (
              <StaggerItem y={14} className="flex flex-col gap-2.5">
                <span className="text-xs font-bold text-ink-primary">Resources</span>
                <button
                  type="button"
                  onClick={() => onNavigate('/resources')}
                  className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
                >
                  OMR Guides &amp; CSV
                </button>
                <button
                  type="button"
                  onClick={() => handleExamJump('neet')}
                  className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
                >
                  Live KPI Studio
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/console')}
                  className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
                >
                  Director Console
                </button>
              </StaggerItem>
            )}

            <StaggerItem y={14} className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-ink-primary">Contact</span>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                Contact &amp; Support
              </button>
              <button
                type="button"
                onClick={() => onOpenDemo('Footer Demo')}
                className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
              >
                Book Demo
              </button>
              <span className="text-xs text-ink-secondary">directors@takshilaiq.in</span>
            </StaggerItem>
          </StaggerGrid>
      </footer>
    </>
  );
};
