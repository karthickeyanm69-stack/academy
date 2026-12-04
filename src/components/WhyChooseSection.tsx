import React from 'react';

const REASONS = [
  {
    icon: 'speed',
    title: '18s OMR Ingestion',
    description:
      'Drop raw scanner CSVs or CBT logs and generate batch insights before tea break.',
  },
  {
    icon: 'psychology',
    title: 'AI AIR Predictor',
    description:
      'Calibrated on 4.2M+ historical NEET and JEE answer patterns for accurate rank bands.',
  },
  {
    icon: 'menu_book',
    title: 'NCERT Sub-Topic Map',
    description:
      "Pinpoints exact Class XI & XII units dragging down each batch's average score.",
  },
  {
    icon: 'hub',
    title: 'Multi-Branch Sync',
    description: 'Benchmark faculty impact and student consistency across every city center.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="py-14 bg-surface-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-ink-primary">
              Why Academies Choose Takshila IQ
            </h2>
            <p className="text-sm text-ink-secondary">
              We&apos;re more than charts—we&apos;re your academic command center for every Sunday test.
            </p>
          </div>
          <span className="hidden md:block font-script text-xl text-royal-primary">
            Built for Kota &amp; Pan-India Centers
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-royal-light text-royal-vivid flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-bold text-ink-primary">{item.title}</h3>
                <p className="text-xs text-ink-secondary leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
