import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Check, ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { APPLE_EASE } from '../../utils/appleMotion';
import './FloatingAdvisor.css';

const STYLE_META = {
  editorial: {
    badge: 'Asesoría directa',
    title: '¿Qué necesita tu empresa?',
    ctaLabel: 'Solicitar diagnóstico',
    ariaLabel: 'Cotizar por WhatsApp'
  },
  navidad: {
    badge: 'Asesoría directa',
    title: 'Prepara tu tienda y atención',
    ctaLabel: 'Consultar proyecto',
    ariaLabel: 'Cotizar por WhatsApp'
  },
  sanvalentin: {
    badge: 'Asesoría directa',
    title: 'Impulsa tus ventas online',
    ctaLabel: 'Consultar proyecto',
    ariaLabel: 'Cotizar por WhatsApp'
  },
  blackfriday: {
    badge: 'Asesoría directa',
    title: 'Escala tu sistema web',
    ctaLabel: 'Consultar proyecto',
    ariaLabel: 'Cotizar por WhatsApp'
  }
};

const MYPE_SUGGESTIONS = [
  {
    id: 'whatsapp',
    solution: 'Catálogo Web + Bot IA 24/7',
    categoryTag: 'VENTAS',
    priorityTag: '24/7',
    priorityTone: 'emerald',
    benefit: 'Cotiza precios al instante, valida stock y arma pedidos directo a WhatsApp.',
    meta: 'Stock en vivo · Atención continua',
    waText: 'Hola Rodrigo, me interesa implementar un Catálogo Web con Asistente IA 24/7.'
  },
  {
    id: 'sistema',
    solution: 'Sistema Web en la Nube',
    categoryTag: 'GESTIÓN',
    priorityTag: 'A MEDIDA',
    priorityTone: 'blue',
    benefit: 'Centraliza ventas, inventario, reportes y permisos por rol en un solo lugar.',
    meta: 'Control total · Acceso multiusuario',
    waText: 'Hola Rodrigo, me interesa un Sistema Web a Medida para ordenar mi negocio.'
  },
  {
    id: 'confianza',
    solution: 'Web Corporativa Premium',
    categoryTag: 'MARCA',
    priorityTag: 'SEO',
    priorityTone: 'amber',
    benefit: 'Proyecta solidez frente a tu competencia y convierte visitas en cotizaciones.',
    meta: 'Posicionamiento · Alta conversión',
    waText: 'Hola Rodrigo, quiero cotizar una Web Corporativa para captar más clientes.'
  }
];

const CARD_HEIGHT = 108;
const CARD_GAP = 9;
const DECK_COLLAPSED_H = CARD_HEIGHT + 20;
const DECK_EXPANDED_H = MYPE_SUGGESTIONS.length * CARD_HEIGHT + (MYPE_SUGGESTIONS.length - 1) * CARD_GAP;

