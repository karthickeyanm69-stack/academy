import React, { useMemo, useState } from 'react';
import { CASE_STUDIES, CaseStudy } from '../data/pagesData';
import { PageRoute } from '../router';

interface AcademiesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (source: string) => void;
}

type ExamFilter = 'All' | 'NEET UG' | 'JEE Main & Adv' | 'NEET + JEE';

const EXAM_FILTERS: ExamFilter[] = ['All', 'NEET UG', 'JEE Main & Adv', 'NEET + JEE'];

const PARTNER_NETWORK = [
  { name: 'Nalanda IIT', city: 'Kota', centers: '3 centers' },
  { name: 'VidyaSagar Medical', city: 'Hyderabad', centers: '2 centers' },
  { name: 'Sankalp Science', city: 'Pune', centers: '4 centers' },
  { name: 'Chanakya Prep', city: 'Delhi NCR', centers: '2 centers' },
  { name: 'Pragati Science', city: 'Bengaluru', centers: '3 centers' },
  { name: 'Aakashvani Hub', city: 'Jaipur', centers: '2 centers' },
];

export const AcademiesPage: React.FC<AcademiesPageProps> = ({ onNavigate, onOpenModal }) => {
  const [examFilter, setExamFilter] = useState<ExamFilter>('All');
  const [selectedId, setSelectedId] = useState<string>(CASE_STUDIES[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredStudies = useMemo(() => {
    if (examFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((cs) => cs.examFocus === examFilter);
  }, [examFilter]);

  const featuredStudy: CaseStudy =
    filteredStudies.find((cs) => cs.id === selectedId) ?? filteredStudies[0] ?? CASE_STUDIES[0];

  const getAvatarClasses = (tone: CaseStudy['avatarTone']) => {
    if (tone === 'amber') return 'bg-amber-badge text-amber-text';
    if (tone === 'emerald') return 'bg-emerald-50 text-emerald-pos';
    return 'bg-royal-light text-royal-primary';
  };

  return (
    <div className="bg-surface-white">
      {/* Page Hero */}
      <section className="hero-wash border-b border-border-soft py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-royal-vivid uppercase">
              PARTNER ACADEMIES &amp; VERIFIED OUTCOMES
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink-primary leading-tight text-balance">
              Trusted by 140+ NEET &amp; JEE Coaching Centers Across India.
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed">
              See how academic directors in Kota, Hyderabad, Delhi NCR, and Pune cut post-test
              faculty review time and recover lost marks every Sunday.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 max-w-3xl">
            <div className="p-4 rounded-md bg-surface-white border border-border-soft">
              <span className="font-mono text-2xl font-extrabold text-royal-primary block tabular-nums">
                140+
              </span>
              <span className="text-xs text-ink-secondary">Active Coaching Centers</span>
            </div>
            <div className="p-4 rounded-md bg-surface-white border border-border-soft">
              <span className="font-mono text-2xl font-extrabold text-royal-primary block tabular-nums">
                4.2M+
              </span>
              <span className="text-xs text-ink-secondary">OMR &amp; CBT Sheets Indexed</span>
            </div>
            <div className="p-4 rounded-md bg-surface-white border border-border-soft">
              <span className="font-mono text-2xl font-extrabold text-emerald-pos block tabular-nums">
                98.4%
              </span>
              <span className="text-xs text-ink-secondary">Parent Scorecard Read Rate</span>
            </div>
            <div className="p-4 rounded-md bg-surface-white border border-border-soft">
              <span className="font-mono text-2xl font-extrabold text-royal-gold block tabular-nums">
                14 hrs/wk
              </span>
              <span className="text-xs text-ink-secondary">Avg Counselor Time Saved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Case Studies Showcase */}
      <section className="py-12 bg-surface-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-ink-primary">Academy Case Studies</h2>
              <p className="text-sm text-ink-secondary mt-1">
                Filter by exam track and click any institute to read the full before-and-after breakdown.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter case studies by exam focus"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface-subtle border border-border-soft w-fit"
            >
              {EXAM_FILTERS.map((filter) => {
                const isSelected = examFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setExamFilter(filter)}
                    className={`px-3.5 py-1.5 rounded-full text-xs transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-royal-vivid text-surface-white font-bold'
                        : 'text-ink-secondary hover:text-royal-primary font-semibold'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Case Study Selector List */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {filteredStudies.map((cs) => {
                const isSelected = cs.id === featuredStudy.id;
                const hasPhoto = Boolean(cs.photoUrl) && !failedImages[cs.id];
                return (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => setSelectedId(cs.id)}
                    className={`text-left p-5 rounded-md border transition-all flex flex-col gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-royal-light/40 border-2 border-royal-vivid soft-card-shadow'
                        : 'bg-surface-white border-border-soft hover:border-royal-vivid/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
                      <span className="font-bold text-royal-primary">
                        {cs.academyName} · {cs.city}
                      </span>
                      <span className="font-mono font-semibold text-royal-vivid">
                        {cs.examFocus}
                      </span>
                    </div>

                    <h3 className="text-sm font-extrabold text-ink-primary leading-snug">
                      {cs.headline}
                    </h3>

                    <div className="flex items-center gap-3 pt-2 border-t border-border-soft">
                      {hasPhoto ? (
                        <img
                          src={cs.photoUrl}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [cs.id]: true }))}
                          alt={cs.directorName}
                          className="w-9 h-9 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div
                          className={`w-9 h-9 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ${getAvatarClasses(cs.avatarTone)}`}
                        >
                          {cs.initials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-ink-primary block truncate">
                          {cs.directorName}
                        </span>
                        <span className="text-[11px] text-ink-secondary block truncate">
                          {cs.studentsCount}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Deep Case Study Detail Card */}
            <article className="lg:col-span-7 rounded-lg bg-surface-white border border-border-soft soft-card-shadow overflow-hidden">
              <div className="p-6 md:p-7 bg-surface-subtle border-b border-border-soft flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-royal-vivid uppercase tracking-wider">
                    {featuredStudy.examFocus} · {featuredStudy.city}
                  </span>
                  <span className="text-ink-secondary font-medium">
                    {featuredStudy.studentsCount}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-ink-primary leading-tight">
                  {featuredStudy.academyName}
                </h3>
                <p className="text-sm font-semibold text-royal-primary">{featuredStudy.headline}</p>
              </div>

              <div className="p-6 md:p-7 flex flex-col gap-6">
                {/* Verified Quantified Impact Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {featuredStudy.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 rounded-md bg-royal-light/50 border border-border-soft flex flex-col gap-1"
                    >
                      <span className="font-mono text-xl font-extrabold text-royal-primary tabular-nums">
                        {metric.value}
                      </span>
                      <span className="text-xs text-ink-secondary font-medium">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-border-soft">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      01. The Challenge
                    </span>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {featuredStudy.challenge}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-pos">
                      02. Verified Outcome
                    </span>
                    <p className="text-sm text-ink-primary leading-relaxed">
                      {featuredStudy.outcome}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-md bg-surface-subtle border border-border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {featuredStudy.photoUrl && !failedImages[featuredStudy.id] ? (
                      <img
                        src={featuredStudy.photoUrl}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [featuredStudy.id]: true }))
                        }
                        alt={featuredStudy.directorName}
                        className="w-11 h-11 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div
                        className={`w-11 h-11 rounded-full font-bold text-sm flex items-center justify-center shrink-0 ${getAvatarClasses(featuredStudy.avatarTone)}`}
                      >
                        {featuredStudy.initials}
                      </div>
                    )}
                    <div>
                      <span className="text-sm font-bold text-ink-primary block">
                        {featuredStudy.directorName}
                      </span>
                      <span className="text-xs text-ink-secondary">
                        {featuredStudy.directorRole}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('/kpi-studio')}
                      className="px-4 py-2 rounded-DEFAULT bg-surface-white border border-border-soft text-xs font-bold text-royal-primary hover:border-royal-vivid transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Explore Live KPIs
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenModal(`${featuredStudy.academyName} Reference Call`)}
                      className="px-4 py-2 rounded-DEFAULT bg-royal-vivid text-surface-white text-xs font-bold hover:bg-royal-primary transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Request Similar Setup
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Regional Network Strip */}
      <section className="py-12 bg-surface-subtle border-y border-border-soft">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-ink-primary">
                Pan-India Coaching Center Network
              </h2>
              <p className="text-sm text-ink-secondary mt-0.5">
                Multi-branch synchronization supporting Kota, Hyderabad, Pune, Delhi NCR, Bengaluru,
                and Jaipur hubs.
              </p>
            </div>
            <span className="font-script text-xl text-royal-primary">
              140+ Institutes Running Every Sunday
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_NETWORK.map((partner) => (
              <div
                key={partner.name}
                className="p-4 rounded-md bg-surface-white border border-border-soft flex flex-col gap-1"
              >
                <span className="text-sm font-extrabold text-royal-primary">{partner.name}</span>
                <span className="text-xs text-ink-secondary">
                  {partner.city} · {partner.centers}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
