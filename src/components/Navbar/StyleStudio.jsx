import { useState } from 'react';
import * as Popover from '@radix-ui/react-popover';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { loadStyleFonts } from '../../utils/loadStyleFonts';
import './StyleStudio.css';

const WEB_STYLES = [
  {
    id: 'editorial',
    name: 'Editorial Azul',
    tone: '#2997ff'
  },
  {
    id: 'navidad',
    name: 'Navidad',
    tone: '#b91c1c'
  },
  {
    id: 'sanvalentin',
    name: 'San Valentín',
    tone: '#e11d48'
  },
  {
    id: 'blackfriday',
    name: 'Monocromo Volt',
    tone: '#eab308'
  }
];

/**
 * Minimalist theme preset selector powered by Radix Popover and Framer Motion.
 */
const StyleStudio = ({ webStyle = 'editorial', onChangeStyle }) => {
  const [open, setOpen] = useState(false);
  const activePreset = WEB_STYLES.find((s) => s.id === webStyle) || WEB_STYLES[0];

  const handleSelectStyle = (preset) => {
    loadStyleFonts();
    onChangeStyle?.(preset.id);
    setOpen(false);
  };

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) loadStyleFonts();
    setOpen(nextOpen);
  };

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className={`style-studio-trigger ${open ? 'style-trigger-open' : ''}`}
          aria-label="Cambiar tema visual"
          aria-expanded={open}
        >
          <span
            className="style-active-dot"
            style={{ background: activePreset.tone }}
            aria-hidden="true"
          />
          <span className="style-trigger-label">Tema</span>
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
                className="style-studio-popover"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="style-popover-head">
                  <h3>Estilo visual</h3>
                </div>

                <div className="style-options-list" role="radiogroup" aria-label="Temas disponibles">
                  {WEB_STYLES.map((preset) => {
                    const isSelected = webStyle === preset.id;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`style-option-row ${isSelected ? 'style-option-selected' : ''}`}
                        onClick={() => handleSelectStyle(preset)}
                      >
                        <span
                          className="style-option-dot"
                          style={{ background: preset.tone }}
                          aria-hidden="true"
                        />
                        <span className="style-option-name">{preset.name}</span>
                        {isSelected && <Check size={14} className="style-check-icon" strokeWidth={2.2} />}
                      </button>
                    );
                  })}
                </div>

                <div className="style-popover-footer">
                  <a
                    href="#contact"
                    className="style-cta-link"
                    onClick={() => setOpen(false)}
                  >
                    <span>Quiero un estilo así</span>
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
