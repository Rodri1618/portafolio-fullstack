import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Code2, Bot, Database, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Hero.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const HERO_METRICS = [
  { value: 'A medida', label: 'Alcance y presupuesto definidos' },
  { value: 'En la nube', label: 'Operación continua y segura' },
  { value: 'Directo', label: 'Soporte técnico sin intermediarios' }
];

const ORBIT_ICONS = [
  {
    id: 'code',
    icon: Code2,
    label: 'Arquitectura Full Stack',
    posClass: 'orbit-icon-tl',
    tooltipSide: 'left',
    toneClass: 'icon-tone-blue',
    floatAmp: -6,
    duration: 4.6,
    delay: 0.3
  },
  {
    id: 'ai',
    icon: Bot,
    label: 'Automatización WhatsApp IA',
    posClass: 'orbit-icon-tr',
    tooltipSide: 'right',
    toneClass: 'icon-tone-emerald',
    floatAmp: 6,
    duration: 5.2,
    delay: 0.38
  },
  {
    id: 'db',
    icon: Database,
    label: 'Infraestructura en la Nube',
    posClass: 'orbit-icon-bl',
    tooltipSide: 'left',
    toneClass: 'icon-tone-cyan',
    floatAmp: 5,
    duration: 5.6,
    delay: 0.46
  },
  {
    id: 'sec',
    icon: ShieldCheck,
    label: 'Seguridad y Control de Accesos',
    posClass: 'orbit-icon-br',
    tooltipSide: 'right',
    toneClass: 'icon-tone-warm',
    floatAmp: -5,
    duration: 4.9,
    delay: 0.54
  }
];

const Hero = () => {
  const [activeIcon, setActiveIcon] = useState(null);

  return (
    <section id="home" className="hero-section">
      <div className="container hero-layout">
        <div className="hero-content">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: easeEditorial }}
          >
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>Ingeniería de Software · Lima, Perú</span>
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.58, delay: 0.08, ease: easeEditorial }}
          >
            Plataformas web y{' '}
            <span className="hero-highlight">sistemas con respaldo real</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, delay: 0.16, ease: easeEditorial }}
          >
            Diseño soluciones digitales sólidas para ordenar tu operación, fortalecer tu atención comercial y escalar con seguridad.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: easeEditorial }}
          >
            <motion.a
              href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20web%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp size={17} />
              <span>Consultar por WhatsApp</span>
            </motion.a>
            <motion.a
              href="#projects"
              className="btn btn-secondary"
              whileTap={{ scale: 0.98 }}
            >
              <span>Explorar casos reales</span>
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-metrics-row"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: easeEditorial }}
          >
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="hero-metric-item">
                <strong className="hero-metric-value">{item.value}</strong>
                <span className="hero-metric-label">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait-col"
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: easeEditorial }}
        >
          <div className="hero-sculpt-stage">
            <div className="prism-aurora-glow" aria-hidden="true" />

            <div className="sculpt-ring-wrap">
              <div className="sculpt-glass-disc mirror-pane" data-mirror aria-hidden="true" />

              <svg className="prism-orbit" viewBox="0 0 280 280" fill="none" aria-hidden="true">
                <circle
                  cx="140"
                  cy="140"
                  r="132"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  opacity="0.4"
                />
                <circle
                  cx="140"
                  cy="140"
                  r="116"
                  stroke="var(--accent-warm)"
                  strokeWidth="1.4"
                  strokeDasharray="56 44 14 44"
                  opacity="0.72"
                />
              </svg>

              <div className="hero-portrait-mask">
                <img
                  src="/profile.webp"
                  alt="Rodrigo Dulanto - Ingeniero de Software"
                  className="hero-portrait-img"
                  fetchPriority="high"
                />
              </div>

              {ORBIT_ICONS.map(({ id, icon: Icon, label, posClass, tooltipSide, toneClass, floatAmp, duration, delay }) => {
                const isActive = activeIcon === id;
                return (
                  <motion.div
                    key={id}
                    className={`orbit-icon-anchor ${posClass}`}
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay, ease: easeEditorial }}
                  >
                    <motion.button
                      type="button"
                      className={`orbit-glass-icon mirror-pane ${toneClass} ${isActive ? 'orbit-icon-active' : ''}`}
                      data-mirror
                      aria-label={label}
                      aria-expanded={isActive}
                      onMouseEnter={() => setActiveIcon(id)}
                      onMouseLeave={() => setActiveIcon(null)}
                      onFocus={() => setActiveIcon(id)}
                      onBlur={() => setActiveIcon(null)}
                      onClick={() => setActiveIcon((prev) => (prev === id ? null : id))}
                      animate={{
                        y: [0, floatAmp, 0],
                        rotate: [0, floatAmp > 0 ? 1.5 : -1.5, 0]
                      }}
                      transition={{
                        duration,
                        repeat: Infinity,
                        ease: 'easeInOut'
                      }}
                      whileHover={{ scale: 1.14, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.94 }}
                    >
                      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                    </motion.button>

                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          className={`orbit-icon-tooltip orbit-tooltip-${tooltipSide}`}
                          initial={{ opacity: 0, y: 4, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 3, scale: 0.95 }}
                          transition={{ duration: 0.18, ease: easeEditorial }}
                        >
                          {label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            <div className="hero-portrait-caption">
              <p className="portrait-name">Rodrigo Dulanto</p>
              <p className="portrait-role">Ingeniería de Software &amp; Sistemas Cloud</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#solutions"
        className="hero-scroll-cue"
        aria-label="Explorar servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
      >
        <span className="scroll-cue-dot" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Hero;
