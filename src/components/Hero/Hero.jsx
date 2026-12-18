import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE, APPLE_SCROLL_SPRING } from '../../utils/appleMotion';
import './Hero.css';

const HeroThemeProp = lazy(() =>
  import('./HeroThemeProps').then((m) => ({ default: m.HeroThemeProp }))
);
const HeroThemeHorizon = lazy(() =>
  import('./HeroThemeProps').then((m) => ({ default: m.HeroThemeHorizon }))
);

const HERO_METRICS = [
  { value: 'A medida', label: 'Alcance y presupuesto definidos' },
  { value: 'En la nube', label: 'Operación continua y segura' },
  { value: 'Directo', label: 'Soporte técnico sin intermediarios' }
];

const Hero = () => {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [webStyle, setWebStyle] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-style') || 'editorial' : 'editorial'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const obs = new MutationObserver(() => {
      setWebStyle(document.documentElement.getAttribute('data-style') || 'editorial');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
    return () => obs.disconnect();
  }, []);

  const isCustomStyle = webStyle !== 'editorial';

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const smoothScroll = useSpring(scrollYProgress, APPLE_SCROLL_SPRING);

  const layoutOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0.2]);
  const layoutScale = useTransform(smoothScroll, [0, 0.85], [1, 0.968]);
  const layoutY = useTransform(smoothScroll, [0, 1], [0, -36]);
  const cueOpacity = useTransform(smoothScroll, [0, 0.22], [0.7, 0]);

  return (
    <section ref={heroRef} id="home" className="hero-section">
      <motion.div
        className="container hero-layout"
        style={prefersReduced ? undefined : { opacity: layoutOpacity, scale: layoutScale, y: layoutY }}
      >
        <AppleSequence className="hero-content" stagger={0.09} delay={0.04} mountImmediately>
          <AppleItem as="p" className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>Ingeniería de Software · Lima, Perú</span>
          </AppleItem>

          <AppleItem as="h1" className="hero-title">
            Software y webs{' '}
            <span className="hero-highlight">con respaldo real</span>
          </AppleItem>

          <AppleItem as="p" className="hero-description">
            Diseño soluciones digitales sólidas para ordenar tu operación, fortalecer tu atención comercial y escalar con seguridad.
          </AppleItem>

          <AppleItem className="hero-actions">
            <a
              href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20web%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              <span>Consultar por WhatsApp</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span>Explorar casos reales</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </AppleItem>

          <AppleItem className="hero-metrics-row">
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="hero-metric-item">
                <strong className="hero-metric-value">{item.value}</strong>
                <span className="hero-metric-label">{item.label}</span>
              </div>
            ))}
          </AppleItem>
        </AppleSequence>

        <motion.div
          className="hero-portrait-col"
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.16, ease: APPLE_EASE }}
        >
          <div className="hero-sculpt-stage">
            <div className="prism-aurora-glow" aria-hidden="true" />

            <div className="hero-portrait-anchor">
              <div className="hero-portrait-mask">
                <img
                  src="/profile.webp"
                  alt="Rodrigo Dulanto - Ingeniero de Software"
                  className="hero-portrait-img"
                  width="220"
                  height="220"
                  fetchPriority="high"
                  decoding="sync"
                />
              </div>

              {isCustomStyle && (
                <Suspense fallback={null}>
                  <HeroThemeProp webStyle={webStyle} />
                </Suspense>
              )}
            </div>

            <div className="hero-portrait-caption">
              <p className="portrait-name">Rodrigo Dulanto</p>
              <p className="portrait-role">Ingeniería de Software &amp; Sistemas Cloud</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#solutions"
        className="hero-scroll-cue"
        aria-label="Explorar servicios"
        style={prefersReduced ? undefined : { opacity: cueOpacity }}
      >
        <span className="scroll-cue-dot" aria-hidden="true" />
      </motion.a>

      {isCustomStyle && (
        <Suspense fallback={null}>
          <HeroThemeHorizon webStyle={webStyle} />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;
