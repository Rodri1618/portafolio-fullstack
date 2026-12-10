import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './FloatingAdvisor.css';

const FloatingAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('whatsapp');

  const mypeSuggestions = [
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

  const activeSuggestion = mypeSuggestions.find((item) => item.id === selectedId) || mypeSuggestions[0];

  return (
    <div className="floating-advisor-wrapper">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="advisor-panel"
            className="advisor-modal"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
          >
            <div className="advisor-header">
              <div className="advisor-author">
                <div className="advisor-avatar-mask">
                  <img src="/profile.jpg" alt="Rodrigo Dulanto" className="advisor-avatar" />
                </div>
                <div>
                  <span className="advisor-badge">Asesoría directa</span>
                  <h4>¿Qué necesita tu empresa?</h4>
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
              {mypeSuggestions.map((item) => {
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
              <span>Solicitar diagnóstico</span>
            </a>
          </motion.div>
        ) : (
          <motion.button
            key="advisor-trigger"
            type="button"
            className="advisor-launcher-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Abrir consulta directa por WhatsApp"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <span className="launcher-wa-badge" aria-hidden="true">
              <FaWhatsapp size={19} />
            </span>
            <span className="launcher-copy">
              <strong className="launcher-title">Asesoría WhatsApp</strong>
              <span className="launcher-sub">
                <span className="launcher-online-dot" aria-hidden="true" />
                Respuesta en el día
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingAdvisor;
