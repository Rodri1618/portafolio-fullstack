import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CameraOff,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  ImagePlus,
  RefreshCw,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck
} from 'lucide-react';
import { APPLE_EASE } from '../../utils/appleMotion';
import { TxButton } from './TxButton';
import {
  captureFaceSnapshot,
  compareDescriptors,
  drawBiometricOverlay,
  extractBiometricProfile,
  extractLiveDescriptor
} from './biometricEngine';
import { extractNameFromDni } from './dniOcr';
import {
  BIOMETRIA_USE_CASES,
  MATCH_THRESHOLD_DOCUMENT,
  MATCH_THRESHOLD_SELFIE
} from './useBiometriaSim';

const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const ENROLL_INPUT_ID = 'bio-enroll-file-input';
const VERIFY_INPUT_ID = 'bio-verify-file-input';

function loadImageElement(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const timer = setTimeout(() => reject(new Error('Imagen tardó demasiado')), 15000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Imagen inválida'));
    };
    img.src = src;
  });
}

const STEP_TRANSITION = {
  duration: 0.28,
  ease: APPLE_EASE
};

const stepVariants = {
  enter: (dir) => ({ opacity: 0, x: dir * 16 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: -dir * 12 })
};

/**
 * Minimalist Facial Biometrics Simulator with smooth directional step transitions:
 * 1. Tu foto (Upload photo/DNI or continue with camera)
 * 2. Cámara (Clean 4:3 desktop split + 3-point live checklist)
 * 3. Resultado (Clear verdict + minimal history)
 */
