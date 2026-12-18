import { motion, useReducedMotion } from 'framer-motion';
import { APPLE_EASE } from '../../utils/appleMotion';

/**
 * Minimal Apple Pay / Stripe-style Animated Success Check Seal:
 * Centered 360-degree emerald ring draw followed sequentially by
 * an optically centered checkmark draw and concentric radial aura.
 */
export function PaymentSuccessCheck({ caption = 'Pago verificado', amount = null, compact = false }) {
  const prefersReduced = useReducedMotion();
  const dim = compact ? 64 : 80;

  return (
    <motion.div
      className={`pay-success-seal ${compact ? 'pay-seal-compact' : ''}`}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.42, ease: APPLE_EASE }}
    >
      <div className="pay-check-stage" style={{ width: dim, height: dim }}>
        <span className="pay-check-halo" aria-hidden="true" />

        <svg
          className="pay-check-svg"
          viewBox="0 0 64 64"
          width={dim}
          height={dim}
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke="rgba(16, 185, 129, 0.16)"
            strokeWidth="3"
          />
          <motion.circle
            cx="32"
            cy="32"
            r="26"
            transform="rotate(-90 32 32)"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinecap="round"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, ease: APPLE_EASE }}
          />
          <motion.path
            d="M22 32.5L28.5 39L42 25.5"
            stroke="#10b981"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.46, delay: prefersReduced ? 0 : 0.34, ease: APPLE_EASE }}
          />
        </svg>
      </div>

      {caption && (
        <motion.span
          className="pay-check-caption"
          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReduced ? 0 : 0.4, ease: APPLE_EASE }}
        >
          {caption}
        </motion.span>
      )}
      {amount && (
        <motion.strong
          className="pay-check-amount"
          initial={prefersReduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: prefersReduced ? 0 : 0.48, ease: APPLE_EASE }}
        >
          {amount}
        </motion.strong>
      )}
    </motion.div>
  );
}
