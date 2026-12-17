import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import {
  useTable,
  tableFeatures,
  rowSortingFeature,
  createSortedRowModel,
  sortFns,
  flexRender
} from '@tanstack/react-table';
import { Flame, MapPin, Sparkles, ArrowUpDown, Plus } from 'lucide-react';
import WebClickHeatmap from './WebClickHeatmap';
import LimaGeoMap from './LimaGeoMap';

const INITIAL_LEADS = [
  { id: '1', name: 'Carlos Mendoza', intent: '30 licencias empresa · Urgente', score: 94, level: 'Muy alto' },
  { id: '2', name: 'Andrea Paredes', intent: 'Catálogo web + Yape', score: 79, level: 'Alto' },
  { id: '3', name: 'Luis Gómez', intent: 'Solo consultando precios', score: 38, level: 'Curioso' }
];

const leadFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns
});

const SUB_VIEWS = [
  { id: 'webheat', label: 'Mapa calor web', icon: Flame },
  { id: 'geomap', label: 'Zonas GPS', icon: MapPin },
  { id: 'gpt', label: 'GPT Clientes', icon: Sparkles }
];

export default function IntelligenceDemo() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const [mode, setMode] = useState('webheat');
  const [autoCycle, setAutoCycle] = useState(true);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [addedLead, setAddedLead] = useState(false);

  useEffect(() => {
    if (!autoCycle || !isInView || prefersReduced) return;
    const timer = setInterval(() => {
      setMode((prev) => (prev === 'webheat' ? 'geomap' : prev === 'geomap' ? 'gpt' : 'webheat'));
    }, 6400);
    return () => clearInterval(timer);
  }, [autoCycle, isInView, prefersReduced]);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'name',
        header: 'Cliente',
        cell: (info) => {
          const row = info.row.original;
          return (
            <div className="gpt-lead-cell">
              <strong>{row.name}</strong>
              <span>{row.intent}</span>
            </div>
          );
        }
      },
      {
        accessorKey: 'score',
        header: 'Score IA',
        cell: (info) => {
          const row = info.row.original;
          const tone = row.score >= 85 ? 'tone-high' : row.score >= 65 ? 'tone-mid' : 'tone-low';
          return (
            <span className={`gpt-score-pill ${tone}`}>
              {row.score}% · {row.level}
            </span>
          );
        }
      }
    ],
    []
  );

  const table = useTable(
    {
      features: leadFeatures,
      data: leads,
      columns,
      initialState: {
        sorting: [{ id: 'score', desc: true }]
      }
    },
    (state) => ({ sorting: state.sorting })
  );

  const handleSimulateLead = () => {
    setAutoCycle(false);
    if (addedLead) return;
    setAddedLead(true);
    setLeads((prev) => [
      { id: '4', name: 'Sofía Torres', intent: 'Sistema para 3 sedes · Hoy', score: 97, level: 'Muy alto' },
      ...prev
    ]);
  };

  return (
    <div ref={containerRef} className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            <span className="demo-live-dot" aria-hidden="true" />
            <span>
              {mode === 'webheat'
                ? 'Mapa de calor térmico web'
                : mode === 'geomap'
                ? 'Mapa GPS de demanda en Lima'
                : 'GPT calificador de clientes'}
            </span>
          </span>
          <span className="demo-interactive-hint">
            {mode === 'webheat'
              ? 'Clic sobre la página para probar'
              : mode === 'geomap'
              ? 'Explora las zonas con más pedidos'
              : 'Ordena por interés de compra'}
          </span>
        </div>

        <div className="demo-pill-switch" role="tablist" aria-label="Herramientas de mapas e IA">
          {SUB_VIEWS.map((v) => {
            const isActive = mode === v.id;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setAutoCycle(false);
                  setMode(v.id);
                }}
                className={`demo-switch-btn ${isActive ? 'demo-switch-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="intelModePill"
                    className="demo-switch-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="demo-switch-label">{v.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {mode === 'webheat' && (
          <motion.div
            key="webheat"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="intel-panel"
          >
            <p className="intel-explain">
              Visualiza exactamente dónde miran y hacen clic tus visitantes antes de contactarte.
            </p>
            <WebClickHeatmap />
          </motion.div>
        )}

        {mode === 'geomap' && (
          <motion.div
            key="geomap"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="intel-panel"
          >
            <p className="intel-explain">
              Mapa GPS interactivo para ubicar distritos con mayor concentración de pedidos y entregas.
            </p>
            <LimaGeoMap mode="heatmap" height={230} />
          </motion.div>
        )}

        {mode === 'gpt' && (
          <motion.div
            key="gpt"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="intel-panel"
          >
            <p className="intel-explain">
              El asistente analiza cada mensaje y ordena primero a los clientes listos para comprar.
            </p>

            <div className="gpt-table-wrap">
              <table className="gpt-table">
                <thead>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th key={header.id}>
                          <button
                            type="button"
                            className="gpt-sort-btn"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <span>{flexRender(header.column.columnDef.header, header.getContext())}</span>
                            <ArrowUpDown size={11} />
                          </button>
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.map((row) => (
                    <tr key={row.id}>
                      {row.getAllCells().map((cell) => (
                        <td key={cell.id}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="gpt-action-row">
              <span className="dash-orders">
                Prioridad calculada automáticamente por intención
              </span>
              <button
                type="button"
                className="gpt-sim-btn"
                onClick={handleSimulateLead}
                disabled={addedLead}
              >
                <Plus size={12} />
                <span>{addedLead ? 'Lead 97% añadido ✓' : 'Simular mensaje nuevo'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
