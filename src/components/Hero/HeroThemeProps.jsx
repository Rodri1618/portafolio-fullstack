import { motion, AnimatePresence } from 'framer-motion';

export function HeroThemeProp({ webStyle }) {
  return (
    <AnimatePresence mode="wait">
      {webStyle === 'navidad' && (
        <div key="hero-santa-hat" className="hero-theme-prop hero-santa-hat" aria-hidden="true">
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.82 }}
            animate={{ opacity: 1, y: 0, rotate: [-3, 2.5, -3], scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.82 }}
            transition={{
              opacity: { duration: 0.24 },
              scale: { duration: 0.28 },
              rotate: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
            }}
            style={{ originX: '45%', originY: '82%' }}
          >
            <svg viewBox="0 0 96 68" className="hero-prop-svg">
              <path d="M18 47 Q30 9 72 18 Q54 27 64 47 Z" fill="#dc2626" />
              <path d="M18 47 Q30 11 68 18 Q48 21 48 47 Z" fill="#b91c1c" opacity="0.45" />
              <rect x="12" y="43" width="58" height="13" rx="6.5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.2" />
              <circle cx="75" cy="19" r="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.2" />
            </svg>
          </motion.div>
        </div>
      )}

      {webStyle === 'sanvalentin' && (
        <div key="hero-valentine-crest" className="hero-theme-prop hero-valentine-crest" aria-hidden="true">
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: [1, 1.08, 1] }}
            exit={{ opacity: 0, scale: 0.78 }}
            transition={{
              opacity: { duration: 0.24 },
              y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            <svg viewBox="0 0 64 52" className="hero-prop-svg">
              <path
                d="M32 45 C32 45 12 31 12 18.5 C12 12 17.5 7 24 7 C27.8 7 30.6 9 32 12 C33.4 9 36.2 7 40 7 C46.5 7 52 12 52 18.5 C52 31 32 45 32 45 Z"
                fill="#e11d48"
                stroke="#fecdd3"
                strokeWidth="2"
              />
              <path
                d="M52 14 C52 14 46 9 46 4.8 C46 2.5 48 1 50.2 1 C51.2 1 51.8 1.6 52 2.4 C52.2 1.6 52.8 1 53.8 1 C56 1 58 2.5 58 4.8 C58 9 52 14 52 14 Z"
                fill="#fb7185"
              />
            </svg>
          </motion.div>
        </div>
      )}

      {webStyle === 'blackfriday' && (
        <div key="hero-bf-tag" className="hero-theme-prop hero-bf-tag" aria-hidden="true">
          <motion.div
            initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: [-5, 6, -5] }}
            exit={{ opacity: 0, scale: 0.72 }}
            transition={{
              opacity: { duration: 0.2 },
              scale: { type: 'spring', stiffness: 420, damping: 20 },
              rotate: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
            }}
            style={{ originX: '20%', originY: '15%' }}
          >
            <svg viewBox="0 0 88 58" className="hero-prop-svg">
              <path
                d="M14 14 L74 6 Q82 6 82 14 L82 44 Q82 52 74 52 L14 44 L4 29 Z"
                fill="#ff1e42"
                stroke="#facc15"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <circle cx="16" cy="29" r="3.5" fill="#020203" stroke="#facc15" strokeWidth="1.4" />
              <text x="50" y="27" textAnchor="middle" fill="#facc15" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                -60%
              </text>
              <text x="50" y="40" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="800" fontFamily="sans-serif">
                BLACK
              </text>
            </svg>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function HeroThemeHorizon({ webStyle }) {
  if (webStyle === 'navidad') {
    return (
      <svg className="hero-pine-horizon" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 120 L0 94 L35 64 L62 94 L88 52 L118 94 L152 68 L180 94 L220 42 L254 94 L290 72 L324 94 L372 48 L412 94 L465 76 L510 40 L548 94 L615 78 L658 54 L696 94 L760 72 L810 46 L848 94 L912 74 L960 50 L1002 94 L1065 66 L1110 42 L1152 94 L1218 70 L1264 52 L1305 94 L1365 64 L1410 44 L1440 82 L1440 120 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (webStyle === 'sanvalentin') {
    return (
      <svg className="hero-valentine-horizon" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 120 L0 88 Q180 42 360 76 T720 68 T1080 78 T1440 62 L1440 120 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (webStyle === 'blackfriday') {
    return (
      <svg className="hero-bf-horizon" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0 100 L0 72 L120 42 L240 72 L360 36 L480 72 L600 44 L720 34 L840 72 L960 40 L1080 72 L1200 36 L1320 68 L1440 42 L1440 100 Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return null;
}

export default HeroThemeProp;
