import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { APPLE_EASE } from '../../utils/appleMotion';

/**
 * Stateful 2026 Transaction Button:
 * Tracks cursor spotlight, morphs width/shape & color across
 * idle -> processing (spinner) -> success (animated SVG check + pulse),
 * and integrates cleanly with live button finish presets (data-btn-fx).
 */
export function TxButton({
  label,
  processingLabel = 'Procesando...',
  successLabel = 'Confirmado',
  icon = null,
  variant = 'primary',
  transact = true,
  holdSuccess = false,
  disabled = false,
  beforeAction,
  onSuccess,
  onAction,
  className = '',
  processingMs = 780,
  successMs = 1150
}) {
  const [phase, setPhase] = useState('idle');
  const timersRef = useRef([]);
  const btnRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handlePointerMove = (e) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    el.style.setProperty('--mx', `${x.toFixed(1)}%`);
    el.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  const handleClick = () => {
    if (disabled || phase !== 'idle') return;
    if (beforeAction && beforeAction() === false) return;

    if (!transact) {
      onAction?.();
      return;
    }

    setPhase('processing');

    const t1 = setTimeout(() => {
      setPhase('success');
      onSuccess?.();
      if (holdSuccess) {
        onAction?.();
        const t2 = setTimeout(() => {
          setPhase('idle');
        }, 1800);
        timersRef.current.push(t2);
      } else {
        const t2 = setTimeout(() => {
          setPhase('idle');
          onAction?.();
        }, successMs);
        timersRef.current.push(t2);
      }
    }, prefersReduced ? 140 : processingMs);

    timersRef.current.push(t1);
  };

  const baseClass = variant === 'chip' ? 'sys-action-chip' : 'sys-primary-btn';
  const phaseClass =
    phase === 'processing' ? 'tx-phase-processing' : phase === 'success' ? 'tx-phase-success' : '';

  return (
    <motion.button
      ref={btnRef}
      type="button"
      layout={!prefersReduced}
      data-tx-phase={phase}
      disabled={disabled}
      onClick={handleClick}
      onPointerMove={handlePointerMove}
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.97 }}
      transition={{ layout: { type: 'spring', stiffness: 250, damping: 28, mass: 1 }, duration: 0.34 }}
      className={`${baseClass} tx-btn ${phaseClass} ${className}`.trim()}
    >
      <span className="tx-spotlight" aria-hidden="true" />
      {phase === 'success' && <span className="tx-ripple" aria-hidden="true" />}
      {phase === 'processing' && <span className="tx-progress-track" aria-hidden="true" />}

      <AnimatePresence mode="popLayout" initial={false}>
        {phase === 'idle' && (
          <motion.span
            key="idle"
            className="tx-content"
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
          >
            <span>{label}</span>
            {icon}
          </motion.span>
        )}

        {phase === 'processing' && (
          <motion.span
            key="processing"
            className="tx-content"
            initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
          >
            <span className="tx-spinner-ring" aria-hidden="true" />
            <span>{processingLabel}</span>
          </motion.span>
        )}

        {phase === 'success' && (
          <motion.span
            key="success"
            className="tx-content"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.36, ease: APPLE_EASE }}
          >
            <svg
              className="tx-check-svg"
              viewBox="0 0 18 18"
              width="15"
              height="15"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="9"
                cy="9"
                r="7.4"
                stroke="rgba(255, 255, 255, 0.52)"
                strokeWidth="1.4"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.48, ease: APPLE_EASE }}
              />
              <motion.path
                d="M5.4 9.2L7.9 11.7L12.8 6.6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.38, delay: prefersReduced ? 0 : 0.18, ease: APPLE_EASE }}
              />
            </svg>
            <span>{successLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
