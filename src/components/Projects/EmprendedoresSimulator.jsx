import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NumberFlow from '@number-flow/react';
import { QRCodeSVG } from 'qrcode.react';
import { Minus, Plus, ArrowRight, CheckCircle2, Send, ShoppingBag } from 'lucide-react';
import { SimSequence, SimItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import { TxButton } from './TxButton';
import { PaymentSuccessCheck } from './PaymentSuccessCheck';

const PAY_COLORS = {
  Yape: '#8b5cf6',
  Plin: '#0ea5e9',
  Efectivo: '#30d158'
};

const DISPATCH_TONE = {
  'Por empacar': 'tone-amber',
  'En ruta': 'tone-blue',
  Entregado: 'tone-green'
};

/**
 * Clean, bespoke Peruvian boutique & Yape checkout simulator for Emprendedores:
 * 1. Visual photo storefront with instant stock & bag counter
 * 2. Branded Yape/Plin QR checkout with Lima / Shalom shipping toggle
 * 3. Live order tracking + Recharts daily register summary
 */
export default function EmprendedoresSimulator({ pos, screen, onSwitchModule, stopGuide, showNotice }) {
  const [verifiedPay, setVerifiedPay] = useState(null);
  const [focusedMethod, setFocusedMethod] = useState(null);
  const activeVerifiedPay = screen === 1 ? verifiedPay : null;

  const {
    products,
    cart,
    shipping,
    setShipping,
    shippingLabel,
    shippingFee,
    payMethod,
    setPayMethod,
    orderSeq,
    sales,
    todayLabel,
    itemsCount,
    subtotal,
    total,
    updateQty,
    cycleLatestDispatch,
    confirmSale
  } = pos;

  // ================= PANTALLA 0: TIENDA VISUAL PERSONALIZADA =================
  if (screen === 0) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Tu Marca · Catálogo</span>
          <span className="emp-bag-pill">
            <ShoppingBag size={12} aria-hidden="true" />
            <span><NumberFlow value={itemsCount} /> en bolsa</span>
          </span>
        </div>

        <SimSequence className="emp-store-grid" stagger={0.12}>
          {products.map((prod) => {
            const qty = cart[prod.id] || 0;
            const remaining = Math.max(0, prod.stock - qty);
            return (
              <SimItem key={prod.id} className={`emp-product-tile ${qty > 0 ? 'emp-tile-active' : ''}`}>
                <div className="emp-product-photo-wrap">
                  <img src={prod.image} alt={prod.name} className="emp-product-photo" loading="lazy" />
                  <span className="emp-stock-badge">{remaining} disp.</span>
                </div>

                <div className="emp-product-meta">
                  <strong>{prod.name}</strong>
                  <span className="emp-product-price">S/ {prod.price}</span>
                </div>

                <div className="sys-stepper emp-tile-stepper">
                  <button
                    type="button"
                    aria-label={`Quitar ${prod.name}`}
                    disabled={qty === 0}
                    onClick={() => {
                      stopGuide();
                      updateQty(prod.id, -1);
                    }}
                  >
                    <Minus size={12} />
                  </button>
                  <span>{qty}</span>
                  <button
                    type="button"
                    aria-label={`Agregar ${prod.name}`}
                    disabled={remaining === 0}
                    onClick={() => {
                      stopGuide();
                      updateQty(prod.id, 1);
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
          <TxButton
            label="Ir a Yape / Plin"
            icon={<ArrowRight size={13} />}
            transact={false}
            disabled={itemsCount === 0}
            onAction={() => onSwitchModule(1)}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: PAGO YAPE / PLIN + ENVÍO PERÚ =================
  if (screen === 1) {
    const hasBag = itemsCount > 0;
    const qrPayload = `${payMethod.toUpperCase()}|TIENDA|ORD-${orderSeq}|ENVIO:${shippingLabel}|TOTAL:S/${total}.00`;

    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Pedido #{orderSeq}</span>
          <div className="sys-mini-tabs" role="tablist" aria-label="Billetera digital">
            {['Yape', 'Plin'].map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={payMethod === m}
                className={payMethod === m ? 'mini-tab-on' : ''}
                onClick={() => {
                  stopGuide();
                  setPayMethod(m);
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <SimSequence className="emp-checkout-grid" stagger={0.12}>
          <SimItem className="emp-pay-visual">
            <AnimatePresence mode="wait">
              {activeVerifiedPay ? (
                <motion.div
                  key="emp-paid"
                  className="emp-wallet-frame wallet-verified"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.36, ease: APPLE_EASE }}
                >
                  <PaymentSuccessCheck
                    compact
                    caption={`${activeVerifiedPay.method} verificado`}
                    amount={`S/ ${activeVerifiedPay.total}.00`}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={payMethod}
                  className={`emp-wallet-frame ${payMethod === 'Plin' ? 'wallet-plin' : 'wallet-yape'}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.34, ease: APPLE_EASE }}
                >
                  <div className="sys-qr-frame">
                    <QRCodeSVG value={qrPayload} size={82} bgColor="#ffffff" fgColor="#0f172a" level="M" />
                  </div>
                  <span className="emp-wallet-tag">
                    {payMethod} · S/ {total}.00
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </SimItem>

          <SimItem className="emp-checkout-summary">
            <div className="emp-ship-options" role="tablist" aria-label="Modalidad de envío">
              {[
                { id: 'pickup', label: 'Recojo S/ 0' },
                { id: 'lima', label: 'Lima +S/ 10' },
                { id: 'shalom', label: 'Shalom +S/ 15' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={shipping === opt.id}
                  className={`emp-ship-btn ${shipping === opt.id ? 'emp-ship-active' : ''}`}
                  onClick={() => {
                    stopGuide();
                    setShipping(opt.id);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="sys-ledger emp-checkout-ledger">
              <div className="sys-ledger-row">
                <span>Productos ({itemsCount})</span>
                <strong><NumberFlow value={subtotal} prefix="S/ " suffix=".00" /></strong>
              </div>
              <div className="sys-ledger-row">
                <span>{shippingLabel}</span>
                <strong>
                  {shippingFee > 0 ? <NumberFlow value={shippingFee} prefix="S/ " suffix=".00" /> : 'Gratis'}
                </strong>
              </div>
              <div className="sys-ledger-row emp-ledger-total">
                <span>Total con boleta</span>
                <strong className="sys-val-accent">
                  <NumberFlow value={total} prefix="S/ " suffix=".00" />
                </strong>
              </div>
            </div>
          </SimItem>
        </SimSequence>

        <div className="sys-footer-bar">
          <TxButton
            variant="chip"
            label="Enviar por WhatsApp"
            processingLabel="Preparando..."
            successLabel="Listo ✓"
            holdSuccess
            icon={<Send size={12} />}
            disabled={!hasBag}
            onAction={() => {
              stopGuide();
              showNotice(`Pedido #${orderSeq} (${shippingLabel}) listo para WhatsApp`, 'info');
            }}
          />

          {hasBag ? (
            <TxButton
              label={`Confirmar ${payMethod}`}
              processingLabel={`Validando ${payMethod}...`}
              successLabel="¡Pagado!"
              successMs={1750}
              icon={<CheckCircle2 size={13} />}
              onSuccess={() => {
                stopGuide();
                setVerifiedPay({ method: payMethod, total });
              }}
              onAction={() => {
                setVerifiedPay(null);
                const res = confirmSale();
                if (res) {
                  showNotice(`${res.method} de S/ ${res.total}.00 confirmado · Stock descontado`);
                  onSwitchModule(2);
                }
              }}
            />
          ) : (
            <TxButton
              label="Elegir productos"
              icon={<ArrowRight size={13} />}
              transact={false}
              onAction={() => onSwitchModule(0)}
            />
          )}
        </div>
      </div>
    );
  }

  // ================= PANTALLA 2: PEDIDOS Y CAJA DEL DÍA =================
  const latestSale = sales[0];
  const dailyTotal = sales.reduce((sum, r) => sum + r.total, 0);
  const cashData = ['Yape', 'Plin', 'Efectivo'].map((method) => {
    const monto = sales.filter((s) => s.method === method).reduce((sum, s) => sum + s.total, 0);
    const pct = dailyTotal > 0 ? Math.round((monto / dailyTotal) * 100) : 0;
    return {
      metodo: method,
      color: PAY_COLORS[method],
      monto,
      pct
    };
  });

  return (
    <div className="sys-view">
      <div className="sys-toolbar">
        <span className="sys-title">Caja del día · {todayLabel}</span>
        <strong className="sys-val-accent">
          <NumberFlow value={dailyTotal} prefix="S/ " suffix=".00" format={{ useGrouping: true }} />
        </strong>
      </div>

      <SimSequence stagger={0.12}>
        {latestSale && (
          <SimItem className="emp-latest-order">
            <div className="sys-row-main">
              <strong>Pedido #{latestSale.id} · {latestSale.dest}</strong>
              <span>Pagado por {latestSale.method} · S/ {latestSale.total}.00</span>
            </div>
            <button
              type="button"
              className={`sys-status-btn ${DISPATCH_TONE[latestSale.status] || 'tone-muted'}`}
              onClick={() => {
                stopGuide();
                const next = cycleLatestDispatch(latestSale.id);
                if (next) showNotice(`Pedido #${latestSale.id}: ${next}`);
              }}
            >
              {latestSale.status}
            </button>
          </SimItem>
        )}

        <SimItem className="emp-pay-breakdown">
          <div className="emp-pay-header">
            <span className="sys-micro-label">Ingresos por medio de cobro</span>
            <span className="emp-pay-count">{sales.length} cobros</span>
          </div>

          <div className="emp-pay-track" role="img" aria-label="Distribución proporcional de cobros">
            {cashData
              .filter((entry) => entry.monto > 0)
              .map((entry) => {
                const isDimmed = focusedMethod && focusedMethod !== entry.metodo;
                return (
                  <motion.span
                    key={entry.metodo}
                    className="emp-pay-segment"
                    style={{
                      backgroundColor: entry.color,
                      opacity: isDimmed ? 0.34 : 1
                    }}
                    initial={{ width: '0%' }}
                    animate={{ width: `${Math.max(4, (entry.monto / Math.max(1, dailyTotal)) * 100)}%` }}
                    transition={{ duration: 0.65, ease: APPLE_EASE }}
                  />
                );
              })}
          </div>

          <div className="emp-pay-rows">
            {cashData.map((entry) => {
              const isFocused = focusedMethod === entry.metodo;
              return (
                <div
                  key={entry.metodo}
                  className={`emp-pay-row ${isFocused ? 'emp-pay-row-active' : ''}`}
                  onMouseEnter={() => setFocusedMethod(entry.metodo)}
                  onMouseLeave={() => setFocusedMethod(null)}
                >
                  <div className="emp-pay-method">
                    <span className="emp-pay-dot" style={{ backgroundColor: entry.color }} aria-hidden="true" />
                    <span className="emp-pay-name">{entry.metodo}</span>
                  </div>
                  <div className="emp-pay-figures">
                    <span className="emp-pay-pct">{entry.pct}%</span>
                    <strong className="emp-pay-amount">
                      <NumberFlow value={entry.monto} prefix="S/ " suffix=".00" format={{ useGrouping: true }} />
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        </SimItem>
      </SimSequence>

      <div className="sys-footer-bar">
        <span className="sys-hint">Stock y caja sincronizados</span>
        <TxButton
          label="Nueva venta"
          icon={<ArrowRight size={13} />}
          transact={false}
          onAction={() => onSwitchModule(0)}
        />
      </div>
    </div>
  );
}
