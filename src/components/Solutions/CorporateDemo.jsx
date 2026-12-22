import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  TrendingUp,
  ShieldCheck,
  ShieldAlert,
  Search,
  ScanLine,
  ArrowUpRight,
  MapPin,
  Star,
  Globe,
  Navigation
} from 'lucide-react';
import { SiWhatsapp, SiApple, SiCloudflare, SiNextdotjs } from 'react-icons/si';
import { GoogleLogo, GoogleMapsLogo } from '../Brand/GoogleLogos';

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
    brandTitle: 'Tu Empresa Peru',
    url: 'https://tuempresa.com.pe › soluciones',
    title: 'Tu Empresa · Soluciones Corporativas en Lima',
    desc: 'Atención inmediata, catálogo verificado en línea y cotización directa en el día.',
    sitelinks: ['Catálogo online', 'Cotizar hoy', 'Casos de éxito'],
    metric: 'Next.js · +310% visibilidad'
  },
  {
    id: 'software',
    label: 'Marca & Web',
    query: 'clinica especializada miraflores',
    brandTitle: 'Tu Marca Oficial',
    url: 'https://tumarca.pe › reservas',
    title: 'Tu Marca · Reserva en Línea y Atención Directa',
    desc: 'Agenda confirmada en segundos, ubicación verificada en Maps y contacto por WhatsApp.',
    sitelinks: ['Agendar cita', 'Especialidades', 'Ubicación'],
    metric: 'Core Vitals · 99/100'
  }
];

const MAPS_PROFILES = [
  {
    id: 'servicios',
    label: 'Empresa local',
    name: 'Tu Marca · Sede Principal',
    category: 'Servicios Profesionales · Lima',
    rating: '4.9',
    reviews: '128 reseñas',
    address: 'Av. Pardo y Aliaga, San Isidro',
    hours: 'Abierto · Cierra a las 19:00',
    impact: '+140 clics al sitio web / mes'
  },
  {
    id: 'comercial',
    label: 'Local comercial',
    name: 'Tu Tienda · Showroom',
    category: 'Comercio y Atención Directa',
    rating: '4.8',
    reviews: '214 reseñas',
    address: 'Calle Berlín, Miraflores',
    hours: 'Abierto · Envío el mismo día',
    impact: '+85 consultas por WhatsApp / mes'
  }
];

export default function CorporateDemo() {
  const [mode, setMode] = useState('seo');
  const [qrCaseIdx, setQrCaseIdx] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [seoIdx, setSeoIdx] = useState(0);
  const [mapsIdx, setMapsIdx] = useState(0);

  const activeQr = QR_CASES[qrCaseIdx];
  const activeSeo = SEO_QUERIES[seoIdx];
  const activeMaps = MAPS_PROFILES[mapsIdx];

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
            <span>
              {mode === 'seo'
                ? 'Buscador Google SEO'
                : mode === 'maps'
                ? 'Google Perfil de Negocio'
                : 'Pase Apple Wallet & Cloudflare'}
            </span>
          </span>
          <span className="demo-interactive-hint">
            {mode === 'seo'
              ? 'Cambia la búsqueda'
              : mode === 'maps'
              ? 'Cambia de rubro'
              : 'Simula una lectura'}
          </span>
        </div>

        <div className="demo-pill-switch" role="tablist" aria-label="Modo de vista previa">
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

          <button
            type="button"
            role="tab"
            aria-selected={mode === 'maps'}
            onClick={() => setMode('maps')}
            className={`demo-switch-btn ${mode === 'maps' ? 'demo-switch-active' : ''}`}
          >
            {mode === 'maps' && (
              <motion.span
                layoutId="corpModePill"
                className="demo-switch-pill-bg"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="demo-switch-label">Google Maps</span>
          </button>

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
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'seo' ? (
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
                <GoogleLogo size={14} className="seo-google-icon" />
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
                <span className="seo-rank-badge">#1 Google</span>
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
                    <div className="seo-site-identity">
                      <span className="seo-favicon-badge" aria-hidden="true">
                        <SiNextdotjs size={11} />
                      </span>
                      <div className="seo-site-crumbs">
                        <span className="seo-brand-label">{activeSeo.brandTitle}</span>
                        <span className="seo-url">{activeSeo.url}</span>
                      </div>
                    </div>
                    <span className="seo-metric-tag">
                      <TrendingUp size={12} /> {activeSeo.metric}
                    </span>
                  </div>
                  <strong className="seo-serp-link">{activeSeo.title}</strong>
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
        ) : mode === 'maps' ? (
          <motion.div
            key="maps-mode"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="corp-demo-body"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMaps.id}
                className="gmb-stage"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22 }}
              >
                <div className="gmb-top-row">
                  <div className="gmb-brand-head">
                    <span className="gmb-pin-badge" aria-hidden="true">
                      <GoogleMapsLogo size={16} />
                    </span>
                    <div>
                      <strong className="gmb-title">{activeMaps.name}</strong>
                      <span className="gmb-cat">{activeMaps.category}</span>
                    </div>
                  </div>
                  <span className="seo-metric-tag">
                    <TrendingUp size={12} /> {activeMaps.impact}
                  </span>
                </div>

                <div className="gmb-rating-row">
                  <strong>{activeMaps.rating}</strong>
                  <span className="gmb-stars" aria-label="Calificación 5 estrellas">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  <span className="gmb-reviews">({activeMaps.reviews})</span>
                </div>

                <div className="gmb-meta-lines">
                  <span><MapPin size={12} aria-hidden="true" /> {activeMaps.address}</span>
                  <span className="gmb-hours-ok">{activeMaps.hours}</span>
                </div>

                <div className="gmb-actions-strip" aria-hidden="true">
                  <span className="gmb-pill gmb-pill-primary"><Globe size={12} /> Sitio web</span>
                  <span className="gmb-pill gmb-pill-wa"><SiWhatsapp size={12} /> WhatsApp</span>
                  <span className="gmb-pill"><Navigation size={12} /> Cómo llegar</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="corp-controls-row">
              {MAPS_PROFILES.map((prof, idx) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setMapsIdx(idx)}
                  className={`corp-action-chip ${mapsIdx === idx ? 'corp-chip-active' : ''}`}
                >
                  <MapPin size={12} strokeWidth={2} />
                  <span>{prof.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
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
                <div style={{ background: '#ffffff', padding: 4, borderRadius: 4, display: 'inline-flex' }}>
                  <QRCodeSVG value={`ACCESO|${activeQr.code}|${activeQr.status}`} size={62} bgColor="#ffffff" fgColor="#0f172a" level="M" />
                </div>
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
                  <div className="qr-provider-row">
                    <span className="qr-provider-tag">
                      <SiApple size={11} aria-hidden="true" />
                      <span>Wallet Pass</span>
                    </span>
                    <span className="qr-provider-sep" aria-hidden="true">·</span>
                    <span className="qr-provider-tag qr-provider-cf">
                      <SiCloudflare size={12} aria-hidden="true" />
                      <span>{activeQr.isValid ? 'Token único' : 'Bloqueo Edge'}</span>
                    </span>
                  </div>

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
        )}
      </AnimatePresence>
    </div>
  );
}
