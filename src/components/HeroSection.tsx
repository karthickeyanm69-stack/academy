import React, { useState } from 'react';

interface HeroSectionProps {
  onExploreKpis: () => void;
  onOpenReport: () => void;
}

const MENTOR_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDwZx5R_bhlBInt1h4Sn53sQNFrJwlJ0lI9enkzxY0Hjr4UCwwwhK1uzPxZH18Nv2pudmQsRVJhVQn_cbTB1gP_Z4OFA-9vFVJPXDcZDewzWJJIV1W3Q7GitM_4yI9s85dAk90qBhcdkubqZ-Dvs9KGNStfG1ElqgbuIrAHxB2xgO4CqQyebiLo7vYVYPT4duLCZIaDp-GdncKI235vLR0H3URxKrzDPK7LpbRkWAQqzlftJBTy73zjmBWg8RxW8Zg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreKpis,
  onOpenReport,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero-wash border-b border-border-soft overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Eyebrow, Bold Headline, Copy, Primary CTA, 3 Proof Items */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="text-xs font-bold tracking-widest text-royal-vivid uppercase">
            AI ANALYTICS FOR NEET &amp; JEE ACADEMIES
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-primary leading-tight text-balance">
            Predict Top Ranks.
            <br />
            Empower Every Batch.
          </h1>

          <p className="text-base text-ink-secondary max-w-lg leading-relaxed text-pretty">
            Turn Sunday OMR &amp; CBT mock tests into instant All-India Rank forecasts, chapter
            weakness heatmaps, and automated WhatsApp parent briefings built for coaching centers.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreKpis}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-DEFAULT bg-royal-vivid text-surface-white text-sm font-bold hover:bg-royal-primary transition-colors soft-card-shadow cursor-pointer whitespace-nowrap"
            >
              <span>Explore Live KPIs</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenReport}
              className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-DEFAULT bg-surface-white border border-border-soft text-royal-primary text-sm font-bold hover:border-royal-vivid transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                upload_file
              </span>
              <span>Test Sample OMR CSV</span>
            </button>
          </div>

          {/* 3-Item Horizontal Proof Strip */}
          <div className="grid grid-cols-3 gap-4 pt-6 mt-2 border-t border-border-soft max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-xl text-royal-vivid" aria-hidden="true">
                domain
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-ink-primary tabular-nums">140+</span>
                <span className="text-xs text-ink-secondary">Centers</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-xl text-royal-vivid" aria-hidden="true">
                bolt
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-ink-primary tabular-nums">18 sec</span>
                <span className="text-xs text-ink-secondary">OMR Sync</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-xl text-royal-vivid" aria-hidden="true">
                verified
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-ink-primary tabular-nums">94.2%</span>
                <span className="text-xs text-ink-secondary">AIR Accuracy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bright Mentor Lifestyle Photo + Floating Checklist Card */}
        <div className="lg:col-span-6 relative flex items-center justify-end">
          {/* Floating White Checklist Card (Overlapping Left Edge of Photo) */}
          <div className="hidden sm:flex flex-col gap-3 p-5 rounded-lg bg-surface-white border border-border-soft soft-card-shadow w-60 z-10 -mr-12 relative">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-DEFAULT bg-royal-light text-royal-vivid flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  analytics
                </span>
              </div>
              <span className="text-xs font-bold text-ink-primary leading-tight">
                Live Rank
                <br />
                Diagnostics
              </span>
            </div>
            <ul className="flex flex-col gap-2 text-xs text-ink-secondary">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                  check_circle
                </span>
                <span>18s OMR ingestion</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                  check_circle
                </span>
                <span>AIR Top-1K predictor</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                  check_circle
                </span>
                <span>Negative-mark audit</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-royal-vivid" aria-hidden="true">
                  check_circle
                </span>
                <span>WhatsApp parent briefs</span>
              </li>
            </ul>
          </div>

          {/* Bright Lifestyle Photograph */}
          <div className="w-full max-w-lg rounded-xl overflow-hidden border border-border-soft soft-card-shadow relative bg-surface-white">
            {!imgError ? (
              <img
                src={MENTOR_PHOTO_URL}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                alt="Smiling Indian academic coordinator working on a silver laptop in a bright sunlit institute office"
                className="w-full h-80 md:h-96 object-cover"
              />
            ) : (
              <div className="w-full h-80 md:h-96 bg-gradient-to-br from-royal-light via-surface-subtle to-amber-badge/40 flex flex-col items-center justify-center gap-3 p-8 text-center">
                <span className="w-14 h-14 rounded-full bg-surface-white text-royal-vivid flex items-center justify-center soft-card-shadow">
                  <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                    school
                  </span>
                </span>
                <p className="text-sm font-bold text-royal-primary">
                  Sunday OMR &amp; CBT Command Desk
                </p>
                <p className="text-xs text-ink-secondary max-w-xs">
                  Real-time batch diagnostics for 140+ NEET &amp; JEE coaching institutes across India.
                </p>
              </div>
            )}
            <span className="hidden md:block absolute top-4 right-4 font-script text-xl text-royal-primary bg-surface-white/90 px-3 py-1 rounded-md border border-border-soft">
              Every Mock Test Counts
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
