import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Sparkles, Heart, Zap } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './FloatingAdvisor.css';

const STYLE_META = {
  editorial: {
    badge: 'Asesoría directa',
    title: '¿Qué necesita tu empresa?',
    ctaLabel: 'Solicitar diagnóstico',
    ariaLabel: 'Cotizar por WhatsApp'
  },
  navidad: {
    badge: 'Campaña Navidad',
    title: '¿Listo para vender más en fiestas?',
    ctaLabel: 'Cotizar campaña navideña',
    ariaLabel: 'Cotizar campaña navideña por WhatsApp'
  },
  sanvalentin: {
    badge: 'Edición San Valentín',
    title: '¿Impulsamos tus ventas de temporada?',
    ctaLabel: 'Cotizar tienda o bot IA',
    ariaLabel: 'Cotizar campaña de temporada por WhatsApp'
  },
  blackfriday: {
    badge: 'Black Friday · Express',
    title: '¿Escalamos tu web antes del pico?',
    ctaLabel: 'Lanzar proyecto ya',
    ariaLabel: 'Lanzar proyecto Black Friday por WhatsApp'
  }
};

const MYPE_SUGGESTIONS = [
  {
    id: 'whatsapp',
    question: '¿Pierdes ventas por responder tarde en WhatsApp?',
    solution: 'Catálogo Web + Asistente IA 24/7',
    benefit: 'Responde precios al instante, consulta stock en tiempo real y arma pedidos sin que estés conectado.',
    waText: 'Hola Rodrigo, me interesa implementar un Catálogo Web con Asistente IA 24/7.'
  },
  {
    id: 'sistema',
    question: '¿Llevas tu caja o inventario en hojas de Excel?',
    solution: 'Sistema Web a Medida en la Nube',
    benefit: 'Centraliza ventas, stock, reportes y permisos por usuario desde cualquier dispositivo.',
    waText: 'Hola Rodrigo, me interesa un Sistema Web a Medida para ordenar mi negocio.'
  },
  {
    id: 'confianza',
    question: '¿Tu negocio aún no aparece profesionalmente en Google?',
    solution: 'Web Corporativa de Alta Conversión',
    benefit: 'Proyecta solidez frente a tu competencia y convierte visitas en cotizaciones por WhatsApp.',
    waText: 'Hola Rodrigo, quiero cotizar una Web Corporativa para captar más clientes.'
  }
];

const FloatingAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('whatsapp');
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

  const activeSuggestion = MYPE_SUGGESTIONS.find((item) => item.id === selectedId) || MYPE_SUGGESTIONS[0];
  const styleMeta = STYLE_META[webStyle] || STYLE_META.editorial;

  const renderCornerBadge = () => {
    if (webStyle === 'navidad') {
      return (
        <span className="launcher-style-badge badge-navidad" aria-hidden="true">
          <Sparkles size={10} strokeWidth={2.5} />
        </span>
      );
    }
    if (webStyle === 'sanvalentin') {
      return (
        <span className="launcher-style-badge badge-sanvalentin" aria-hidden="true">
          <Heart size={9.5} fill="currentColor" strokeWidth={2} />
        </span>
      );
    }
    if (webStyle === 'blackfriday') {
      return (
        <span className="launcher-style-badge badge-blackfriday" aria-hidden="true">
          <Zap size={10} fill="currentColor" strokeWidth={2.2} />
        </span>
      );
    }
    return <span className="launcher-online-dot" aria-hidden="true" />;
  };

  return (
    <div className="floating-advisor-wrapper">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="advisor-panel"
            className="advisor-modal mirror-pane"
            data-mirror
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <div className="advisor-header">
              <div className="advisor-author">
                <div className="advisor-avatar-mask">
                  <img src="/profile.webp" alt="Rodrigo Dulanto" className="advisor-avatar" width="40" height="40" loading="lazy" decoding="async" />
                </div>
                <div>
                  <span className="advisor-badge">{styleMeta.badge}</span>
                  <h4>{styleMeta.title}</h4>
                </div>
              </div>
              <button
                type="button"
                className="advisor-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar asistente"
              >
                <X size={16} />
              </button>
            </div>

            <div className="advisor-options">
              {MYPE_SUGGESTIONS.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`advisor-option-btn ${isSelected ? 'advisor-option-active' : ''}`}
                  >
                    <span className="option-question">{item.question}</span>
                    <ChevronRight size={14} className="option-arrow" />
                  </button>
                );
              })}
            </div>

            <div className="advisor-recommendation">
              <div className="rec-label">
                <span>Recomendado: <strong>{activeSuggestion.solution}</strong></span>
              </div>
              <p>{activeSuggestion.benefit}</p>
            </div>

            <a
              href={`https://wa.me/51984207998?text=${encodeURIComponent(activeSuggestion.waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="advisor-wa-cta"
            >
              <FaWhatsapp size={17} />
              <span>{styleMeta.ctaLabel}</span>
            </a>
          </motion.div>
        ) : (
          <motion.button
            key={`advisor-trigger-${webStyle}`}
            type="button"
            className="advisor-launcher-btn"
            onClick={() => setIsOpen(true)}
            aria-label={styleMeta.ariaLabel}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.22 }}
          >
            <span className="launcher-sheen-clip" aria-hidden="true" />
            <FaWhatsapp size={24} className="launcher-wa-icon" />
            {renderCornerBadge()}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingAdvisor;
