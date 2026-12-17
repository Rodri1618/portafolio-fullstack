import { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowRight,
  ShoppingBag,
  Layers,
  Globe,
  Sparkles
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { WhatsAppDemo, DashboardDemo, CorporateDemo } from './SolutionDemos';
import './Solutions.css';

const IntelligenceDemo = lazy(() => import('./IntelligenceDemo'));

const easeEditorial = [0.22, 1, 0.36, 1];

const SOLUTIONS = [
  {
    id: 'ecommerce',
    num: '01',
    tabLabel: 'Vender 24/7',
    icon: <ShoppingBag size={16} />,
    title: 'Tiendas Online y Catálogos con IA',
    beforeAfter: { before: 'Mensajes sin responder', after: 'Pedidos listos 24/7' },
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
    tabLabel: 'Ordenar negocio',
    icon: <Layers size={16} />,
    title: 'Sistemas Web a Medida en la Nube',
    beforeAfter: { before: 'Excel disperso', after: 'Control al instante' },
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
    icon: <Globe size={16} />,
    title: 'Webs Corporativas y Entradas QR',
    beforeAfter: { before: 'Baja visibilidad', after: 'Presencia sólida' },
    points: [
      'Diseño rápido adaptado a celular',
      'Optimizado para Google local',
      'Validación de entradas QR única'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar una Página Web o Sistema QR.'
  },
  {
    id: 'inteligencia',
    num: '04',
    tabLabel: 'Analítica & IA',
    icon: <Sparkles size={16} />,
    title: 'Analíticas, Mapas de Calor y GPT de Clientes',
    beforeAfter: { before: 'Sin métricas ni filtros', after: 'Decisiones con datos e IA' },
    points: [
      'Mapas de calor para ver dónde hacen clic',
      'GPT comercial que califica clientes potenciales',
      'Métricas en vivo de visitas, consultas y ventas'
    ],
    whatsappText: 'Hola Rodrigo, me interesa implementar Analíticas, Mapas de Calor o GPT de Clientes.'
  }
];

const Solutions = () => {
  const [activeId, setActiveId] = useState('ecommerce');
  const active = SOLUTIONS.find((item) => item.id === activeId) || SOLUTIONS[0];

  const renderInteractiveStage = () => {
    if (active.id === 'ecommerce') return <WhatsAppDemo />;
    if (active.id === 'sistemas') return <DashboardDemo />;
    if (active.id === 'inteligencia') {
      return (
        <Suspense fallback={<div style={{ minHeight: '340px' }} aria-hidden="true" />}>
          <IntelligenceDemo />
        </Suspense>
      );
    }
    return <CorporateDemo />;
  };

  return (
    <section id="solutions" className="section section-muted solutions-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
        >
          <span className="section-index">01 · Soluciones</span>
          <h2 className="section-heading">Soluciones para vender y ordenar tu negocio</h2>
        </motion.div>

        <motion.div
          className="solutions-tabs"
          role="tablist"
          aria-label="Tipos de soluciones"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.08, ease: easeEditorial }}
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
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="solution-tab-content">
                  {item.icon}
                  <span>{item.tabLabel}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.12, ease: easeEditorial }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="solution-stage"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: easeEditorial }}
            >
              <div className="stage-content">
                <div className="transformation-line">
                  <span className="trans-before">{active.beforeAfter.before}</span>
                  <ArrowRight size={14} className="trans-arrow" />
                  <span className="trans-after">{active.beforeAfter.after}</span>
                </div>

                <h3 className="stage-title">{active.title}</h3>

                <ul className="stage-points">
                  {active.points.map((pt, i) => (
                    <motion.li
                      key={`${active.id}-${i}`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 + i * 0.05, ease: easeEditorial }}
                    >
                      <Check size={15} className="point-check" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  href={`https://wa.me/51984207998?text=${encodeURIComponent(active.whatsappText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary stage-cta-btn"
                  whileTap={{ scale: 0.98 }}
                >
                  <FaWhatsapp size={17} />
                  <span>Cotizar esta solución</span>
                  <ArrowRight size={15} />
                </motion.a>
              </div>

              <div className="stage-preview">
                {renderInteractiveStage()}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Solutions;
