import { useEffect, useState, lazy, Suspense } from 'react';
import { ArrowRight, Code2, Bot, Database, ShieldCheck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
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

const ORBIT_ICONS = [
  {
    id: 'code',
    icon: Code2,
    label: 'Arquitectura Full Stack',
    posClass: 'orbit-icon-tl',
    tooltipSide: 'left',
    toneClass: 'icon-tone-blue',
    floatClass: 'orbit-float-neg'
  },
  {
    id: 'ai',
    icon: Bot,
    label: 'Automatización WhatsApp IA',
    posClass: 'orbit-icon-tr',
    tooltipSide: 'right',
    toneClass: 'icon-tone-emerald',
    floatClass: 'orbit-float-pos'
  },
  {
    id: 'db',
    icon: Database,
    label: 'Infraestructura en la Nube',
    posClass: 'orbit-icon-bl',
    tooltipSide: 'left',
    toneClass: 'icon-tone-cyan',
    floatClass: 'orbit-float-pos-slow'
  },
  {
    id: 'sec',
    icon: ShieldCheck,
    label: 'Seguridad y Control de Accesos',
    posClass: 'orbit-icon-br',
    tooltipSide: 'right',
    toneClass: 'icon-tone-warm',
    floatClass: 'orbit-float-neg-slow'
  }
];

const Hero = () => {
  const [activeIcon, setActiveIcon] = useState(null);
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

  return (
    <section id="home" className="hero-section">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>Ingeniería de Software · Lima, Perú</span>
          </p>

          <h1 className="hero-title">
            Software y webs{' '}
            <span className="hero-highlight">con respaldo real</span>
          </h1>

          <p className="hero-description">
            Diseño soluciones digitales sólidas para ordenar tu operación, fortalecer tu atención comercial y escalar con seguridad.
          </p>

          <div className="hero-actions">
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
          </div>

          <div className="hero-metrics-row">
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="hero-metric-item">
                <strong className="hero-metric-value">{item.value}</strong>
                <span className="hero-metric-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-portrait-col">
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

              <div className="hero-portrait-anchor">
                <div className="hero-portrait-mask">
                  <img
                    src="/profile.webp"
                    alt="Rodrigo Dulanto - Ingeniero de Software"
                    className="hero-portrait-img"
                    width="204"
                    height="204"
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

              {ORBIT_ICONS.map(({ id, icon: Icon, label, posClass, tooltipSide, toneClass, floatClass }) => {
                const isActive = activeIcon === id;
                return (
                  <div key={id} className={`orbit-icon-anchor ${posClass}`}>
                    <button
                      type="button"
                      className={`orbit-glass-icon mirror-pane ${toneClass} ${floatClass} ${isActive ? 'orbit-icon-active' : ''}`}
                      data-mirror
                      aria-label={label}
                      aria-expanded={isActive}
                      onMouseEnter={() => setActiveIcon(id)}
                      onMouseLeave={() => setActiveIcon(null)}
                      onFocus={() => setActiveIcon(id)}
                      onBlur={() => setActiveIcon(null)}
                      onClick={() => setActiveIcon((prev) => (prev === id ? null : id))}
                    >
                      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                    </button>

                    {isActive && (
                      <span className={`orbit-icon-tooltip orbit-tooltip-${tooltipSide}`}>
                        {label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="hero-portrait-caption">
              <p className="portrait-name">Rodrigo Dulanto</p>
              <p className="portrait-role">Ingeniería de Software &amp; Sistemas Cloud</p>
            </div>
          </div>
        </div>
      </div>

      <a href="#solutions" className="hero-scroll-cue" aria-label="Explorar servicios">
        <span className="scroll-cue-dot" aria-hidden="true" />
      </a>

      {isCustomStyle && (
        <Suspense fallback={null}>
          <HeroThemeHorizon webStyle={webStyle} />
        </Suspense>
      )}
    </section>
  );
};

export default Hero;
