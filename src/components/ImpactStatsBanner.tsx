import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import academyHeroImg from '../assets/images/academy-hero.jpg';
import { SCROLL_VIEWPORT, SMOOTH_EASE } from './MotionPrimitives';

export interface ImpactStatBox {
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
}

const DEFAULT_IMPACT_STATS: ImpactStatBox[] = [
  { target: 140, suffix: '+', label: 'Partner Academies' },
  { target: 4.2, decimals: 1, suffix: 'M+', label: 'OMR & CBT Sheets' },
  { target: 94.2, decimals: 1, suffix: '%', label: 'AIR Band Accuracy' },
  { target: 18, suffix: 's', label: 'Post-Test Sync SLA' },
];

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(() =>
    decimals > 0 ? target.toFixed(decimals) : String(Math.round(target)),
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(decimals > 0 ? target.toFixed(decimals) : String(Math.round(target)));
      return;
    }

    if (!inView) {
      setDisplayValue(decimals > 0 ? (0).toFixed(decimals) : '0');
      return;
    }

    const controls = animate(0, target, {
      duration: 1.25,
      ease: SMOOTH_EASE,
      onUpdate: (latest) => {
        setDisplayValue(decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest)));
      },
    });

    return () => controls.stop();
  }, [inView, target, decimals, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

interface ImpactStatsBannerProps {
  stats?: ImpactStatBox[];
}

export const ImpactStatsBanner: React.FC<ImpactStatsBannerProps> = ({
  stats = DEFAULT_IMPACT_STATS,
}) => {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden bg-royal-primary border-y border-border-soft">
      {/* Background Classroom Photo + Hero Royal Blue Atmospheric Overlay */}
      <img
        src={academyHeroImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25 scale-105 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0F172A]/88 via-[#1E3A8A]/85 to-[#1D4ED8]/82 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(255,255,255,0.12),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(29,78,216,0.35),transparent_50%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: SMOOTH_EASE }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl bg-surface-white/12 backdrop-blur-md border border-surface-white/25 hover:bg-surface-white/20 hover:border-surface-white/45 px-4 py-7 sm:px-6 sm:py-9 text-center shadow-[0_18px_38px_-14px_rgba(15,23,42,0.42)] transition-colors flex flex-col items-center justify-center gap-1.5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-surface-white/45 to-transparent"
              />
              <span className="text-[30px] sm:text-[36px] md:text-[42px] font-extrabold leading-[1.1] tracking-[-1px] text-surface-white">
                <AnimatedCounter
                  target={stat.target}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </span>
              <span className="text-[13px] sm:text-[14px] md:text-[15px] font-medium leading-[1.4] text-surface-white/90">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

