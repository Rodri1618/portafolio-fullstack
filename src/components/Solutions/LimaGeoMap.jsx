import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const DEMAND_ZONES = [
  {
    id: 'miraflores',
    name: 'Miraflores',
    coords: [-12.1195, -77.029],
    radius: 1350,
    orders: 148,
    growth: '+28%',
    color: '#2997ff'
  },
  {
    id: 'san-isidro',
    name: 'San Isidro',
    coords: [-12.0977, -77.0365],
    radius: 1200,
    orders: 124,
    growth: '+22%',
    color: '#2997ff'
  },
  {
    id: 'surco',
    name: 'Surco',
    coords: [-12.138, -76.993],
    radius: 1400,
    orders: 109,
    growth: '+19%',
    color: '#38bdf8'
  },
  {
    id: 'san-borja',
    name: 'San Borja',
    coords: [-12.106, -76.999],
    radius: 1020,
    orders: 76,
    growth: '+15%',
    color: '#38bdf8'
  },
  {
    id: 'ate',
    name: 'Ate',
    coords: [-12.044, -76.942],
    radius: 1250,
    orders: 64,
    growth: '+34%',
    color: '#30d158'
  }
];

const ROUTES_BY_ID = {
  '8821': [
    [-12.046, -76.948],
    [-12.082, -76.976],
    [-12.112, -76.996],
    [-12.136, -76.993]
  ],
  '8824': [
    [-12.056, -77.118],
    [-12.078, -77.082],
    [-12.102, -77.052],
    [-12.121, -77.03]
  ],
  '8829': [
    [-12.085, -77.034],
    [-12.092, -77.036],
    [-12.099, -77.037]
  ]
};

