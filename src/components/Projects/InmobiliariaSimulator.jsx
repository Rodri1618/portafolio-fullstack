import { motion, AnimatePresence } from 'framer-motion';
import * as Slider from '@radix-ui/react-slider';
import { QRCodeSVG } from 'qrcode.react';
import NumberFlow from '@number-flow/react';
import { ArrowRight, Send, Building2 } from 'lucide-react';
import { VISIT_SLOTS } from './useInmobiliariaSim';
import { SimSequence, SimItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import { TxButton } from './TxButton';

/**
 * Clean, buyer-first Peruvian Real Estate simulator:
 * 1. Visual apartment gallery with real architectural photos (.webp)
 * 2. Interactive mortgage & down-payment simulator (Radix Slider + Recharts Pie + NumberFlow)
 * 3. Instant Showroom Visit QR pass with saved financing summary
 */
export default function InmobiliariaSimulator({ sim, screen, onSwitchModule, stopGuide, showNotice }) {
  const {
    units,
    unitId,
    setUnitId,
    activeUnit,
    currency,
    setCurrency,
    downPct,
    setDownPct,
    years,
    setYears,
    visitSlot,
    setVisitSlot,
    waSent,
    setWaSent,
    monthlyAmount,
    displayUnitPrice
  } = sim;

  // ================= PANTALLA 0: GALERÍA VISUAL DE DPTOS =================
  if (screen === 0) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Edificio Prado · Miraflores</span>
          <span className="cli-eps-pill">
            <Building2 size={12} aria-hidden="true" />
            <span>Entrega inmediata</span>
          </span>
        </div>

        <SimSequence className="emp-store-grid" stagger={0.12}>
          {units.map((unit) => {
            const isSelected = unit.id === unitId;
            return (
              <SimItem
                key={unit.id}
                as="button"
                type="button"
                className={`emp-product-tile cli-doctor-tile ${isSelected ? 'emp-tile-active' : ''}`}
                onClick={() => {
                  stopGuide();
                  setUnitId(unit.id);
                  setWaSent(false);
                }}
              >
                <div className="emp-product-photo-wrap">
                  <img
                    src={unit.image}
                    alt={`${unit.shortLabel} - ${unit.spec}`}
                    className="emp-product-photo"
                    loading="lazy"
                  />
                  <span className="emp-stock-badge">{unit.badge}</span>
                </div>

                <div className="cli-doctor-meta">
                  <strong>{unit.shortLabel} · {unit.area}</strong>
                  <span>{unit.spec}</span>
                  <span className="cli-price-line">${unit.price.toLocaleString('en-US')}</span>
                </div>
              </SimItem>
            );
          })}
        </SimSequence>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep sys-hint-split">
            <span className="sys-hint-label">{activeUnit.shortLabel}</span>
            <span aria-hidden="true">·</span>
            <strong className="sys-val-accent">
              <NumberFlow value={activeUnit.price} prefix="$" format={{ useGrouping: true }} />
            </strong>
          </span>
          <TxButton
            label="Simular cuota"
            icon={<ArrowRight size={13} />}
            transact={false}
            onAction={() => onSwitchModule(1)}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: SIMULADOR HIPOTECARIO =================
  if (screen === 1) {
    const donutRadius = 35;
    const donutCircumference = 2 * Math.PI * donutRadius;
    const downArc = (downPct / 100) * donutCircumference;

    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">{activeUnit.shortLabel} · {displayUnitPrice}</span>
          <div className="sys-mini-tabs" role="tablist" aria-label="Moneda de simulación">
            <button
              type="button"
              role="tab"
              aria-selected={currency === 'USD'}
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
              role="tab"
              aria-selected={currency === 'PEN'}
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

        <SimSequence className="sys-finance-grid" stagger={0.12}>
          <SimItem className="sys-sliders-col">
            <div className="sys-slider-block">
              <div className="sys-slider-head">
                <span>Cuota inicial</span>
                <strong><NumberFlow value={downPct} suffix="%" /></strong>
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
                <span>Plazo crédito</span>
                <strong><NumberFlow value={years} suffix=" años" /></strong>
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
          </SimItem>

          <SimItem className="sys-donut-box">
            <svg width="88" height="88" viewBox="0 0 88 88" aria-label={`Inicial ${downPct}%, Banco ${100 - downPct}%`}>
              <circle
                cx="44"
                cy="44"
                r={donutRadius}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="12"
              />
              <circle
                cx="44"
                cy="44"
                r={donutRadius}
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeDasharray={`${downArc} ${donutCircumference}`}
                transform="rotate(-90 44 44)"
                style={{ transition: 'stroke-dasharray 0.32s cubic-bezier(0.22, 1, 0.36, 1)' }}
              />
            </svg>
            <div className="sys-donut-legend">
              <span><i style={{ background: '#10b981' }} />Inicial {downPct}%</span>
              <span><i style={{ background: '#3b82f6' }} />Banco {100 - downPct}%</span>
            </div>
          </SimItem>
        </SimSequence>

        <div className="sys-ledger">
          <div className="sys-ledger-row">
            <span>Cuota mensual estimada</span>
            <strong className="sys-val-accent">
              <NumberFlow
                value={monthlyAmount}
                prefix={currency === 'USD' ? '$ ' : 'S/ '}
                suffix=" / mes"
                format={{ useGrouping: true }}
              />
            </strong>
          </div>
        </div>

        <div className="sys-footer-bar">
          <span className="sys-hint">Desliza para simular al instante</span>
          <TxButton
            label="Agendar visita"
            processingLabel="Generando..."
            successLabel="¡Visita agendada!"
            icon={<ArrowRight size={13} />}
            onAction={() => {
              stopGuide();
              showNotice(`Evaluación guardada · ${activeUnit.shortLabel}`);
              onSwitchModule(2);
            }}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 2: PASE DE VISITA SHOWROOM =================
  const visitQrValue = `VISITA|PRADO|${activeUnit.shortLabel}|${visitSlot}|${currency}${monthlyAmount}/mes`;

  return (
    <div className="sys-view">
      <div className="sys-toolbar">
        <span className="sys-title">Visita al Showroom</span>
        <div className="sys-mini-tabs" role="tablist" aria-label="Horario de visita">
          {VISIT_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              role="tab"
              aria-selected={visitSlot === slot}
              className={visitSlot === slot ? 'mini-tab-on' : ''}
              onClick={() => {
                stopGuide();
                setVisitSlot(slot);
              }}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <SimSequence className="sys-pass-panel" stagger={0.12}>
        <SimItem>
          <AnimatePresence mode="wait">
            <motion.div
              key={visitSlot}
              className="sys-qr-frame"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22, ease: APPLE_EASE }}
            >
              <QRCodeSVG
                value={visitQrValue}
                size={84}
                bgColor="#ffffff"
                fgColor="#0f172a"
                level="M"
              />
            </motion.div>
          </AnimatePresence>
        </SimItem>

        <SimItem className="sys-pass-details">
          <div className="cli-pass-doc-row">
            <img src={activeUnit.image} alt={activeUnit.shortLabel} className="cli-mini-avatar" />
            <div>
              <strong>{activeUnit.shortLabel} · {activeUnit.area}</strong>
              <span>{visitSlot} · Sede Miraflores</span>
            </div>
          </div>
          <span>Inicial {downPct}% · {years} años</span>
          <span className="sys-amount-inline">
            Cuota:{' '}
            <NumberFlow
              value={monthlyAmount}
              prefix={currency === 'USD' ? '$ ' : 'S/ '}
              suffix=" / mes"
              format={{ useGrouping: true }}
            />
          </span>
        </SimItem>
      </SimSequence>

      <div className="sys-footer-bar">
        <TxButton
          variant="chip"
          label={waSent ? 'Pase enviado ✓' : 'Pase WhatsApp'}
          processingLabel="Enviando..."
          successLabel="Pase enviado"
          holdSuccess
          icon={<Send size={12} />}
          onAction={() => {
            stopGuide();
            setWaSent(true);
            showNotice(`Pase de visita (${activeUnit.shortLabel}) enviado por WhatsApp`);
          }}
        />
        <TxButton
          label="Departamentos"
          icon={<ArrowRight size={13} />}
          transact={false}
          onAction={() => onSwitchModule(0)}
        />
      </div>
    </div>
  );
}
