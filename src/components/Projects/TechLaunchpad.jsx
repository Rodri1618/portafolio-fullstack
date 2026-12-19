import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import * as Switch from '@radix-ui/react-switch';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import {
  Stethoscope,
  Building2,
  UtensilsCrossed,
  Truck,
  Lock,
  ArrowUpRight,
  CheckCircle2,
  QrCode,
  CalendarPlus,
  Calculator,
  Clock,
  Navigation,
  ShieldCheck,
  ClipboardCheck,
  Info,
  Store,
  Wallet
} from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiSupabase,
  SiVercel,
  SiWhatsapp,
  SiTailwindcss,
  SiDocker,
  SiVite,
  SiGraphql,
  SiCloudflare,
  SiGooglecloud
} from 'react-icons/si';
import EmprendedoresSimulator from './EmprendedoresSimulator';
import { useEmprendedoresPos } from './useEmprendedoresPos';
import { useClinicasAgenda } from './useClinicasAgenda';
import { useInmobiliariaSim } from './useInmobiliariaSim';
import { useRestauranteSim } from './useRestauranteSim';
import { useLogisticaSim } from './useLogisticaSim';
import './TechLaunchpad.css';

const BTN_PRESETS = [
  { id: 'capsula', label: 'Cápsula' },
  { id: 'cristal', label: 'Cristal' },
  { id: 'sobrio', label: 'Sobrio' }
];

const ClinicasSimulator = lazy(() => import('./ClinicasSimulator'));
const InmobiliariaSimulator = lazy(() => import('./InmobiliariaSimulator'));
const RestaurantesSimulator = lazy(() => import('./RestaurantesSimulator'));
const LogisticaSimulator = lazy(() => import('./LogisticaSimulator'));

const INDUSTRIES = [
  {
    id: 'emprendedores',
    label: 'Emprendedores',
    icon: Store,
    categoryFilter: 'ecommerce',
    url: 'mitienda.pe/catalogo',
    photo: '/solutions/entrepreneur-store.webp',
    photoAlt: 'Tienda moderna de emprendimiento en Lima',
    photoBadge: 'Tienda WhatsApp · Lima y Provincia',
    modules: [
      { label: '1. Tienda', icon: Store },
      { label: '2. Pago Yape', icon: QrCode },
      { label: '3. Pedidos', icon: Wallet }
    ]
  },
  {
    id: 'clinicas',
    label: 'Clínicas',
    icon: Stethoscope,
    categoryFilter: 'saas',
    url: 'clinica.pe/reservas',
    photo: '/solutions/clinic-doctor.webp',
    photoAlt: 'Médico especialista en consultorio',
    photoBadge: 'Clínica · Presencial y Teleconsulta',
    modules: [
      { label: '1. Médicos', icon: Stethoscope },
      { label: '2. Horario', icon: CalendarPlus },
      { label: '3. Pase QR', icon: QrCode }
    ]
  },
  {
    id: 'inmobiliaria',
    label: 'Inmobiliaria',
    icon: Building2,
    categoryFilter: 'all',
    url: 'edificio-prado.pe/dptos',
    photo: '/solutions/real-estate-apt.webp',
    photoAlt: 'Interior moderno de departamento en Miraflores',
    photoBadge: 'Edificio Prado · Miraflores',
    modules: [
      { label: '1. Dptos', icon: Building2 },
      { label: '2. Cuotas', icon: Calculator },
      { label: '3. Visita QR', icon: QrCode }
    ]
  },
  {
    id: 'restaurantes',
    label: 'Restaurantes',
    icon: UtensilsCrossed,
    categoryFilter: 'ecommerce',
    url: 'carta.pe/mesa-04',
    photo: '/solutions/restaurant-dish.webp',
    photoAlt: 'Plato gourmet en restaurante',
    photoBadge: 'Carta QR · Cocina en vivo',
    modules: [
      { label: '1. Carta QR', icon: UtensilsCrossed },
      { label: '2. Cocina', icon: Clock },
      { label: '3. Cuenta', icon: QrCode }
    ]
  },
  {
    id: 'logistica',
    label: 'Logística',
    icon: Truck,
    categoryFilter: 'qr',
    url: 'envios.pe/seguimiento',
    photo: '/solutions/logistics-van.webp',
    photoAlt: 'Unidad logística y repartidor',
    photoBadge: 'Flota Lima · GPS y Firma POD',
    modules: [
      { label: '1. Flota', icon: ClipboardCheck },
      { label: '2. Mapa GPS', icon: Navigation },
      { label: '3. Firma POD', icon: ShieldCheck }
    ]
  }
];

