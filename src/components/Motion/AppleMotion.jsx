import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import {
  APPLE_SCROLL_SPRING,
  appleSequenceVariants,
  appleItemVariants,
  simSequenceVariants,
  simItemVariants
} from '../../utils/appleMotion';

/**
 * Apple-style scroll-linked section wrapper:
 * Smoothly emerges on enter and softly recedes as the next section takes focus.
 */
export function AppleSection({ id, className = '', ariaLabel, children }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: enterRaw } = useScroll({
    target: sectionRef,
    offset: ['start 96%', 'start 58%']
  });

  const { scrollYProgress: exitRaw } = useScroll({
    target: sectionRef,
    offset: ['end 34%', 'end 0%']
  });

  const smoothEnter = useSpring(enterRaw, APPLE_SCROLL_SPRING);
  const smoothExit = useSpring(exitRaw, APPLE_SCROLL_SPRING);

  const opacity = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    Math.max(0.26, (0.22 + 0.78 * enter) * (1 - 0.68 * exit))
  );
  const scale = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    (0.982 + 0.018 * enter) * (1 - 0.016 * exit)
  );
  const y = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    24 * (1 - enter) - 18 * exit
  );

  return (
    <section ref={sectionRef} id={id} className={className} aria-label={ariaLabel}>
      <motion.div
        className="apple-section-stage"
        style={prefersReduced ? undefined : { opacity, scale, y }}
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
  stagger = 0.11,
  delay = 0.04,
  mountImmediately = false,
  amount = 0.18
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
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
  stagger = 0.08,
  delay = 0.02,
  role,
  ariaLabel
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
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
 * Individual interactive tile/row inside a SimSequence.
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
    offset: ['start 95%', 'start 62%']
  });

  const { scrollYProgress: exitRaw } = useScroll({
    target: rowRef,
    offset: ['end 30%', 'end 2%']
  });

  const { scrollYProgress: glideRaw } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start']
  });

  const smoothEnter = useSpring(enterRaw, APPLE_SCROLL_SPRING);
  const smoothExit = useSpring(exitRaw, APPLE_SCROLL_SPRING);
  const smoothGlide = useSpring(glideRaw, APPLE_SCROLL_SPRING);

  const opacity = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    Math.max(0.28, (0.14 + 0.86 * enter) * (1 - 0.65 * exit))
  );
  const scale = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    (0.976 + 0.024 * enter) * (1 - 0.016 * exit)
  );
  const y = useTransform([smoothEnter, smoothExit], ([enter, exit]) =>
    22 * (1 - enter) - 14 * exit
  );
  const mediaY = useTransform(smoothGlide, [0, 1], [14, -14]);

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
