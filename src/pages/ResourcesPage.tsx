import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useTakshila } from '../context/TakshilaContext';
import { PRICING_FAQS } from '../data/pagesData';
import { SAMPLE_OMR_CSV } from '../data/takshilaData';
import type { PageRoute } from '../router';

interface ResourcesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string, mode?: 'demo' | 'login') => void;
}

const RESOURCE_CARDS = [
  {
    icon: 'upload_file',
    badge: 'CSV Template',
    title: 'Sunday OMR Scanner CSV Format',
    summary:
      'Standard 7-column schema compatible with Addmen, Verificare, SpeedExam, and Remark bubble sheet scanners.',
    actionLabel: 'Download Sample CSV',
    actionType: 'download' as const,
  },
  {
    icon: 'analytics',
    badge: 'Interactive Tool',
    title: 'Live KPI Studio & CSV Scorer',
    summary:
      'Test real +4/-1 scoring, negative-marking drag breakdown, and automated NCERT chapter drill queues.',
    actionLabel: 'Open KPI Studio',
    actionType: 'route' as const,
    route: '/kpi-studio' as PageRoute,
  },
  {
    icon: 'calculate',
    badge: 'ROI Calculator',
    title: 'Institute Pricing & Hours-Saved Estimator',
    summary:
      'Estimate weekly counselor hours saved and select Foundation, Growth, or Multi-City Network plans.',
    actionLabel: 'Open Pricing Estimator',
    actionType: 'route' as const,
    route: '/pricing' as PageRoute,
  },
];

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate, onOpenModal }) => {
  const { user, authLoading } = useTakshila();
  const [openFaqId, setOpenFaqId] = useState<string>(PRICING_FAQS[0].id);

  const handleDownloadCsv = () => {
    window.location.href = '/api/omr/sample-csv';
  };

  if (authLoading) {
    return (
      <div className="bg-surface-subtle min-h-[65vh] py-16 flex items-center justify-center">
        <div className="px-6 py-4 rounded-lg bg-surface-white border border-border-soft text-[15px] font-semibold text-ink-secondary">
          Checking institute session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-surface-subtle min-h-[75vh] py-16">
        <div className="max-w-lg mx-auto px-6">
          <div className="p-8 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                lock
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="type-label-upper text-royal-vivid">
                INSTITUTE SIGN IN REQUIRED
              </span>
              <h1 className="type-h2 text-ink-primary">
                Sign In to Access Resources
              </h1>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                Log in with your coaching institute account to download Sunday OMR scanner CSV
                templates, scoring guides, and implementation playbooks.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('Resources Access Login', 'login')}
                className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_10px_24px_-8px_rgba(29,78,216,0.45)] hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Sign In to View Resources
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="bg-surface-subtle min-h-[65vh] py-16 flex items-center justify-center">
        <div className="px-6 py-4 rounded-lg bg-surface-white border border-border-soft text-[15px] font-semibold text-ink-secondary">
          Checking institute session...
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-surface-subtle min-h-[75vh] py-16">
        <div className="max-w-lg mx-auto px-6">
          <div className="p-8 rounded-lg bg-surface-white border border-border-soft soft-card-shadow flex flex-col gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                lock
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="type-label-upper text-royal-vivid">
                INSTITUTE SIGN IN REQUIRED
              </span>
              <h1 className="type-h2 text-ink-primary">
                Sign In to Access Resources
              </h1>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                Log in with your coaching institute account to download Sunday OMR scanner CSV
                templates, scoring guides, and implementation playbooks.
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenModal('Resources Access Login', 'login')}
                className="w-full py-2.5 rounded-full bg-royal-vivid text-surface-white text-[14px] font-semibold leading-[1.4] tracking-normal shadow-[0_10px_24px_-8px_rgba(29,78,216,0.45)] hover:bg-royal-primary transition-colors cursor-pointer"
              >
                Sign In to View Resources
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full py-2.5 rounded-full bg-surface-white border border-border-soft text-ink-primary text-[14px] font-semibold leading-[1.4] tracking-normal hover:border-royal-vivid hover:text-royal-primary transition-colors cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-white">
      {/* Header */}
      <section className="hero-wash border-b border-border-soft py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
          <Reveal y={16} className="max-w-2xl flex flex-col gap-3">
            <span className="type-label-upper text-royal-vivid">
              ACADEMY RESOURCES &amp; IMPLEMENTATION PLAYBOOKS
            </span>
            <h1 className="type-h1 text-ink-primary text-balance">
              Templates, Scoring Guides &amp; Diagnostic Playbooks.
            </h1>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              Everything your academic coordinators and OMR scanner operators need to go live before
              this Sunday&apos;s mock test.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Resource Cards */}
      <section className="py-12 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
          <StaggerGrid
            stagger={0.08}
            className="-mx-6 pl-6 pr-6 scroll-pl-6 scroll-pr-6 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
          >
            {RESOURCE_CARDS.map((card) => (
              <StaggerItem key={card.title} y={20} className="min-w-[80%] sm:min-w-[56%] md:min-w-0 snap-start">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  className="h-full p-6 rounded-lg bg-surface-subtle border border-border-soft flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center">
                        <span className="material-symbols-outlined text-xl" aria-hidden="true">
                          {card.icon}
                        </span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-white border border-border-soft text-[11px] font-bold text-royal-primary">
                        {card.badge}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-ink-primary">{card.title}</h2>
                    <p className="text-xs text-ink-secondary leading-relaxed">{card.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      card.actionType === 'download'
                        ? handleDownloadCsv()
                        : onNavigate(card.route!)
                    }
                    className="w-full py-2.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer"
                  >
                    {card.actionLabel}
                  </button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* OMR CSV Schema Reference */}
          <Reveal className="p-6 rounded-lg bg-surface-subtle border border-border-soft flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="type-h3 text-ink-primary">
                  Standard OMR CSV Schema Preview
                </h2>
                <p className="text-xs text-ink-secondary">
                  Upload any CSV matching these 7 columns inside Live KPI Studio for instant +4/-1
                  scoring and rank forecasting.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenModal('OMR Onboarding Help')}
                className="px-4 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-bold text-royal-primary hover:border-royal-vivid cursor-pointer whitespace-nowrap"
              >
                Request Custom Scanner Mapping
              </button>
            </div>
            <pre className="p-4 rounded-md bg-ink-primary text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
              {SAMPLE_OMR_CSV}
            </pre>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-surface-subtle border-t border-border-soft">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6">
          <Reveal className="text-center flex flex-col gap-1">
            <h2 className="type-h2 text-ink-primary">
              Implementation &amp; Security FAQs
            </h2>
            <p className="text-[15px] md:text-[16px] text-ink-secondary leading-[1.7]">
              Common technical answers for coaching center directors and IT leads.
            </p>
          </Reveal>

          <Reveal className="flex flex-col divide-y divide-border-soft border border-border-soft rounded-lg bg-surface-white overflow-hidden">
            {PRICING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="flex flex-col">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-surface-subtle/60 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold text-ink-primary">{faq.question}</span>
                    <span
                      className={`material-symbols-outlined text-lg text-royal-vivid shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="res-faq"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: SMOOTH_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-xs text-ink-secondary leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>
    </div>
  );
};

