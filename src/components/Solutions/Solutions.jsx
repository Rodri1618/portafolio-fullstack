import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ArrowRight,
  Bot,
  TrendingUp,
  QrCode,
  ShoppingBag,
  Layers,
  Globe,
  ShieldCheck,
  Search
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Solutions.css';

const Solutions = () => {
  const [activeId, setActiveId] = useState('ecommerce');
  const [chatStep, setChatStep] = useState(0);
  const [dashPeriod, setDashPeriod] = useState('semana');
  const [qrMode, setQrMode] = useState('qr');

  const solutions = [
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

  const chatScenarios = [
    {
      label: 'Consultar stock',
      user: 'Hola, ¿tienen disponible Sauvage 10ml?',
      bot: 'Sí, tenemos 8 unidades en stock a S/ 55. ¿Deseas que genere tu pedido?',
      footer: 'Stock verificado en base de datos'
    },
    {
      label: 'Ver envío',
      user: '¿Hacen envíos hoy a Miraflores?',
      bot: '¡Claro! Pedidos confirmados antes de las 4:00 p.m. llegan hoy mismo (S/ 10).',
      footer: 'Cálculo automático de tarifa'
    },
    {
      label: 'Confirmar pedido',
      user: 'Listo, quiero 2 unidades por favor.',
      bot: 'Pedido #1048 registrado: 2× Sauvage 10ml + envío = S/ 120. Te envié el link de pago.',
      footer: 'Orden enviada a tu panel'
    }
  ];

  const dashData = {
    hoy: {
      sales: 'S/ 4,280',
      growth: '+18% vs ayer',
      orders: '34 ventas',
      bars: [38, 52, 46, 68, 60, 82, 92],
      days: ['9h', '11h', '13h', '15h', '17h', '19h', '21h']
    },
    semana: {
      sales: 'S/ 26,450',
      growth: '+24% vs sem. ant.',
      orders: '198 ventas',
      bars: [48, 62, 55, 74, 70, 88, 96],
      days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
    }
  };

  const active = solutions.find((item) => item.id === activeId) || solutions[0];

  const renderInteractiveStage = () => {
    if (active.id === 'ecommerce') {
      const scenario = chatScenarios[chatStep];
      return (
        <div className="visual-demo">
          <div className="demo-header-row">
            <span className="demo-live-label">
              <span className="demo-live-dot" /> Simulación interactiva WhatsApp
            </span>
            <div className="demo-pill-switch">
              {chatScenarios.map((sc, idx) => (
                <button
                  key={sc.label}
                  type="button"
                  onClick={() => setChatStep(idx)}
                  className={`demo-switch-btn ${chatStep === idx ? 'demo-switch-active' : ''}`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="chat-sim-area">
            <div className="chat-bubble chat-user">{scenario.user}</div>
            <div className="chat-bubble chat-bot">
              <div className="chat-bot-label">
                <Bot size={14} />
                <span>Asistente Virtual · Respuesta en 1.2s</span>
              </div>
              <p>{scenario.bot}</p>
            </div>
            <div className="chat-footer-status">
              <Check size={14} />
              <span>{scenario.footer}</span>
            </div>
          </div>
        </div>
      );
    }

    if (active.id === 'sistemas') {
      const current = dashData[dashPeriod];
      return (
        <div className="visual-demo">
          <div className="demo-header-row">
            <span className="demo-live-label">
              <span className="demo-live-dot" /> Panel en tiempo real
            </span>
            <div className="demo-pill-switch">
              <button
                type="button"
                onClick={() => setDashPeriod('hoy')}
                className={`demo-switch-btn ${dashPeriod === 'hoy' ? 'demo-switch-active' : ''}`}
              >
                Hoy
              </button>
              <button
                type="button"
                onClick={() => setDashPeriod('semana')}
                className={`demo-switch-btn ${dashPeriod === 'semana' ? 'demo-switch-active' : ''}`}
              >
                Esta semana
              </button>
            </div>
          </div>

          <div className="dash-summary-strip">
            <div>
              <span className="dash-metric-label">Ingresos registrados</span>
              <strong className="dash-metric-value">{current.sales}</strong>
            </div>
            <div className="dash-metric-right">
              <span className="dash-growth"><TrendingUp size={13} /> {current.growth}</span>
              <span className="dash-orders">{current.orders}</span>
            </div>
          </div>

          {/* Clean Visual Bar Chart */}
          <div className="dash-chart" aria-label="Gráfico de ventas">
            {current.bars.map((height, idx) => (
              <div key={current.days[idx]} className="chart-col">
                <div className="chart-bar-track">
                  <div className="chart-bar-fill" style={{ height: `${height}%` }} />
                </div>
                <span className="chart-day">{current.days[idx]}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="visual-demo">
        <div className="demo-header-row">
          <span className="demo-live-label">
            <span className="demo-live-dot" /> Vista previa
          </span>
          <div className="demo-pill-switch">
            <button
              type="button"
              onClick={() => setQrMode('qr')}
              className={`demo-switch-btn ${qrMode === 'qr' ? 'demo-switch-active' : ''}`}
            >
              Validación QR
            </button>
            <button
              type="button"
              onClick={() => setQrMode('seo')}
              className={`demo-switch-btn ${qrMode === 'seo' ? 'demo-switch-active' : ''}`}
            >
              Posicionamiento Google
            </button>
          </div>
        </div>

        {qrMode === 'qr' ? (
          <div className="qr-demo-stage">
            <div className="qr-visual-box" aria-hidden="true">
              <QrCode size={58} strokeWidth={1.5} />
              <span className="qr-scan-line" />
            </div>
            <div className="qr-demo-details">
              <span className="qr-valid-pill"><ShieldCheck size={14} /> Acceso Validado</span>
              <strong>Entrada Digital #0482</strong>
              <p>Lectura desde celular en 0.3s · Bloqueo automático de duplicados</p>
            </div>
          </div>
        ) : (
          <div className="seo-demo-stage">
            <div className="seo-search-bar">
              <Search size={14} />
              <span>servicios empresariales en lima</span>
            </div>
            <div className="seo-result-preview">
              <span className="seo-url">tuempresa.com.pe › soluciones</span>
              <strong>Tu Empresa · Soluciones Profesionales en Lima</strong>
              <p>Atención rápida, catálogo verificado y cotización directa en el día.</p>
            </div>
          </div>
        )}
      </div>
    );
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
          {solutions.map((item) => {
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
                {item.icon}
                <span>{item.tabLabel}</span>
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
            transition={{ duration: 0.2 }}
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
