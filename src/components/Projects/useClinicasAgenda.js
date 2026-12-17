import { useState } from 'react';
import { format } from 'date-fns';
import { es as dateFnsEs } from 'date-fns/locale';

export const CLINIC_DOCTORS = [
  {
    id: 'medicina',
    specialty: 'Medicina General',
    doctor: 'Dra. Valeria Soto',
    cmp: 'CMP 64218',
    epsPrice: 25,
    regularPrice: 90,
    nextSlot: 'Hoy 09:30',
    image: '/solutions/doctor-medicina.webp'
  },
  {
    id: 'odonto',
    specialty: 'Odontología',
    doctor: 'Dr. Mateo Paredes',
    cmp: 'COP 38104',
    epsPrice: 30,
    regularPrice: 110,
    nextSlot: 'Hoy 11:00',
    image: '/solutions/doctor-odonto.webp'
  },
  {
    id: 'pediatria',
    specialty: 'Pediatría',
    doctor: 'Dra. Camila Ríos',
    cmp: 'CMP 71590',
    epsPrice: 25,
    regularPrice: 95,
    nextSlot: 'Hoy 16:30',
    image: '/solutions/doctor-pediatria.webp'
  }
];

export const CLINIC_STATUS_CYCLE = ['Confirmada', 'En sala', 'Atendida'];

/**
 * State hook for the Peruvian Clinic booking & QR check-in simulator.
 */
export function useClinicasAgenda() {
  const [doctorId, setDoctorId] = useState('medicina');
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 11, 18));
  const [selectedTime, setSelectedTime] = useState('09:30');
  const [modality, setModality] = useState('Presencial'); // 'Presencial' | 'Teleconsulta'
  const [coverage, setCoverage] = useState('eps'); // 'eps' | 'particular'
  const [waReminder, setWaReminder] = useState(true);
  const [bookingSeq, setBookingSeq] = useState(2048);
  const [checkInStatus, setCheckInStatus] = useState('Confirmada');
  const [waSent, setWaSent] = useState(false);

  const activeDoc = CLINIC_DOCTORS.find((d) => d.id === doctorId) || CLINIC_DOCTORS[0];
  const fee = coverage === 'eps' ? activeDoc.epsPrice : activeDoc.regularPrice;
  const formattedDate = selectedDate
    ? format(selectedDate, "d 'de' MMM", { locale: dateFnsEs })
    : '18 dic';
  const bookingCode = `C-${bookingSeq}`;

  const confirmBooking = () => {
    const nextCode = `C-${bookingSeq + 1}`;
    setBookingSeq((n) => n + 1);
    setCheckInStatus('Confirmada');
    setWaSent(false);
    return {
      code: nextCode,
      doctor: activeDoc.doctor,
      specialty: activeDoc.specialty,
      date: formattedDate,
      time: selectedTime,
      modality
    };
  };

  const cycleCheckIn = () => {
    const next =
      CLINIC_STATUS_CYCLE[(CLINIC_STATUS_CYCLE.indexOf(checkInStatus) + 1) % CLINIC_STATUS_CYCLE.length];
    setCheckInStatus(next);
    return next;
  };

  const sidebarSummary = `${activeDoc.specialty} · S/ ${fee}`;

  return {
    doctors: CLINIC_DOCTORS,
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
    cycleCheckIn,
    sidebarSummary
  };
}
