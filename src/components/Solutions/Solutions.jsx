import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowRight,
  ShoppingBag,
  Layers,
  Globe
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { WhatsAppDemo, DashboardDemo, CorporateDemo } from './SolutionDemos';
import './Solutions.css';

const SOLUTIONS = [
  {
    id: 'ecommerce',
    num: '01',
    tabLabel: 'Vender 24/7',
    icon: <ShoppingBag size={16} />,
    title: 'Tiendas Online y Catálogos con IA',
    beforeAfter: { before: 'Mensajes sin responder', after: 'Pedidos listos 24/7' },
    summary:
      'Tu catálogo muestra precios y stock real, mientras un asistente en WhatsApp responde y arma pedidos automáticamente.',
    points: [
      'Pedidos armados directo a tu WhatsApp',
      'Asistente IA conectado a tu inventario real',
      'Panel propio para cambiar precios y fotos'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar una Tienda / Catálogo Web con IA.'
  },
  {
    id: 'sistemas',
    num: '02',
    tabLabel: 'Ordenar tu Negocio',
    icon: <Layers size={16} />,
    title: 'Sistemas Web a Medida en la Nube',
    beforeAfter: { before: 'Hojas de Excel dispersas', after: 'Control total en tiempo real' },
    summary:
      'Centraliza ventas, caja, inventario y permisos por trabajador desde cualquier celular o computadora.',
    points: [
      'Control de ventas, caja e inventario al instante',
      'Accesos seguros por rol de trabajador',
      'Reportes automáticos sin cruces manuales'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar un Sistema Web a Medida.'
  },
  {
    id: 'corporativo',
    num: '03',
    tabLabel: 'Captar y Validar',
    icon: <Globe size={16} />,
    title: 'Webs Corporativas y Entradas QR',
    beforeAfter: { before: 'Baja visibilidad digital', after: 'Presencia sólida y ágil' },
    summary:
      'Posiciona tu empresa en Google para captar clientes o valida el ingreso a tus eventos con códigos QR únicos.',
    points: [
      'Optimizado para aparecer en Google (SEO local)',
      'Diseño corporativo rápido y adaptado a móvil',
      'Escaneo de entradas QR sin duplicados'
    ],
    whatsappText: 'Hola Rodrigo, me interesa cotizar una Página Web o Sistema QR.'
  }
];

const Solutions = () => {
  const [activeId, setActiveId] = useState('ecommerce');
  const active = SOLUTIONS.find((item) => item.id === activeId) || SOLUTIONS[0];

  const renderInteractiveStage = () => {
    if (active.id === 'ecommerce') return <WhatsAppDemo />;
    if (active.id === 'sistemas') return <DashboardDemo />;
    return <CorporateDemo />;
  };

  return (
    <section id="solutions" className="section section-muted solutions-section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01 · Qué construimos para ti</span>
          <h2 className="section-heading">Soluciones según lo que tu empresa necesita hoy</h2>
          <p className="section-lead">
            Selecciona un objetivo para probar cómo funciona cada herramienta en la práctica.
          </p>
        </div>

        <div className="solutions-tabs" role="tablist" aria-label="Tipos de soluciones">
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
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="solution-tab-content">
                  {item.icon}
                  <span>{item.tabLabel}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="solution-stage"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="stage-content">
              <div className="transformation-line">
                <span className="trans-before">{active.beforeAfter.before}</span>
                <ArrowRight size={14} className="trans-arrow" />
                <span className="trans-after">{active.beforeAfter.after}</span>
              </div>

              <h3 className="stage-title">{active.title}</h3>
              <p className="stage-summary">{active.summary}</p>

              <ul className="stage-points">
                {active.points.map((pt, i) => (
                  <li key={i}>
                    <Check size={15} className="point-check" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/51984207998?text=${encodeURIComponent(active.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary stage-cta-btn"
              >
                <FaWhatsapp size={17} />
                <span>Cotizar esta solución</span>
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="stage-preview">
              {renderInteractiveStage()}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Solutions;
