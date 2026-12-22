import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import NumberFlow from '@number-flow/react';
import { TrendingUp, Clock } from 'lucide-react';
import { SiStripe, SiSupabase, SiPostgresql } from 'react-icons/si';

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
  {
    id: 'stripe',
    icon: SiStripe,
    color: '#635bff',
    text: 'Pasarela Web · Cobro aprobado Pedido #1049 · S/ 185.00'
  },
  {
    id: 'supabase',
    icon: SiSupabase,
    color: '#3ecf8e',
    text: 'Supabase Cloud · Stock descontado en 2 sedes (-2 uds.)'
  },
  {
    id: 'postgres',
    icon: SiPostgresql,
    color: '#3b82f6',
    text: 'PostgreSQL · Boleta electrónica SUNAT B001-4821'
  }
];

function buildSmoothPaths(bars, width, height, padX, padTop, padBottom) {
  const usableW = width - padX * 2;
  const usableH = height - padTop - padBottom;
  const pts = bars.map((bar, idx) => {
    const x = padX + (usableW * idx) / Math.max(1, bars.length - 1);
    const y = padTop + usableH * (1 - bar.pct / 100);
    return { x, y };
  });

  if (pts.length === 0) return { linePath: '', areaPath: '', pts };

  let linePath = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const curr = pts[i];
    const next = pts[i + 1];
    const cpx = ((curr.x + next.x) / 2).toFixed(1);
    linePath += ` C ${cpx} ${curr.y.toFixed(1)}, ${cpx} ${next.y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }

  const baseY = (height - padBottom).toFixed(1);
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`;

  return { linePath, areaPath, pts };
}

export default function DashboardDemo() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const [period, setPeriod] = useState('semana');
  const [selectedBar, setSelectedBar] = useState(6);
  const [feedIdx, setFeedIdx] = useState(0);

  const current = DASHBOARD_DATA[period];
  const activeFeed = LIVE_FEED_EVENTS[feedIdx];
  const FeedIcon = activeFeed.icon;

  useEffect(() => {
    if (!isInView || prefersReduced) return;
    const interval = setInterval(() => {
      setFeedIdx((prev) => (prev + 1) % LIVE_FEED_EVENTS.length);
    }, 3400);
    return () => clearInterval(interval);
  }, [isInView, prefersReduced]);

  const activePoint = current.bars[selectedBar] || current.bars[0];
  const activeLabel = current.days[selectedBar] || current.days[0];
  const { linePath, areaPath, pts } = buildSmoothPaths(current.bars, 360, 114, 14, 12, 8);
  const activeCoord = pts[selectedBar] || pts[0];

  return (
    <div ref={containerRef} className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            <span className="demo-live-dot" aria-hidden="true" />
            <span>Panel Cloud · Caja y Facturación</span>
          </span>
          <span className="demo-interactive-hint">Pasa el cursor por el gráfico</span>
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
          <strong className="dash-metric-value">
            <NumberFlow value={current.salesNum} prefix="S/ " format={{ useGrouping: true }} />
          </strong>
        </div>

        <div className="dash-kpi-secondary">
          <div className="dash-mini-stat">
            <span className="dash-growth">
              <TrendingUp size={13} /> {current.growth}
            </span>
            <span className="dash-orders">
              {current.orders} · Ticket <NumberFlow value={current.avgTicketNum} prefix="S/ " />
            </span>
          </div>
        </div>
      </div>

      <div className="dash-chart-card">
        <div className="dash-inspect-bar">
          <span className="dash-inspect-period">
            <Clock size={12} /> Pico {activeLabel}
          </span>
          <div className="dash-inspect-metrics">
            <strong>S/ {activePoint.value.toLocaleString('en-US')}</strong>
            <span>{activePoint.orders} ventas</span>
          </div>
        </div>

        <div className="dash-svg-wrap" aria-label="Gráfico interactivo de ventas">
          <svg
            viewBox="0 0 360 114"
            className="dash-svg-chart"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            <path d={areaPath} fill="url(#dashAreaGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {activeCoord && (
              <line
                x1={activeCoord.x}
                y1={10}
                x2={activeCoord.x}
                y2={106}
                stroke="rgba(59, 130, 246, 0.35)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            )}

            {pts.map((pt, idx) => {
              const isSelected = idx === selectedBar;
              return (
                <g key={current.days[idx]}>
                  {isSelected && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="7"
                      fill="rgba(59, 130, 246, 0.18)"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? '3.8' : '2.4'}
                    fill={isSelected ? '#3b82f6' : 'var(--bg-elevated)'}
                    stroke="#3b82f6"
                    strokeWidth="1.8"
                  />
                </g>
              );
            })}
          </svg>

          <div className="dash-svg-hitlayer" role="tablist" aria-label="Puntos del gráfico">
            {current.days.map((day, idx) => {
              const isSelected = idx === selectedBar;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${day}: S/ ${current.bars[idx].value}`}
                  onMouseEnter={() => setSelectedBar(idx)}
                  onClick={() => setSelectedBar(idx)}
                  className={`dash-day-hit ${isSelected ? 'dash-day-active' : ''}`}
                >
                  <span>{day}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="dash-live-ticker dash-ticker-btn"
        onClick={() => setFeedIdx((prev) => (prev + 1) % LIVE_FEED_EVENTS.length)}
        title="Ver siguiente evento en la nube"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={activeFeed.id}
            className="dash-feed-entry"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
          >
            <FeedIcon size={13} style={{ color: activeFeed.color }} aria-hidden="true" />
            <span>{activeFeed.text}</span>
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
