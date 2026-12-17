import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { DayPicker } from 'react-day-picker';
import { es as rdpEs } from 'react-day-picker/locale';
import { format } from 'date-fns';
import { es as dateFnsEs } from 'date-fns/locale';
import { QRCodeSVG } from 'qrcode.react';
import NumberFlow from '@number-flow/react';
import * as Slider from '@radix-ui/react-slider';
import * as Switch from '@radix-ui/react-switch';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from 'recharts';
import 'react-day-picker/style.css';
import {
  Stethoscope,
  Building2,
  UtensilsCrossed,
  Truck,
  Lock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Minus,
  Plus,
  QrCode,
  Calendar,
  CalendarPlus,
  LayoutGrid,
  Calculator,
  Users,
  Navigation,
  ShieldCheck,
  Receipt,
  ClipboardCheck,
  Send,
  Search,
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
import SignaturePadField from './SignaturePadField';
import LimaGeoMap from '../Solutions/LimaGeoMap';
import './TechLaunchpad.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const INDUSTRIES = [
  {
    id: 'emprendedores',
    label: 'Emprendedores',
    icon: Store,
    categoryFilter: 'ecommerce',
    url: 'Demo · Tienda y Yape',
    photo: '/solutions/entrepreneur-store.webp',
    photoAlt: 'Tienda moderna de emprendimiento en Lima',
    photoBadge: 'Tienda Física + Web · Yape / Plin',
    modules: [
      { label: '1. Catálogo', icon: Store },
      { label: '2. Pago Yape', icon: QrCode },
      { label: '3. Caja día', icon: Wallet }
    ]
  },
  {
    id: 'clinicas',
    label: 'Clínicas',
    icon: Stethoscope,
    categoryFilter: 'saas',
    url: 'Demo · Citas Médicas',
    photo: '/solutions/clinic-doctor.webp',
    photoAlt: 'Médico especialista en consultorio',
    photoBadge: 'Consultorio · Sede Miraflores',
    modules: [
      { label: '1. Citas', icon: Calendar },
      { label: '2. Agendar', icon: CalendarPlus },
      { label: '3. Pase QR', icon: QrCode }
    ]
  },
  {
    id: 'inmobiliaria',
    label: 'Inmobiliaria',
    icon: Building2,
    categoryFilter: 'all',
    url: 'Demo · Inmobiliaria',
    photo: '/solutions/real-estate-apt.webp',
    photoAlt: 'Interior moderno de departamento en Miraflores',
    photoBadge: 'Edificio Prado · Miraflores',
    modules: [
      { label: '1. Dptos', icon: Building2 },
      { label: '2. Cuotas', icon: Calculator },
      { label: '3. Clientes', icon: Users }
    ]
  },
  {
    id: 'restaurantes',
    label: 'Restaurantes',
    icon: UtensilsCrossed,
    categoryFilter: 'ecommerce',
    url: 'Demo · Restaurante',
    photo: '/solutions/restaurant-dish.webp',
    photoAlt: 'Plato gourmet en restaurante',
    photoBadge: 'Salón Principal · Caja y Cocina',
    modules: [
      { label: '1. Mesas', icon: LayoutGrid },
      { label: '2. Pedido', icon: Receipt },
      { label: '3. Pago QR', icon: QrCode }
    ]
  },
  {
    id: 'logistica',
    label: 'Logística',
    icon: Truck,
    categoryFilter: 'qr',
    url: 'Demo · Repartos GPS',
    photo: '/solutions/logistics-van.webp',
    photoAlt: 'Unidad logística y repartidor',
    photoBadge: 'Repartos · Lima Sur',
    modules: [
      { label: '1. Envíos', icon: ClipboardCheck },
      { label: '2. Ruta', icon: Navigation },
      { label: '3. Firma', icon: ShieldCheck }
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

const INITIAL_APPOINTMENTS = [
  { id: 'c1', time: '09:00', patient: 'Lucía Paredes', area: 'Odontología', status: 'En consulta' },
  { id: 'c2', time: '10:30', patient: 'Marco Talledo', area: 'Medicina General', status: 'Por llegar' },
  { id: 'c3', time: '12:00', patient: 'Rosa Valdivia', area: 'Pediatría', status: 'Atendido' }
];
const CLINIC_STATUS_CYCLE = ['Por llegar', 'En consulta', 'Atendido'];

const INITIAL_UNITS = [
  { id: '402', label: 'Dpto 402', spec: '3 dorm · 118 m²', price: 195000, status: 'Disponible' },
  { id: '501', label: 'Dpto 501', spec: '2 dorm · 94 m²', price: 158000, status: 'Disponible' },
  { id: '604', label: 'Dpto 604', spec: '3 dorm · 132 m²', price: 220000, status: 'Reservado' }
];
const INITIAL_LEADS = [
  { id: 'l1', name: 'Ana Salazar', unit: '402', stage: 'Visita hoy' },
  { id: 'l2', name: 'Miguel Vega', unit: '501', stage: 'Evaluación OK' },
  { id: 'l3', name: 'Carla Ríos', unit: '604', stage: 'Reservado' }
];
const LEAD_STAGE_CYCLE = ['Por contactar', 'Visita hoy', 'Evaluación OK', 'Reservado'];

const INITIAL_TABLES = [
  { id: 1, label: 'Mesa 01', status: 'Libre' },
  { id: 2, label: 'Mesa 02', status: 'Ocupada' },
  { id: 3, label: 'Mesa 03', status: 'Por cobrar' },
  { id: 4, label: 'Mesa 04', status: 'Activa' }
];
const HOURLY_SALES = [
  { hora: '12h', ventas: 420 },
  { hora: '13h', ventas: 860 },
  { hora: '14h', ventas: 1120 },
  { hora: '15h', ventas: 790 },
  { hora: '16h', ventas: 540 }
];
const MENU_ITEMS = [
  { id: 'ceviche', name: 'Ceviche Clásico', price: 48 },
  { id: 'lomo', name: 'Lomo Saltado', price: 54 },
  { id: 'chicha', name: 'Jarra de Chicha', price: 18 }
];

const INITIAL_SHIPMENTS = [
  { id: '8821', route: 'Ate → Surco', pkgs: 18, van: 'Camioneta 1', status: 'En camino', progress: 65, eta: 12 },
  { id: '8824', route: 'Callao → Miraflores', pkgs: 9, van: 'Camioneta 2', status: 'En camino', progress: 40, eta: 22 },
  { id: '8829', route: 'Lince → San Isidro', pkgs: 14, van: 'Camioneta 1', status: 'Entregado', progress: 100, eta: 0 }
];

const INITIAL_STORE_PRODUCTS = [
  { id: 'polera', name: 'Polera Oversize', detail: 'Talla M · Beige', price: 79, stock: 12 },
  { id: 'zapatilla', name: 'Zapatillas Urbanas', detail: 'Talla 41 · Blancas', price: 149, stock: 6 },
  { id: 'cartera', name: 'Cartera Eco-Cuero', detail: 'Color Negro', price: 119, stock: 9 }
];

const BASE_CASH_BY_METHOD = [
  { metodo: 'Yape', monto: 340 },
  { metodo: 'Plin', monto: 185 },
  { metodo: 'Efectivo', monto: 160 },
  { metodo: 'Tarjeta', monto: 120 }
];

const STATUS_TONE = {
  'Por llegar': 'tone-amber',
  'En consulta': 'tone-blue',
  Atendido: 'tone-green',
  Disponible: 'tone-green',
  Reservado: 'tone-amber',
  'Por contactar': 'tone-muted',
  'Visita hoy': 'tone-blue',
  'Evaluación OK': 'tone-green',
  Libre: 'tone-green',
  Ocupada: 'tone-amber',
  'Por cobrar': 'tone-blue',
  Activa: 'tone-blue',
  'En camino': 'tone-blue',
  Entregado: 'tone-green'
};

const TechLaunchpad = ({ onSelectCategory }) => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.22 });
  const prefersReduced = useReducedMotion();
  const [listAnimRef] = useAutoAnimate({ duration: 220 });

  const [industryId, setIndustryId] = useState('emprendedores');
  const [screen, setScreen] = useState(0);
  const [autoGuide, setAutoGuide] = useState(true);
  const [notice, setNotice] = useState(null);
  const noticeTimerRef = useRef(null);

  const showNotice = (text, tone = 'success') => {
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    setNotice((prev) => ({ id: (prev?.id || 0) + 1, text, tone }));
    noticeTimerRef.current = setTimeout(() => {
      setNotice(null);
    }, 2600);
  };

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // 1. Clínicas (Search + DayPicker + QRCodeSVG + NumberFlow)
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [patientQuery, setPatientQuery] = useState('');
  const [selectedApptId, setSelectedApptId] = useState('c1');
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 11, 18));
  const [selectedTime, setSelectedTime] = useState('09:30');
  const [coverage, setCoverage] = useState('eps');
  const [waReminder, setWaReminder] = useState(true);
  const [waSent, setWaSent] = useState(false);

  // 2. Inmobiliaria (Radix Slider + Recharts PieChart + NumberFlow)
  const [units, setUnits] = useState(INITIAL_UNITS);
  const [unitFilter, setUnitFilter] = useState('all');
  const [selectedUnitId, setSelectedUnitId] = useState('402');
  const [currency, setCurrency] = useState('USD');
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(20);
  const [leads, setLeads] = useState(INITIAL_LEADS);

  // 3. Restaurantes (Recharts BarChart + Radix Slider split bill + QRCodeSVG + NumberFlow)
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [activeTable, setActiveTable] = useState(4);
  const [orderMap, setOrderMap] = useState({ ceviche: 2, lomo: 1, chicha: 1 });
  const [splitPeople, setSplitPeople] = useState(2);
  const [kitchenStatus, setKitchenStatus] = useState('En cocina');

  // 4. Logística (Recharts AreaChart + SignaturePad + NumberFlow)
  const [shipments, setShipments] = useState(INITIAL_SHIPMENTS);
  const [selectedShipId, setSelectedShipId] = useState('8821');
  const [hasSignature, setHasSignature] = useState(false);

  // 5. Emprendedores (Buscador + Stock vivo + Yape QR + Caja Recharts)
  const [storeQuery, setStoreQuery] = useState('');
  const [storeCart, setStoreCart] = useState({ polera: 1, zapatilla: 1, cartera: 0 });
  const [yapeVerified, setYapeVerified] = useState(false);
  const [confirmedYapeSales, setConfirmedYapeSales] = useState(0);

  const active = INDUSTRIES.find((i) => i.id === industryId) || INDUSTRIES[0];

  useEffect(() => {
    if (!autoGuide || !isInView || prefersReduced) return;
    const timer = setInterval(() => {
      setScreen((prev) => (prev + 1) % 3);
    }, 4400);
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

  // Helpers Clínicas
  const activeAppt = appointments.find((a) => a.id === selectedApptId) || appointments[0];
  const copay = coverage === 'eps' ? 25 : 90;
  const formattedDate = selectedDate
    ? format(selectedDate, "d 'de' MMM", { locale: dateFnsEs })
    : '18 dic';

  const cycleApptStatus = (id) => {
    stopGuide();
    let nextLabel = '';
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        nextLabel = CLINIC_STATUS_CYCLE[(CLINIC_STATUS_CYCLE.indexOf(a.status) + 1) % CLINIC_STATUS_CYCLE.length];
        return { ...a, status: nextLabel };
      })
    );
    if (nextLabel) showNotice(`Estado actualizado: ${nextLabel}`);
  };

  const confirmClinicBooking = () => {
    stopGuide();
    showNotice(`Cita confirmada para ${activeAppt.patient} (${formattedDate} · ${selectedTime})`);
    setScreen(2);
  };

  // Helpers Inmobiliaria
  const activeUnit = units.find((u) => u.id === selectedUnitId) || units[0];
  const toggleUnitStatus = (id) => {
    stopGuide();
    let nextState = '';
    setUnits((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        nextState = u.status === 'Disponible' ? 'Reservado' : 'Disponible';
        return { ...u, status: nextState };
      })
    );
    if (nextState) showNotice(`Dpto ${id} marcado como ${nextState}`);
  };

  const calcMonthlyNumeric = () => {
    const principal = activeUnit.price * (1 - downPct / 100);
    const rate = 0.075 / 12;
    const months = years * 12;
    const usdMonthly = (principal * rate) / (1 - Math.pow(1 + rate, -months));
    return currency === 'USD' ? Math.round(usdMonthly) : Math.round(usdMonthly * 3.75);
  };

  const cycleLeadStage = (id) => {
    stopGuide();
    let nextStage = '';
    setLeads((prev) =>
      prev.map((l) => {
        if (l.id !== id) return l;
        nextStage = LEAD_STAGE_CYCLE[(LEAD_STAGE_CYCLE.indexOf(l.stage) + 1) % LEAD_STAGE_CYCLE.length];
        return { ...l, stage: nextStage };
      })
    );
    if (nextStage) showNotice(`Cliente actualizado a: ${nextStage}`);
  };

  // Helpers Restaurantes
  const orderTotal = MENU_ITEMS.reduce((sum, item) => sum + (orderMap[item.id] || 0) * item.price, 0);
  const perPersonAmount = Math.round((orderTotal / splitPeople) * 100) / 100;
  const updateDishQty = (dishId, delta) => {
    stopGuide();
    setOrderMap((prev) => ({
      ...prev,
      [dishId]: Math.max(0, Math.min(8, (prev[dishId] || 0) + delta))
    }));
  };

  // Helpers Logística
  const activeShip = shipments.find((s) => s.id === selectedShipId) || shipments[0];
  const advanceRoute = () => {
    stopGuide();
    let updatedPct = 0;
    setShipments((prev) =>
      prev.map((s) => {
        if (s.id !== selectedShipId) return s;
        updatedPct = s.progress >= 95 ? 100 : Math.min(100, s.progress + 25);
        return {
          ...s,
          progress: updatedPct,
          eta: updatedPct === 100 ? 0 : Math.max(4, Math.round((100 - updatedPct) * 0.35)),
          status: updatedPct === 100 ? 'Entregado' : 'En camino'
        };
      })
    );
    showNotice(`Envío #${selectedShipId}: avance al ${updatedPct}%`);
  };

  const cycleShipVan = (id) => {
    stopGuide();
    setShipments((prev) =>
      prev.map((s) => (s.id === id ? { ...s, van: s.van === 'Camioneta 1' ? 'Camioneta 2' : 'Camioneta 1' } : s))
    );
    showNotice(`Envío #${id} reasignado`);
  };

  // Helpers Emprendedores
  const storeTotal = INITIAL_STORE_PRODUCTS.reduce(
    (sum, p) => sum + (storeCart[p.id] || 0) * p.price,
    0
  );
  const storeItemsCount = Object.values(storeCart).reduce((acc, q) => acc + q, 0);
  const updateStoreQty = (prodId, maxStock, delta) => {
    stopGuide();
    setYapeVerified(false);
    setStoreCart((prev) => ({
      ...prev,
      [prodId]: Math.max(0, Math.min(maxStock, (prev[prodId] || 0) + delta))
    }));
  };

  const renderSidebarSummary = () => {
    if (industryId === 'emprendedores') {
      return `${storeItemsCount} prendas · S/ ${storeTotal}`;
    }
    if (industryId === 'clinicas') {
      const done = appointments.filter((a) => a.status === 'Atendido').length;
      return `${appointments.length} citas · ${done} atendidas`;
    }
    if (industryId === 'inmobiliaria') {
      const free = units.filter((u) => u.status === 'Disponible').length;
      return `${free} disponibles · Dpto ${activeUnit.id}`;
    }
    if (industryId === 'restaurantes') {
      return `Mesa 0${activeTable} · S/ ${orderTotal}`;
    }
    const onRoute = shipments.filter((s) => s.status === 'En camino').length;
    return `${onRoute} en camino · Envío #${activeShip.id}`;
  };

  const renderWorkspace = () => {
    // ================= 0. EMPRENDEDORES =================
    if (industryId === 'emprendedores') {
      const visibleProducts = INITIAL_STORE_PRODUCTS.filter((p) =>
        `${p.name} ${p.detail}`.toLowerCase().includes(storeQuery.trim().toLowerCase())
      );

      if (screen === 0) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Catálogo y stock en vivo</span>
              <div className="sys-search-box">
                <Search size={12} aria-hidden="true" />
                <input
                  type="text"
                  value={storeQuery}
                  onChange={(e) => {
                    stopGuide();
                    setStoreQuery(e.target.value);
                  }}
                  placeholder="Buscar producto..."
                  aria-label="Buscar producto"
                />
              </div>
            </div>

            <div ref={listAnimRef} className="sys-list">
              {visibleProducts.map((prod) => {
                const qty = storeCart[prod.id] || 0;
                const remaining = prod.stock - qty;
                return (
                  <div key={prod.id} className="sys-row">
                    <div className="sys-row-main">
                      <strong>{prod.name}</strong>
                      <span>{prod.detail} · S/ {prod.price}</span>
                    </div>
                    <span className={`sys-status-btn sys-stock-pill ${remaining <= 3 ? 'tone-amber' : 'tone-green'}`}>
                      Quedan <NumberFlow value={remaining} />
                    </span>
                    <div className="sys-stepper">
                      <button
                        type="button"
                        aria-label="Quitar producto"
                        onClick={() => updateStoreQty(prod.id, prod.stock, -1)}
                      >
                        <Minus size={12} />
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        aria-label="Agregar producto"
                        onClick={() => updateStoreQty(prod.id, prod.stock, 1)}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint sys-hint-keep">
                Pedido:{' '}
                <strong className="sys-val-accent">
                  <NumberFlow value={storeTotal} prefix="S/ " suffix=".00" />
                </strong>
              </span>
              <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(1)}>
                <span>Cobrar con Yape / WhatsApp</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      if (screen === 1) {
        const yapeQrData = `YAPE|TIENDA_LIMA|Pedido:${storeItemsCount}items|Total:S/${storeTotal}.00`;
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Validar pago Yape / Plin</span>
              <span className={`sys-status-btn ${yapeVerified ? 'tone-green' : 'tone-amber'}`}>
                {yapeVerified ? 'Pago verificado ✓' : 'Por confirmar'}
              </span>
            </div>

            <div className="sys-pass-panel">
              <div className="sys-qr-frame">
                <QRCodeSVG
                  value={yapeQrData}
                  size={86}
                  bgColor="#ffffff"
                  fgColor="#0f172a"
                  level="M"
                />
              </div>
              <div className="sys-pass-details">
                <strong>
                  Total a cobrar:{' '}
                  <NumberFlow value={storeTotal} prefix="S/ " suffix=".00" />
                </strong>
                <span>{storeItemsCount} productos · Descuenta stock automático</span>
                <div className="sys-inline-actions">
                  <button
                    type="button"
                    className={`sys-action-chip ${yapeVerified ? 'chip-confirmed' : ''}`}
                    onClick={() => {
                      stopGuide();
                      if (!yapeVerified) {
                        setYapeVerified(true);
                        setConfirmedYapeSales((prev) => prev + storeTotal);
                        showNotice(`Yape de S/ ${storeTotal}.00 validado y sumado a caja`);
                      }
                    }}
                  >
                    <CheckCircle2 size={12} />
                    <span>{yapeVerified ? 'Yape confirmado' : 'Confirmar ingreso Yape'}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="sys-footer-bar">
              <button
                type="button"
                className="sys-action-chip"
                onClick={() => {
                  stopGuide();
                  showNotice('Resumen del pedido listo para enviar por WhatsApp');
                }}
              >
                <Send size={12} />
                <span>Enviar por WhatsApp</span>
              </button>
              <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(2)}>
                <span>Ver caja del día</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      const cashData = BASE_CASH_BY_METHOD.map((row) =>
        row.metodo === 'Yape' ? { ...row, monto: row.monto + confirmedYapeSales } : row
      );
      const dailyTotal = cashData.reduce((sum, r) => sum + r.monto, 0);

      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Caja del día</span>
            <strong className="sys-val-accent">
              <NumberFlow value={dailyTotal} prefix="Total: S/ " suffix=".00" />
            </strong>
          </div>

          <div className="sys-chart-strip">
            <div className="sys-micro-label">Ingresos por medio de pago (S/)</div>
            <ResponsiveContainer width="100%" height={110}>
              <BarChart data={cashData} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
                <XAxis dataKey="metodo" tick={{ fontSize: 11, fill: '#7f90ac' }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(16, 185, 129, 0.08)' }}
                  contentStyle={{
                    background: 'var(--bg-glass-strong)',
                    border: '1px solid var(--mirror-seam)',
                    borderRadius: '8px',
                    fontSize: '11px',
                    color: 'var(--text-primary)'
                  }}
                />
                <Bar dataKey="monto" fill="#10b981" radius={[5, 5, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="sys-footer-bar">
            <span className="sys-hint">Cuadre automático sin hojas de cálculo</span>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(0)}>
              <span>Nueva venta</span>
            </button>
          </div>
        </div>
      );
    }

    // ================= 1. CLÍNICAS =================
    if (industryId === 'clinicas') {
      const filteredAppts = appointments.filter((a) =>
        `${a.patient} ${a.area}`.toLowerCase().includes(patientQuery.trim().toLowerCase())
      );

      if (screen === 0) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Citas de hoy</span>
              <div className="sys-search-box">
                <Search size={12} aria-hidden="true" />
                <input
                  type="text"
                  value={patientQuery}
                  onChange={(e) => {
                    stopGuide();
                    setPatientQuery(e.target.value);
                  }}
                  placeholder="Buscar paciente..."
                  aria-label="Buscar paciente"
                />
              </div>
            </div>

            <div ref={listAnimRef} className="sys-list">
              {filteredAppts.map((appt) => {
                const isSel = appt.id === selectedApptId;
                return (
                  <div
                    key={appt.id}
                    className={`sys-row ${isSel ? 'sys-row-selected' : ''}`}
                    onClick={() => {
                      stopGuide();
                      setSelectedApptId(appt.id);
                    }}
                  >
                    <span className="sys-mono">{appt.time}</span>
                    <div className="sys-row-main">
                      <strong>{appt.patient}</strong>
                      <span>{appt.area}</span>
                    </div>
                    <button
                      type="button"
                      className={`sys-status-btn ${STATUS_TONE[appt.status]}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        cycleApptStatus(appt.id);
                      }}
                    >
                      {appt.status}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint">Seleccionado: <strong>{activeAppt.patient}</strong></span>
              <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(1)}>
                <span>Elegir nueva fecha</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      if (screen === 1) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Reserva para {activeAppt.patient}</span>
              <span className="sys-hint">{formattedDate} · {selectedTime}</span>
            </div>

            <div className="sys-calendar-layout">
              <div className="sys-daypicker-wrap">
                <DayPicker
                  mode="single"
                  locale={rdpEs}
                  selected={selectedDate}
                  onSelect={(day) => {
                    if (!day) return;
                    stopGuide();
                    setSelectedDate(day);
                  }}
                  defaultMonth={new Date(2026, 11, 1)}
                  showOutsideDays={false}
                />
              </div>

              <div className="sys-calendar-side">
                <div className="sys-field-block">
                  <span className="sys-micro-label">Hora</span>
                  <div className="sys-seg-group">
                    {['09:30', '11:00', '16:30'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`sys-seg-btn ${selectedTime === t ? 'sys-seg-active' : ''}`}
                        onClick={() => {
                          stopGuide();
                          setSelectedTime(t);
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sys-field-block">
                  <span className="sys-micro-label">Tipo de atención</span>
                  <div className="sys-seg-group">
                    <button
                      type="button"
                      className={`sys-seg-btn ${coverage === 'eps' ? 'sys-seg-active' : ''}`}
                      onClick={() => {
                        stopGuide();
                        setCoverage('eps');
                      }}
                    >
                      Seguro S/ 25
                    </button>
                    <button
                      type="button"
                      className={`sys-seg-btn ${coverage === 'particular' ? 'sys-seg-active' : ''}`}
                      onClick={() => {
                        stopGuide();
                        setCoverage('particular');
                      }}
                    >
                      Normal S/ 90
                    </button>
                  </div>
                </div>

                <div className="sys-switch-row">
                  <label htmlFor="wa-rem-switch" className="sys-micro-label">Recordatorio WhatsApp (-24h)</label>
                  <Switch.Root
                    id="wa-rem-switch"
                    className="radix-switch"
                    checked={waReminder}
                    onCheckedChange={(checked) => {
                      stopGuide();
                      setWaReminder(checked);
                    }}
                  >
                    <Switch.Thumb className="radix-switch-thumb" />
                  </Switch.Root>
                </div>
              </div>
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint">Monto: <strong>S/ {copay}.00</strong></span>
              <button type="button" className="sys-primary-btn" onClick={confirmClinicBooking}>
                <span>Confirmar cita</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      const clinicQrValue = `CITA|${activeAppt.patient}|${formattedDate}|${selectedTime}|S/${copay}`;
      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Comprobante de cita</span>
            <span className="sys-status-btn tone-green">Confirmada</span>
          </div>

          <div className="sys-pass-panel">
            <div className="sys-qr-frame">
              <QRCodeSVG
                value={clinicQrValue}
                size={84}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
              />
            </div>
            <div className="sys-pass-details">
              <strong>{activeAppt.patient}</strong>
              <span>{formattedDate} · {selectedTime} · {waReminder ? 'Aviso WhatsApp -24h' : activeAppt.area}</span>
              <span className="sys-amount-inline">
                Total:{' '}
                <NumberFlow
                  value={copay}
                  prefix="S/ "
                  suffix=".00"
                  className="sys-number-flow"
                />
              </span>
            </div>
          </div>

          <div className="sys-footer-bar">
            <button
              type="button"
              className="sys-action-chip"
              onClick={() => {
                stopGuide();
                setWaSent(true);
                showNotice(`Pase enviado por WhatsApp a ${activeAppt.patient}`);
              }}
            >
              <Send size={12} />
              <span>{waSent ? 'Enviado por WhatsApp ✓' : 'Enviar por WhatsApp'}</span>
            </button>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(0)}>
              <span>Ver citas de hoy</span>
            </button>
          </div>
        </div>
      );
    }

    // ================= 2. INMOBILIARIA =================
    if (industryId === 'inmobiliaria') {
      const visibleUnits =
        unitFilter === 'all' ? units : units.filter((u) => u.status === 'Disponible');

      if (screen === 0) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Departamentos</span>
              <div className="sys-mini-tabs">
                <button
                  type="button"
                  className={unitFilter === 'all' ? 'mini-tab-on' : ''}
                  onClick={() => {
                    stopGuide();
                    setUnitFilter('all');
                  }}
                >
                  Todos
                </button>
                <button
                  type="button"
                  className={unitFilter === 'Disponible' ? 'mini-tab-on' : ''}
                  onClick={() => {
                    stopGuide();
                    setUnitFilter('Disponible');
                  }}
                >
                  Disponibles
                </button>
              </div>
            </div>

            <div ref={listAnimRef} className="sys-list">
              {visibleUnits.map((u) => (
                <div
                  key={u.id}
                  className={`sys-row ${selectedUnitId === u.id ? 'sys-row-selected' : ''}`}
                  onClick={() => {
                    stopGuide();
                    setSelectedUnitId(u.id);
                  }}
                >
                  <strong className="sys-mono">{u.label}</strong>
                  <div className="sys-row-main">
                    <strong>${u.price.toLocaleString('en-US')}</strong>
                    <span>{u.spec}</span>
                  </div>
                  <button
                    type="button"
                    className={`sys-status-btn ${STATUS_TONE[u.status]}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleUnitStatus(u.id);
                    }}
                  >
                    {u.status}
                  </button>
                </div>
              ))}
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint">Elegido: <strong>{activeUnit.label}</strong></span>
              <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(1)}>
                <span>Calcular cuota</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      if (screen === 1) {
        const monthlyVal = calcMonthlyNumeric();
        const pieData = [
          { name: 'Inicial', value: downPct, color: '#10b981' },
          { name: 'Financiado', value: 100 - downPct, color: '#3b82f6' }
        ];

        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">{activeUnit.label} · ${activeUnit.price.toLocaleString('en-US')}</span>
              <div className="sys-mini-tabs">
                <button
                  type="button"
                  className={currency === 'USD' ? 'mini-tab-on' : ''}
                  onClick={() => {
                    stopGuide();
                    setCurrency('USD');
                  }}
                >
                  Dólares $
                </button>
                <button
                  type="button"
                  className={currency === 'PEN' ? 'mini-tab-on' : ''}
                  onClick={() => {
                    stopGuide();
                    setCurrency('PEN');
                  }}
                >
                  Soles S/
                </button>
              </div>
            </div>

            <div className="sys-finance-grid">
              <div className="sys-sliders-col">
                <div className="sys-slider-block">
                  <div className="sys-slider-head">
                    <span>Cuota inicial</span>
                    <strong>{downPct}%</strong>
                  </div>
                  <Slider.Root
                    className="radix-slider"
                    value={[downPct]}
                    min={10}
                    max={50}
                    step={5}
                    aria-label="Cuota inicial"
                    onValueChange={([v]) => {
                      stopGuide();
                      setDownPct(v);
                    }}
                  >
                    <Slider.Track className="radix-slider-track">
                      <Slider.Range className="radix-slider-range" />
                    </Slider.Track>
                    <Slider.Thumb className="radix-slider-thumb" />
                  </Slider.Root>
                </div>

                <div className="sys-slider-block">
                  <div className="sys-slider-head">
                    <span>Plazo en años</span>
                    <strong>{years} años</strong>
                  </div>
                  <Slider.Root
                    className="radix-slider"
                    value={[years]}
                    min={5}
                    max={25}
                    step={5}
                    aria-label="Plazo en años"
                    onValueChange={([v]) => {
                      stopGuide();
                      setYears(v);
                    }}
                  >
                    <Slider.Track className="radix-slider-track">
                      <Slider.Range className="radix-slider-range" />
                    </Slider.Track>
                    <Slider.Thumb className="radix-slider-thumb" />
                  </Slider.Root>
                </div>
              </div>

              <div className="sys-donut-box">
                <ResponsiveContainer width={94} height={94}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      innerRadius={28}
                      outerRadius={42}
                      paddingAngle={3}
                      stroke="none"
                      isAnimationActive={false}
                    >
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="sys-donut-legend">
                  <span><i style={{ background: '#10b981' }} />Inicial {downPct}%</span>
                  <span><i style={{ background: '#3b82f6' }} />Banco {100 - downPct}%</span>
                </div>
              </div>
            </div>

            <div className="sys-ledger">
              <div className="sys-ledger-row">
                <span>Cuota mensual estimada</span>
                <strong className="sys-val-accent">
                  <NumberFlow
                    value={monthlyVal}
                    prefix={currency === 'USD' ? '$ ' : 'S/ '}
                    suffix=" / mes"
                    format={{ useGrouping: true }}
                  />
                </strong>
              </div>
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint">Desliza para simular al instante</span>
              <button
                type="button"
                className="sys-primary-btn"
                onClick={() => {
                  stopGuide();
                  showNotice(`Cotización guardada para ${activeUnit.label}`);
                  setScreen(2);
                }}
              >
                <span>Ver interesados</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Personas interesadas</span>
            <span className="sys-hint">Toca el estado para avanzar</span>
          </div>

          <div className="sys-list">
            {leads.map((lead) => (
              <div key={lead.id} className="sys-row">
                <span className="sys-mono">Dpto {lead.unit}</span>
                <div className="sys-row-main">
                  <strong>{lead.name}</strong>
                  <span className="sys-lead-sub">Seguimiento de visita</span>
                </div>
                <button
                  type="button"
                  className={`sys-status-btn ${STATUS_TONE[lead.stage]}`}
                  onClick={() => cycleLeadStage(lead.id)}
                >
                  {lead.stage}
                </button>
              </div>
            ))}
          </div>

          <div className="sys-footer-bar">
            <span className="sys-hint">Todo organizado en un solo lugar</span>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(0)}>
              <span>Ver departamentos</span>
            </button>
          </div>
        </div>
      );
    }

    // ================= 3. RESTAURANTES =================
    if (industryId === 'restaurantes') {
      if (screen === 0) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Mesas y ventas de hoy</span>
              <span className="sys-hint">Activa: Mesa 0{activeTable}</span>
            </div>

            <div className="sys-table-grid">
              {tables.map((t) => {
                const isActive = t.id === activeTable;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`sys-table-cell ${isActive ? 'sys-cell-selected' : ''}`}
                    onClick={() => {
                      stopGuide();
                      setActiveTable(t.id);
                    }}
                  >
                    <strong>{t.label}</strong>
                    <span className={`sys-status-dot-label ${STATUS_TONE[t.status]}`}>{t.status}</span>
                  </button>
                );
              })}
            </div>

            <div className="sys-chart-strip">
              <div className="sys-micro-label">Movimiento por hora (S/)</div>
              <ResponsiveContainer width="100%" height={78}>
                <BarChart data={HOURLY_SALES} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                  <XAxis dataKey="hora" tick={{ fontSize: 10, fill: '#7f90ac' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(59, 130, 246, 0.08)' }}
                    contentStyle={{
                      background: 'var(--bg-glass-strong)',
                      border: '1px solid var(--mirror-seam)',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: 'var(--text-primary)'
                    }}
                  />
                  <Bar dataKey="ventas" fill="#3b82f6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="sys-footer-bar">
              <button
                type="button"
                className="sys-action-chip"
                onClick={() => {
                  stopGuide();
                  let nextStatus = '';
                  setTables((prev) =>
                    prev.map((t) => {
                      if (t.id !== activeTable) return t;
                      nextStatus = t.status === 'Libre' ? 'Activa' : t.status === 'Activa' ? 'Por cobrar' : 'Libre';
                      return { ...t, status: nextStatus };
                    })
                  );
                  if (nextStatus) showNotice(`Mesa 0${activeTable}: ${nextStatus}`);
                }}
              >
                Cambiar estado
              </button>
              <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(1)}>
                <span>Tomar pedido</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      if (screen === 1) {
        return (
          <div className="sys-view">
            <div className="sys-toolbar">
              <span className="sys-title">Pedido · Mesa 0{activeTable}</span>
              <strong className="sys-val-accent">
                <NumberFlow value={orderTotal} prefix="S/ " suffix=".00" />
              </strong>
            </div>

            <div ref={listAnimRef} className="sys-list">
              {MENU_ITEMS.map((item) => {
                const count = orderMap[item.id] || 0;
                return (
                  <div key={item.id} className="sys-row">
                    <div className="sys-row-main">
                      <strong>{item.name}</strong>
                      <span>S/ {item.price}.00 c/u</span>
                    </div>
                    <div className="sys-stepper">
                      <button type="button" aria-label="Quitar" onClick={() => updateDishQty(item.id, -1)}>
                        <Minus size={12} />
                      </button>
                      <span>{count}</span>
                      <button type="button" aria-label="Agregar" onClick={() => updateDishQty(item.id, 1)}>
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="sys-footer-bar">
              <span className="sys-hint">Suma al instante</span>
              <button
                type="button"
                className="sys-primary-btn"
                onClick={() => {
                  stopGuide();
                  setKitchenStatus('En cocina');
                  showNotice(`Pedido de Mesa 0${activeTable} enviado a cocina`);
                  setScreen(2);
                }}
              >
                <span>Enviar a cocina</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      }

      const restQrValue = `PAGO|Mesa0${activeTable}|Total:S/${orderTotal}|Entre:${splitPeople}|Cuota:S/${perPersonAmount}`;
      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Cuenta · Mesa 0{activeTable}</span>
            <button
              type="button"
              className={`sys-status-btn ${kitchenStatus === 'Pagado' ? 'tone-green' : kitchenStatus === 'Listo' ? 'tone-blue' : 'tone-amber'}`}
              onClick={() => {
                stopGuide();
                const next = kitchenStatus === 'En cocina' ? 'Listo' : kitchenStatus === 'Listo' ? 'Pagado' : 'En cocina';
                setKitchenStatus(next);
                showNotice(`Mesa 0${activeTable}: ${next}`);
              }}
            >
              {kitchenStatus}
            </button>
          </div>

          <div className="sys-pass-panel">
            <div className="sys-qr-frame">
              <QRCodeSVG
                value={restQrValue}
                size={84}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
              />
            </div>
            <div className="sys-pass-details">
              <strong>
                Por persona:{' '}
                <NumberFlow value={perPersonAmount} prefix="S/ " format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
              </strong>
              <span>Total mesa: S/ {orderTotal}.00 · Yape / Plin / Tarjeta</span>
              <div className="sys-split-slider">
                <span className="sys-micro-label">Dividir cuenta: {splitPeople} {splitPeople === 1 ? 'persona' : 'personas'}</span>
                <Slider.Root
                  className="radix-slider"
                  value={[splitPeople]}
                  min={1}
                  max={4}
                  step={1}
                  aria-label="Dividir cuenta entre personas"
                  onValueChange={([v]) => {
                    stopGuide();
                    setSplitPeople(v);
                  }}
                >
                  <Slider.Track className="radix-slider-track">
                    <Slider.Range className="radix-slider-range" />
                  </Slider.Track>
                  <Slider.Thumb className="radix-slider-thumb" />
                </Slider.Root>
              </div>
            </div>
          </div>

          <div className="sys-footer-bar">
            <button
              type="button"
              className="sys-action-chip"
              onClick={() => {
                stopGuide();
                setKitchenStatus('Pagado');
                showNotice(`Cobro registrado en Mesa 0${activeTable}`);
              }}
            >
              {kitchenStatus === 'Pagado' ? 'Cobrado ✓' : 'Marcar como pagado'}
            </button>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(0)}>
              <span>Volver a mesas</span>
            </button>
          </div>
        </div>
      );
    }

    // ================= 4. LOGÍSTICA =================
    if (screen === 0) {
      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Repartos del día</span>
            <span className="sys-hint">Toca la camioneta para cambiar</span>
          </div>

          <div className="sys-list">
            {shipments.map((s) => (
              <div
                key={s.id}
                className={`sys-row ${s.id === selectedShipId ? 'sys-row-selected' : ''}`}
                onClick={() => {
                  stopGuide();
                  setSelectedShipId(s.id);
                }}
              >
                <span className="sys-mono sys-ship-id">#{s.id}</span>
                <div className="sys-row-main">
                  <strong>{s.route}</strong>
                  <span>{s.pkgs} cajas</span>
                </div>
                <button
                  type="button"
                  className="sys-action-chip"
                  onClick={(e) => {
                    e.stopPropagation();
                    cycleShipVan(s.id);
                  }}
                >
                  {s.van}
                </button>
                <span className={`sys-status-btn ${STATUS_TONE[s.status]}`}>{s.status}</span>
              </div>
            ))}
          </div>

          <div className="sys-footer-bar">
            <span className="sys-hint">Elegido: <strong>Envío #{activeShip.id}</strong></span>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(1)}>
              <span>Ver recorrido</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      );
    }

    if (screen === 1) {
      return (
        <div className="sys-view">
          <div className="sys-toolbar">
            <span className="sys-title">Envío #{activeShip.id} · {activeShip.van}</span>
            <span className="sys-status-btn tone-blue">
              {activeShip.eta === 0 ? 'En destino' : `Llega en ${activeShip.eta} min`}
            </span>
          </div>

          <div className="app-gps-nodes">
            <span className="gps-stop gps-stop-done">Almacén</span>
            <span className={`gps-stop ${activeShip.progress < 100 ? 'gps-stop-active' : 'gps-stop-done'}`}>
              En camino (<NumberFlow value={activeShip.progress} suffix="%" />)
            </span>
            <span className={`gps-stop ${activeShip.progress === 100 ? 'gps-stop-done' : ''}`}>Cliente</span>
          </div>

          <div className="sys-chart-strip">
            <LimaGeoMap
              mode="route"
              shipmentId={activeShip.id}
              progress={activeShip.progress}
              height={155}
            />
          </div>

          <div className="sys-footer-bar">
            <button type="button" className="sys-action-chip" onClick={advanceRoute}>
              Avanzar reparto
            </button>
            <button type="button" className="sys-primary-btn" onClick={() => handleSwitchModule(2)}>
              <span>Ir a firma</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Firma del cliente · #{activeShip.id}</span>
          <span className={`sys-status-btn ${activeShip.status === 'Entregado' ? 'tone-green' : 'tone-amber'}`}>
            {activeShip.status}
          </span>
        </div>

        <SignaturePadField
          onInteract={stopGuide}
          onSignedChange={setHasSignature}
        />

        <div className="sys-footer-bar">
          <span className="sys-hint">Evidencia digital al instante</span>
          <button
            type="button"
            className="sys-primary-btn"
            onClick={() => {
              stopGuide();
              if (!hasSignature) {
                showNotice('Dibuja una firma rápida en el recuadro blanco', 'info');
                return;
              }
              setShipments((prev) =>
                prev.map((s) => (s.id === selectedShipId ? { ...s, progress: 100, eta: 0, status: 'Entregado' } : s))
              );
              showNotice(`Envío #${selectedShipId} entregado con firma registrada`);
              setScreen(0);
            }}
          >
            <CheckCircle2 size={13} />
            <span>Confirmar entrega</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="demos" className="section section-demos demos-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
        >
          <span className="section-index">03 · Simulador por rubro</span>
          <h2 className="section-heading">Prueba cómo funcionaría en tu negocio</h2>
        </motion.div>

        <motion.div
          ref={containerRef}
          className="tech-launchpad"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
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
                        layoutId="activeIndustryTab"
                        className="launchpad-tab-line"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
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
          <div className="mini-browser-frame">
            <div className="mini-browser-bar">
              <div className="browser-url-pill">
                <Lock size={11} className="url-lock-icon" aria-hidden="true" />
                <span>{active.url}</span>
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
            transition={{ duration: 0.45, ease: easeEditorial }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="mini-system-shell"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Columna izquierda: Foto biselada + Pasos 1-2-3 */}
            <aside className="sys-sidebar">
              <div className="sys-photo-box mirror-pane" data-mirror>
                <img
                  src={active.photo}
                  alt={active.photoAlt}
                  className="sys-real-photo"
                  loading="lazy"
                />
                <span className="sys-photo-badge">{active.photoBadge}</span>
              </div>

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
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: easeEditorial }}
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
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: easeEditorial }}
                  className="sys-workspace-inner"
                >
                  {renderWorkspace()}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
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
    </section>
  );
};

export default TechLaunchpad;
