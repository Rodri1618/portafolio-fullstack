export const APPLE_EASE = [0.22, 1, 0.36, 1];
export const APPLE_DISSOLVE = [0.25, 0.1, 0.25, 1];

export const APPLE_SCROLL_SPRING = {
  stiffness: 64,
  damping: 24,
  mass: 1.18
};

export const clamp01 = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v);

export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

export const easeInOutCubic = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const appleSequenceVariants = (stagger = 0.15, delay = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay
    }
  }
});

export const appleItemVariants = {
  hidden: {
    opacity: 0,
    y: 26,
    scale: 0.98
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.88,
      ease: APPLE_EASE
    }
  }
};

export const simSequenceVariants = (stagger = 0.045, delay = 0.015) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay
    }
  }
});

export const simItemVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.992
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.28,
      ease: APPLE_EASE
    }
  }
};
