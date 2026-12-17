import { useEffect, useRef, useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Palette,
  Layers,
  Snowflake,
  Heart,
  Zap,
  Check,
  RotateCcw,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import './StyleStudio.css';

const WEB_STYLES = [
  {
    id: 'editorial',
    name: 'Editorial Azul',
    desc: 'Plus Jakarta · Estética base limpia',
    tag: 'Original',
    icon: Layers,
    swatches: ['#3b82f6', '#06b6d4', '#0e121b'],
    confettiColors: ['#3b82f6', '#06b6d4', '#f8fafc']
  },
  {
    id: 'navidad',
    name: 'Edición Navidad',
    desc: 'Serif Playfair · Carmesí, oro y copos',
    tag: 'Campaña',
    icon: Snowflake,
    swatches: ['#991b1b', '#d4af37', '#f5efe6'],
    confettiColors: ['#b91c1c', '#d4af37', '#ffffff']
  },
  {
    id: 'sanvalentin',
    name: 'San Valentín',
    desc: 'Serif Fraunces · Filigrana, luz y osito',
    tag: 'Campaña',
    icon: Heart,
    swatches: ['#be123c', '#fda4af', '#f7eaee'],
    confettiColors: ['#be123c', '#fda4af', '#ffffff']
  },
  {
    id: 'blackfriday',
    name: 'Black Friday',
    desc: 'Bebas Neue · Franjas, cinta y bomba -60%',
    tag: 'Explosivo',
    icon: Zap,
    swatches: ['#050505', '#facc15', '#dc2626'],
    confettiColors: ['#facc15', '#dc2626', '#ffffff', '#050505']
  }
];

/**
 * Interactive web style switcher powered by Radix Popover, Framer Motion and canvas-confetti.
 */
const StyleStudio = ({ webStyle = 'editorial', onChangeStyle }) => {
  const [open, setOpen] = useState(false);
  const [justApplied, setJustApplied] = useState(null);
  const triggerRef = useRef(null);
  const noticeTimerRef = useRef(null);

  useEffect(() => () => {
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
  }, []);

  const activePreset = WEB_STYLES.find((s) => s.id === webStyle) || WEB_STYLES[0];

  const triggerCelebration = (preset, sourceEl) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = (sourceEl || triggerRef.current)?.getBoundingClientRect();
    const origin = rect
      ? {
          x: Math.min(0.92, Math.max(0.08, (rect.left + rect.width / 2) / window.innerWidth)),
          y: Math.min(0.85, Math.max(0.08, (rect.top + rect.height / 2) / window.innerHeight))
        }
      : { x: 0.82, y: 0.12 };

    confetti({
      particleCount: preset.id === 'blackfriday' ? 54 : preset.id === 'navidad' ? 42 : 30,
      spread: preset.id === 'blackfriday' ? 92 : preset.id === 'navidad' ? 75 : 58,
      startVelocity: preset.id === 'blackfriday' ? 35 : preset.id === 'navidad' ? 22 : 28,
      gravity: preset.id === 'navidad' ? 0.45 : 0.9,
      scalar: 0.78,
      ticks: 120,
      colors: preset.confettiColors,
      origin,
      disableForReducedMotion: true,
      zIndex: 1300
    });
  };

  const handleSelectStyle = (preset, e) => {
    onChangeStyle?.(preset.id);
    setJustApplied(preset);
    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => setJustApplied(null), 2600);
    triggerCelebration(preset, e?.currentTarget);
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          ref={triggerRef}
          type="button"
          className={`style-studio-trigger ${open ? 'style-trigger-open' : ''}`}
          aria-label="Cambiar estilo visual de la web"
          aria-expanded={open}
        >
          <span
            className="style-active-dot"
            style={{ background: activePreset.swatches[0] }}
            aria-hidden="true"
          />
          <Palette size={15} aria-hidden="true" />
          <span className="style-trigger-label">Estilos</span>
        </button>
      </Popover.Trigger>

      <Popover.Portal forceMount>
        <AnimatePresence>
          {open && (
            <Popover.Content
              asChild
              side="bottom"
              align="end"
              sideOffset={10}
              collisionPadding={12}
            >
              <motion.div
                className="style-studio-popover mirror-pane"
                data-mirror
                initial={{ opacity: 0, y: -10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="style-popover-head">
                  <div className="style-popover-title-wrap">
                    <span className="style-popover-eyebrow">
                      <Sparkles size={12} aria-hidden="true" />
                      <span>Demo de diseño en vivo</span>
                    </span>
                    <h3>Estilos para tu web</h3>
                  </div>

                  {webStyle !== 'editorial' && (
                    <button
                      type="button"
                      className="style-reset-btn"
                      onClick={(e) => handleSelectStyle(WEB_STYLES[0], e)}
                    >
                      <RotateCcw size={12} />
                      <span>Base</span>
                    </button>
                  )}
                </div>

                <p className="style-popover-sub">
                  Elige un estilo para transformar toda la página al instante.
                </p>

                <div className="style-options-list" role="radiogroup" aria-label="Estilos web disponibles">
                  {WEB_STYLES.map((preset) => {
                    const Icon = preset.icon;
                    const isSelected = webStyle === preset.id;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`style-option-row ${isSelected ? 'style-option-selected' : ''}`}
                        onClick={(e) => handleSelectStyle(preset, e)}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="activeWebStyleMarker"
                            className="style-option-bar"
                            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                          />
                        )}

                        <span className="style-option-icon" style={{ color: preset.swatches[0] }}>
                          <Icon size={16} aria-hidden="true" />
                        </span>

                        <span className="style-option-copy">
                          <span className="style-option-top">
                            <strong>{preset.name}</strong>
                            <span className="style-option-tag">{preset.tag}</span>
                          </span>
                          <span className="style-option-desc">{preset.desc}</span>
                        </span>

                        <span className="style-option-right">
                          <span className="style-swatches" aria-hidden="true">
                            {preset.swatches.map((hex) => (
                              <span key={hex} style={{ background: hex }} />
                            ))}
                          </span>
                          <span className={`style-check-badge ${isSelected ? 'checked' : ''}`}>
                            {isSelected && <Check size={12} strokeWidth={2.6} />}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {justApplied && (
                    <motion.div
                      key={justApplied.id}
                      className="style-applied-banner"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span
                        className="style-applied-dot"
                        style={{ background: justApplied.swatches[0] }}
                        aria-hidden="true"
                      />
                      <span>
                        Estilo <strong>{justApplied.name}</strong> aplicado en toda la web
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="style-popover-footer">
                  <a
                    href="#contact"
                    className="style-cta-link"
                    onClick={() => setOpen(false)}
                  >
                    <span>Quiero un estilo personalizado en mi web</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </motion.div>
            </Popover.Content>
          )}
        </AnimatePresence>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default StyleStudio;
