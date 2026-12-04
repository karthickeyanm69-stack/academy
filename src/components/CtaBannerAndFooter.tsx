import React, { useState } from 'react';
import { CohortId } from '../data/takshilaData';
import { PageRoute } from '../router';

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
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onScheduleAudit(email.trim());
    setEmail('');
  };

  const handleExamJump = (cohort: CohortId) => {
    onSelectExamTrack(cohort);
    onNavigate('/kpi-studio');
  };

  return (
    <>
      {/* Rounded Royal Blue CTA Banner */}
      <section className="py-14 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="cta-banner-grad rounded-xl p-8 md:p-10 text-surface-white flex flex-col lg:flex-row items-center justify-between gap-6 soft-card-shadow">
            <div className="flex flex-col gap-1.5 text-center lg:text-left">
              <span className="text-[11px] font-bold tracking-widest uppercase text-surface-white/80">
                Audit Your Next Sunday Test
              </span>
              <h2 className="text-2xl font-extrabold text-surface-white">
                Get a live AIR &amp; negative-marking diagnostic for your academy.
              </h2>
              <p className="text-sm text-surface-white/85">
                Upload one sample OMR CSV and see your batch insights in 15 minutes.
              </p>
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
                className="w-full sm:w-64 px-4 py-2.5 rounded-DEFAULT bg-surface-white text-ink-primary text-sm border-0 focus:outline-none focus:ring-2 focus:ring-amber-badge"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 rounded-DEFAULT bg-royal-primary text-surface-white border border-surface-white/30 text-sm font-bold hover:bg-ink-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                Schedule Audit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Clean 5-Column Light Footer */}
      <footer className="py-12 bg-surface-subtle border-t border-border-soft">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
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
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-ink-primary">Platform</span>
            <button
              type="button"
              onClick={() => onNavigate('/modules')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              OMR Vision
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/kpi-studio')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              AIR Predictor
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/kpi-studio')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              NCERT Heatmaps
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-ink-primary">Exams</span>
            <button
              type="button"
              onClick={() => handleExamJump('neet')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              NEET UG
            </button>
            <button
              type="button"
              onClick={() => handleExamJump('jee-main')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              JEE Main
            </button>
            <button
              type="button"
              onClick={() => handleExamJump('jee-adv')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              JEE Advanced
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-ink-primary">Academies</span>
            <button
              type="button"
              onClick={() => onNavigate('/academies')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              Partner Centers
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
              onClick={() => onOpenDemo('Footer Demo')}
              className="text-left text-xs text-ink-secondary hover:text-royal-primary cursor-pointer"
            >
              Book Demo
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-bold text-ink-primary">Contact</span>
            <span className="text-xs text-ink-secondary">directors@takshilaiq.in</span>
            <span className="text-xs text-ink-secondary">Kota • Hyderabad • Bengaluru</span>
          </div>
        </div>
      </footer>
    </>
  );
};
