import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import NumberFlow from '@number-flow/react';
import { ArrowRight, CheckCircle2, Send, Truck, MapPin } from 'lucide-react';
import { SimSequence, SimItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import { TxButton } from './TxButton';

const SignaturePadField = lazy(() => import('./SignaturePadField'));
const LimaGeoMap = lazy(() => import('../Solutions/LimaGeoMap'));

const SHIP_TONE = {
  'En camino': 'tone-blue',
  Entregado: 'tone-green'
};

/**
 * Clean Peruvian Fleet & POD Logistics simulator:
 * 1. Fleet board with route progress bars & instant vehicle toggle
 * 2. Live Lima GPS route tracking backed by Leaflet (LimaGeoMap)
 * 3. Electronic Proof of Delivery (signature_pad) & WhatsApp receipt
 */
export default function LogisticaSimulator({ sim, screen, onSwitchModule, stopGuide, showNotice }) {
  const {
    shipments,
    selectedShipId,
    setSelectedShipId,
    activeShip,
    hasSignature,
    setHasSignature,
    cycleVehicle,
    advanceRoute,
    markDelivered,
    onRouteCount
  } = sim;

  // ================= PANTALLA 0: FLOTA Y REPARTOS =================
  if (screen === 0) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Repartos en Lima</span>
          <span className="cli-eps-pill">
            <Truck size={12} aria-hidden="true" />
            <span><NumberFlow value={onRouteCount} /> en ruta</span>
          </span>
        </div>

        <SimSequence className="log-fleet-grid" stagger={0.12}>
          {shipments.map((s) => {
            const isSel = s.id === selectedShipId;
            return (
              <SimItem
                key={s.id}
                role="button"
                tabIndex={0}
                className={`log-unit-tile ${isSel ? 'log-unit-active' : ''}`}
                onClick={() => {
                  stopGuide();
                  setSelectedShipId(s.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    stopGuide();
                    setSelectedShipId(s.id);
                  }
                }}
              >
                <div className="log-unit-top">
                  <span className="sys-mono">#{s.id}</span>
                  <span className={`sys-status-btn ${SHIP_TONE[s.status] || 'tone-blue'}`}>
                    {s.status}
                  </span>
                </div>

                <div className="log-unit-route">
                  <strong>{s.route}</strong>
                  <span>{s.pkgs} bultos · {s.guide}</span>
                </div>

                <div className="log-mini-bar" aria-hidden="true">
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: `${s.progress}%` }}
                    transition={{ duration: 0.65, ease: APPLE_EASE }}
                  />
                </div>

                <div className="log-unit-bottom">
                  <button
                    type="button"
                    className="sys-action-chip"
                    onClick={(e) => {
                      e.stopPropagation();
                      stopGuide();
                      const next = cycleVehicle(s.id);
                      if (next) showNotice(`Envío #${s.id} asignado a ${next}`);
                    }}
                  >
                    {s.vehicle}
                  </button>
                  <span className="log-pct-label"><NumberFlow value={s.progress} suffix="%" /></span>
                </div>
              </SimItem>
            );
          })}
        </SimSequence>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep">
            Elegido: <strong>#{activeShip.id} · {activeShip.route}</strong>
          </span>
          <TxButton
            label="Seguir GPS"
            icon={<ArrowRight size={13} />}
            transact={false}
            onAction={() => onSwitchModule(1)}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: RUTA GPS EN VIVO =================
  if (screen === 1) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">#{activeShip.id} · {activeShip.vehicle}</span>
          <span className={`sys-status-btn ${activeShip.eta === 0 ? 'tone-green' : 'tone-blue'}`}>
            {activeShip.eta === 0 ? 'En destino' : `Llega en ${activeShip.eta} min`}
          </span>
        </div>

        <SimSequence stagger={0.12}>
          <SimItem className="app-gps-nodes">
            <span className="gps-stop gps-stop-done">Almacén</span>
            <span className={`gps-stop ${activeShip.progress < 100 ? 'gps-stop-active' : 'gps-stop-done'}`}>
              En camino (<NumberFlow value={activeShip.progress} suffix="%" />)
            </span>
            <span className={`gps-stop ${activeShip.progress === 100 ? 'gps-stop-done' : ''}`}>Cliente</span>
          </SimItem>

          <SimItem className="sys-chart-strip">
            <Suspense fallback={<div style={{ height: 150 }} aria-hidden="true" />}>
              <LimaGeoMap
                mode="route"
                shipmentId={activeShip.id}
                progress={activeShip.progress}
                height={150}
              />
            </Suspense>
          </SimItem>
        </SimSequence>

        <div className="sys-footer-bar">
          <TxButton
            variant="chip"
            label="Avanzar tramo"
            transact={false}
            icon={<MapPin size={12} />}
            onAction={() => {
              stopGuide();
              const pct = advanceRoute();
              showNotice(`Envío #${activeShip.id}: avance al ${pct}%`);
            }}
          />
          <TxButton
            label="Capturar firma"
            icon={<ArrowRight size={13} />}
            transact={false}
            onAction={() => onSwitchModule(2)}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 2: CONFORMIDAD & FIRMA DIGITAL =================
  return (
    <div className="sys-view">
      <div className="sys-toolbar">
        <span className="sys-title">Guía {activeShip.guide} · {activeShip.route}</span>
        <span className={`sys-status-btn ${activeShip.status === 'Entregado' ? 'tone-green' : 'tone-amber'}`}>
          {activeShip.status}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: APPLE_EASE }}
      >
        <Suspense fallback={<div style={{ height: 140 }} aria-hidden="true" />}>
          <SignaturePadField
            onInteract={stopGuide}
            onSignedChange={setHasSignature}
          />
        </Suspense>
      </motion.div>

      <div className="sys-footer-bar">
        <TxButton
          variant="chip"
          label="Enviar constancia"
          processingLabel="Enviando..."
          successLabel="Constancia lista"
          holdSuccess
          icon={<Send size={12} />}
          onAction={() => {
            stopGuide();
            showNotice(`Constancia ${activeShip.guide} lista para WhatsApp`, 'info');
          }}
        />

        <TxButton
          label="Confirmar entrega"
          processingLabel="Registrando POD..."
          successLabel="¡Entregado!"
          icon={<CheckCircle2 size={13} />}
          beforeAction={() => {
            stopGuide();
            if (!hasSignature) {
              showNotice('Dibuja una firma rápida en el recuadro blanco', 'info');
              return false;
            }
            return true;
          }}
          onAction={() => {
            markDelivered();
            showNotice(`Envío #${selectedShipId} entregado con firma registrada`);
            onSwitchModule(0);
          }}
        />
      </div>
    </div>
  );
}