export default function BiometriaSimulator({ sim, screen, onSwitchModule, stopGuide, showNotice }) {
  const prefersReduced = useReducedMotion();
  const {
    enginesRef,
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
    activeThreshold
  } = sim;

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(0);
  const detectBusyRef = useRef(false);
  const matchBusyRef = useRef(false);
  const lastMatchAtRef = useRef(0);
  const lastFaceBoxRef = useRef(null);
  const liveSimRef = useRef(0);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStarting, setCameraStarting] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [isReadingName, setIsReadingName] = useState(false);
  const [stepDir, setStepDir] = useState(1);
  const nameEditedRef = useRef(false);

  const enrolledRef = useRef(enrolled);
  const livenessStepRef = useRef(livenessStep);
  const requireLivenessRef = useRef(requireLiveness);
  const showMeshRef = useRef(showMesh);

  useEffect(() => {
    enrolledRef.current = enrolled;
  }, [enrolled]);

  useEffect(() => {
    livenessStepRef.current = livenessStep;
  }, [livenessStep]);

  useEffect(() => {
    requireLivenessRef.current = requireLiveness;
  }, [requireLiveness]);

  useEffect(() => {
    showMeshRef.current = showMesh;
  }, [showMesh]);

  useEffect(() => {
    ensureFaceApi().catch(() => {});
  }, [ensureFaceApi]);

  const releaseCameraTracks = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    liveSimRef.current = 0;
    lastFaceBoxRef.current = null;
  }, []);

  const stopCamera = useCallback(() => {
    releaseCameraTracks();
    setCameraActive(false);
  }, [releaseCameraTracks]);

  const switchScreen = useCallback(
    (nextScreen) => {
      setStepDir(nextScreen >= screen ? 1 : -1);
      if (nextScreen !== 1 && cameraActive) {
        stopCamera();
      }
      onSwitchModule(nextScreen);
    },
    [screen, cameraActive, onSwitchModule, stopCamera]
  );

  useEffect(() => {
    if (screen !== 1) {
      releaseCameraTracks();
    }
  }, [screen, releaseCameraTracks]);

  useEffect(() => () => releaseCameraTracks(), [releaseCameraTracks]);

  const startCamera = async () => {
    stopGuide();
    setCameraError('');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraError('Sin acceso a cámara.');
      return;
    }

    setCameraStarting(true);
    // Warm up biometric engines in parallel so getUserMedia preserves user-tap activation on mobile
    ensureEngines().catch(() => {});

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });
      streamRef.current = stream;
      setCameraActive(true);
      setLivenessStep(enrolledRef.current ? 'center' : 'idle');

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setCameraError('Permiso de cámara denegado.');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setCameraError('No se detectó cámara.');
      } else {
        setCameraError('No se pudo abrir la cámara.');
      }
    } finally {
      setCameraStarting(false);
    }
  };

  useEffect(() => {
    if (screen !== 1 || !cameraActive || engineStatus !== 'ready') return undefined;
    let active = true;

    const tick = async () => {
      if (!active) return;

      const video = videoRef.current;
      const engines = enginesRef.current;

      if (video && engines && video.readyState >= 2 && !detectBusyRef.current) {
        detectBusyRef.current = true;
        try {
          const { human, faceapi } = engines;
          const result = await human.detect(video);
          if (!active) return;

          const faces = result?.face || [];
          const face = faces[0];
          const gestures = (result?.gesture || []).map((g) => g.gesture);
          const currentEnrolled = enrolledRef.current;
          const mustLiveness = requireLivenessRef.current;
          const threshold =
            currentEnrolled?.source === 'file' ? MATCH_THRESHOLD_DOCUMENT : MATCH_THRESHOLD_SELFIE;

          let realPct = null;
          let livePct = null;
          let hint = 'Centra tu rostro';
          let nextLiveness = livenessStepRef.current;

          if (faces.length !== 1) {
            liveSimRef.current = 0;
            lastFaceBoxRef.current = null;
            if (faces.length > 1) hint = 'Solo 1 persona';
            if (currentEnrolled && mustLiveness && nextLiveness === 'passed') {
              nextLiveness = 'center';
              livenessStepRef.current = nextLiveness;
              setLivenessStep(nextLiveness);
            }
          } else if (face) {
            lastFaceBoxRef.current = face.box;
            realPct = typeof face.real === 'number' ? Math.round(face.real * 100) : null;
            livePct = typeof face.live === 'number' ? Math.round(face.live * 100) : null;

            const isCentered = gestures.includes('facing center');
            const yaw = Math.abs(face.rotation?.angle?.yaw ?? 0);
            const isFrontal = isCentered || yaw < 0.3;

            const now = performance.now();
            if (
              currentEnrolled?.descriptors?.length &&
              isFrontal &&
              !matchBusyRef.current &&
              now - lastMatchAtRef.current > 360
            ) {
              matchBusyRef.current = true;
              lastMatchAtRef.current = now;
              extractLiveDescriptor(faceapi, video, face.box)
                .then((desc) => {
                  if (!active || !desc) return;
                  const scorePct = Math.round(
                    compareDescriptors(faceapi, desc, currentEnrolled.descriptors) * 100
                  );
                  liveSimRef.current = scorePct;
                  setTelemetry((prev) => ({ ...prev, similarity: scorePct }));
                })
                .catch(() => {})
                .finally(() => {
                  matchBusyRef.current = false;
                });
            }

            const hasBlink =
              gestures.includes('blink left eye') || gestures.includes('blink right eye');
            const hasMouth = gestures.some((g) => g.startsWith('mouth '));

            if (currentEnrolled) {
              if (!mustLiveness) {
                nextLiveness = 'passed';
              } else if (nextLiveness === 'idle' || nextLiveness === 'center') {
                nextLiveness = isCentered ? 'challenge' : 'center';
              } else if (nextLiveness === 'challenge' && (hasBlink || hasMouth)) {
                nextLiveness = 'passed';
              }

              if (nextLiveness !== livenessStepRef.current) {
                livenessStepRef.current = nextLiveness;
                setLivenessStep(nextLiveness);
              }
            }

            if (!currentEnrolled) {
              hint = isCentered ? 'Listo para tomar foto' : 'Mira al centro';
            } else if (!mustLiveness) {
              hint = liveSimRef.current >= threshold ? 'Rostro verificado ✓' : 'Analizando...';
            } else if (nextLiveness === 'passed') {
              hint = liveSimRef.current >= threshold ? 'Listo para confirmar ✓' : 'Parpadeo OK';
            } else if (nextLiveness === 'challenge') {
              hint = 'Parpadea o sonríe';
            } else {
              hint = 'Mira al centro';
            }
          }

          setTelemetry((prev) => ({
            faceCount: faces.length,
            similarity: faces.length === 1 && currentEnrolled ? liveSimRef.current : 0,
            realScore: realPct ?? (face ? prev.realScore : null),
            liveScore: livePct ?? (face ? prev.liveScore : null),
            gestureHint: hint
          }));

          const overlayTone =
            faces.length > 1
              ? 'warning'
              : currentEnrolled &&
                liveSimRef.current >= threshold &&
                (!mustLiveness || nextLiveness === 'passed')
              ? 'verified'
              : 'scanning';

          drawBiometricOverlay(canvasRef.current, video, result, {
            showMesh: showMeshRef.current,
            tone: overlayTone,
            mirrored: true
          });
        } catch {
          // Keep loop resilient
        } finally {
          detectBusyRef.current = false;
        }
      }

      if (active) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [screen, cameraActive, engineStatus, enginesRef, setLivenessStep, setTelemetry]);

  const validateImageUpload = (file) => {
    if (file.type && !file.type.startsWith('image/')) {
      showNotice('Selecciona un archivo de imagen válido', 'info');
      return false;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      showNotice('La imagen supera el límite de 15 MB', 'info');
      return false;
    }
    return true;
  };

  const processEnrollFile = async (file) => {
    if (!file || !validateImageUpload(file)) return;
    stopGuide();
    setIsProcessingFile(true);

    const objectUrl = URL.createObjectURL(file);
    try {
      const [faceapi, img] = await Promise.all([ensureFaceApi(), loadImageElement(objectUrl)]);
      const profile = await extractBiometricProfile(
        { faceapi, human: null },
        img,
        { isStaticDocument: true }
      );
      if (!profile.ok) {
        showNotice(profile.reason, 'info');
        return;
      }

      const avatar = captureFaceSnapshot(profile.snapshotSource, profile.snapshotBox);
      const initialLabel = userName.trim() || activeUseCase.defaultUser;
      liveSimRef.current = 0;
      setEnrolled({
        name: initialLabel,
        avatar,
        descriptors: profile.descriptors || [profile.descriptor],
        source: 'file'
      });
      setLastResult(null);
      setLivenessStep(requireLiveness ? 'center' : 'passed');
      pushAudit(`Foto guardada · ${initialLabel}`, 'info');
      showNotice('Foto lista · Leyendo datos del DNI...');

      // Non-blocking local OCR on the Peruvian DNI text region
      setIsReadingName(true);
      extractNameFromDni(profile.snapshotSource, profile.snapshotBox)
        .then((detectedName) => {
          if (!detectedName || nameEditedRef.current) return;
          setUserName(detectedName);
          setEnrolled((prev) => (prev ? { ...prev, name: detectedName } : prev));
          pushAudit(`Nombre leído · ${detectedName}`, 'info');
          showNotice(`Nombre detectado: ${detectedName}`);
        })
        .catch(() => {})
        .finally(() => {
          setIsReadingName(false);
        });
    } catch {
      showNotice('No se pudo leer la imagen. Intenta con JPG o PNG.', 'info');
    } finally {
      URL.revokeObjectURL(objectUrl);
      setIsProcessingFile(false);
    }
  };

  const handleEnrollFromFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    await processEnrollFile(file);
  };

  const handleDropEnroll = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      await processEnrollFile(file);
    }
  };

  const handleEnrollFromCamera = async () => {
    if (!cameraActive || !videoRef.current) return;
    stopGuide();

    const engines = await ensureEngines().catch(() => null);
    if (!engines) return;

    const profile = await extractBiometricProfile(engines, videoRef.current, {
      isStaticDocument: false,
      knownBox: lastFaceBoxRef.current
    });
    if (!profile.ok) {
      showNotice(profile.reason, 'info');
      return;
    }

    const avatar = captureFaceSnapshot(profile.snapshotSource, profile.snapshotBox);
    const label = userName.trim() || activeUseCase.defaultUser;
    liveSimRef.current = 0;
    setEnrolled({
      name: label,
      avatar,
      descriptors: profile.descriptors || [profile.descriptor],
      source: 'camera'
    });
    setLastResult(null);
    setLivenessStep(requireLiveness ? 'center' : 'passed');
    pushAudit(`Foto tomada · ${label}`, 'info');
    showNotice('Foto tomada · Ahora verifica tu rostro');
  };

  const handleVerifyFromFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !enrolled || !validateImageUpload(file)) return;

    stopGuide();
    const faceapi = await ensureFaceApi().catch(() => null);
    if (!faceapi) return;

    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await loadImageElement(objectUrl);
      const profile = await extractBiometricProfile(
        { faceapi, human: null },
        img,
        { isStaticDocument: true }
      );
      if (!profile.ok) {
        showNotice(profile.reason, 'info');
        return;
      }

      const simPct = Math.round(
        compareDescriptors(faceapi, profile.descriptor, enrolled.descriptors) * 100
      );
      const passed = simPct >= activeThreshold;
      const realPct = profile.realScore !== null ? Math.round(profile.realScore * 100) : null;

      setTelemetry((prev) => ({
        ...prev,
        faceCount: 1,
        similarity: simPct,
        realScore: realPct ?? prev.realScore
      }));

      setLastResult({
        ok: passed,
        title: passed ? `${activeUseCase.label} aprobado` : 'No coincide con la foto',
        similarity: simPct,
        realScore: realPct
      });
      pushAudit(
        `${activeUseCase.label} · ${passed ? 'Aprobado' : 'Rechazado'} (${simPct}%)`,
        passed ? 'ok' : 'fail'
      );
      switchScreen(2);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  };

  const validateBeforeLiveCommit = () => {
    if (!enrolled) {
      showNotice('Primero toma o sube una foto', 'info');
      return false;
    }
    if (!cameraActive) {
      showNotice('Activa tu cámara primero', 'info');
      return false;
    }
    if (telemetry.faceCount !== 1) {
      showNotice('Ubica 1 rostro frente a la cámara', 'info');
      return false;
    }
    if (requireLiveness && livenessStep !== 'passed') {
      showNotice('Parpadea o sonríe un segundo', 'info');
      return false;
    }
    return true;
  };

  const commitLiveVerification = () => {
    const antiSpoofOk = telemetry.realScore === null || telemetry.realScore >= 45;
    const matchOk = telemetry.similarity >= activeThreshold;
    const passed = matchOk && antiSpoofOk;

    const title = passed
      ? `${activeUseCase.label} aprobado`
      : !antiSpoofOk
      ? 'Parece una foto o pantalla'
      : `No coincide (${telemetry.similarity}%)`;

    setLastResult({
      ok: passed,
      title,
      similarity: telemetry.similarity,
      realScore: telemetry.realScore
    });
    pushAudit(
      `${activeUseCase.label} · ${passed ? 'Aprobado' : 'Rechazado'} (${telemetry.similarity}%)`,
      passed ? 'ok' : 'fail'
    );
  };

  const stepCenteredOk = telemetry.faceCount === 1;
  const stepBlinkOk = !requireLiveness || livenessStep === 'passed';
  const stepMatchOk = Boolean(enrolled) && telemetry.similarity >= activeThreshold;

  const ovalTone =
    telemetry.faceCount > 1
      ? 'tone-warning'
      : stepMatchOk && stepBlinkOk
      ? 'tone-verified'
      : '';

  return (
    <AnimatePresence mode="wait" custom={stepDir}>
      {screen === 0 ? (
        <motion.div
          key="bio-step-0"
          custom={stepDir}
          variants={prefersReduced ? undefined : stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={STEP_TRANSITION}
          className="sys-view"
        >
          <div className="sys-toolbar">
            <span className="sys-title">1 de 3 · Tu foto de referencia</span>
            <span className={`sys-status-btn ${enrolled ? 'tone-green' : 'tone-blue'}`}>
              {enrolled ? 'Lista ✓' : engineStatus === 'loading' ? 'Cargando...' : 'Paso 1'}
            </span>
          </div>

          <div className="bio-sim-setup-grid">
            <div>
              <label
                htmlFor={ENROLL_INPUT_ID}
                className={`bio-sim-dropzone ${isDragging ? 'is-drag' : ''} ${enrolled ? 'is-ready' : ''}`}
                onClick={stopGuide}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDropEnroll}
              >
                {isProcessingFile ? (
                  <>
                    <div className="bio-sim-drop-icon">
                      <RefreshCw size={20} className="bio-spin" />
                    </div>
                    <strong>Analizando imagen...</strong>
                    <span>Detectando rostro localmente</span>
                  </>
                ) : enrolled ? (
                  <>
                    {enrolled.avatar && (
                      <img src={enrolled.avatar} alt={enrolled.name} className="bio-sim-drop-avatar" />
                    )}
                    <strong>{enrolled.name}</strong>
                    <span className="bio-sim-drop-ok">
                      <CheckCircle2 size={12} />{' '}
                      {isReadingName ? 'Leyendo nombre del DNI...' : 'Foto lista · Toca para cambiar'}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="bio-sim-drop-icon">
                      <ImagePlus size={20} />
                    </div>
                    <strong>Sube una foto o tu DNI</strong>
                    <span>Toca para elegir o arrastra aquí</span>
                  </>
                )}
              </label>
              <input
                id={ENROLL_INPUT_ID}
                type="file"
                accept="image/*"
                className="bio-sim-sr-input"
                onChange={handleEnrollFromFile}
              />
            </div>

            <div className="bio-sim-setup-side">
              <div className="bio-sim-field">
                <span className="sys-micro-label">¿Qué deseas simular?</span>
                <div className="cli-time-grid" role="group" aria-label="Tipo de validación">
                  {BIOMETRIA_USE_CASES.map((uc) => {
                    const isSel = uc.id === useCaseId;
                    return (
                      <button
                        key={uc.id}
                        type="button"
                        aria-pressed={isSel}
                        className={`cli-time-btn ${isSel ? 'cli-time-active' : ''}`}
                        onClick={() => {
                          stopGuide();
                          setUseCaseId(uc.id);
                          if (!enrolled) setUserName(uc.defaultUser);
                        }}
                      >
                        {uc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="bio-sim-field">
                <span className="sys-micro-label">Nombre</span>
                <input
                  type="text"
                  className="bio-sim-input"
                  value={userName}
                  onChange={(e) => {
                    stopGuide();
                    nameEditedRef.current = true;
                    const val = e.target.value;
                    setUserName(val);
                    if (enrolled) {
                      setEnrolled((prev) =>
                        prev ? { ...prev, name: val.trim() || activeUseCase.defaultUser } : prev
                      );
                    }
                  }}
                  placeholder="Ej. Juan Pérez"
                  aria-label="Nombre de la persona"
                />
              </div>

              {enrolled && (
                <button
                  type="button"
                  className="bio-sim-text-link"
                  onClick={() => {
                    stopGuide();
                    nameEditedRef.current = false;
                    liveSimRef.current = 0;
                    clearEnrolled();
                  }}
                >
                  <Trash2 size={12} />
                  <span>Quitar foto</span>
                </button>
              )}
            </div>
          </div>

          <div className="sys-footer-bar">
            <span className="sys-hint sys-hint-keep">
              {enrolled ? 'Listo · Continúa a la cámara' : 'También puedes tomarte foto en el paso 2'}
            </span>
            <TxButton
              label={enrolled ? 'Siguiente' : 'Usar cámara'}
              icon={<ArrowRight size={13} />}
              transact={false}
              onAction={() => switchScreen(1)}
            />
          </div>
        </motion.div>
      ) : screen === 1 ? (
        <motion.div
          key="bio-step-1"
          custom={stepDir}
          variants={prefersReduced ? undefined : stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={STEP_TRANSITION}
          className="sys-view"
        >
          <div className="sys-toolbar">
            <span className="sys-title">
              {enrolled ? `2 de 3 · Comparar con ${enrolled.name}` : `2 de 3 · ${engineMessage}`}
            </span>
            {cameraActive && (
              <button type="button" className="sys-action-chip" onClick={stopCamera}>
                <CameraOff size={12} />
                <span>Pausar</span>
              </button>
            )}
          </div>

          <div className="bio-sim-validate-grid">
            <div className="bio-sim-stage">
              <video
                ref={videoRef}
                className={`bio-sim-video ${cameraActive ? 'is-active' : ''}`}
                autoPlay
                playsInline
                muted
              />
              <canvas
                ref={canvasRef}
                className="bio-sim-canvas"
                style={{ opacity: cameraActive ? 1 : 0 }}
              />

              {cameraActive && <div className={`bio-sim-oval ${ovalTone}`} aria-hidden="true" />}

              {cameraActive && (
                <button
                  type="button"
                  className={`bio-sim-mesh-toggle ${showMesh ? 'is-on' : ''}`}
                  onClick={() => {
                    stopGuide();
                    setShowMesh((prev) => !prev);
                  }}
                  aria-label="Mostrar u ocultar guía facial"
                >
                  {showMesh ? <Eye size={13} /> : <EyeOff size={13} />}
                </button>
              )}

              {cameraActive ? (
                <div className="bio-sim-hud">
                  <span>
                    {engineStatus === 'ready' ? telemetry.gestureHint : 'Activando detector facial...'}
                  </span>
                  {enrolled && (
                    <span className="bio-sim-hud-score">{telemetry.similarity}%</span>
                  )}
                </div>
              ) : (
                <div className="bio-sim-empty">
                  <ScanFace size={24} className="bio-sim-empty-icon" />
                  {cameraError && <span className="bio-sim-error">{cameraError}</span>}
                  <button
                    type="button"
                    className="sys-primary-btn"
                    onClick={startCamera}
                    disabled={cameraStarting}
                  >
                    <Camera size={13} />
                    <span>{cameraStarting ? 'Abriendo cámara...' : 'Activar cámara'}</span>
                  </button>
                </div>
              )}
            </div>

            <div className="bio-sim-validate-side">
              <div className="bio-sim-checklist">
                <div className={`bio-sim-check-item ${stepCenteredOk ? 'is-done' : ''}`}>
                  <span className="bio-sim-check-dot">
                    {stepCenteredOk ? <Check size={11} strokeWidth={3} /> : '1'}
                  </span>
                  <span>Rostro centrado</span>
                </div>

                <div className={`bio-sim-check-item ${stepBlinkOk ? 'is-done' : ''}`}>
                  <span className="bio-sim-check-dot">
                    {stepBlinkOk ? <Check size={11} strokeWidth={3} /> : '2'}
                  </span>
                  <span>{requireLiveness ? 'Parpadea o sonríe' : 'Parpadeo opcional'}</span>
                  <button
                    type="button"
                    className="bio-sim-mini-toggle"
                    onClick={() => {
                      const next = !requireLiveness;
                      setRequireLiveness(next);
                      setLivenessStep(next ? (enrolled ? 'center' : 'idle') : 'passed');
                    }}
                  >
                    {requireLiveness ? 'Omitir' : 'Activar'}
                  </button>
                </div>

                <div className={`bio-sim-check-item ${stepMatchOk ? 'is-done' : ''}`}>
                  <span className="bio-sim-check-dot">
                    {stepMatchOk ? <Check size={11} strokeWidth={3} /> : '3'}
                  </span>
                  <span>Similitud</span>
                  <strong className="bio-sim-check-pct">
                    {enrolled ? `${telemetry.similarity}%` : '—'}
                  </strong>
                </div>
              </div>

              {enrolled && (
                <div className="bio-sim-simbar" aria-hidden="true">
                  <span
                    className={stepMatchOk ? 'is-ok' : ''}
                    style={{ width: `${telemetry.similarity}%` }}
                  />
                </div>
              )}

              {enrolled && (
                <label htmlFor={VERIFY_INPUT_ID} className="bio-sim-text-link">
                  <span>¿Sin cámara? Comparar con otra foto</span>
                </label>
              )}

              <input
                id={VERIFY_INPUT_ID}
                type="file"
                accept="image/*"
                className="bio-sim-sr-input"
                onChange={handleVerifyFromFile}
              />
            </div>
          </div>

          <div className="sys-footer-bar">
            <button
              type="button"
              className="bio-sim-text-link"
              onClick={() => switchScreen(0)}
            >
              <ArrowLeft size={13} />
              <span>Atrás</span>
            </button>

            <TxButton
              label={enrolled ? activeUseCase.actionLabel : 'Tomar mi foto'}
              processingLabel="Verificando..."
              successLabel="Listo"
              icon={enrolled ? <UserCheck size={13} /> : <Camera size={13} />}
              processingMs={400}
              successMs={650}
              transact={Boolean(enrolled)}
              beforeAction={enrolled ? validateBeforeLiveCommit : undefined}
              onSuccess={enrolled ? commitLiveVerification : undefined}
              onAction={enrolled ? () => switchScreen(2) : handleEnrollFromCamera}
            />
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="bio-step-2"
          custom={stepDir}
          variants={prefersReduced ? undefined : stepVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={STEP_TRANSITION}
          className="sys-view"
        >
          <div className="sys-toolbar">
            <span className="sys-title">3 de 3 · Resultado</span>
            <span
              className={`sys-status-btn ${
                lastResult ? (lastResult.ok ? 'tone-green' : 'tone-amber') : 'tone-blue'
              }`}
            >
              {lastResult ? (lastResult.ok ? 'Aprobado ✓' : 'No coincide') : 'Pendiente'}
            </span>
          </div>

          <div className="bio-sim-audit-body">
            <div className="sys-pass-panel">
              <div className="bio-sim-verdict-badge">
                {lastResult?.ok ? (
                  <ShieldCheck size={26} className="bio-verdict-ok" />
                ) : lastResult ? (
                  <ShieldAlert size={26} className="bio-verdict-warn" />
                ) : (
                  <ScanFace size={26} />
                )}
              </div>

              <div className="sys-pass-details">
                <strong>{lastResult ? lastResult.title : 'Verificación pendiente'}</strong>
                <span>
                  {enrolled
                    ? `${enrolled.name} · Similitud ${lastResult?.similarity ?? telemetry.similarity}%`
                    : 'Primero registra una foto en el paso 1'}
                </span>
              </div>
            </div>

            {auditLog.length > 0 && (
              <div className="bio-sim-audit-list">
                {auditLog.slice(0, 2).map((entry) => (
                  <div key={entry.id} className="bio-sim-audit-row">
                    <span className={`bio-sim-dot ${entry.tone}`} aria-hidden="true" />
                    <span className="bio-sim-audit-text">{entry.label}</span>
                    <span className="sys-mono">{entry.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sys-footer-bar">
            <button
              type="button"
              className="bio-sim-text-link"
              onClick={() => switchScreen(1)}
            >
              <RefreshCw size={12} />
              <span>Volver a probar</span>
            </button>
            <TxButton
              label="Cambiar foto"
              icon={<ArrowRight size={13} />}
              transact={false}
              onAction={() => switchScreen(0)}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