function interpolateRoute(points, pct) {
  if (!points || points.length === 0) return [-12.105, -77.02];
  if (pct <= 0) return points[0];
  if (pct >= 100) return points[points.length - 1];
  const scaled = (pct / 100) * (points.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const p1 = points[idx];
  const p2 = points[Math.min(points.length - 1, idx + 1)];
  return [p1[0] + (p2[0] - p1[0]) * frac, p1[1] + (p2[1] - p1[1]) * frac];
}

function buildProgressPath(points, pct) {
  if (!points || points.length === 0) return [];
  if (pct <= 0) return [points[0]];
  if (pct >= 100) return points;
  const scaled = (pct / 100) * (points.length - 1);
  const idx = Math.floor(scaled);
  const head = interpolateRoute(points, pct);
  return [...points.slice(0, idx + 1), head];
}

/**
 * Interactive minimalist Apple-inspired Leaflet map supporting:
 * - Soft luminous district demand hotspots with clickable district zoom HUD (heatmap mode)
 * - Accurate multi-segment live GPS dispatch tracking (route mode)
 */
const LimaGeoMap = ({ mode = 'heatmap', shipmentId = '8821', progress = 65, height = 210 }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const overlayRef = useRef(null);
  const [selectedZoneId, setSelectedZoneId] = useState('miraflores');
  const [zoomedZone, setZoomedZone] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') !== 'light' : true
  );

  const activeZone = DEMAND_ZONES.find((z) => z.id === selectedZoneId) || DEMAND_ZONES[0];

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const obs = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') !== 'light');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return undefined;

    const map = L.map(el, {
      center: [-12.098, -77.005],
      zoom: 12,
      zoomSnap: 0.25,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    const tileGroup = L.layerGroup().addTo(map);
    const overlay = L.layerGroup().addTo(map);
    mapRef.current = map;
    tileRef.current = tileGroup;
    overlayRef.current = overlay;

    const invalidateTimer = window.setTimeout(() => {
      map.invalidateSize({ animate: false });
    }, 180);

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        map.invalidateSize({ animate: false });
      });
      observer.observe(el);
    }

    return () => {
      window.clearTimeout(invalidateTimer);
      if (observer) observer.disconnect();
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      overlayRef.current = null;
    };
  }, []);

  useEffect(() => {
    const tileGroup = tileRef.current;
    if (!tileGroup) return;

    tileGroup.clearLayers();

    // ArcGIS World Street Map (sin API key y CORS habilitado) con estilización Apple Maps por CSS
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        maxNativeZoom: 18
      }
    ).addTo(tileGroup);
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const overlay = overlayRef.current;
    if (!map || !overlay) return;

    overlay.clearLayers();

    if (mode === 'heatmap') {
      DEMAND_ZONES.forEach((zone) => {
        const isSelected = zone.id === selectedZoneId;

        // Soft ambient borderless outer glow
        L.circle(zone.coords, {
          radius: zone.radius * (isSelected ? 1.18 : 0.96),
          stroke: false,
          fillColor: zone.color,
          fillOpacity: isSelected ? (isDark ? 0.2 : 0.16) : isDark ? 0.1 : 0.08
        }).addTo(overlay);

        // Soft inner core bloom (zero hard outline stroke)
        L.circle(zone.coords, {
          radius: zone.radius * 0.5,
          stroke: false,
          fillColor: zone.color,
          fillOpacity: isSelected ? (isDark ? 0.34 : 0.28) : isDark ? 0.2 : 0.16
        }).addTo(overlay);

        // Minimalist pinpoint marker (pulsing halo on selected zone)
        const dotIcon = L.divIcon({
          className: `gps-zone-pin ${isSelected ? 'gps-zone-pin-active' : ''}`,
          html: `<span style="--pin-color:${zone.color}"></span>`,
          iconSize: isSelected ? [14, 14] : [10, 10],
          iconAnchor: isSelected ? [7, 7] : [5, 5]
        });

        const marker = L.marker(zone.coords, { icon: dotIcon })
          .bindTooltip(`${zone.name} · ${zone.orders} pedidos`, {
            direction: 'top',
            offset: [0, -6],
            className: 'lima-glass-tooltip'
          })
          .on('click', () => {
            setSelectedZoneId(zone.id);
            setZoomedZone(true);
            map.flyTo(zone.coords, 13.25, { duration: 0.65 });
          })
          .addTo(overlay);

        if (isSelected && zoomedZone) {
          marker.openTooltip();
        }
      });

      if (!zoomedZone) {
        const zoneBounds = L.latLngBounds(DEMAND_ZONES.map((z) => z.coords));
        map.fitBounds(zoneBounds, { padding: [36, 42], maxZoom: 12.2, animate: false });
      }
      return;
    }

    // Live GPS Route Mode
    const pts = ROUTES_BY_ID[shipmentId] || ROUTES_BY_ID['8821'];
    const currentPos = interpolateRoute(pts, progress);
    const completedPts = buildProgressPath(pts, progress);

    L.polyline(pts, {
      color: isDark ? 'rgba(161, 161, 166, 0.35)' : 'rgba(81, 81, 84, 0.28)',
      weight: 2.5,
      dashArray: '5 6',
      lineCap: 'round'
    }).addTo(overlay);

    L.polyline(completedPts, {
      color: '#30d158',
      weight: 3.5,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(overlay);

    const originIcon = L.divIcon({
      className: 'gps-pin-origin',
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    });
    const destIcon = L.divIcon({
      className: 'gps-pin-dest',
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    });
    const vanIcon = L.divIcon({
      className: 'gps-pin-live',
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    L.marker(pts[0], { icon: originIcon })
      .bindTooltip('Salida almacén', { className: 'lima-glass-tooltip' })
      .addTo(overlay);
    L.marker(pts[pts.length - 1], { icon: destIcon })
      .bindTooltip('Destino cliente', { className: 'lima-glass-tooltip' })
      .addTo(overlay);
    L.marker(currentPos, { icon: vanIcon })
      .bindTooltip(`En ruta · ${progress}%`, {
        permanent: false,
        direction: 'top',
        offset: [0, -6],
        className: 'lima-glass-tooltip'
      })
      .addTo(overlay);

    const bounds = L.latLngBounds(pts);
    map.fitBounds(bounds, { padding: [28, 28], animate: true });
  }, [mode, shipmentId, progress, isDark, selectedZoneId, zoomedZone]);

  const handleSelectZoneChip = (zone) => {
    const map = mapRef.current;
    if (selectedZoneId === zone.id && zoomedZone) {
      setZoomedZone(false);
      if (map) {
        const zoneBounds = L.latLngBounds(DEMAND_ZONES.map((z) => z.coords));
        map.fitBounds(zoneBounds, { padding: [36, 42], maxZoom: 12.2, animate: true });
      }
      return;
    }

    setSelectedZoneId(zone.id);
    setZoomedZone(true);
    if (map) {
      map.flyTo(zone.coords, 13.25, { duration: 0.65 });
    }
  };

  return (
    <div className="lima-map-shell">
      <div
        ref={containerRef}
        className="lima-leaflet-map"
        style={{ height: `${height}px` }}
        aria-label="Mapa interactivo de Lima"
      />

      {mode === 'heatmap' && (
        <>
          <div className="lima-map-hud" aria-live="polite">
            <span className="lima-hud-dot" style={{ backgroundColor: activeZone.color }} aria-hidden="true" />
            <strong>{activeZone.name}</strong>
            <span className="lima-hud-meta">{activeZone.orders} pedidos</span>
            <span className="lima-hud-growth">{activeZone.growth}</span>
          </div>

          <div className="lima-zone-strip" role="group" aria-label="Distritos con demanda en Lima">
            {DEMAND_ZONES.map((zone) => {
              const isSelected = zone.id === selectedZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => handleSelectZoneChip(zone)}
                  className={`lima-zone-chip ${isSelected ? 'lima-zone-chip-active' : ''}`}
                >
                  <span className="lima-chip-dot" style={{ backgroundColor: zone.color }} aria-hidden="true" />
                  <span>{zone.name}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

export default LimaGeoMap;
