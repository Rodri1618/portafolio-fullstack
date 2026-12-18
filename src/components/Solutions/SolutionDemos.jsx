import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Check,
  Bot,
  Sparkles,
  RotateCcw,
  ArrowUpRight,
  PackageCheck,
  Truck,
  CreditCard
} from 'lucide-react';

const CHAT_SCENARIOS = [
  {
    id: 'stock',
    label: '1. Stock',
    time: '10:42 a. m.',
    botTime: '10:42 a. m.',
    user: 'Hola, ¿tienen disponible Sauvage 10ml?',
    bot: 'Sí, contamos con 8 unidades disponibles para despacho inmediato.',
    card: {
      icon: PackageCheck,
      tag: 'Inventario en vivo',
      title: 'Sauvage EDP · 10 ml',
      meta: '8 uds. en stock · S/ 55.00',
      badge: 'Disponible'
    },
    quickReply: '¿Envíos hoy a Miraflores?',
    footer: 'Stock verificado · 1.1s'
  },
  {
    id: 'shipping',
    label: '2. Envío',
    time: '10:43 a. m.',
    botTime: '10:43 a. m.',
    user: '¿Hacen envíos hoy a Miraflores?',
    bot: 'Confirmando tu pedido antes de las 4:00 p. m., llega hoy mismo por courier.',
    card: {
      icon: Truck,
      tag: 'Cobertura Lima',
      title: 'Entrega Express · Miraflores',
      meta: 'Llegada estimada: Hoy 5:00 – 7:00 p. m.',
      badge: 'S/ 10.00'
    },
    quickReply: 'Confirmar 2 unidades',
    footer: 'Tarifa por distrito · 0.9s'
  },
  {
    id: 'confirm',
    label: '3. Pedido',
    time: '10:44 a. m.',
    botTime: '10:44 a. m.',
    user: 'Listo, quiero 2 unidades por favor.',
    bot: 'Pedido #1048 registrado con éxito. Te envié el resumen y enlace de pago.',
    card: {
      icon: CreditCard,
      tag: 'Orden generada',
      title: 'Pedido #1048 · 2× Sauvage + Envío',
      meta: 'Total confirmado: S/ 120.00',
      badge: 'Listo para pago'
    },
    quickReply: 'Volver a consultar stock',
    footer: 'Orden sincronizada · 1.2s'
  }
];

export function WhatsAppDemo() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  // phase: 'user' -> 'typing' -> 'reply'
  const [phase, setPhase] = useState('user');
  const effectivePhase = prefersReduced ? 'reply' : phase;

  const scenario = CHAT_SCENARIOS[step];
  const CardIcon = scenario.card.icon;

  // Orchestrate sequential message reveal on scenario change
  useEffect(() => {
    if (prefersReduced) return;

    const t1 = setTimeout(() => setPhase('typing'), 380);
    const t2 = setTimeout(() => setPhase('reply'), 1180);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [step, prefersReduced]);

  // Auto-advance scenarios while visible & idle so visitors immediately notice live motion
  useEffect(() => {
    if (!autoPlay || !isInView || prefersReduced) return;

    const timer = setInterval(() => {
      setPhase('user');
      setStep((prev) => (prev + 1) % CHAT_SCENARIOS.length);
    }, 5600);

    return () => clearInterval(timer);
  }, [autoPlay, isInView, prefersReduced]);

  const handleSelectScenario = (idx) => {
    setAutoPlay(false);
    setPhase('user');
    setStep(idx);
  };

  const handleNextQuickReply = () => {
    setAutoPlay(false);
    setPhase('user');
    setStep((prev) => (prev + 1) % CHAT_SCENARIOS.length);
  };

  return (
    <div ref={containerRef} className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            <span className="demo-live-dot" aria-hidden="true" />
            <span>Simulación WhatsApp IA</span>
          </span>
          <span className="demo-interactive-hint">
            {autoPlay ? 'Demo automática' : 'Modo interactivo'}
          </span>
        </div>

        <div className="demo-pill-switch" role="tablist" aria-label="Escenarios de conversación">
          {CHAT_SCENARIOS.map((sc, idx) => {
            const isActive = step === idx;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectScenario(idx)}
                className={`demo-switch-btn ${isActive ? 'demo-switch-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="chatScenarioPill"
                    className="demo-switch-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="demo-switch-label">{sc.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="chat-window-frame">
        <div className="chat-window-topbar">
          <div className="chat-agent-identity">
            <div className="chat-agent-avatar" aria-hidden="true">
              <Bot size={16} strokeWidth={1.9} />
            </div>
            <div className="chat-agent-meta">
              <strong>Asistente Comercial 24/7</strong>
              <span className="chat-agent-status">En línea · Stock real</span>
            </div>
          </div>
          <button
            type="button"
            className={`demo-replay-btn ${autoPlay ? 'demo-replay-active' : ''}`}
            onClick={() => {
              setAutoPlay(true);
              setPhase('user');
              setStep((prev) => (prev + 1) % CHAT_SCENARIOS.length);
            }}
            title="Reproducir secuencia automática"
          >
            <RotateCcw size={12} strokeWidth={2.2} />
            <span>{autoPlay ? 'Auto' : 'Reanudar'}</span>
          </button>
        </div>

        <div className="chat-sim-area">
          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              className="chat-sequence"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22 }}
            >
              <motion.div
                className="chat-bubble chat-user"
                initial={{ opacity: 0, x: 12, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                <p>{scenario.user}</p>
                <span className="chat-time">{scenario.time}</span>
              </motion.div>

              {effectivePhase === 'typing' && (
                <motion.div
                  key="typing"
                  className="chat-typing-bubble"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                >
                  <Bot size={14} strokeWidth={2} className="typing-bot-icon" />
                  <div className="typing-dots" aria-label="Escribiendo respuesta">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="typing-label">Consultando sistema...</span>
                </motion.div>
              )}

              {effectivePhase === 'reply' && (
                <motion.div
                  key="reply"
                  className="chat-bubble chat-bot"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="chat-bot-label">
                    <Sparkles size={13} strokeWidth={2} />
                    <span>Asistente IA · Respuesta automática</span>
                  </div>
                  <p>{scenario.bot}</p>

                  <div className="chat-action-card">
                    <div className="chat-action-icon">
                      <CardIcon size={16} strokeWidth={1.9} />
                    </div>
                    <div className="chat-action-body">
                      <span className="chat-action-tag">{scenario.card.tag}</span>
                      <strong>{scenario.card.title}</strong>
                      <span className="chat-action-meta">{scenario.card.meta}</span>
                    </div>
                    <span className="chat-action-badge">{scenario.card.badge}</span>
                  </div>
                  <span className="chat-time chat-bot-time">{scenario.botTime}</span>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="chat-bottom-bar">
            <div className="chat-footer-status">
              <Check size={14} strokeWidth={2.4} />
              <span>{effectivePhase === 'reply' ? scenario.footer : 'Consultando sistema...'}</span>
            </div>

            <button
              type="button"
              className="chat-quick-reply-btn"
              onClick={handleNextQuickReply}
            >
              <span>{scenario.quickReply}</span>
              <ArrowUpRight size={13} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
