import { useCallback, useEffect, useRef, useState } from 'react';
import { getBiometricEngines, getFaceApiEngine } from './biometricEngine';

export const BIOMETRIA_USE_CASES = [
  { id: 'asistencia', label: 'Asistencia', actionLabel: 'Marcar ingreso', defaultUser: 'Carlos Mendoza' },
  { id: 'dni', label: 'Validar DNI', actionLabel: 'Verificar DNI', defaultUser: 'Andrea Paredes' },
  { id: 'acceso', label: 'Acceso', actionLabel: 'Dar acceso', defaultUser: 'Rodrigo Dulanto' }
];

export const MATCH_THRESHOLD_DOCUMENT = 55;
export const MATCH_THRESHOLD_SELFIE = 62;

function formatTimeNow() {
  return new Date().toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

/**
 * State hook for the Facial Biometrics simulator inside TechLaunchpad.
 */
export function useBiometriaSim() {
  const enginesRef = useRef(null);
  const faceApiRef = useRef(null);

  const [useCaseId, setUseCaseId] = useState('dni');
  const [userName, setUserName] = useState('Andrea Paredes');
  const [enrolled, setEnrolled] = useState(null);
  const [requireLiveness, setRequireLiveness] = useState(true);
  const [showMesh, setShowMesh] = useState(true);

  const [engineStatus, setEngineStatus] = useState('idle');
  const [engineMessage, setEngineMessage] = useState('Listo');

  const [telemetry, setTelemetry] = useState({
    faceCount: 0,
    similarity: 0,
    realScore: null,
    liveScore: null,
    gestureHint: 'Ubica tu rostro'
  });

  const [livenessStep, setLivenessStep] = useState('idle');
  const [lastResult, setLastResult] = useState(null);
  const [auditLog, setAuditLog] = useState([]);

  const activeUseCase =
    BIOMETRIA_USE_CASES.find((u) => u.id === useCaseId) || BIOMETRIA_USE_CASES[0];
  const activeThreshold =
    enrolled?.source === 'file' ? MATCH_THRESHOLD_DOCUMENT : MATCH_THRESHOLD_SELFIE;

  const ensureFaceApi = useCallback(async () => {
    if (faceApiRef.current) return faceApiRef.current;
    setEngineStatus('loading');
    setEngineMessage('Cargando...');
    try {
      const faceapi = await getFaceApiEngine((msg) => setEngineMessage(msg));
      faceApiRef.current = faceapi;
      if (!enginesRef.current) {
        setEngineStatus('faceapi-ready');
        setEngineMessage('Listo para foto');
      }
      return faceapi;
    } catch (err) {
      setEngineStatus('error');
      setEngineMessage('Reintentar carga');
      throw err;
    }
  }, []);

  const ensureEngines = useCallback(async () => {
    if (enginesRef.current) return enginesRef.current;
    setEngineStatus('loading');
    setEngineMessage('Cargando...');
    try {
      const engines = await getBiometricEngines((msg) => setEngineMessage(msg));
      faceApiRef.current = engines.faceapi;
      enginesRef.current = engines;
      setEngineStatus('ready');
      setEngineMessage('Listo');
      return engines;
    } catch (err) {
      setEngineStatus('error');
      setEngineMessage('Reintentar carga');
      throw err;
    }
  }, []);

  useEffect(() => undefined, []);

  const pushAudit = useCallback((label, tone = 'info') => {
    setAuditLog((prev) => [
      { id: `${Date.now()}-${Math.random()}`, time: formatTimeNow(), label, tone },
      ...prev.slice(0, 3)
    ]);
  }, []);

  const clearEnrolled = useCallback(() => {
    setEnrolled(null);
    setLivenessStep('idle');
    setLastResult(null);
    setTelemetry((prev) => ({ ...prev, similarity: 0 }));
  }, []);

  const sidebarSummary = enrolled
    ? lastResult?.ok
      ? `${activeUseCase.label} · Verificado (${lastResult.similarity}%)`
      : `${enrolled.name} · Foto lista para comparar`
    : `${activeUseCase.label} · Sube una foto o usa la cámara`;

  return {
    enginesRef,
    faceApiRef,
    ensureFaceApi,
    ensureEngines,
    engineStatus,
    engineMessage,
    useCaseId,
    setUseCaseId,
    activeUseCase,
    userName,
    setUserName,
    enrolled,
    setEnrolled,
    clearEnrolled,
    requireLiveness,
    setRequireLiveness,
    showMesh,
    setShowMesh,
    telemetry,
    setTelemetry,
    livenessStep,
    setLivenessStep,
    lastResult,
    setLastResult,
    auditLog,
    pushAudit,
    activeThreshold,
    sidebarSummary
  };
}
