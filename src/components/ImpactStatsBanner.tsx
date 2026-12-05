import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import academyHeroImg from '../assets/images/academy-hero.jpg';
import academyHeroWebp from '../assets/images/academy-hero.webp';
import { SCROLL_VIEWPORT, SMOOTH_EASE } from './MotionPrimitives';

export interface ImpactStatBox {
  target?: number;
  decimals?: number;
  suffix?: string;
  headline?: string;
  label: string;
}

const DEFAULT_IMPACT_STATS: ImpactStatBox[] = [
  { target: 25, suffix: '+ Years', label: 'Excellence in Teaching' },
  { headline: 'JEE & NEET', label: 'Focused Preparation' },
  { headline: 'Concept-Based', label: 'Learning Approach' },
  { headline: 'Student First', label: 'Teaching Philosophy' },
];

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  decimals = 0,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasMountedOnce = useRef(false);
  const inView = useInView(ref, { once: false, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();
  const formatVal = (val: number) =>
    decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
  const [displayValue, setDisplayValue] = useState(() => formatVal(target));

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(formatVal(target));
      return;
    }

    const resetBase = target >= 10 ? Math.max(1, target - 4) : 0;

    if (!inView) {
      if (hasMountedOnce.current) {
        setDisplayValue(formatVal(resetBase));
      }
      return;
    }

    if (!hasMountedOnce.current) {
      hasMountedOnce.current = true;
      setDisplayValue(formatVal(target));
      return;
    }

    const controls = animate(resetBase, target, {
      duration: 0.45,
      ease: SMOOTH_EASE,
      onUpdate: (latest) => {
        setDisplayValue(formatVal(latest));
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
      <picture className="pointer-events-none">
        <source srcSet={academyHeroWebp} type="image/webp" />
        <img
          src={academyHeroImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 scale-105 pointer-events-none"
        />
      </picture>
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
          {stats.map((stat, idx) => {
            const xOffset = idx < 2 ? -36 : 36;
            return (
              <motion.div
                key={stat.label}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: xOffset,
                    y: 18,
                    scale: 0.94,
                    transition: { duration: 0.28, ease: SMOOTH_EASE },
                  },
                  visible: {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.56, delay: (idx % 2) * 0.08, ease: SMOOTH_EASE },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={SCROLL_VIEWPORT}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative overflow-hidden rounded-2xl bg-surface-white/12 backdrop-blur-md border border-surface-white/25 hover:bg-surface-white/20 hover:border-surface-white/45 px-4 py-7 sm:px-6 sm:py-9 text-center shadow-[0_18px_38px_-14px_rgba(15,23,42,0.42)] transition-colors flex flex-col items-center justify-center gap-1.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-surface-white/45 to-transparent"
                />
                <span className="text-[20px] sm:text-[23px] md:text-[25px] xl:text-[28px] font-extrabold leading-[1.15] tracking-[-0.6px] text-surface-white whitespace-nowrap">
                  {typeof stat.target === 'number' ? (
                    <AnimatedCounter
                      target={stat.target}
                      decimals={stat.decimals}
                      suffix={stat.suffix}
                    />
                  ) : (
                    stat.headline
                  )}
                </span>
                <span className="text-[13px] sm:text-[14px] md:text-[15px] font-medium leading-[1.4] text-surface-white/90">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
