import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { APPLE_EASE } from '../../utils/appleMotion';

const MOBILE_MQ = '(max-width: 640px)';

const getWrappedOffset = (index, activeIndex, total) => {
  const half = Math.floor(total / 2);
  let delta = index - activeIndex;
  if (delta > half) delta -= total;
  if (delta < -half) delta += total;
  return delta;
};

/**
 * Minimalist 3D Coverflow sector selector powered by Framer Motion.
 * Displays 5 industry cards symmetrically in 3D perspective with click, arrows, dots, swipe, and keyboard support.
 */
const SectorCoverflow = ({ items, activeId, onSelect }) => {
  const prefersReduced = useReducedMotion();
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MOBILE_MQ).matches : false
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const touchStartRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia(MOBILE_MQ);
    const onChange = (e) => setIsCompact(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const total = items.length;
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );

  const selectItem = (id) => {
    if (!hasInteracted) setHasInteracted(true);
    onSelect(id);
  };

  const stepBy = (dir) => {
    const nextIdx = (activeIndex + dir + total) % total;
    selectItem(items[nextIdx].id);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      stepBy(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    }
  };

  const springTransition = prefersReduced
    ? { duration: 0.15 }
    : { type: 'spring', stiffness: 205, damping: 27, mass: 0.96 };

  return (
    <div
      className="coverflow-shell"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
    >
      <div className="coverflow-wrap">
        <button
          type="button"
          className="coverflow-arrow coverflow-arrow-prev"
          onClick={() => stepBy(-1)}
          aria-label="Rubro anterior"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div
          className="coverflow-stage"
          role="tablist"
          aria-label="Ejemplos por rubro"
        >
          {items.map((item, idx) => {
            const offset = getWrappedOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isHiddenBack = absOffset > 2;

            const xStep = isCompact
              ? absOffset === 1
                ? 76
                : 132
              : absOffset === 1
                ? 126
                : 218;

            const x = isHiddenBack ? 0 : offset === 0 ? 0 : Math.sign(offset) * xStep;
            const scale = isHiddenBack ? 0.54 : isCenter ? 1.04 : absOffset === 1 ? 0.84 : 0.68;
            const rotateY = isHiddenBack ? 0 : offset === 0 ? 0 : offset * (isCompact ? -15 : -18);
            const opacity = isHiddenBack ? 0 : isCenter ? 1 : absOffset === 1 ? 0.72 : 0.42;
            const zIndex = isHiddenBack ? 0 : isCenter ? 5 : absOffset === 1 ? 3 : 1;
            const dimOpacity = isCenter ? 0 : absOffset === 1 ? 0.34 : 0.58;
            const depthClass = isCenter
              ? 'coverflow-card-active'
              : absOffset === 1
                ? 'coverflow-card-near'
                : 'coverflow-card-far';

            return (
              <motion.button
                key={item.id}
                type="button"
                role="tab"
                tabIndex={isHiddenBack ? -1 : 0}
                aria-hidden={isHiddenBack}
                aria-selected={isCenter}
                aria-label={`${item.label} · ${item.photoBadge}`}
                onClick={() => selectItem(item.id)}
                className={`coverflow-card ${depthClass}`}
                initial={false}
                animate={{
                  x,
                  scale,
                  rotateY,
                  opacity
                }}
                transition={springTransition}
                whileHover={isCenter || isHiddenBack || prefersReduced ? undefined : { scale: scale + 0.03, opacity: 0.9 }}
                style={{
                  zIndex,
                  transformPerspective: 1050,
                  pointerEvents: isHiddenBack ? 'none' : 'auto'
                }}
              >
                <img
                  src={item.photo}
                  alt={item.photoAlt}
                  className="coverflow-img"
                  width="160"
                  height="214"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />

                <motion.span
                  className="coverflow-dim"
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: dimOpacity }}
                  transition={{ duration: 0.36, ease: APPLE_EASE }}
                />

                <span className="coverflow-label-bar">
                  <span className="coverflow-title">{item.label}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <button
          type="button"
          className="coverflow-arrow coverflow-arrow-next"
          onClick={() => stepBy(1)}
          aria-label="Siguiente rubro"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="coverflow-guide">
        <div className="coverflow-dots" aria-hidden="true">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={-1}
                onClick={() => selectItem(item.id)}
                className={`coverflow-dot ${isActive ? 'coverflow-dot-active' : ''}`}
                aria-label={`Ver ${item.label}`}
              />
            );
          })}
        </div>

        <div className="coverflow-hint" aria-hidden="true">
          <motion.span
            className="coverflow-hint-icon"
            animate={
              !hasInteracted && !prefersReduced
                ? { x: [-3, 3, -3] }
                : { x: 0 }
            }
            transition={
              !hasInteracted && !prefersReduced
                ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.25 }
            }
          >
            <MoveHorizontal size={12} />
          </motion.span>
          <span>Desliza</span>
        </div>
      </div>
    </div>
  );
};

export default SectorCoverflow;
