import { useEffect, useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUpRight } from 'lucide-react';
import { WhatsAppDemo } from './SolutionDemos';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import './Solutions.css';

const DashboardDemo = lazy(() => import('./DashboardDemo'));
const CorporateDemo = lazy(() => import('./CorporateDemo'));
const IntelligenceDemo = lazy(() => import('./IntelligenceDemo'));

const SOLUTIONS = [
  {
    id: 'ecommerce',
    num: '01',
    tabLabel: 'Catálogos',
    title: 'Catálogos Web con IA',
    points: [
      'Pedidos armados directo a WhatsApp',
      'Respuestas de precio y stock 24/7',
      'Panel simple para fotos y precios'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar una Tienda / Catálogo Web con IA.'
  },
  {
    id: 'sistemas',
    num: '02',
    tabLabel: 'Gestión',
    title: 'Sistemas de Gestión Cloud',
    points: [
      'Ventas, caja e inventario al día',
      'Accesos por trabajador o rol',
      'Reportes automáticos sin cruces'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar un Sistema Web a Medida.'
  },
  {
    id: 'corporativo',
    num: '03',
    tabLabel: 'Web y QR',
    title: 'Webs Corporativas y QR',
    points: [
      'Diseño rápido adaptado a celular',
      'Posicionamiento en Google local',
      'Validación de entradas QR única'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar una Página Web o Sistema QR.'
  },
  {
    id: 'inteligencia',
    num: '04',
    tabLabel: 'Analítica',
    title: 'Analítica Web, GPS y GPT',
    points: [
      'Mapas de calor de clics en tu web',
      'GPT que califica clientes potenciales',
      'Zonas GPS y métricas en tiempo real'
    ],
    whatsappText: 'Hola Rodrigo, me interesa implementar Analíticas, Mapas de Calor o GPT de Clientes.'
  }
];

const Solutions = () => {
  const [activeId, setActiveId] = useState('ecommerce');
  const active = SOLUTIONS.find((item) => item.id === activeId) || SOLUTIONS[0];

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const warmChunks = () => {
      import('./DashboardDemo');
      import('./CorporateDemo');
      import('./IntelligenceDemo');
    };
    const id =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(warmChunks, { timeout: 1400 })
        : window.setTimeout(warmChunks, 350);
    return () => {
      if ('cancelIdleCallback' in window) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  const renderInteractiveStage = () => {
    if (active.id === 'ecommerce') return <WhatsAppDemo />;
    if (active.id === 'sistemas') {
      return (
        <Suspense fallback={<div style={{ minHeight: '340px' }} aria-hidden="true" />}>
          <DashboardDemo />
        </Suspense>
      );
    }
    if (active.id === 'inteligencia') {
      return (
        <Suspense fallback={<div style={{ minHeight: '340px' }} aria-hidden="true" />}>
          <IntelligenceDemo />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<div style={{ minHeight: '340px' }} aria-hidden="true" />}>
        <CorporateDemo />
      </Suspense>
    );
  };

  return (
    <AppleSection id="solutions" className="section section-muted solutions-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.14} amount={0.28}>
          <AppleItem as="span" className="section-index">01 · Soluciones</AppleItem>
          <AppleItem as="h2" className="section-heading">Sistemas y webs a medida</AppleItem>
        </AppleSequence>

        <motion.div
          className="solutions-tabs"
          role="tablist"
          aria-label="Tipos de soluciones"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.78, delay: 0.14, ease: APPLE_EASE }}
        >
          {SOLUTIONS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`solution-tab-btn ${isSelected ? 'solution-tab-active' : ''}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeSolutionTab"
                    className="solution-tab-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="solution-tab-content">
                  <span>{item.tabLabel}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="solution-stage"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: APPLE_EASE }}
          >
            <div className="stage-content">
              <motion.h3
                className="stage-title"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: APPLE_EASE }}
              >
                {active.title}
              </motion.h3>

              <ul className="stage-points">
                {active.points.map((pt, i) => (
                  <motion.li
                    key={`${active.id}-${i}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: 0.04 + i * 0.045, ease: APPLE_EASE }}
                  >
                    <Check size={15} className="point-check" />
                    <span>{pt}</span>
                  </motion.li>
                ))}
              </ul>

              <a
                href={`https://wa.me/51984207998?text=${encodeURIComponent(active.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="stage-quote-link"
              >
                <span>Cotizar {active.tabLabel.toLowerCase()}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <motion.div
              className="stage-preview"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.58, delay: 0.12, ease: APPLE_EASE }}
            >
              {renderInteractiveStage()}
            </motion.div>

            <div className="stage-mobile-summary">
              <span className="stage-mobile-point">{active.points[0]}</span>
              <a
                href={`https://wa.me/51984207998?text=${encodeURIComponent(active.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="stage-quote-link"
              >
                <span>Cotizar</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </AppleSection>
  );
};

export default Solutions;
