import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './StyleMascot.css';

const MASCOT_META = {
  navidad: {
    label: 'Muñeco de Nieve · Toca para nieve',
    bubble: '¡Campaña Navidad! Carmesí & Oro',
    colors: ['#b91c1c', '#d4af37', '#ffffff']
  },
  sanvalentin: {
    label: 'Osito Cupido · Toca para corazones',
    bubble: '¡San Valentín! Filigrana & Osito',
    colors: ['#be123c', '#fda4af', '#ffffff']
  },
  blackfriday: {
    label: 'Bomba Oferta Black Friday · Toca para explosión',
    bubble: '¡BLACK FRIDAY! -60% OFERTA FLASH ⚡',
    colors: ['#facc15', '#ff1e42', '#ffffff', '#09090b']
  }
};

const SnowmanCharacter = () => (
  <svg viewBox="0 0 88 96" className="mascot-svg" aria-hidden="true">
    <ellipse cx="44" cy="89" rx="22" ry="4.5" fill="rgba(0,0,0,0.28)" />

    <motion.g
      style={{ originX: '24px', originY: '56px' }}
      animate={{ rotate: [0, -18, 4, -14, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M24 56 L9 44 M14 48 L11 40" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    </motion.g>

    <path d="M62 57 L74 50" stroke="#78350f" strokeWidth="2.8" strokeLinecap="round" />
    <g transform="translate(68, 46)">
      <rect x="0" y="0" width="13" height="12" rx="2" fill="#dc2626" />
      <rect x="5" y="0" width="3" height="12" fill="#fbbf24" />
      <rect x="0" y="4.5" width="13" height="3" fill="#fbbf24" />
    </g>

    <circle cx="44" cy="67" r="20" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    <circle cx="44" cy="61" r="2.2" fill="#1e293b" />
    <circle cx="44" cy="70" r="2.2" fill="#1e293b" />

    <circle cx="44" cy="39" r="14.5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
    <circle cx="35.5" cy="41.5" r="2.4" fill="#fca5a5" opacity="0.7" />
    <circle cx="52.5" cy="41.5" r="2.4" fill="#fca5a5" opacity="0.7" />

    <motion.g
      style={{ originY: '36px' }}
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 4, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
    >
      <circle cx="39" cy="36" r="1.9" fill="#0f172a" />
      <circle cx="49" cy="36" r="1.9" fill="#0f172a" />
    </motion.g>

    <polygon points="44,38.5 53,40.5 44,42.2" fill="#f97316" />
    <path d="M39 45 Q44 48.5 49 45" fill="none" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />

    <path d="M31 49 Q44 54 57 49 L56 54 Q44 58 32 54 Z" fill="#dc2626" />
    <motion.path
      d="M49 52 L53 66 L46 65 Z"
      fill="#b91c1c"
      style={{ originX: '49px', originY: '52px' }}
      animate={{ rotate: [-4, 7, -4] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    />
    <path d="M32 51.5 Q44 55.5 56 51.5" fill="none" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 3" />

    <motion.g
      style={{ originX: '44px', originY: '26px' }}
      animate={{ rotate: [-2.5, 2, -2.5] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="29" y="24" width="30" height="4" rx="2" fill="#0f172a" />
      <rect x="34" y="10" width="20" height="15" rx="2.5" fill="#1e293b" />
      <rect x="34" y="21" width="20" height="3.2" fill="#991b1b" />
      <circle cx="51" cy="21" r="2.2" fill="#d4af37" />
      <circle cx="53.5" cy="22.5" r="1.6" fill="#991b1b" />
    </motion.g>
  </svg>
);

const ValentineBearCharacter = () => (
  <svg viewBox="0 0 88 96" className="mascot-svg" aria-hidden="true">
    <ellipse cx="44" cy="89" rx="20" ry="4.5" fill="rgba(225, 29, 72, 0.24)" />

    {/* Little Fluttering Cupid Wings */}
    <motion.path
      d="M25 56 Q10 43 13 59 Q16 67 27 64 Z"
      fill="#fff1f2"
      stroke="#fda4af"
      strokeWidth="1.3"
      style={{ originX: '26px', originY: '60px' }}
      animate={{ rotate: [-8, 12, -8] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.path
      d="M63 56 Q78 43 75 59 Q72 67 61 64 Z"
      fill="#fff1f2"
      stroke="#fda4af"
      strokeWidth="1.3"
      style={{ originX: '62px', originY: '60px' }}
      animate={{ rotate: [8, -12, 8] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Cute Bear Ears */}
    <circle cx="29" cy="27" r="7.5" fill="#f9a8d4" stroke="#f43f5e" strokeWidth="1.4" />
    <circle cx="29" cy="27" r="3.8" fill="#be185d" opacity="0.45" />
    <circle cx="59" cy="27" r="7.5" fill="#f9a8d4" stroke="#f43f5e" strokeWidth="1.4" />
    <circle cx="59" cy="27" r="3.8" fill="#be185d" opacity="0.45" />

    {/* Body & Head */}
    <ellipse cx="44" cy="68" rx="18" ry="17" fill="#fbcfe8" stroke="#fb7185" strokeWidth="1.5" />
    <circle cx="44" cy="40" r="16.5" fill="#fce7f3" stroke="#fb7185" strokeWidth="1.5" />

    {/* Snout & Blush */}
    <ellipse cx="44" cy="44" rx="6.5" ry="5" fill="#fff1f2" />
    <polygon points="41.5,42 46.5,42 44,44.8" fill="#e11d48" />
    <path d="M40.5 46 Q44 48.5 47.5 46" fill="none" stroke="#9f1239" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="33" cy="42" r="2.8" fill="#fb7185" opacity="0.55" />
    <circle cx="55" cy="42" r="2.8" fill="#fb7185" opacity="0.55" />

    {/* Blinking Eyes */}
    <motion.g
      style={{ originY: '36.5px' }}
      animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
      transition={{ duration: 3.8, times: [0, 0.88, 0.92, 0.96, 1], repeat: Infinity }}
    >
      <circle cx="37.5" cy="36.5" r="2" fill="#4c0519" />
      <circle cx="50.5" cy="36.5" r="2" fill="#4c0519" />
    </motion.g>

    {/* Beating Held Heart */}
    <motion.path
      d="M44 76 C44 76 31 67 31 59.5 C31 55.5 34.5 53 38 53 C40.8 53 42.9 54.6 44 56.6 C45.1 54.6 47.2 53 50 53 C53.5 53 57 55.5 57 59.5 C57 67 44 76 44 76 Z"
      fill="#e11d48"
      stroke="#fecdd3"
      strokeWidth="1.4"
      style={{ originX: '44px', originY: '64px' }}
      animate={{ scale: [1, 1.12, 1] }}
      transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
    />
  </svg>
);

const BlackFridayCharacter = () => (
  <svg viewBox="0 0 92 96" className="mascot-svg" aria-hidden="true">
    <ellipse cx="42" cy="89" rx="22" ry="4.5" fill="rgba(255, 30, 66, 0.34)" />

    {/* Sparking Bomb Fuse */}
    <path d="M40 24 Q45 14 54 12" fill="none" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />
    <motion.g
      style={{ originX: '55px', originY: '12px' }}
      animate={{ scale: [0.85, 1.35, 0.85], rotate: [0, 22, -16, 0] }}
      transition={{ duration: 0.75, repeat: Infinity }}
    >
      <polygon points="55,4 57.5,10 64,10 58.5,14 60.5,20 55,16 49.5,20 51.5,14 46,10 52.5,10" fill="#facc15" stroke="#ff1e42" strokeWidth="0.9" />
    </motion.g>

    {/* Bomb Collar Cap */}
    <rect x="34" y="23" width="12" height="6" rx="2" fill="#eab308" stroke="#09090b" strokeWidth="1.2" />

    {/* Round Pitch-Black Mascot Body */}
    <circle cx="40" cy="56" r="26" fill="#09090b" stroke="#facc15" strokeWidth="2.4" />
    <path d="M23 43 A20 20 0 0 1 36 33" fill="none" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="2.5" strokeLinecap="round" />

    {/* Cool Yellow-Rimmed Sunglasses */}
    <rect x="22" y="46" width="15" height="9" rx="2.5" fill="#facc15" stroke="#ff1e42" strokeWidth="1.4" />
    <rect x="41" y="46" width="15" height="9" rx="2.5" fill="#facc15" stroke="#ff1e42" strokeWidth="1.4" />
    <line x1="37" y1="50" x2="41" y2="50" stroke="#facc15" strokeWidth="2.4" />
    <line x1="25" y1="48" x2="29" y2="53" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="44" y1="48" x2="48" y2="53" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" />

    {/* Big Grin */}
    <path d="M31 61 Q40 69 49 61" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />

    {/* Crimson Megaphone Blasting Soundwaves */}
    <motion.g
      style={{ originX: '64px', originY: '58px' }}
      animate={{ rotate: [-6, 8, -6] }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
    >
      <polygon points="56,56 76,47 76,69 56,61" fill="#ff1e42" stroke="#facc15" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="52" y="56" width="6" height="6" rx="1" fill="#facc15" />
      <motion.path
        d="M80 51 Q85 58 80 65 M85 47 Q91 58 85 69"
        fill="none"
        stroke="#facc15"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 0.7, repeat: Infinity }}
      />
    </motion.g>
  </svg>
);

/**
 * Animated floating character companion matching the selected web theme.
 */
const StyleMascot = () => {
  const [webStyle, setWebStyle] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-style') || 'editorial' : 'editorial'
  );
  const [showBubble, setShowBubble] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const timerRef = useRef(null);
  const hopTimerRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const obs = new MutationObserver(() => {
      const next = document.documentElement.getAttribute('data-style') || 'editorial';
      setWebStyle(next);
      if (MASCOT_META[next]) {
        setShowBubble(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setShowBubble(false), 3200);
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

  const handleMascotClick = async () => {
    setIsHopping(true);
    if (hopTimerRef.current) window.clearTimeout(hopTimerRef.current);
    hopTimerRef.current = window.setTimeout(() => setIsHopping(false), 620);
    setShowBubble(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setShowBubble(false), 2800);

    if (typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const { default: confetti } = await import('canvas-confetti');
      const rect = btnRef.current?.getBoundingClientRect();
      confetti({
        particleCount: webStyle === 'blackfriday' ? 48 : 28,
        spread: webStyle === 'blackfriday' ? 88 : 64,
        startVelocity: webStyle === 'blackfriday' ? 32 : 26,
        gravity: webStyle === 'navidad' ? 0.45 : 0.85,
        scalar: 0.72,
        colors: meta.colors,
        origin: rect
          ? { x: (rect.left + rect.width / 2) / window.innerWidth, y: (rect.top + 20) / window.innerHeight }
          : { x: 0.08, y: 0.88 },
        disableForReducedMotion: true,
        zIndex: 1200
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        key={webStyle}
        className="style-mascot-dock"
        initial={{ opacity: 0, y: 24, scale: 0.82 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.82 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <AnimatePresence>
          {showBubble && (
            <motion.div
              className="mascot-speech-pill mirror-pane"
              data-mirror
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ duration: 0.2 }}
            >
              <span>{meta.bubble}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          ref={btnRef}
          type="button"
          className="mascot-trigger-btn"
          onClick={handleMascotClick}
          aria-label={meta.label}
          animate={{
            y: isHopping ? [0, -16, 0, -6, 0] : [0, -5, 0]
          }}
          transition={
            isHopping
              ? { duration: 0.58, ease: 'easeOut' }
              : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
        >
          {webStyle === 'navidad' && <SnowmanCharacter />}
          {webStyle === 'sanvalentin' && <ValentineBearCharacter />}
          {webStyle === 'blackfriday' && <BlackFridayCharacter />}
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};

export default StyleMascot;
