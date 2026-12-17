import { useState } from 'react';

export const INMO_UNITS = [
  {
    id: '402',
    shortLabel: 'Flat 402',
    area: '78 m²',
    spec: '2 dorm · Balcón',
    price: 145000,
    badge: 'Disponible',
    image: '/solutions/apt-flat.webp'
  },
  {
    id: '604',
    shortLabel: 'Flat 604',
    area: '108 m²',
    spec: '3 dorm · Isla mármol',
    price: 195000,
    badge: 'Disponible',
    image: '/solutions/apt-kitchen.webp'
  },
  {
    id: '901',
    shortLabel: 'Dúplex 901',
    area: '138 m²',
    spec: '3 dorm · Terraza',
    price: 248000,
    badge: 'Último',
    image: '/solutions/real-estate-apt.webp'
  }
];

export const VISIT_SLOTS = ['Hoy 4:00 p. m.', 'Sáb 11:00 a. m.'];

/**
 * State hook for the Peruvian Real Estate buyer & mortgage simulator.
 */
export function useInmobiliariaSim() {
  const [unitId, setUnitId] = useState('402');
  const [currency, setCurrency] = useState('USD'); // 'USD' | 'PEN'
  const [downPct, setDownPct] = useState(20);
  const [years, setYears] = useState(20);
  const [visitSlot, setVisitSlot] = useState(VISIT_SLOTS[0]);
  const [waSent, setWaSent] = useState(false);

  const activeUnit = INMO_UNITS.find((u) => u.id === unitId) || INMO_UNITS[0];

  const monthlyAmount = (() => {
    const principal = activeUnit.price * (1 - downPct / 100);
    const rate = 0.075 / 12;
    const months = years * 12;
    const usdMonthly = (principal * rate) / (1 - Math.pow(1 + rate, -months));
    return currency === 'USD' ? Math.round(usdMonthly) : Math.round(usdMonthly * 3.75);
  })();

  const displayUnitPrice =
    currency === 'USD'
      ? `$ ${activeUnit.price.toLocaleString('en-US')}`
      : `S/ ${Math.round(activeUnit.price * 3.75).toLocaleString('en-US')}`;

  const sidebarSummary = `${activeUnit.shortLabel} · $${activeUnit.price.toLocaleString('en-US')}`;

  return {
    units: INMO_UNITS,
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
    displayUnitPrice,
    sidebarSummary
  };
}
