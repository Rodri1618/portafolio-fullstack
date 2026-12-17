import * as Slider from '@radix-ui/react-slider';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { QRCodeSVG } from 'qrcode.react';
import NumberFlow from '@number-flow/react';
import { ArrowRight, Send, Building2 } from 'lucide-react';
import { VISIT_SLOTS } from './useInmobiliariaSim';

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

        <div className="emp-store-grid">
          {units.map((unit) => {
            const isSelected = unit.id === unitId;
            return (
              <button
                key={unit.id}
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
              </button>
            );
          })}
        </div>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep">
            {activeUnit.shortLabel} ·{' '}
            <strong className="sys-val-accent">${activeUnit.price.toLocaleString('en-US')}</strong>
          </span>
          <button type="button" className="sys-primary-btn" onClick={() => onSwitchModule(1)}>
            <span>Simular cuota</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: SIMULADOR HIPOTECARIO =================
  if (screen === 1) {
    const pieData = [
      { name: 'Inicial', value: downPct, color: '#10b981' },
      { name: 'Banco', value: 100 - downPct, color: '#3b82f6' }
    ];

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
                <span>Plazo crédito</span>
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
          <button
            type="button"
            className="sys-primary-btn"
            onClick={() => {
              stopGuide();
              showNotice(`Evaluación guardada · ${activeUnit.shortLabel}`);
              onSwitchModule(2);
            }}
          >
            <span>Agendar visita</span>
            <ArrowRight size={13} />
          </button>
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

      <div className="sys-pass-panel">
        <div className="sys-qr-frame">
          <QRCodeSVG
            value={visitQrValue}
            size={84}
            bgColor="#ffffff"
            fgColor="#0f172a"
            level="M"
          />
        </div>
        <div className="sys-pass-details">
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
        </div>
      </div>

      <div className="sys-footer-bar">
        <button
          type="button"
          className="sys-action-chip"
          onClick={() => {
            stopGuide();
            setWaSent(true);
            showNotice(`Pase de visita (${activeUnit.shortLabel}) enviado por WhatsApp`);
          }}
        >
          <Send size={12} />
          <span>{waSent ? 'Pase enviado ✓' : 'Enviar pase WhatsApp'}</span>
        </button>
        <button type="button" className="sys-primary-btn" onClick={() => onSwitchModule(0)}>
          <span>Ver departamentos</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
}