const MARQUEE_STACK = [
  { name: 'React 19', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'WhatsApp API', icon: SiWhatsapp },
  { name: 'GraphQL', icon: SiGraphql },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Vite', icon: SiVite },
  { name: 'Vercel Cloud', icon: SiVercel },
  { name: 'Cloudflare', icon: SiCloudflare },
  { name: 'Docker', icon: SiDocker },
  { name: 'Google Cloud', icon: SiGooglecloud }
];

const TechLaunchpad = ({ onSelectCategory }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.22 });
  const prefersReduced = useReducedMotion();

  const [industryId, setIndustryId] = useState('emprendedores');
  const [screen, setScreen] = useState(0);
  const [autoGuide, setAutoGuide] = useState(true);
  const [btnPreset, setBtnPreset] = useState('capsula');
  const [notice, setNotice] = useState(null);
  const noticeTimerRef = useRef(null);

  const showNotice = (text, tone = 'success') => {
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    setNotice((prev) => ({ id: (prev?.id || 0) + 1, text, tone }));
    noticeTimerRef.current = setTimeout(() => {
      setNotice(null);
    }, 3400);
  };

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // 1. Clínicas (Especialistas + DayPicker + Pase QR)
  const clinicasAgenda = useClinicasAgenda();

  // 2. Inmobiliaria (Dptos con foto + Radix Slider + Recharts Donut + Visita QR)
  const inmobiliariaSim = useInmobiliariaSim();

  // 3. Restaurantes (Carta QR + Comanda Cocina KDS + Dividir Cuenta)
  const restauranteSim = useRestauranteSim();

  // 4. Logística (Flota + Mapa GPS Leaflet + Firma POD)
  const logisticaSim = useLogisticaSim();

  // 5. Emprendedores (POS + Yape QR + TanStack Ventas + Recharts Caja)
  const emprendedoresPos = useEmprendedoresPos();

  const active = INDUSTRIES.find((i) => i.id === industryId) || INDUSTRIES[0];

  useEffect(() => {
    if (!autoGuide || !isInView || prefersReduced) return;
    const timer = setInterval(() => {
      setScreen((prev) => (prev + 1) % 3);
    }, 6400);
    return () => clearInterval(timer);
  }, [autoGuide, isInView, prefersReduced, industryId]);

  const stopGuide = () => setAutoGuide(false);

  const handleSelectIndustry = (id) => {
    setIndustryId(id);
    setScreen(0);
  };

  const handleSwitchModule = (idx) => {
    stopGuide();
    setScreen(idx);
  };

  const handleJumpToProjects = () => {
    if (onSelectCategory) onSelectCategory(active.categoryFilter);
    const anchor = document.getElementById('projects-gallery-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSidebarSummary = () => {
    if (industryId === 'emprendedores') {
      return emprendedoresPos.sidebarSummary;
    }
    if (industryId === 'clinicas') {
      return clinicasAgenda.sidebarSummary;
    }
    if (industryId === 'inmobiliaria') {
      return inmobiliariaSim.sidebarSummary;
    }
    if (industryId === 'restaurantes') {
      return restauranteSim.sidebarSummary;
    }
    return logisticaSim.sidebarSummary;
  };

  const renderWorkspace = () => {
    // ================= 0. EMPRENDEDORES =================
    if (industryId === 'emprendedores') {
      return (
        <EmprendedoresSimulator
          pos={emprendedoresPos}
          screen={screen}
          onSwitchModule={handleSwitchModule}
          stopGuide={stopGuide}
          showNotice={showNotice}
        />
      );
    }

    // ================= 1. CLÍNICAS =================
    if (industryId === 'clinicas') {
      return (
        <Suspense fallback={<div style={{ minHeight: '280px' }} aria-hidden="true" />}>
          <ClinicasSimulator
            agenda={clinicasAgenda}
            screen={screen}
            onSwitchModule={handleSwitchModule}
            stopGuide={stopGuide}
            showNotice={showNotice}
          />
        </Suspense>
      );
    }

    // ================= 2. INMOBILIARIA =================
    if (industryId === 'inmobiliaria') {
      return (
        <Suspense fallback={<div style={{ minHeight: '280px' }} aria-hidden="true" />}>
          <InmobiliariaSimulator
            sim={inmobiliariaSim}
            screen={screen}
            onSwitchModule={handleSwitchModule}
            stopGuide={stopGuide}
            showNotice={showNotice}
          />
        </Suspense>
      );
    }

    // ================= 3. RESTAURANTES =================
    if (industryId === 'restaurantes') {
      return (
        <Suspense fallback={<div style={{ minHeight: '280px' }} aria-hidden="true" />}>
          <RestaurantesSimulator
            sim={restauranteSim}
            screen={screen}
            onSwitchModule={handleSwitchModule}
            stopGuide={stopGuide}
            showNotice={showNotice}
          />
        </Suspense>
      );
    }

    // ================= 4. LOGÍSTICA =================
    return (
      <Suspense fallback={<div style={{ minHeight: '280px' }} aria-hidden="true" />}>
        <LogisticaSimulator
          sim={logisticaSim}
          screen={screen}
          onSwitchModule={handleSwitchModule}
          stopGuide={stopGuide}
          showNotice={showNotice}
        />
      </Suspense>
    );
  };

  return (
    <AppleSection id="demos" className="section section-demos demos-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.14} amount={0.28}>
          <AppleItem as="span" className="section-index">03 · Demos en vivo</AppleItem>
          <AppleItem as="h2" className="section-heading">Simulador por rubro</AppleItem>
        </AppleSequence>

        <motion.div
          ref={containerRef}
          className="tech-launchpad"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.82, ease: APPLE_EASE }}
        >
          <div className="launchpad-top-bar">
            <div className="launchpad-tabs" role="tablist" aria-label="Ejemplos por rubro">
              {INDUSTRIES.map((item) => {
                const Icon = item.icon;
                const isSelected = item.id === industryId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectIndustry(item.id)}
                    className={`launchpad-tab ${isSelected ? 'launchpad-tab-active' : ''}`}
                  >
                    {isSelected && (
                      <motion.span
                        className="launchpad-tab-line"
                        initial={{ opacity: 0, scaleX: 0.35 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.26, ease: APPLE_EASE }}
                        style={{ originX: 0.5 }}
                      />
                    )}
                    <Icon size={15} aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={handleJumpToProjects} className="launchpad-filter-link">
              <span>Ver casos similares</span>
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Workbench Abierto sin Marco de Tarjeta */}
          <div className="mini-browser-frame" data-btn-fx={btnPreset}>
            <div className="mini-browser-bar">
              <div className="browser-url-pill">
                <Lock size={11} className="url-lock-icon" aria-hidden="true" />
                <span>{active.url}</span>
              </div>

              <div className="btn-fx-bar" role="group" aria-label="Acabado de botones">
                <span className="btn-fx-caption">Acabado:</span>
                <div className="btn-fx-tabs">
                  {BTN_PRESETS.map((preset) => {
                    const isOn = btnPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={isOn}
                        onClick={() => {
                          setBtnPreset(preset.id);
                          showNotice(`Acabado ${preset.label}`, 'info');
                        }}
                        className={`btn-fx-tab ${isOn ? 'btn-fx-active' : ''}`}
                      >
                        {isOn && (
                          <motion.span
                            layoutId="activeBtnFxLine"
                            className="btn-fx-line"
                            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                          />
                        )}
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="radix-switch-label">
                <span>{autoGuide ? 'Guiado' : 'Libre'}</span>
                <Switch.Root
                  className="radix-switch"
                  checked={autoGuide}
                  onCheckedChange={setAutoGuide}
                  aria-label="Alternar recorrido automático guiado"
                >
                  <Switch.Thumb className="radix-switch-thumb" />
                </Switch.Root>
              </label>
            </div>

        <div className="browser-test-progress" aria-hidden="true">
          <motion.span
            animate={{ width: `${((screen + 1) / 3) * 100}%` }}
            transition={{ duration: 0.68, ease: APPLE_EASE }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="mini-system-shell"
            initial={{ opacity: 0, y: 10, scale: 0.992 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.992 }}
            transition={{ duration: 0.46, ease: APPLE_EASE }}
          >
            {/* Columna izquierda: Foto limpia + Pasos 1-2-3 */}
            <aside className="sys-sidebar">
              <motion.div
                className="sys-photo-box"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.62, ease: APPLE_EASE }}
              >
                <img
                  src={active.photo}
                  alt={active.photoAlt}
                  className="sys-real-photo"
                  width="640"
                  height="427"
                  loading="lazy"
                  decoding="async"
                />
                <span className="sys-photo-badge">{active.photoBadge}</span>
              </motion.div>

              <nav className="sys-nav" aria-label="Pantallas del sistema">
                {active.modules.map((mod, idx) => {
                  const ModIcon = mod.icon;
                  const isCurrent = screen === idx;
                  return (
                    <button
                      key={mod.label}
                      type="button"
                      onClick={() => handleSwitchModule(idx)}
                      className={`sys-nav-btn ${isCurrent ? 'sys-nav-active' : ''}`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId={`activeSysNav-${active.id}`}
                          className="sys-nav-indicator"
                          transition={{ duration: 0.28, ease: APPLE_EASE }}
                        />
                      )}
                      <ModIcon size={14} aria-hidden="true" />
                      <span>{mod.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="sys-sidebar-metric">
                <span className="status-live-dot" aria-hidden="true" />
                <span>{renderSidebarSummary()}</span>
              </div>
            </aside>

            {/* Columna derecha: Espacio de trabajo */}
            <div className="sys-workspace">
              <AnimatePresence>
                {notice && (
                  <motion.div
                    key={notice.id}
                    className={`sys-inline-toast ${notice.tone === 'info' ? 'sys-toast-info' : ''}`}
                    role="status"
                    aria-live="polite"
                    onClick={() => setNotice(null)}
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.34, ease: APPLE_EASE }}
                  >
                    {notice.tone === 'info' ? (
                      <Info size={14} className="sys-toast-icon" />
                    ) : (
                      <CheckCircle2 size={14} className="sys-toast-icon" />
                    )}
                    <span>{notice.text}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.id}-${screen}`}
                  initial={{ opacity: 0, y: 16, scale: 0.988 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.48, ease: APPLE_EASE }}
                  className="sys-workspace-inner"
                >
                  {renderWorkspace()}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="launchpad-quote-row">
        <a
          href={`https://wa.me/51984207998?text=${encodeURIComponent(
            `Hola Rodrigo, probé el simulador de ${active.label} y me gustaría cotizar una versión similar para mi negocio.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="launchpad-quote-link"
        >
          <span>Cotizar versión para {active.label.toLowerCase()}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Marquee de herramientas */}
      <div className="stack-marquee-viewport" aria-label="Herramientas utilizadas">
        <div className="stack-marquee-track">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => {
            const StackIcon = item.icon;
            return (
              <div key={`${item.name}-${idx}`} className="stack-marquee-item">
                <StackIcon size={15} className="stack-marquee-icon" aria-hidden="true" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
        </motion.div>
      </div>
    </AppleSection>
  );
};

export default TechLaunchpad;
