import { useState, useEffect, useRef, useMemo, lazy, Suspense } from 'react';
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
import { SiGoogleanalytics, SiGooglemaps, SiWhatsapp, SiGoogle } from 'react-icons/si';
import { RiOpenaiFill } from 'react-icons/ri';
import WebClickHeatmap from './WebClickHeatmap';

const LimaGeoMap = lazy(() => import('./LimaGeoMap'));

const INITIAL_LEADS = [
  { id: '1', name: 'Carlos Mendoza', source: 'whatsapp', intent: '30 licencias · WhatsApp', score: 94, level: 'Muy alto' },
  { id: '2', name: 'Andrea Paredes', source: 'whatsapp', intent: 'Catálogo web + Yape', score: 79, level: 'Alto' },
  { id: '3', name: 'Luis Gómez', source: 'google', intent: 'Orgánico Google · Consulta', score: 38, level: 'Curioso' }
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
          const isWa = row.source === 'whatsapp';
          return (
            <div className="gpt-lead-cell">
              <div className="gpt-lead-name-row">
                {isWa ? (
                  <SiWhatsapp size={11} className="gpt-src-wa" aria-hidden="true" />
                ) : (
                  <SiGoogle size={10} className="gpt-src-google" aria-hidden="true" />
                )}
                <strong>{row.name}</strong>
              </div>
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
      { id: '4', name: 'Sofía Torres', source: 'whatsapp', intent: 'Sistema 3 sedes · WhatsApp', score: 97, level: 'Muy alto' },
      ...prev
    ]);
  };

  return (
    <div ref={containerRef} className="visual-demo">
      <div className="demo-header-row">
        <div className="demo-live-group">
          <span className="demo-live-label">
            {mode === 'webheat' ? (
              <SiGoogleanalytics size={12} style={{ color: '#e37400' }} aria-hidden="true" />
            ) : mode === 'geomap' ? (
              <SiGooglemaps size={12} style={{ color: '#34a853' }} aria-hidden="true" />
            ) : (
              <RiOpenaiFill size={13} style={{ color: '#10a37f' }} aria-hidden="true" />
            )}
            <span>
              {mode === 'webheat'
                ? 'Google Analytics · Clics'
                : mode === 'geomap'
                ? 'Google Maps · Lima GPS'
                : 'OpenAI GPT · Leads'}
            </span>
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
            onPointerDown={() => setAutoCycle(false)}
          >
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
            onPointerDown={() => setAutoCycle(false)}
          >
            <Suspense fallback={<div style={{ height: 260 }} aria-hidden="true" />}>
              <LimaGeoMap mode="heatmap" height={260} />
            </Suspense>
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
            onPointerDown={() => setAutoCycle(false)}
          >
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
                  <AnimatePresence initial={false}>
                    {table.getRowModel().rows.map((row, idx) => (
                      <motion.tr
                        key={row.original.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.32, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {row.getAllCells().map((cell) => (
                          <td key={cell.id}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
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
