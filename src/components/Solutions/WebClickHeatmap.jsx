import { useCallback, useEffect, useRef, useState } from 'react';
import SimpleHeat from 'simpleheat';
import { RotateCcw } from 'lucide-react';

const SEED_RATIO_POINTS = [
  { rx: 0.25, ry: 0.56, value: 92 }, // Botón principal WhatsApp
  { rx: 0.29, ry: 0.56, value: 84 },
  { rx: 0.22, ry: 0.54, value: 76 },
  { rx: 0.52, ry: 0.28, value: 58 }, // Titular Hero
  { rx: 0.72, ry: 0.45, value: 66 }, // Bloque precios/imagen
  { rx: 0.76, ry: 0.78, value: 74 }, // Catálogo card
  { rx: 0.48, ry: 0.8, value: 62 },  // Planes
  { rx: 0.19, ry: 0.8, value: 54 }
];

const HEAT_GRADIENT = {
  0.22: '#3b82f6',
  0.48: '#10b981',
  0.74: '#f59e0b',
  0.96: '#ef4444'
};

/**
 * Mapa de calor térmico interactivo sobre wireframe usando SimpleHeat (canvas strict-mode safe).
 */
const WebClickHeatmap = () => {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const heatInstanceRef = useRef(null);
  const pointsRef = useRef([...SEED_RATIO_POINTS]);
  const [clicksAdded, setClicksAdded] = useState(0);

  const renderHeatmap = useCallback(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const heat = heatInstanceRef.current;
    if (!stage || !canvas || !heat) return;

    const w = Math.round(stage.clientWidth);
    const h = Math.round(stage.clientHeight);
    if (w <= 0 || h <= 0) return;

    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;

    const scaledPoints = pointsRef.current.map((p) => [
      Math.round(p.rx * w),
      Math.round(p.ry * h),
      p.value
    ]);

    heat.data(scaledPoints).draw(0.08);
  }, []);

  const resetHeatmap = useCallback(() => {
    pointsRef.current = [...SEED_RATIO_POINTS];
    renderHeatmap();
    setClicksAdded(0);
  }, [renderHeatmap]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return undefined;

    const heat = new SimpleHeat(canvas)
      .radius(30, 22)
      .max(110)
      .gradient(HEAT_GRADIENT);

    heatInstanceRef.current = heat;
    renderHeatmap();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => renderHeatmap());
      observer.observe(stage);
    } else {
      window.addEventListener('resize', renderHeatmap);
    }

    return () => {
      if (observer) {
        observer.disconnect();
      } else {
        window.removeEventListener('resize', renderHeatmap);
      }
      heatInstanceRef.current = null;
    };
  }, [renderHeatmap]);

  const handleStageClick = (e) => {
    const stage = stageRef.current;
    const heat = heatInstanceRef.current;
    if (!stage || !heat) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;

    pointsRef.current = [...pointsRef.current, { rx, ry, value: 68 }];
    heat.add([x, y, 68]).draw(0.08);
    setClicksAdded((c) => c + 1);
  };

  return (
    <div className="web-heatmap-wrapper">
      <div
        ref={stageRef}
        className="web-heatmap-stage"
        onClick={handleStageClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            resetHeatmap();
          }
        }}
        aria-label="Simulación de mapa de calor web. Haz clic en cualquier zona para añadir calor."
      >
        <canvas ref={canvasRef} className="web-heatmap-canvas" aria-hidden="true" />
        {/* Mini estructura visual de una web real debajo del canvas térmico */}
        <div className="mock-site-wireframe" aria-hidden="true">
          <div className="mock-nav">
            <span className="mock-brand" />
            <div className="mock-links">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="mock-hero">
            <div className="mock-hero-left">
              <div className="mock-h1" />
              <div className="mock-h1 short" />
              <div className="mock-cta-pill">Cotizar por WhatsApp</div>
            </div>
            <div className="mock-hero-img" />
          </div>
          <div className="mock-cols">
            <div className="mock-col">Planes</div>
            <div className="mock-col">Precios</div>
            <div className="mock-col">Catálogo</div>
          </div>
        </div>
      </div>

      <div className="heatmap-legend-bar">
        <span className="dash-orders heatmap-desktop-hint">
          Haz clic en la página para simular interés ({clicksAdded > 0 ? `+${clicksAdded} clics` : 'zona caliente en botón WhatsApp'})
        </span>
        <span className="dash-orders heatmap-mobile-hint">
          {clicksAdded > 0 ? `+${clicksAdded} clics` : 'Toca el mapa para simular'}
        </span>
        {clicksAdded > 0 && (
          <button
            type="button"
            className="gpt-sim-btn"
            onClick={resetHeatmap}
          >
            <RotateCcw size={11} />
            <span>Reiniciar</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default WebClickHeatmap;
