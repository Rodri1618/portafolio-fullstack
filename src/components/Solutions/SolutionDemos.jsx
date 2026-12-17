import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  Check,
  Bot,
  TrendingUp,
  QrCode,
  ShieldCheck,
  ShieldAlert,
  Search,
  Sparkles,
  ScanLine,
  RotateCcw,
  ArrowUpRight,
  Clock,
  Activity,
  PackageCheck,
  Truck,
  CreditCard
} from 'lucide-react';

/**
 * Smoothly animates numeric KPI values on change.
 */
function useAnimatedNumber(target, duration = 550) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);

  useEffect(() => {
    if (prefersReduced) {
      prevRef.current = target;
      return;
    }

    const startVal = prevRef.current;
    const diff = target - startVal;
    if (diff === 0) return;

    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + diff * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = target;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration, prefersReduced]);

  return prefersReduced ? target : display;
}

const CHAT_SCENARIOS = [
  {
    id: 'stock',
    label: '1. Stock',
    time: '10:42 a. m.',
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

const DASHBOARD_DATA = {
  hoy: {
    label: 'Hoy',
    salesNum: 4280,
    avgTicketNum: 126,
    growth: '+18% vs ayer',
    orders: '34 pedidos',
    peakIdx: 6,
    bars: [
      { pct: 38, value: 390, orders: 3 },
      { pct: 52, value: 540, orders: 4 },
      { pct: 46, value: 470, orders: 4 },
      { pct: 68, value: 690, orders: 6 },
      { pct: 60, value: 610, orders: 5 },
      { pct: 82, value: 740, orders: 6 },
      { pct: 94, value: 840, orders: 6 }
    ],
    days: ['9h', '11h', '13h', '15h', '17h', '19h', '21h']
  },
  semana: {
    label: 'Esta semana',
    salesNum: 26450,
    avgTicketNum: 134,
    growth: '+24% vs sem. ant.',
    orders: '198 pedidos',
    peakIdx: 6,
    bars: [
      { pct: 48, value: 2650, orders: 20 },
      { pct: 62, value: 3420, orders: 26 },
      { pct: 55, value: 2980, orders: 22 },
      { pct: 74, value: 3940, orders: 29 },
      { pct: 70, value: 3780, orders: 28 },
      { pct: 88, value: 4620, orders: 34 },
      { pct: 96, value: 5060, orders: 39 }
    ],
    days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
  },
  mes: {
    label: 'Últimos 30 días',
    salesNum: 108900,
    avgTicketNum: 141,
    growth: '+31% vs mes ant.',
    orders: '772 pedidos',
    peakIdx: 5,
    bars: [
      { pct: 54, value: 12400, orders: 88 },
      { pct: 66, value: 14800, orders: 105 },
      { pct: 61, value: 13900, orders: 98 },
      { pct: 79, value: 16800, orders: 119 },
      { pct: 84, value: 17900, orders: 126 },
      { pct: 96, value: 19400, orders: 139 },
      { pct: 72, value: 13700, orders: 97 }
    ],
    days: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7']
  }
};

const LIVE_FEED_EVENTS = [
  'Caja #01 · Pedido #1049 confirmado · S/ 185',
  'Inventario · Stock actualizado automáticamente (-2 uds.)',
  'Cierre parcial · Cuadre de caja verificado sin diferencias'
];

export function DashboardDemo() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const [period, setPeriod] = useState('semana');
  const [selectedBar, setSelectedBar] = useState(6);
  const [userInteracted, setUserInteracted] = useState(false);
  const [feedIdx, setFeedIdx] = useState(0);

  const current = DASHBOARD_DATA[period];
  const animatedSales = useAnimatedNumber(current.salesNum);
  const animatedAvg = useAnimatedNumber(current.avgTicketNum);

  // Subtle bar spotlight sweep when idle so visitors see bars are inspectable
  useEffect(() => {
    if (userInteracted || !isInView || prefersReduced) return;
    const interval = setInterval(() => {
      setSelectedBar((prev) => (prev + 1) % current.bars.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [userInteracted, isInView, prefersReduced, current.bars.length]);

  // Live operational feed ticker
  useEffect(() => {
    if (!isInView || prefersReduced) return;
    const interval = setInterval(() => {
      setFeedIdx((prev) => (prev + 1) % LIVE_FEED_EVENTS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [isInView, prefersReduced]);

  const activePoint = current.bars[selectedBar] || current.bars[0];
  const activeLabel = current.days[selectedBar] || current.days[0];

  return (
    <div ref={containerRef} className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            <span className="demo-live-dot" aria-hidden="true" />
            <span>Panel en tiempo real</span>
          </span>
          <span className="demo-interactive-hint">Toca una barra para inspeccionar</span>
        </div>

        <div className="demo-pill-switch" role="tablist" aria-label="Período del dashboard">
          {Object.entries(DASHBOARD_DATA).map(([key, item]) => {
            const isActive = period === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setUserInteracted(true);
                  setPeriod(key);
                  setSelectedBar(item.peakIdx);
                }}
                className={`demo-switch-btn ${isActive ? 'demo-switch-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dashPeriodPill"
                    className="demo-switch-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="demo-switch-label">{key === 'mes' ? '30 días' : item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="dash-kpi-grid">
        <div className="dash-kpi-primary">
          <span className="dash-metric-label">Ingresos · {current.label.toLowerCase()}</span>
          <strong className="dash-metric-value">S/ {animatedSales.toLocaleString('en-US')}</strong>
        </div>

        <div className="dash-kpi-secondary">
          <div className="dash-mini-stat">
            <span className="dash-growth">
              <TrendingUp size={13} /> {current.growth}
            </span>
            <span className="dash-orders">{current.orders} · Ticket S/ {animatedAvg}</span>
          </div>
        </div>
      </div>

      <div className="dash-chart-card">
        <div className="dash-inspect-bar">
          <span className="dash-inspect-period">
            <Clock size={12} /> Detalle {activeLabel}
          </span>
          <div className="dash-inspect-metrics">
            <strong>S/ {activePoint.value.toLocaleString('en-US')}</strong>
            <span>{activePoint.orders} ventas</span>
          </div>
        </div>

        <div className="dash-chart" aria-label="Gráfico interactivo de ventas">
          <div className="dash-grid-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          {current.bars.map((bar, idx) => {
            const isSelected = selectedBar === idx;
            return (
              <button
                key={current.days[idx]}
                type="button"
                className={`chart-col ${isSelected ? 'chart-col-active' : ''}`}
                onMouseEnter={() => {
                  setUserInteracted(true);
                  setSelectedBar(idx);
                }}
                onClick={() => {
                  setUserInteracted(true);
                  setSelectedBar(idx);
                }}
                aria-label={`${current.days[idx]}: S/ ${bar.value}, ${bar.orders} ventas`}
              >
                <div className="chart-bar-track">
                  <motion.div
                    className="chart-bar-fill"
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.pct}%` }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.035,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  />
                </div>
                <span className="chart-day">{current.days[idx]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="dash-live-ticker">
        <Activity size={13} className="ticker-icon" />
        <AnimatePresence mode="wait">
          <motion.span
            key={feedIdx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
          >
            {LIVE_FEED_EVENTS[feedIdx]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

const QR_CASES = [
  {
    id: 'valid',
    label: 'Pase válido',
    code: 'Entrada Digital #0482',
    zone: 'Zona Corporativa · Puerta A',
    status: 'Acceso Validado',
    detail: 'Lectura en 0.3s · Registro guardado en tiempo real',
    isValid: true
  },
  {
    id: 'duplicate',
    label: 'Reintento duplicado',
    code: 'Entrada Digital #0482',
    zone: 'Registrada previamente · 20:14 h',
    status: 'Duplicado Bloqueado',
    detail: 'Alerta automática: este código QR ya fue utilizado en acceso',
    isValid: false
  }
];

const SEO_QUERIES = [
  {
    id: 'lima',
    label: 'Servicios Lima',
    query: 'servicios empresariales en lima',
    url: 'tuempresa.com.pe › soluciones',
    title: 'Tu Empresa · Soluciones Corporativas en Lima',
    desc: 'Atención inmediata, catálogo verificado en línea y cotización directa en el día.',
    sitelinks: ['Catálogo online', 'Cotizar hoy', 'Casos de éxito'],
    metric: '+310% visibilidad orgánica'
  },
  {
    id: 'software',
    label: 'Sistema Web',
    query: 'sistema de ventas e inventario web',
    url: 'tuempresa.com.pe › plataforma',
    title: 'Sistema Web a Medida · Control de Ventas y Stock',
    desc: 'Centraliza caja, pedidos y reportes en tiempo real desde cualquier dispositivo.',
    sitelinks: ['Solicitar demo', 'Planes empresa', 'Soporte'],
    metric: '99/100 rendimiento técnico'
  }
];

export function CorporateDemo() {
  const [mode, setMode] = useState('qr');
  const [qrCaseIdx, setQrCaseIdx] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [seoIdx, setSeoIdx] = useState(0);

  const activeQr = QR_CASES[qrCaseIdx];
  const activeSeo = SEO_QUERIES[seoIdx];

  const triggerScan = (nextIdx) => {
    setIsScanning(true);
    setTimeout(() => {
      setQrCaseIdx(nextIdx);
      setIsScanning(false);
    }, 360);
  };

  return (
    <div className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            <span className="demo-live-dot" aria-hidden="true" />
            <span>{mode === 'qr' ? 'Control de accesos QR' : 'Vista previa en Google'}</span>
          </span>
          <span className="demo-interactive-hint">
            {mode === 'qr' ? 'Simula una lectura' : 'Cambia la búsqueda'}
          </span>
        </div>

        <div className="demo-pill-switch" role="tablist" aria-label="Modo de vista previa">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'qr'}
            onClick={() => setMode('qr')}
            className={`demo-switch-btn ${mode === 'qr' ? 'demo-switch-active' : ''}`}
          >
            {mode === 'qr' && (
              <motion.span
                layoutId="corpModePill"
                className="demo-switch-pill-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="demo-switch-label">Validación QR</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'seo'}
            onClick={() => setMode('seo')}
            className={`demo-switch-btn ${mode === 'seo' ? 'demo-switch-active' : ''}`}
          >
            {mode === 'seo' && (
              <motion.span
                layoutId="corpModePill"
                className="demo-switch-pill-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="demo-switch-label">Google SEO</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'qr' ? (
          <motion.div
            key="qr-mode"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="corp-demo-body"
          >
            <div className={`qr-demo-stage ${isScanning ? 'qr-scanning' : ''}`}>
              <div className="qr-visual-box" aria-hidden="true">
                <span className="qr-corner qr-tl" />
                <span className="qr-corner qr-tr" />
                <span className="qr-corner qr-bl" />
                <span className="qr-corner qr-br" />
                <QrCode size={50} strokeWidth={1.5} />
                <span className="qr-scan-line" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeQr.id + (isScanning ? '-scan' : '')}
                  className="qr-demo-details"
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <span
                    className={`qr-status-pill ${
                      isScanning
                        ? 'qr-status-scanning'
                        : activeQr.isValid
                        ? 'qr-status-valid'
                        : 'qr-status-blocked'
                    }`}
                  >
                    {isScanning ? (
                      <>
                        <ScanLine size={13} /> Verificando código...
                      </>
                    ) : activeQr.isValid ? (
                      <>
                        <ShieldCheck size={14} /> {activeQr.status}
                      </>
                    ) : (
                      <>
                        <ShieldAlert size={14} /> {activeQr.status}
                      </>
                    )}
                  </span>

                  <strong>{activeQr.code}</strong>
                  <span className="qr-zone-meta">{activeQr.zone}</span>
                  <p>{activeQr.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="corp-controls-row">
              {QR_CASES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => triggerScan(idx)}
                  className={`corp-action-chip ${qrCaseIdx === idx ? 'corp-chip-active' : ''}`}
                >
                  <ScanLine size={13} strokeWidth={2} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="seo-mode"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="corp-demo-body"
          >
            <div className="seo-demo-stage">
              <div className="seo-search-bar">
                <Search size={14} className="seo-search-icon" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeSeo.id}
                    className="seo-query-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    {activeSeo.query}
                    <span className="seo-cursor" aria-hidden="true" />
                  </motion.span>
                </AnimatePresence>
                <span className="seo-rank-badge">#1 Orgánico</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSeo.id}
                  className="seo-result-preview"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="seo-result-top">
                    <span className="seo-url">{activeSeo.url}</span>
                    <span className="seo-metric-tag">
                      <TrendingUp size={12} /> {activeSeo.metric}
                    </span>
                  </div>
                  <strong>{activeSeo.title}</strong>
                  <p>{activeSeo.desc}</p>
                  <div className="seo-sitelinks">
                    {activeSeo.sitelinks.map((link) => (
                      <span key={link} className="seo-sitelink">
                        {link} <ArrowUpRight size={11} />
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="corp-controls-row">
              {SEO_QUERIES.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSeoIdx(idx)}
                  className={`corp-action-chip ${seoIdx === idx ? 'corp-chip-active' : ''}`}
                >
                  <Search size={12} strokeWidth={2} />
                  <span>{q.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
