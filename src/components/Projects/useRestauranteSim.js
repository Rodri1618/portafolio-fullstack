import { useState } from 'react';

export const REST_TABLES = ['Mesa 02', 'Mesa 04', 'Terraza'];

export const REST_MENU = [
  {
    id: 'ceviche',
    name: 'Ceviche Clásico',
    price: 48,
    prepMin: 6,
    image: '/solutions/restaurant-dish.webp'
  },
  {
    id: 'lomo',
    name: 'Lomo Saltado',
    price: 54,
    prepMin: 10,
    image: '/solutions/dish-lomo.webp'
  },
  {
    id: 'chicha',
    name: 'Jarra Chicha',
    price: 18,
    prepMin: 3,
    image: '/solutions/dish-chicha.webp'
  }
];

export const KITCHEN_STAGES = ['Recibido', 'Preparando', 'Listo'];

/**
 * State hook for the Peruvian Restaurant Carta QR, Live Kitchen KDS & Table Split simulator.
 */
export function useRestauranteSim() {
  const [activeTable, setActiveTable] = useState('Mesa 04');
  const [orderMap, setOrderMap] = useState({ ceviche: 2, lomo: 1, chicha: 1 });
  const [comandaSeq, setComandaSeq] = useState(204);
  const [kitchenStep, setKitchenStep] = useState(1); // 0: Recibido, 1: Preparando, 2: Listo
  const [platedMap, setPlatedMap] = useState({ chicha: true });
  const [splitPeople, setSplitPeople] = useState(2);
  const [tipPct, setTipPct] = useState(10); // 0 | 10
  const [paid, setPaid] = useState(false);

  const activeDishes = REST_MENU.filter((d) => (orderMap[d.id] || 0) > 0);
  const totalItems = activeDishes.reduce((sum, d) => sum + (orderMap[d.id] || 0), 0);
  const subtotal = activeDishes.reduce((sum, d) => sum + (orderMap[d.id] || 0) * d.price, 0);
  const tipAmount = Math.round(subtotal * (tipPct / 100));
  const grandTotal = subtotal + tipAmount;
  const perPersonAmount = Math.round((grandTotal / splitPeople) * 100) / 100;

  const updateDishQty = (dishId, delta) => {
    setPaid(false);
    setOrderMap((prev) => ({
      ...prev,
      [dishId]: Math.max(0, Math.min(8, (prev[dishId] || 0) + delta))
    }));
  };

  const sendToKitchen = () => {
    if (totalItems === 0) return null;
    const nextSeq = comandaSeq + 1;
    setComandaSeq(nextSeq);
    setKitchenStep(0);
    setPlatedMap({});
    setPaid(false);
    return { seq: nextSeq, table: activeTable };
  };

  const toggleDishPlated = (dishId) => {
    setPlatedMap((prev) => ({ ...prev, [dishId]: !prev[dishId] }));
  };

  const advanceKitchen = () => {
    const next = (kitchenStep + 1) % KITCHEN_STAGES.length;
    setKitchenStep(next);
    return KITCHEN_STAGES[next];
  };

  const sidebarSummary = `${activeTable} · S/ ${grandTotal}`;

  return {
    tables: REST_TABLES,
    menu: REST_MENU,
    stages: KITCHEN_STAGES,
    activeTable,
    setActiveTable,
    orderMap,
    activeDishes,
    totalItems,
    subtotal,
    tipPct,
    setTipPct,
    tipAmount,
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
    advanceKitchen,
    sidebarSummary
  };
}
