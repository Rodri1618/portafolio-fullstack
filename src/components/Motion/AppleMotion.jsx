import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import {
  APPLE_SCROLL_SPRING,
  easeOutCubic,
  easeInOutCubic,
  appleSequenceVariants,
  appleItemVariants,
  simSequenceVariants,
  simItemVariants
} from '../../utils/appleMotion';

const isLiteMode = () =>
  typeof document !== 'undefined' &&
  document.documentElement.getAttribute('data-perf') === 'lite';

/**
 * Apple-style scroll-linked section wrapper:
 * Emerges with crisp cubic deceleration and recedes cleanly into Z-depth
 * with gentle downward counter-parallax as the next band takes focus.
 */
export function AppleSection({ id, className = '', ariaLabel, isClosing = false, children }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const shouldSimplify = Boolean(prefersReduced) || isLiteMode();

  const { scrollYProgress: enterRaw } = useScroll({
    target: sectionRef,
    offset: isClosing ? ['start 98%', 'start 68%'] : ['start 98%', 'start 46%']
  });

  const { scrollYProgress: exitRaw } = useScroll({
    target: sectionRef,
    offset: ['end 54%', 'end -8%']
  });

  const smoothEnter = useSpring(enterRaw, APPLE_SCROLL_SPRING);
  const smoothExit = useSpring(exitRaw, APPLE_SCROLL_SPRING);

  const opacity = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = isClosing ? 0 : easeInOutCubic(rawExit);
    if (enter <= 0.005 || exit >= 0.995) return 0;
    return Math.max(0, enter * (1 - exit));
  });

  const scale = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = isClosing ? 0 : easeInOutCubic(rawExit);
    return (0.964 + 0.036 * enter) * (1 - 0.054 * exit);
  });

  const y = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = isClosing ? 0 : easeInOutCubic(rawExit);
    return 40 * (1 - enter) + 34 * exit;
  });

  return (
    <section ref={sectionRef} id={id} className={className} aria-label={ariaLabel}>
      <motion.div
        className="apple-section-stage"
        style={shouldSimplify ? undefined : { opacity, scale, y }}
      >
        {children}
      </motion.div>
    </section>
  );
}

/**
 * Ordered container that reveals children one by one in deliberate sequence.
 */
export function AppleSequence({
  children,
  className = '',
  stagger = 0.15,
  delay = 0.08,
  mountImmediately = false,
  amount = 0.2
}) {
  const prefersReduced = useReducedMotion();
  const shouldSimplify = Boolean(prefersReduced) || isLiteMode();

  if (shouldSimplify) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={appleSequenceVariants(stagger, delay)}
      initial="hidden"
      animate={mountImmediately ? 'visible' : undefined}
      whileInView={mountImmediately ? undefined : 'visible'}
      viewport={mountImmediately ? undefined : { once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual item inside an AppleSequence.
 */
export function AppleItem({ children, className = '', as = 'div' }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced || isLiteMode()) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const Component = motion[as] || motion.div;

  return (
    <Component className={className} variants={appleItemVariants}>
      {children}
    </Component>
  );
}

/**
 * Ordered container for interactive simulator screens & grids.
 * Triggers when scrolled into view or immediately upon screen/tab change while in view.
 */
export function SimSequence({
  children,
  className = '',
  stagger = 0.045,
  delay = 0.015,
  role,
  ariaLabel
}) {
  const prefersReduced = useReducedMotion();
  const shouldSimplify = Boolean(prefersReduced) || isLiteMode();

  if (shouldSimplify) {
    return (
      <div className={className} role={role} aria-label={ariaLabel}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      role={role}
      aria-label={ariaLabel}
      variants={simSequenceVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual item inside a SimSequence.
 */
export function SimItem({
  children,
  className = '',
  as = 'div',
  onClick,
  onKeyDown,
  role,
  tabIndex,
  type,
  ariaPressed,
  ariaSelected
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced || isLiteMode()) {
    const PlainTag = as;
    return (
      <PlainTag
        className={className}
        onClick={onClick}
        onKeyDown={onKeyDown}
        role={role}
        tabIndex={tabIndex}
        type={type}
        aria-pressed={ariaPressed}
        aria-selected={ariaSelected}
      >
        {children}
      </PlainTag>
    );
  }

  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      variants={simItemVariants}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role={role}
      tabIndex={tabIndex}
      type={type}
      aria-pressed={ariaPressed}
      aria-selected={ariaSelected}
    >
      {children}
    </Component>
  );
}

/**
 * Scroll-scrubbed product row for ordered product-by-product dissolves and gentle depth glide.
 */
export function AppleProductStage({ children, className = '', index = 0 }) {
  const rowRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: enterRaw } = useScroll({
    target: rowRef,
    offset: ['start 96%', 'start 54%']
  });

  const { scrollYProgress: exitRaw } = useScroll({
    target: rowRef,
    offset: ['end 32%', 'end -8%']
  });

  const { scrollYProgress: glideRaw } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start']
  });

  const smoothEnter = useSpring(enterRaw, APPLE_SCROLL_SPRING);
  const smoothExit = useSpring(exitRaw, APPLE_SCROLL_SPRING);
  const smoothGlide = useSpring(glideRaw, APPLE_SCROLL_SPRING);

  const opacity = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = easeInOutCubic(rawExit);
    return Math.max(0.06, (0.04 + 0.96 * enter) * (1 - 0.92 * exit));
  });
  const scale = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = easeInOutCubic(rawExit);
    return (0.964 + 0.036 * enter) * (1 - 0.046 * exit);
  });
  const y = useTransform([smoothEnter, smoothExit], ([rawEnter, rawExit]) => {
    const enter = easeOutCubic(rawEnter);
    const exit = easeInOutCubic(rawExit);
    return 34 * (1 - enter) + 24 * exit;
  });
  const mediaY = useTransform(smoothGlide, [0, 1], [22, -22]);

  return (
    <motion.article
      ref={rowRef}
      className={className}
      style={prefersReduced ? undefined : { opacity, scale, y }}
      data-product-index={index}
    >
      {typeof children === 'function' ? children({ mediaY: prefersReduced ? 0 : mediaY }) : children}
    </motion.article>
  );
}
