import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Reveal, SMOOTH_EASE, StaggerGrid, StaggerItem } from './MotionPrimitives';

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
      <section id="academies" className="py-8 md:py-12 hero-wash border-y border-border-soft overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-5 md:gap-8">
          {/* Customer Logos Bar */}
          <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-6 pb-4 md:pb-6 border-b border-border-soft min-w-0">
            <span className="type-label-upper text-ink-secondary">
              Trusted by 140+ Academies
            </span>
            <div className="w-full md:w-auto flex items-center gap-5 md:gap-10 overflow-x-auto no-scrollbar">
              {PARTNER_ACADEMIES.map((academy) => (
                <span
                  key={academy}
                  className="text-[14px] md:text-[15px] font-bold text-royal-primary whitespace-nowrap shrink-0"
                >
                  {academy}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="type-h2 text-ink-primary">
                What Academic <span className="text-royal-primary">Directors Say</span>
              </h2>
              <p className="text-[15px] md:text-[16px] font-normal leading-[1.7] text-ink-secondary">
                Real results from NEET and JEE institutes running Takshila IQ every Sunday.
              </p>
            </div>
          </Reveal>

          {/* Horizontal snap rail on mobile (< md), 3-col grid on desktop (>= md) */}
          <StaggerGrid
            stagger={0.09}
            className="-mx-4 pl-5 pr-4 scroll-pl-5 scroll-pr-4 md:mx-0 md:px-0 md:scroll-px-0 flex md:grid md:grid-cols-3 gap-3.5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0"
          >
            <StaggerItem y={22} className="min-w-[80%] sm:min-w-[58%] md:min-w-0 snap-start">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full p-5 md:p-6 rounded-xl md:rounded-md bg-surface-white border border-border-soft flex items-start gap-3.5 md:gap-4"
              >
                {!portraitError ? (
                  <img
                    src={DIRECTOR_PHOTO_URL}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    alt="Dr. Arvind Kulkarni"
                    className="w-11 h-11 md:w-12 md:h-12 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-royal-light text-royal-primary font-bold text-sm flex items-center justify-center shrink-0">
                    AK
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] md:text-[15px] font-normal text-ink-secondary leading-[1.7]">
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
              </motion.article>
            </StaggerItem>

            <StaggerItem y={22} className="min-w-[80%] sm:min-w-[58%] md:min-w-0 snap-start">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full p-5 md:p-6 rounded-xl md:rounded-md bg-surface-white border border-border-soft flex items-start gap-3.5 md:gap-4"
              >
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-royal-light text-royal-primary font-bold text-sm flex items-center justify-center shrink-0">
                  MS
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[14px] md:text-[15px] font-normal text-ink-secondary leading-[1.7]">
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
              </motion.article>
            </StaggerItem>

            <StaggerItem y={22} className="min-w-[80%] sm:min-w-[58%] md:min-w-0 snap-start">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="h-full p-5 md:p-6 rounded-xl md:rounded-md bg-surface-white border border-border-soft flex items-start gap-3.5 md:gap-4"
              >
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-ink-primary text-amber-badge font-bold text-sm flex items-center justify-center shrink-0">
                    RV
                  </div>
                  <div className="flex flex-col gap-2">
                    <p className="text-[14px] md:text-[15px] font-normal text-ink-secondary leading-[1.7]">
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
              </motion.article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
      );
};
