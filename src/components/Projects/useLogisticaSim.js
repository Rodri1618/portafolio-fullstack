import { useState } from 'react';

export const INITIAL_LOG_SHIPMENTS = [
  {
    id: '8821',
    route: 'Ate → Surco',
    pkgs: 18,
    vehicle: 'Furgón 01',
    guide: 'T001-08821',
    status: 'En camino',
    progress: 65,
    eta: 12
  },
  {
    id: '8824',
    route: 'Callao → Miraflores',
    pkgs: 9,
    vehicle: 'Moto Courier',
    guide: 'T001-08824',
    status: 'En camino',
    progress: 40,
    eta: 22
  },
  {
    id: '8829',
    route: 'Lince → San Isidro',
    pkgs: 14,
    vehicle: 'Furgón 02',
    guide: 'T001-08829',
    status: 'Entregado',
    progress: 100,
    eta: 0
  }
];

/**
 * State hook for the Peruvian Fleet GPS, Guía de Remisión & POD signature simulator.
 */
export function useLogisticaSim() {
  const [shipments, setShipments] = useState(INITIAL_LOG_SHIPMENTS);
  const [selectedShipId, setSelectedShipId] = useState('8821');
  const [hasSignature, setHasSignature] = useState(false);

  const activeShip = shipments.find((s) => s.id === selectedShipId) || shipments[0];

  const cycleVehicle = (id) => {
    let nextVan = '';
    setShipments((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        nextVan = s.vehicle === 'Moto Courier' ? 'Furgón 01' : 'Moto Courier';
        return { ...s, vehicle: nextVan };
      })
    );
    return nextVan;
  };

  const advanceRoute = () => {
    let nextPct = 0;
    setShipments((prev) =>
      prev.map((s) => {
        if (s.id !== selectedShipId) return s;
        nextPct = s.progress >= 95 ? 100 : Math.min(100, s.progress + 25);
        return {
          ...s,
          progress: nextPct,
          eta: nextPct === 100 ? 0 : Math.max(4, Math.round((100 - nextPct) * 0.35)),
          status: nextPct === 100 ? 'Entregado' : 'En camino'
        };
      })
    );
    return nextPct;
  };

  const markDelivered = () => {
    setShipments((prev) =>
      prev.map((s) =>
        s.id === selectedShipId ? { ...s, progress: 100, eta: 0, status: 'Entregado' } : s
      )
    );
  };

  const onRouteCount = shipments.filter((s) => s.status === 'En camino').length;
  const sidebarSummary = `${onRouteCount} en ruta · Envío #${activeShip.id}`;

  return {
    shipments,
    selectedShipId,
    setSelectedShipId,
    activeShip,
    hasSignature,
    setHasSignature,
    cycleVehicle,
    advanceRoute,
    markDelivered,
    onRouteCount,
    sidebarSummary
  };
}
