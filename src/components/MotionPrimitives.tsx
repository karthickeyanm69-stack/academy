import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

export const SCROLL_VIEWPORT = {
  once: false,
  amount: 'some',
  margin: '-36px 0px -36px 0px',
} as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  scale?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  duration = 0.56,
  x = 0,
  y = 26,
  scale = 0.965,
  className = '',
  ...rest
}) => {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          x,
          y,
          scale,
          transition: { duration: 0.28, ease: SMOOTH_EASE },
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration, delay, ease: SMOOTH_EASE },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}

export const StaggerGrid: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  stagger = 0.06,
  delayChildren = 0.04,
}) => {
  const variants = {
    hidden: {
      transition: {
        staggerChildren: 0.03,
        staggerDirection: -1,
      },
    },
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={SCROLL_VIEWPORT}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  x?: number;
  y?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  x = 0,
  y = 24,
  ...rest
}) => {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          x,
          y,
          scale: 0.955,
          transition: { duration: 0.28, ease: SMOOTH_EASE },
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.54, ease: SMOOTH_EASE },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};
