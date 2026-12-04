import React, { useState } from 'react';

const DIRECTOR_PHOTO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCZDEDbNZkYXEC4g8POBzk4rX9JZMzrjKwd2ascPbVEGNxz_5Zvi8wpsXdRtagUwpYu0MdCduoGWfAs_t1NdcUYGDDBL1hlm2z3ZvIp-05WSqLojimu-GRB1WOR_sfkgFV1xP_lkA6FRx78GpQhr9zmEtKXE1Zyh6SVmccJW8vwzkW19DpwgWYgETBGQ6WUzqIGRNGyjV-Ud_dTFAItKawQDbYmPSumunM3HYhiO377SmVGapvn1cHeTU74';

const PARTNER_ACADEMIES = [
  'Nalanda IIT',
  'VidyaSagar Kota',
  'Sankalp Med',
  'Chanakya Prep',
  'Pragati Science',
  'Aakashvani Hub',
];

export const AcademiesSection: React.FC = () => {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="academies" className="py-12 bg-surface-subtle border-y border-border-soft">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        {/* Customer Logos Bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-border-soft">
          <span className="text-xs font-bold tracking-widest text-ink-secondary uppercase">
            Trusted by 140+ Academies
          </span>
          <div className="flex flex-wrap items-center gap-6 md:gap-10">
            {PARTNER_ACADEMIES.map((academy) => (
              <span key={academy} className="text-sm font-extrabold text-royal-primary">
                {academy}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-ink-primary">
              What Academic Directors Say
            </h2>
            <p className="text-sm text-ink-secondary">
              Real results from NEET and JEE institutes running Takshila IQ every Sunday.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="p-6 rounded-md bg-surface-white border border-border-soft flex items-start gap-4">
            {!portraitError ? (
              <img
                src={DIRECTOR_PHOTO_URL}
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                alt="Dr. Arvind Kulkarni"
                className="w-12 h-12 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-royal-light text-royal-primary font-bold text-sm flex items-center justify-center shrink-0">
                AK
              </div>
            )}
            <div className="flex flex-col gap-2">
              <p className="text-xs text-ink-secondary leading-relaxed">
                “We cut post-test faculty review from two days to twenty minutes. Our Physics HOD
                knew exactly which 42 students were guessing in Electrostatics.”
              </p>
              <div>
                <span className="text-xs font-bold text-ink-primary block">Dr. Arvind Kulkarni</span>
                <span className="text-[11px] text-ink-secondary">
                  Director, Nalanda IIT (Kota)
                </span>
              </div>
            </div>
          </article>

          <article className="p-6 rounded-md bg-surface-white border border-border-soft flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-royal-light text-royal-primary font-bold text-sm flex items-center justify-center shrink-0">
              MS
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs text-ink-secondary leading-relaxed">
                “Automated WhatsApp scorecards saved our branch counselors 14 hours every week while
                boosting parent renewal confidence across all repeater batches.”
              </p>
              <div>
                <span className="text-xs font-bold text-ink-primary block">Meera Subramanian</span>
                <span className="text-[11px] text-ink-secondary">
                  Principal, VidyaSagar Medical
                </span>
              </div>
            </div>
          </article>

          <article className="p-6 rounded-md bg-surface-white border border-border-soft flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-badge text-amber-text font-bold text-sm flex items-center justify-center shrink-0">
              RV
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-xs text-ink-secondary leading-relaxed">
                “Our JEE Advanced multi-correct negative drag dropped by 7.5 marks per student within
                four mock tests after adopting the Guess-Audit Engine.”
              </p>
              <div>
                <span className="text-xs font-bold text-ink-primary block">Rajesh Verma</span>
                <span className="text-[11px] text-ink-secondary">
                  Academic Head, Chanakya Prep
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
