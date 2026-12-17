import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const DEMAND_ZONES = [
  { name: 'Miraflores', coords: [-12.1195, -77.029], radius: 1350, orders: 148, color: '#ef4444' },
  { name: 'San Isidro', coords: [-12.0977, -77.0365], radius: 1200, orders: 124, color: '#f97316' },
  { name: 'Surco', coords: [-12.138, -76.993], radius: 1450, orders: 109, color: '#f59e0b' },
  { name: 'San Borja', coords: [-12.106, -76.999], radius: 980, orders: 76, color: '#10b981' },
  { name: 'Ate / Industria', coords: [-12.044, -76.942], radius: 1300, orders: 64, color: '#3b82f6' }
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

/**
 * Real interactive Leaflet map supporting district heat zones and live GPS routes in Lima.
 */
const LimaGeoMap = ({ mode = 'heatmap', shipmentId = '8821', progress = 65, height = 210 }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const tileRef = useRef(null);
  const overlayRef = useRef(null);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.getAttribute('data-theme') !== 'light' : true
  );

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
      center: [-12.095, -77.005],
      zoom: 12,
      zoomSnap: 0.25,
      zoomControl: true,
      attributionControl: false,
      scrollWheelZoom: false
    });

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

    // ArcGIS Canvas Basemaps: sin API key y con CORS habilitado para local y producción
    const baseUrl = isDark
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';

    const refUrl = isDark
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';

    L.tileLayer(baseUrl, {
      maxZoom: 18,
      maxNativeZoom: 16
    }).addTo(tileGroup);

    L.tileLayer(refUrl, {
      maxZoom: 18,
      maxNativeZoom: 16
    }).addTo(tileGroup);
  }, [isDark]);

  useEffect(() => {
    const map = mapRef.current;
    const overlay = overlayRef.current;
    if (!map || !overlay) return;

    overlay.clearLayers();

    if (mode === 'heatmap') {
      DEMAND_ZONES.forEach((zone) => {
        L.circle(zone.coords, {
          radius: zone.radius,
          color: 'transparent',
          fillColor: zone.color,
          fillOpacity: 0.16
        }).addTo(overlay);

        L.circle(zone.coords, {
          radius: zone.radius * 0.55,
          color: zone.color,
          weight: 1,
          opacity: 0.55,
          fillColor: zone.color,
          fillOpacity: 0.34
        })
          .bindTooltip(`${zone.name} · ${zone.orders} pedidos`, { direction: 'top' })
          .addTo(overlay);
      });
      const zoneBounds = L.latLngBounds(DEMAND_ZONES.map((z) => z.coords));
      map.fitBounds(zoneBounds, { padding: [32, 32], maxZoom: 12, animate: false });
      return;
    }

    // Live GPS Route Mode
    const pts = ROUTES_BY_ID[shipmentId] || ROUTES_BY_ID['8821'];
    const currentPos = interpolateRoute(pts, progress);

    L.polyline(pts, {
      color: isDark ? 'rgba(148, 163, 184, 0.5)' : 'rgba(71, 85, 105, 0.45)',
      weight: 3,
      dashArray: '6 6'
    }).addTo(overlay);

    L.polyline([pts[0], currentPos], {
      color: '#10b981',
      weight: 3.5
    }).addTo(overlay);

    const originIcon = L.divIcon({
      className: 'gps-pin-origin',
      iconSize: [10, 10],
      iconAnchor: [5, 5]
    });
    const destIcon = L.divIcon({
      className: 'gps-pin-dest',
      iconSize: [12, 12],
      iconAnchor: [6, 6]
    });
    const vanIcon = L.divIcon({
      className: 'gps-pin-live',
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    L.marker(pts[0], { icon: originIcon }).bindTooltip('Salida almacén').addTo(overlay);
    L.marker(pts[pts.length - 1], { icon: destIcon }).bindTooltip('Punto de entrega').addTo(overlay);
    L.marker(currentPos, { icon: vanIcon })
      .bindTooltip(`En ruta · ${progress}%`, { permanent: false, direction: 'top' })
      .addTo(overlay);

    const bounds = L.latLngBounds(pts);
    map.fitBounds(bounds, { padding: [26, 26], animate: true });
  }, [mode, shipmentId, progress, isDark]);

  return (
    <div
      ref={containerRef}
      className="lima-leaflet-map"
      style={{ height: `${height}px` }}
      aria-label="Mapa interactivo de Lima"
    />
  );
};

export default LimaGeoMap;
