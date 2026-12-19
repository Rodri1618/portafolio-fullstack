import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { APPLE_EASE, APPLE_SCROLL_SPRING, easeInOutCubic } from '../../utils/appleMotion';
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

  const contentOpacity = useTransform(smoothScroll, (v) => 1 - 0.96 * easeInOutCubic(v / 0.88));
  const contentScale = useTransform(smoothScroll, (v) => 1 - 0.044 * easeInOutCubic(v / 0.94));
  const contentY = useTransform(smoothScroll, (v) => 32 * easeInOutCubic(v));

  const portraitOpacity = useTransform(smoothScroll, (v) => 1 - 0.95 * easeInOutCubic((v - 0.08) / 0.88));
  const portraitScale = useTransform(smoothScroll, (v) => 1 - 0.068 * easeInOutCubic(v / 0.96));
  const portraitY = useTransform(smoothScroll, (v) => -22 * easeInOutCubic(v));

  const cueOpacity = useTransform(smoothScroll, [0, 0.2], [0.7, 0]);

  return (
    <section ref={heroRef} id="home" className="hero-section">
      <div className="container hero-layout">
        <motion.div
          style={prefersReduced ? undefined : { opacity: contentOpacity, scale: contentScale, y: contentY }}
        >
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>Desarrollo de Software · Lima, Perú</span>
            </p>

            <h1 className="hero-title">
              Software y webs{' '}
              <span className="hero-highlight">con respaldo real</span>
            </h1>

            <p className="hero-description">
              Diseño soluciones digitales sólidas para ordenar tu operación, fortalecer tu atención comercial y escalar con seguridad.
            </p>

            <motion.div
              className="hero-actions"
              initial={prefersReduced ? false : { y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.72, delay: 0.06, ease: APPLE_EASE }}
            >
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
            </motion.div>

            <motion.div
              className="hero-metrics-row"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: APPLE_EASE }}
            >
              {HERO_METRICS.map((item) => (
                <div key={item.value} className="hero-metric-item">
                  <strong className="hero-metric-value">{item.value}</strong>
                  <span className="hero-metric-label">{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="hero-portrait-col"
          style={prefersReduced ? undefined : { opacity: portraitOpacity, scale: portraitScale, y: portraitY }}
        >
          <motion.div
            className="hero-sculpt-stage"
            initial={prefersReduced ? false : { scale: 0.97, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: APPLE_EASE }}
          >
            <div className="prism-aurora-glow" aria-hidden="true" />

            <div className="hero-portrait-anchor">
              <div className="hero-portrait-mask">
                <img
                  src="/profile.webp"
                  srcSet="/profile-sm.webp 200w, /profile.webp 400w"
                  sizes="(max-width: 640px) 168px, 224px"
                  alt="Rodrigo Dulanto - Desarrollador de Software"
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
              <p className="portrait-role">Desarrollador de Software &amp; Sistemas Cloud</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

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
