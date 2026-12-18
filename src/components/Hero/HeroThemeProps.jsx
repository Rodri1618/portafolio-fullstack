import { motion, AnimatePresence } from 'framer-motion';
import { APPLE_EASE } from '../../utils/appleMotion';

/**
 * Whisper-subtle minimalist emblem beside the portrait for secondary themes.
 */
export function HeroThemeProp({ webStyle }) {
  return (
    <AnimatePresence mode="wait">
      {webStyle === 'navidad' && (
        <motion.div
          key="hero-winter-star"
          className="hero-theme-charm"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 0.9, scale: 1, y: [0, -3, 0] }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{
            opacity: { duration: 0.35, ease: APPLE_EASE },
            scale: { duration: 0.35, ease: APPLE_EASE },
            y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          <svg viewBox="0 0 28 28" className="hero-charm-svg">
            <path
              d="M14 3 L16.2 11.8 L25 14 L16.2 16.2 L14 25 L11.8 16.2 L3 14 L11.8 11.8 Z"
              fill="#d4af37"
              fillOpacity="0.9"
            />
            <circle cx="14" cy="14" r="2.2" fill="#fffbeb" />
          </svg>
        </motion.div>
      )}

      {webStyle === 'sanvalentin' && (
        <motion.div
          key="hero-valentine-charm"
          className="hero-theme-charm"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 0.9, scale: [1, 1.08, 1], y: [0, -2.5, 0] }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{
            opacity: { duration: 0.35, ease: APPLE_EASE },
            scale: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          <svg viewBox="0 0 28 28" className="hero-charm-svg">
            <path
              d="M14 23 C14 23 5 16.8 5 10.6 C5 7.4 7.5 5 10.4 5 C12.2 5 13.4 6 14 7.4 C14.6 6 15.8 5 17.6 5 C20.5 5 23 7.4 23 10.6 C23 16.8 14 23 14 23 Z"
              fill="#e11d48"
              fillOpacity="0.88"
              stroke="#fecdd3"
              strokeWidth="1.2"
            />
          </svg>
        </motion.div>
      )}

      {webStyle === 'blackfriday' && (
        <motion.div
          key="hero-volt-charm"
          className="hero-theme-charm"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 0.95, scale: 1, y: [0, -3, 0] }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{
            opacity: { duration: 0.35, ease: APPLE_EASE },
            scale: { duration: 0.35, ease: APPLE_EASE },
            y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          <svg viewBox="0 0 28 28" className="hero-charm-svg">
            <polygon
              points="15.5,3 7,15.5 13.5,15.5 12.5,25 21,12.5 14.5,12.5"
              fill="#facc15"
              stroke="#eab308"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Low-contrast subtle horizon silhouette at the bottom edge of Hero for secondary themes.
 */
export function HeroThemeHorizon({ webStyle }) {
  if (webStyle === 'navidad') {
    return (
      <svg className="hero-theme-horizon hero-pine-horizon" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 100 L0 80 L45 58 L82 80 L120 48 L156 80 L210 62 L248 80 L300 40 L342 80 L405 64 L445 80 L515 44 L558 80 L630 66 L680 38 L725 80 L800 62 L852 44 L896 80 L972 60 L1026 42 L1072 80 L1145 58 L1200 40 L1246 80 L1320 62 L1375 44 L1440 72 L1440 100 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (webStyle === 'sanvalentin') {
    return (
      <svg className="hero-theme-horizon hero-valentine-horizon" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 100 L0 74 Q220 40 440 68 T880 62 T1320 70 L1440 58 L1440 100 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (webStyle === 'blackfriday') {
    return (
      <svg className="hero-theme-horizon hero-bf-horizon" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 80 L0 58 L160 38 L320 58 L480 32 L640 58 L800 36 L960 58 L1120 34 L1280 56 L1440 38 L1440 80 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return null;
}

export default HeroThemeProp;
