export const APPLE_EASE = [0.22, 1, 0.36, 1];
export const APPLE_DISSOLVE = [0.25, 0.1, 0.25, 1];

export const APPLE_SCROLL_SPRING = {
  stiffness: 130,
  damping: 26,
  mass: 0.85
};

export const appleSequenceVariants = (stagger = 0.11, delay = 0.04) => ({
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
    y: 20,
    scale: 0.985
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: APPLE_EASE
    }
  }
};

export const simSequenceVariants = (stagger = 0.08, delay = 0.02) => ({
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
    y: 12,
    scale: 0.975
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.44,
      ease: APPLE_EASE
    }
  }
};
