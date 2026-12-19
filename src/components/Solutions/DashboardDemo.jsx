import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import NumberFlow from '@number-flow/react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';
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
    text: 'Stripe · Cobro aprobado Pedido #1049 · S/ 185.00'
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

  const chartData = current.days.map((day, idx) => ({
    dia: day,
    ventas: current.bars[idx].value,
    pedidos: current.bars[idx].orders
  }));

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

      <AnimatePresence mode="wait">
        <motion.div
          key={period}
          className="dash-kpi-grid"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.div>
      </AnimatePresence>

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

        <div style={{ width: '100%', height: 140 }} aria-label="Gráfico interactivo de ventas">
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={chartData} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}>
              <defs>
                <linearGradient id="dashAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.38} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="dia" tick={{ fontSize: 11, fill: '#7f90ac' }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ stroke: 'rgba(59, 130, 246, 0.35)', strokeWidth: 1 }}
                contentStyle={{
                  background: 'var(--bg-glass-strong)',
                  border: '1px solid var(--mirror-seam)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'var(--text-primary)'
                }}
              />
              <Area
                type="monotone"
                dataKey="ventas"
                stroke="#3b82f6"
                strokeWidth={2.2}
                fill="url(#dashAreaGrad)"
                isAnimationActive={!prefersReduced}
                animationDuration={550}
              />
            </AreaChart>
          </ResponsiveContainer>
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
