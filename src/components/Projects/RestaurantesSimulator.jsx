import { motion, AnimatePresence } from 'framer-motion';
import * as Slider from '@radix-ui/react-slider';
import { QRCodeSVG } from 'qrcode.react';
import NumberFlow from '@number-flow/react';
import { ArrowRight, CheckCircle2, Clock, BellRing, Minus, Plus } from 'lucide-react';
import { SimSequence, SimItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';

/**
 * Unique Peruvian Restaurant simulator:
 * 1. Carta QR in table with real Peruvian dishes & instant table selector
 * 2. Live Kitchen Comanda (KDS) with 3-step prep progress & tap-to-plate items
 * 3. Table bill splitter (1-4 guests) + optional 10% tip + table Yape QR payment
 */
export default function RestaurantesSimulator({ sim, screen, onSwitchModule, stopGuide, showNotice }) {
  const {
    tables,
    menu,
    stages,
    activeTable,
    setActiveTable,
    orderMap,
    activeDishes,
    totalItems,
    subtotal,
    tipPct,
    setTipPct,
    grandTotal,
    perPersonAmount,
    splitPeople,
    setSplitPeople,
    comandaSeq,
    kitchenStep,
    platedMap,
    paid,
    setPaid,
    updateDishQty,
    sendToKitchen,
    toggleDishPlated,
    advanceKitchen
  } = sim;

  // ================= PANTALLA 0: CARTA QR EN MESA =================
  if (screen === 0) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Carta Digital · {activeTable}</span>
          <div className="sys-mini-tabs" role="tablist" aria-label="Elegir mesa">
            {tables.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={activeTable === t}
                className={activeTable === t ? 'mini-tab-on' : ''}
                onClick={() => {
                  stopGuide();
                  setActiveTable(t);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <SimSequence className="emp-store-grid" stagger={0.085}>
          {menu.map((dish) => {
            const qty = orderMap[dish.id] || 0;
            return (
              <SimItem key={dish.id} className={`emp-product-tile ${qty > 0 ? 'emp-tile-active' : ''}`}>
                <div className="emp-product-photo-wrap">
                  <img src={dish.image} alt={dish.name} className="emp-product-photo" loading="lazy" />
                  <span className="emp-stock-badge">{dish.prepMin} min</span>
                </div>

                <div className="emp-product-meta">
                  <strong>{dish.name}</strong>
                  <span className="emp-product-price">S/ {dish.price}</span>
                </div>

                <div className="sys-stepper emp-tile-stepper">
                  <button
                    type="button"
                    aria-label={`Quitar ${dish.name}`}
                    disabled={qty === 0}
                    onClick={() => {
                      stopGuide();
                      updateDishQty(dish.id, -1);
                    }}
                  >
                    <Minus size={12} />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label={`Agregar ${dish.name}`}
                    onClick={() => {
                      stopGuide();
                      updateDishQty(dish.id, 1);
                    }}
                  >
                    <Plus size={12} />
                  </button>
                </div>
              </SimItem>
            );
          })}
        </SimSequence>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep">
            Subtotal:{' '}
            <strong className="sys-val-accent">
              <NumberFlow value={subtotal} prefix="S/ " suffix=".00" />
            </strong>
          </span>
          <button
            type="button"
            className="sys-primary-btn"
            disabled={totalItems === 0}
            onClick={() => {
              stopGuide();
              const sent = sendToKitchen();
              if (sent) {
                showNotice(`Comanda #${sent.seq} enviada a cocina (${sent.table})`);
                onSwitchModule(1);
              }
            }}
          >
            <span>Enviar a cocina</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: COMANDA EN VIVO (COCINA KDS) =================
  if (screen === 1) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Comanda #{comandaSeq} · {activeTable}</span>
          <span className="rest-timer-pill">
            <Clock size={12} aria-hidden="true" />
            <span>{kitchenStep === 2 ? 'Listo ahora' : '8 min aprox.'}</span>
          </span>
        </div>

        <SimSequence className="rest-kds-stages" role="tablist" ariaLabel="Estado en cocina" stagger={0.07}>
          {stages.map((label, idx) => {
            const isCurrent = idx === kitchenStep;
            const isDone = idx < kitchenStep;
            return (
              <SimItem
                key={label}
                as="button"
                type="button"
                className={`rest-kds-step ${isCurrent ? 'kds-active' : isDone ? 'kds-done' : ''}`}
                onClick={() => {
                  stopGuide();
                  const updated = advanceKitchen();
                  showNotice(`Comanda #${comandaSeq}: ${updated}`);
                }}
              >
                <span className="kds-num">{idx + 1}</span>
                <span>{label}</span>
              </SimItem>
            );
          })}
        </SimSequence>

        <SimSequence className="sys-list" stagger={0.08} delay={0.08}>
          {activeDishes.map((dish) => {
            const qty = orderMap[dish.id] || 0;
            const isPlated = Boolean(platedMap[dish.id]) || kitchenStep === 2;
            return (
              <SimItem
                key={dish.id}
                as="button"
                type="button"
                className={`sys-check-row rest-dish-row ${isPlated ? 'rest-dish-done' : ''}`}
                onClick={() => {
                  stopGuide();
                  toggleDishPlated(dish.id);
                }}
              >
                <CheckCircle2 size={15} className={isPlated ? 'chk-active' : 'chk-idle'} />
                <span className="rest-dish-qty">{qty}×</span>
                <strong className="rest-dish-name">{dish.name}</strong>
                <span className="rest-dish-status">{isPlated ? 'Emplatado' : 'En fuego'}</span>
              </SimItem>
            );
          })}
        </SimSequence>

        <div className="sys-footer-bar">
          <button
            type="button"
            className="sys-action-chip"
            onClick={() => {
              stopGuide();
              const next = advanceKitchen();
              showNotice(`Cocina · ${activeTable}: ${next}`);
            }}
          >
            <span>Avanzar estado</span>
          </button>
          <button type="button" className="sys-primary-btn" onClick={() => onSwitchModule(2)}>
            <span>Dividir cuenta</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    );
  }

  // ================= PANTALLA 2: DIVIDIR CUENTA + YAPE EN MESA =================
  const restQrValue = `MESA|${activeTable}|TOTAL:S/${grandTotal}|ENTRE:${splitPeople}|CUOTA:S/${perPersonAmount}`;

  return (
    <div className="sys-view">
      <div className="sys-toolbar">
        <span className="sys-title">Cuenta · {activeTable}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={paid ? 'paid' : 'unpaid'}
            className={`sys-status-btn ${paid ? 'tone-green' : 'tone-blue'}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2, ease: APPLE_EASE }}
          >
            {paid ? 'Pagado ✓' : 'Por cobrar'}
          </motion.span>
        </AnimatePresence>
      </div>

      <SimSequence className="sys-pass-panel" stagger={0.09}>
        <SimItem className="sys-qr-frame">
          <QRCodeSVG
            value={restQrValue}
            size={84}
            bgColor="#ffffff"
            fgColor="#0f172a"
            level="M"
          />
        </SimItem>

        <SimItem className="sys-pass-details">
          <strong>
            Por persona:{' '}
            <NumberFlow
              value={perPersonAmount}
              prefix="S/ "
              format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            />
          </strong>
          <span>
            Consumo <NumberFlow value={subtotal} prefix="S/ " /> · Total c/ propina:{' '}
            <NumberFlow value={grandTotal} prefix="S/ " />
          </span>

          <div className="rest-bill-controls">
            <div className="sys-split-slider">
              <span className="sys-micro-label">
                Dividir: {splitPeople} {splitPeople === 1 ? 'persona' : 'personas'}
              </span>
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

            <div className="sys-mini-tabs" aria-label="Propina">
              <button
                type="button"
                className={tipPct === 0 ? 'mini-tab-on' : ''}
                onClick={() => {
                  stopGuide();
                  setTipPct(0);
                }}
              >
                Sin propina
              </button>
              <button
                type="button"
                className={tipPct === 10 ? 'mini-tab-on' : ''}
                onClick={() => {
                  stopGuide();
                  setTipPct(10);
                }}
              >
                Propina 10%
              </button>
            </div>
          </div>
        </SimItem>
      </SimSequence>

      <div className="sys-footer-bar">
        <button
          type="button"
          className="sys-action-chip"
          onClick={() => {
            stopGuide();
            showNotice(`Mozo en camino a ${activeTable}`, 'info');
          }}
        >
          <BellRing size={12} />
          <span>Llamar mozo</span>
        </button>
        <button
          type="button"
          className="sys-primary-btn"
          onClick={() => {
            stopGuide();
            if (!paid) {
              setPaid(true);
              showNotice(`Cuenta de ${activeTable} pagada (S/ ${grandTotal}.00)`);
            } else {
              onSwitchModule(0);
            }
          }}
        >
          <span>{paid ? 'Nueva ronda' : 'Confirmar pago'}</span>
          {paid ? <ArrowRight size={13} /> : <CheckCircle2 size={13} />}
        </button>
      </div>
    </div>
  );
}