const FloatingAdvisor = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('whatsapp');
  const [isHovered, setIsHovered] = useState(false);
  const [isLockedOpen, setIsLockedOpen] = useState(false);
  const leaveTimerRef = useRef(null);
  const foldTimerRef = useRef(null);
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
    return () => {
      obs.disconnect();
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
      if (foldTimerRef.current) clearTimeout(foldTimerRef.current);
    };
  }, []);

  const isExpanded = isHovered || isLockedOpen;

  const activeSuggestion =
    MYPE_SUGGESTIONS.find((item) => item.id === selectedId) || MYPE_SUGGESTIONS[0];
  const orderedIds = [
    activeSuggestion.id,
    ...MYPE_SUGGESTIONS.filter((item) => item.id !== activeSuggestion.id).map((item) => item.id)
  ];
  const styleMeta = STYLE_META[webStyle] || STYLE_META.editorial;

  const handleDeckEnter = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    setIsHovered(true);
  };

  const handleModalEnter = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
  };

  const handleModalLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 180);
  };

  const handleSelectCard = (id) => {
    if (foldTimerRef.current) clearTimeout(foldTimerRef.current);
    if (!isExpanded) {
      setIsLockedOpen(true);
      return;
    }
    setSelectedId(id);
    foldTimerRef.current = setTimeout(() => {
      setIsLockedOpen(false);
      setIsHovered(false);
    }, 380);
  };

  return (
    <div className="floating-advisor-wrapper">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="advisor-panel"
            className="advisor-modal"
            onMouseEnter={handleModalEnter}
            onMouseLeave={handleModalLeave}
            initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.46, ease: APPLE_EASE }}
          >
            <div className="advisor-header">
              <div className="advisor-author">
                <div className="advisor-avatar-mask">
                  <img
                    src="/profile-sm.webp"
                    alt="Rodrigo Dulanto"
                    className="advisor-avatar"
                    width="40"
                    height="40"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <span className="advisor-badge">{styleMeta.badge}</span>
                  <h4>{styleMeta.title}</h4>
                </div>
              </div>
              <button
                type="button"
                className="advisor-close-btn"
                onClick={() => {
                  setIsOpen(false);
                  setIsLockedOpen(false);
                  setIsHovered(false);
                }}
                aria-label="Cerrar asistente"
              >
                <X size={15} />
              </button>
            </div>

            <div className="advisor-deck-bar">
              <span className="advisor-deck-hint">
                {isExpanded ? 'Elige una solución' : 'Pasa el cursor o toca para desplegar'}
              </span>
              <button
                type="button"
                className={`advisor-deck-toggle ${isExpanded ? 'deck-toggle-open' : ''}`}
                onClick={() => setIsLockedOpen((prev) => !prev)}
                aria-expanded={isExpanded}
              >
                <span>{isExpanded ? 'Contraer' : '3 opciones'}</span>
                <ChevronDown size={13} aria-hidden="true" />
              </button>
            </div>

            {/* Decoupled position slots + independent inner hover-lift cards */}
            <motion.div
              className={`advisor-deck ${isExpanded ? 'advisor-deck-expanded' : 'advisor-deck-stacked'}`}
              onMouseEnter={handleDeckEnter}
              initial={false}
              animate={{ height: isExpanded ? DECK_EXPANDED_H : DECK_COLLAPSED_H }}
              transition={{ duration: prefersReduced ? 0.15 : 0.58, ease: APPLE_EASE }}
            >
              {MYPE_SUGGESTIONS.map((item) => {
                const slot = orderedIds.indexOf(item.id);
                const isSelected = slot === 0;

                const expandedY = slot * (CARD_HEIGHT + CARD_GAP);
                const collapsedY = slot === 0 ? 0 : slot === 1 ? 10 : 19;
                const collapsedScale = slot === 0 ? 1 : slot === 1 ? 0.955 : 0.91;
                const collapsedOpacity = slot === 0 ? 1 : slot === 1 ? 0.92 : 0.76;

                return (
                  <motion.div
                    key={item.id}
                    className="advisor-deck-slot"
                    style={{
                      height: CARD_HEIGHT,
                      zIndex: MYPE_SUGGESTIONS.length - slot
                    }}
                    initial={false}
                    animate={{
                      y: isExpanded ? expandedY : collapsedY,
                      scale: isExpanded ? 1 : collapsedScale,
                      opacity: isExpanded ? 1 : collapsedOpacity
                    }}
                    transition={{
                      duration: prefersReduced ? 0.15 : 0.58,
                      delay: isExpanded ? slot * 0.035 : 0,
                      ease: APPLE_EASE
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => handleSelectCard(item.id)}
                      aria-pressed={isSelected}
                      className={`advisor-deck-card ${isSelected ? 'deck-card-active' : 'deck-card-back'}`}
                      whileHover={
                        prefersReduced
                          ? undefined
                          : isExpanded || isSelected
                          ? { y: -4, scale: 1.012 }
                          : undefined
                      }
                      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                      transition={{ duration: 0.24, ease: APPLE_EASE }}
                    >
                      <div className="deck-card-top">
                        <div className="deck-card-title-row">
                          <span className={`deck-card-check ${isSelected ? 'check-on' : ''}`} aria-hidden="true">
                            {isSelected && <Check size={10} strokeWidth={3} />}
                          </span>
                          <strong className="deck-card-title">{item.solution}</strong>
                        </div>

                        <div className="deck-card-badges">
                          <span className="deck-tag-neutral">{item.categoryTag}</span>
                          <span className={`deck-tag-priority tag-${item.priorityTone}`}>
                            {item.priorityTag}
                          </span>
                        </div>
                      </div>

                      <p className="deck-card-desc">{item.benefit}</p>

                      <div className="deck-card-foot">
                        <span className="deck-card-meta">{item.meta}</span>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </motion.div>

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
            key="advisor-trigger"
            type="button"
            className="advisor-launcher-btn"
            onClick={() => setIsOpen(true)}
            aria-label={styleMeta.ariaLabel}
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.42, ease: APPLE_EASE }}
          >
            <FaWhatsapp size={23} className="launcher-wa-icon" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingAdvisor;
