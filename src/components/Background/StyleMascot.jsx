import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './StyleMascot.css';

const MASCOT_META = {
  navidad: {
    label: 'Compañero de invierno · Toca para ver detalle',
    bubble: 'Edición Invierno · Pino & Oro'
  },
  sanvalentin: {
    label: 'Compañero San Valentín · Toca para ver detalle',
    bubble: 'Edición San Valentín · Rosa Editorial'
  },
  blackfriday: {
    label: 'Compañero Monocromo · Toca para ver detalle',
    bubble: 'Edición Monocromo · Carbon & Volt'
  }
};

const MinimalSnowman = () => (
  <svg viewBox="0 0 72 80" className="mascot-svg" aria-hidden="true">
    <ellipse cx="36" cy="74" rx="16" ry="3" fill="rgba(0,0,0,0.2)" />

    {/* Subtle Waving Twig */}
    <motion.path
      d="M21 47 L11 39"
      stroke="#94a3b8"
      strokeWidth="2.1"
      strokeLinecap="round"
      style={{ originX: '21px', originY: '47px' }}
      animate={{ rotate: [0, -10, 2, -8, 0] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
    />
    <path d="M51 47 L60 41" stroke="#94a3b8" strokeWidth="2.1" strokeLinecap="round" />

    {/* Clean Porcelain Body */}
    <circle cx="36" cy="56" r="15.5" fill="#f8fafc" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />
    <circle cx="36" cy="52" r="1.4" fill="#334155" opacity="0.7" />
    <circle cx="36" cy="59" r="1.4" fill="#334155" opacity="0.7" />

    {/* Head */}
    <circle cx="36" cy="33" r="11.5" fill="#ffffff" stroke="rgba(148,163,184,0.45)" strokeWidth="1.2" />

    {/* Soft Blinking Eyes */}
    <motion.g
      style={{ originY: '31px' }}
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4.6, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
    >
      <circle cx="32" cy="31" r="1.5" fill="#0f172a" />
      <circle cx="40" cy="31" r="1.5" fill="#0f172a" />
    </motion.g>

    {/* Minimal Nose & Smile */}
    <polygon points="36,33 42,34.5 36,36" fill="#d97706" />
    <path d="M32.5 38 Q36 40.5 39.5 38" fill="none" stroke="#475569" strokeWidth="1.3" strokeLinecap="round" />

    {/* Muted Crimson & Gold Scarf */}
    <path d="M26 41.5 Q36 45 46 41.5 L45 45 Q36 48 27 45 Z" fill="#991b1b" />
    <motion.path
      d="M40 43.5 L43 53 L38 52.5 Z"
      fill="#7f1d1d"
      style={{ originX: '40px', originY: '43.5px' }}
      animate={{ rotate: [-2, 4, -2] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
    <path d="M27 43.2 Q36 46 45 43.2" fill="none" stroke="#d4af37" strokeWidth="0.9" opacity="0.85" />

    {/* Minimalist Top Hat */}
    <motion.g
      style={{ originX: '36px', originY: '23px' }}
      animate={{ rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="24" y="21" width="24" height="3" rx="1.5" fill="#18181b" />
      <rect x="28" y="10" width="16" height="12" rx="2" fill="#27272a" />
      <rect x="28" y="18.5" width="16" height="2.4" fill="#991b1b" />
      <circle cx="41.5" cy="19.5" r="1.4" fill="#d4af37" />
    </motion.g>
  </svg>
);

const MinimalValentineBear = () => (
  <svg viewBox="0 0 72 80" className="mascot-svg" aria-hidden="true">
    <ellipse cx="36" cy="74" rx="15" ry="3" fill="rgba(190, 18, 60, 0.16)" />

    {/* Delicate Wings */}
    <motion.path
      d="M22 47 Q11 38 14 49 Q16 55 23 53 Z"
      fill="#fff1f2"
      stroke="#fda4af"
      strokeWidth="1.1"
      style={{ originX: '22px', originY: '50px' }}
      animate={{ rotate: [-5, 7, -5] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.path
      d="M50 47 Q61 38 58 49 Q56 55 49 53 Z"
      fill="#fff1f2"
      stroke="#fda4af"
      strokeWidth="1.1"
      style={{ originX: '50px', originY: '50px' }}
      animate={{ rotate: [5, -7, 5] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Ears */}
    <circle cx="24.5" cy="24" r="5.8" fill="#fbcfe8" stroke="#f43f5e" strokeWidth="1.1" />
    <circle cx="24.5" cy="24" r="2.8" fill="#be185d" opacity="0.35" />
    <circle cx="47.5" cy="24" r="5.8" fill="#fbcfe8" stroke="#f43f5e" strokeWidth="1.1" />
    <circle cx="47.5" cy="24" r="2.8" fill="#be185d" opacity="0.35" />

    {/* Body & Head */}
    <ellipse cx="36" cy="56" rx="14" ry="13.5" fill="#fce7f3" stroke="#fda4af" strokeWidth="1.2" />
    <circle cx="36" cy="34" r="13" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.2" />

    {/* Snout */}
    <ellipse cx="36" cy="37.2" rx="5" ry="3.8" fill="#ffffff" />
    <polygon points="34,35.6 38,35.6 36,37.8" fill="#be123c" />
    <path d="M33.2 39.2 Q36 41 38.8 39.2" fill="none" stroke="#9f1239" strokeWidth="1.1" strokeLinecap="round" />

    {/* Soft Blinking Eyes */}
    <motion.g
      style={{ originY: '31.5px' }}
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4.4, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
    >
      <circle cx="31" cy="31.5" r="1.5" fill="#4c0519" />
      <circle cx="41" cy="31.5" r="1.5" fill="#4c0519" />
    </motion.g>

    {/* Gentle Heart */}
    <motion.path
      d="M36 62 C36 62 26.5 55.5 26.5 50 C26.5 47 29 45 31.8 45 C33.8 45 35.2 46.2 36 47.6 C36.8 46.2 38.2 45 40.2 45 C43 45 45.5 47 45.5 50 C45.5 55.5 36 62 36 62 Z"
      fill="#be123c"
      stroke="#fecdd3"
      strokeWidth="1"
      style={{ originX: '36px', originY: '53px' }}
      animate={{ scale: [1, 1.07, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
  </svg>
);

const MinimalVoltBot = () => (
  <svg viewBox="0 0 72 80" className="mascot-svg" aria-hidden="true">
    <ellipse cx="36" cy="74" rx="15" ry="3" fill="rgba(250, 204, 21, 0.16)" />

    {/* Floating Antenna Spark */}
    <line x1="36" y1="21" x2="36" y2="14" stroke="#71717a" strokeWidth="1.8" strokeLinecap="round" />
    <motion.circle
      cx="36"
      cy="12"
      r="2.8"
      fill="#facc15"
      animate={{ opacity: [0.55, 1, 0.55], scale: [0.9, 1.15, 0.9] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '36px', originY: '12px' }}
    />

    {/* Sleek Matte Obsidian Body */}
    <rect x="23" y="45" width="26" height="21" rx="9" fill="#18181b" stroke="rgba(250,204,21,0.45)" strokeWidth="1.2" />
    <line x1="31" y1="56" x2="41" y2="56" stroke="#facc15" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />

    {/* Matte Head & Visor */}
    <rect x="19" y="21" width="34" height="23" rx="10" fill="#09090b" stroke="rgba(250,204,21,0.55)" strokeWidth="1.3" />
    <rect x="23.5" y="26" width="25" height="11" rx="5.5" fill="#18181b" />

    {/* Expressive Gold LED Eyes */}
    <motion.g
      style={{ originY: '31.5px' }}
      animate={{ scaleY: [1, 1, 0.15, 1, 1] }}
      transition={{ duration: 4.2, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
    >
      <circle cx="30.5" cy="31.5" r="2.2" fill="#facc15" />
      <circle cx="41.5" cy="31.5" r="2.2" fill="#facc15" />
    </motion.g>

    {/* Subtle Arms */}
    <motion.path
      d="M19 52 L13 47"
      stroke="#52525b"
      strokeWidth="2.4"
      strokeLinecap="round"
      style={{ originX: '19px', originY: '52px' }}
      animate={{ rotate: [-6, 6, -6] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    />
    <path d="M53 52 L59 56" stroke="#52525b" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

/**
 * Subtle, Apple-minimalist animated companion shown only in secondary themes.
 */
const StyleMascot = () => {
  const [webStyle, setWebStyle] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-style') || 'editorial' : 'editorial'
  );
  const [showBubble, setShowBubble] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const timerRef = useRef(null);
  const hopTimerRef = useRef(null);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const obs = new MutationObserver(() => {
      const next = document.documentElement.getAttribute('data-style') || 'editorial';
      setWebStyle(next);
      if (MASCOT_META[next]) {
        setShowBubble(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setShowBubble(false), 2600);
      } else {
        setShowBubble(false);
      }
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
    return () => {
      obs.disconnect();
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (hopTimerRef.current) window.clearTimeout(hopTimerRef.current);
    };
  }, []);

  const meta = MASCOT_META[webStyle];
  if (!meta) return null;

  const handleMascotClick = () => {
    setIsHopping(true);
    if (hopTimerRef.current) window.clearTimeout(hopTimerRef.current);
    hopTimerRef.current = window.setTimeout(() => setIsHopping(false), 520);
    setShowBubble((prev) => !prev);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setShowBubble(false), 2600);
  };

  return (
    <AnimatePresence>
      <motion.div
        key={webStyle}
        className="style-mascot-dock"
        initial={{ opacity: 0, y: 14, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.9 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatePresence>
          {showBubble && (
            <motion.div
              className="mascot-speech-pill"
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{meta.bubble}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          className="mascot-trigger-btn"
          onClick={handleMascotClick}
          aria-label={meta.label}
          animate={{
            y: isHopping ? [0, -10, 0] : [0, -3, 0]
          }}
          transition={
            isHopping
              ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
        >
          {webStyle === 'navidad' && <MinimalSnowman />}
          {webStyle === 'sanvalentin' && <MinimalValentineBear />}
          {webStyle === 'blackfriday' && <MinimalVoltBot />}
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

export default StyleMascot;
