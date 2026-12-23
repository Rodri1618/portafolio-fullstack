import { motion, AnimatePresence } from 'framer-motion';
import { DayPicker } from 'react-day-picker';
import { es as rdpEs } from 'react-day-picker/locale';
import 'react-day-picker/style.css';
import { QRCodeSVG } from 'qrcode.react';
import NumberFlow from '@number-flow/react';
import * as Switch from '@radix-ui/react-switch';
import { ArrowRight, Clock, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { SimSequence, SimItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import { TxButton } from './TxButton';

const CHECKIN_TONE = {
  Confirmada: 'tone-green',
  'En sala': 'tone-blue',
  Atendida: 'tone-amber'
};

/**
 * Clean, visual Peruvian Clinic & Specialist Booking simulator:
 * 1. Visual specialist & specialty selector with real studio doctor portraits
 * 2. Real react-day-picker calendar + time slot + Presencial/Teleconsulta + EPS toggle
 * 3. Instant QR entry pass with clickable check-in status & WhatsApp reminder
 */
export default function ClinicasSimulator({ agenda, screen, onSwitchModule, stopGuide, showNotice }) {
  const {
    doctors,
    doctorId,
    setDoctorId,
    activeDoc,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    modality,
    setModality,
    coverage,
    setCoverage,
    waReminder,
    setWaReminder,
    fee,
    formattedDate,
    bookingCode,
    checkInStatus,
    waSent,
    setWaSent,
    confirmBooking,
    cycleCheckIn
  } = agenda;

  // ================= PANTALLA 0: ESPECIALIDAD & MÉDICO =================
  if (screen === 0) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">Reserva tu consulta</span>
          <span className="cli-eps-pill">
            <ShieldCheck size={12} aria-hidden="true" />
            <span>EPS y Particular</span>
          </span>
        </div>

        <SimSequence className="emp-store-grid cli-doctors-grid" stagger={0.12}>
          {doctors.map((doc) => {
            const isSelected = doc.id === doctorId;
            return (
              <SimItem
                key={doc.id}
                as="button"
                type="button"
                className={`emp-product-tile cli-doctor-tile ${isSelected ? 'emp-tile-active' : ''}`}
                onClick={() => {
                  stopGuide();
                  setDoctorId(doc.id);
                }}
              >
                <div className="emp-product-photo-wrap cli-photo-wrap">
                  <img src={doc.image} alt={doc.doctor} className="emp-product-photo cli-doctor-photo" loading="lazy" />
                  <span className="emp-stock-badge">{doc.nextSlot}</span>
                </div>

                <div className="cli-doctor-meta">
                  <strong>{doc.specialty}</strong>
                  <span>{doc.doctor}</span>
                  <span className="cli-price-line">Desde S/ {doc.epsPrice}</span>
                </div>
              </SimItem>
            );
          })}
        </SimSequence>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep sys-hint-split">
            <span className="sys-hint-label">{activeDoc.doctor}</span>
            <span aria-hidden="true">·</span>
            <strong className="sys-val-accent">
              <NumberFlow value={fee} prefix="S/ " suffix=".00" />
            </strong>
          </span>
          <TxButton
            label="Elegir horario"
            icon={<ArrowRight size={13} />}
            transact={false}
            onAction={() => onSwitchModule(1)}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 1: CALENDARIO & COBERTURA =================
  if (screen === 1) {
    return (
      <div className="sys-view">
        <div className="sys-toolbar">
          <span className="sys-title">{activeDoc.specialty} · {activeDoc.doctor}</span>
          <span className="sys-hint">{formattedDate} · {selectedTime}</span>
        </div>

        <SimSequence className="sys-calendar-layout" stagger={0.12}>
          <SimItem className="sys-daypicker-wrap">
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
          </SimItem>

          <SimItem className="sys-calendar-side">
            <div className="sys-field-block">
              <span className="sys-micro-label cli-label-row">
                <Clock size={12} aria-hidden="true" />
                <span>Hora disponible</span>
              </span>
              <div className="cli-time-grid" role="group" aria-label="Hora disponible">
                {['09:30', '11:00', '16:30'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={selectedTime === t}
                    className={`cli-time-btn ${selectedTime === t ? 'cli-time-active' : ''}`}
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
              <span className="sys-micro-label">Modalidad</span>
              <div className="cli-seg-track" role="group" aria-label="Modalidad">
                {['Presencial', 'Teleconsulta'].map((mod) => (
                  <button
                    key={mod}
                    type="button"
                    aria-pressed={modality === mod}
                    className={`cli-seg-option ${modality === mod ? 'cli-seg-active' : ''}`}
                    onClick={() => {
                      stopGuide();
                      setModality(mod);
                    }}
                  >
                    {mod}
                  </button>
                ))}
              </div>
            </div>

            <div className="sys-field-block">
              <span className="sys-micro-label">Cobertura y tarifa</span>
              <div className="cli-seg-track" role="group" aria-label="Cobertura y tarifa">
                <button
                  type="button"
                  aria-pressed={coverage === 'eps'}
                  className={`cli-seg-option ${coverage === 'eps' ? 'cli-seg-active' : ''}`}
                  onClick={() => {
                    stopGuide();
                    setCoverage('eps');
                  }}
                >
                  EPS · S/ {activeDoc.epsPrice}
                </button>
                <button
                  type="button"
                  aria-pressed={coverage === 'particular'}
                  className={`cli-seg-option ${coverage === 'particular' ? 'cli-seg-active' : ''}`}
                  onClick={() => {
                    stopGuide();
                    setCoverage('particular');
                  }}
                >
                  Particular · S/ {activeDoc.regularPrice}
                </button>
              </div>
            </div>

            <div className="cli-reminder-row">
              <label htmlFor="wa-rem-switch" className="cli-reminder-label">
                <MessageCircle size={13} aria-hidden="true" />
                <span>Aviso WhatsApp (-24h)</span>
              </label>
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
          </SimItem>
        </SimSequence>

        <div className="sys-footer-bar">
          <span className="sys-hint sys-hint-keep">
            Consulta:{' '}
            <strong className="sys-val-accent">
              <NumberFlow value={fee} prefix="S/ " suffix=".00" />
            </strong>
          </span>
          <TxButton
            label="Confirmar cita"
            processingLabel="Reservando..."
            successLabel="¡Cita confirmada!"
            icon={<ArrowRight size={13} />}
            onAction={() => {
              stopGuide();
              const res = confirmBooking();
              showNotice(`Cita ${res.code} confirmada · ${res.date} ${res.time}`);
              onSwitchModule(2);
            }}
          />
        </div>
      </div>
    );
  }

  // ================= PANTALLA 2: PASE QR & CHECK-IN =================
  const clinicQrValue = `CITA|${bookingCode}|${activeDoc.specialty}|${formattedDate}|${selectedTime}|${modality}|S/${fee}`;

  return (
    <div className="sys-view">
      <div className="sys-toolbar">
        <span className="sys-title">Pase #{bookingCode}</span>
        <AnimatePresence mode="wait">
          <motion.button
            key={checkInStatus}
            type="button"
            className={`sys-status-btn ${CHECKIN_TONE[checkInStatus] || 'tone-green'}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2, ease: APPLE_EASE }}
            onClick={() => {
              stopGuide();
              const next = cycleCheckIn();
              showNotice(`Cita #${bookingCode}: ${next}`);
            }}
          >
            {checkInStatus}
          </motion.button>
        </AnimatePresence>
      </div>

      <SimSequence className="cli-pass-board" stagger={0.12}>
        <SimItem className="cli-pass-qr-col">
          <div className="sys-qr-frame">
            <QRCodeSVG
              value={clinicQrValue}
              size={84}
              bgColor="#ffffff"
              fgColor="#0f172a"
              level="M"
            />
          </div>
          <span className="cli-pass-code">#{bookingCode}</span>
        </SimItem>

        <SimItem className="cli-pass-center">
          <div className="cli-pass-doc-row">
            <img src={activeDoc.image} alt={activeDoc.doctor} className="cli-mini-avatar" />
            <div>
              <strong>{activeDoc.specialty}</strong>
              <span>{activeDoc.doctor} · {activeDoc.cmp}</span>
            </div>
          </div>

          <div className="cli-pass-specs">
            <div className="cli-pass-spec">
              <span>Fecha</span>
              <strong>{formattedDate}</strong>
            </div>
            <div className="cli-pass-spec">
              <span>Hora</span>
              <strong>{selectedTime}</strong>
            </div>
            <div className="cli-pass-spec">
              <span>Modalidad</span>
              <strong>{modality}</strong>
            </div>
            <div className="cli-pass-spec">
              <span>Recordatorio</span>
              <strong>{waReminder ? 'WhatsApp -24h' : 'Sin aviso'}</strong>
            </div>
          </div>
        </SimItem>

        <SimItem className="cli-pass-total-col">
          <span className="cli-pass-tariff-tag">
            Tarifa {coverage === 'eps' ? 'EPS' : 'Particular'}
          </span>
          <strong className="cli-pass-amount">
            <NumberFlow value={fee} prefix="S/ " suffix=".00" className="sys-number-flow" />
          </strong>
          <span className="cli-pass-gate">Check-in en recepción</span>
        </SimItem>
      </SimSequence>

      <div className="sys-footer-bar">
        <TxButton
          variant="chip"
          label={waSent ? 'Pase enviado ✓' : 'Por WhatsApp'}
          processingLabel="Enviando..."
          successLabel="Pase enviado"
          holdSuccess
          icon={<Send size={12} />}
          onAction={() => {
            stopGuide();
            setWaSent(true);
            showNotice(`Pase #${bookingCode} enviado por WhatsApp`);
          }}
        />
        <TxButton
          label="Nueva reserva"
          icon={<ArrowRight size={13} />}
          transact={false}
          onAction={() => onSwitchModule(0)}
        />
      </div>
    </div>
  );
}
