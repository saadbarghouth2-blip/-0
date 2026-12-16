import type { Transition, Variants } from 'framer-motion';

export const motionEase = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = {
  duration: 0.28,
  ease: motionEase,
};

export const revealItem: Variants = {
  hidden: { y: 6 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

export const revealGroup: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

export const cardLift = { y: -5 };
