// Hybrid neural biometric engine:
// - @vladmandic/human: BlazeFace + 468-pt 3D FaceMesh + Iris/Blink + Anti-Spoof + Liveness
// - @vladmandic/face-api: ResNet-34 (128-D faceRecognitionNet) for high-separation 1:1 ID matching
// All models are self-hosted in /models/human/ and /models/faceapi/.

let enginesPromise = null;
let cachedEngines = null;

const HUMAN_FACE_CONFIG = {
  enabled: true,
  detector: {
    enabled: true,
    rotation: true,
    maxDetected: 3,
    minConfidence: 0.4,
    iouThreshold: 0.3,
    scale: 1.35,
    return: false
  },
  mesh: {
    enabled: true,
    keepInvalid: false
  },
  attention: { enabled: false },
  iris: { enabled: true },
  description: { enabled: false },
  emotion: { enabled: false },
  antispoof: {
    enabled: true,
    skipFrames: 4,
    skipTime: 450
  },
  liveness: {
    enabled: true,
    skipFrames: 4,
    skipTime: 450
  },
  gear: { enabled: false }
};

function detectPreferredHumanBackend() {
  if (typeof document === 'undefined') return 'cpu';
  try {
    const testCanvas = document.createElement('canvas');
    if (testCanvas.getContext('webgl2')) return 'humangl';
    if (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl')) {
      return 'webgl';
    }
  } catch {
    // Fallback to CPU if WebGL is unavailable
  }
  return 'cpu';
}

export async function getBiometricEngines(onProgress) {
  if (cachedEngines) return cachedEngines;
  if (enginesPromise) return enginesPromise;

  enginesPromise = (async () => {
    onProgress?.('Cargando modelos...');
    const [humanMod, faceApiMod] = await Promise.all([
      import('@vladmandic/human'),
      import('@vladmandic/face-api')
    ]);

    const HumanCtor = humanMod.Human || humanMod.default;
    const faceapi = faceApiMod.default?.nets ? faceApiMod.default : faceApiMod;

    const preferredBackend = detectPreferredHumanBackend();
    const humanConfig = {
      backend: preferredBackend,
      modelBasePath: '/models/human/',
      cacheModels: true,
      validateModels: false,
      debug: false,
      async: true,
      warmup: 'face',
      cacheSensitivity: 0.65,
      filter: { enabled: true, equalization: false },
      face: HUMAN_FACE_CONFIG,
      body: { enabled: false },
      hand: { enabled: false },
      object: { enabled: false },
      gesture: { enabled: true },
      segmentation: { enabled: false }
    };

    const initHuman = async () => {
      let instance = new HumanCtor(humanConfig);
      try {
        await instance.init();
        await instance.load();
      } catch {
        instance = new HumanCtor({ ...humanConfig, backend: 'cpu' });
        await instance.init();
        await instance.load();
      }
      try {
        await instance.warmup();
      } catch {
        // Warmup is optional
      }
      return instance;
    };

    const initFaceApi = async () => {
      try {
        await faceapi.tf.setBackend('webgl');
      } catch {
        await faceapi.tf.setBackend('cpu');
      }
      await faceapi.tf.ready();

      const modelUri = '/models/faceapi';
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri(modelUri),
        faceapi.nets.faceLandmark68Net.loadFromUri(modelUri),
        faceapi.nets.faceRecognitionNet.loadFromUri(modelUri)
      ]);
      return faceapi;
    };

    const [human, loadedFaceApi] = await Promise.all([initHuman(), initFaceApi()]);
    cachedEngines = { human, faceapi: loadedFaceApi };
    return cachedEngines;
  })();

  try {
    return await enginesPromise;
  } catch (err) {
    enginesPromise = null;
    throw err;
  }
}

function renderRotatedCanvas(source, angleDeg = 0) {
  const srcW = source.videoWidth || source.naturalWidth || source.width;
  const srcH = source.videoHeight || source.naturalHeight || source.height;
  if (!srcW || !srcH) return null;

  const swap = angleDeg === 90 || angleDeg === 270;
  const maxDim = 1280;
  const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
  const w = Math.round((swap ? srcH : srcW) * scale);
  const h = Math.round((swap ? srcW : srcH) * scale);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate((angleDeg * Math.PI) / 180);
  const drawW = Math.round(srcW * scale);
  const drawH = Math.round(srcH * scale);
  ctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
  ctx.restore();
  return canvas;
}

function cropPaddedFaceCanvas(source, box, padRatio = 0.45, size = 360) {
  const srcW = source.videoWidth || source.naturalWidth || source.width;
  const srcH = source.videoHeight || source.naturalHeight || source.height;
  if (!srcW || !srcH || !box) return null;

  const [bx, by, bw, bh] = box;
  const padX = bw * padRatio;
  const padY = bh * padRatio;
  const sx = Math.max(0, Math.floor(bx - padX));
  const sy = Math.max(0, Math.floor(by - padY));
  const ex = Math.min(srcW, Math.ceil(bx + bw + padX));
  const ey = Math.min(srcH, Math.ceil(by + bh + padY));
  const sw = Math.max(1, ex - sx);
  const sh = Math.max(1, ey - sy);

  const crop = document.createElement('canvas');
  crop.width = size;
  crop.height = size;
  const ctx = crop.getContext('2d');
  if (!ctx) return null;

  // Draw strictly inside valid source bounds and letterbox to preserve aspect ratio
  const scale = size / Math.max(sw, sh);
  const dw = Math.round(sw * scale);
  const dh = Math.round(sh * scale);
  const dx = Math.round((size - dw) / 2);
  const dy = Math.round((size - dh) / 2);

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
  return crop;
}

function createContrastNormalizedCanvas(sourceCanvas) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const out = document.createElement('canvas');
  out.width = w;
  out.height = h;
  const ctx = out.getContext('2d');
  if (!ctx) return null;

  ctx.filter = 'contrast(1.18) brightness(1.04)';
  ctx.drawImage(sourceCanvas, 0, 0);
  ctx.filter = 'none';
  return out;
}

function pickPrimaryDetection(detections) {
  if (!detections?.length) return null;
  return [...detections].sort((a, b) => {
    const boxA = a.detection.box;
    const boxB = b.detection.box;
    const scoreA = boxA.width * boxA.height * a.detection.score;
    const scoreB = boxB.width * boxB.height * b.detection.score;
    return scoreB - scoreA;
  })[0];
}

export async function extractLiveDescriptor(faceapi, videoEl, faceBox) {
  if (!faceapi || !videoEl || !faceBox) return null;
  const crop = cropPaddedFaceCanvas(videoEl, faceBox, 0.48, 360);
  if (!crop) return null;

  const det = await faceapi
    .detectSingleFace(crop, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.25 }))
    .withFaceLandmarks()
    .withFaceDescriptor();

  return det?.descriptor ? Array.from(det.descriptor) : null;
}

export async function extractBiometricProfile(engines, mediaSource, options = {}) {
  const { isStaticDocument = false, knownBox = null } = options;
  const { faceapi, human } = engines;

  if (!isStaticDocument) {
    let descriptor = knownBox ? await extractLiveDescriptor(faceapi, mediaSource, knownBox) : null;
    let usedBox = knownBox;

    if (!descriptor) {
      const dets = await faceapi
        .detectAllFaces(mediaSource, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.35 }))
        .withFaceLandmarks()
        .withFaceDescriptors();

      if (dets.length === 0) {
        return { ok: false, reason: 'No se detectó ningún rostro claro.' };
      }
      if (dets.length > 1) {
        return { ok: false, reason: 'Debe aparecer solo una persona.' };
      }
      descriptor = Array.from(dets[0].descriptor);
      const b = dets[0].detection.box;
      usedBox = [b.x, b.y, b.width, b.height];
    }

    return {
      ok: true,
      descriptor,
      snapshotSource: mediaSource,
      snapshotBox: usedBox,
      realScore: null,
      liveScore: null
    };
  }

  // Static photo / DNI pipeline: try 0°, 90°, 270°, 180°
  const angles = [0, 90, 270, 180];
  let bestCanvas = null;
  let primaryDet = null;

  for (const angle of angles) {
    const candidate = renderRotatedCanvas(mediaSource, angle);
    if (!candidate) continue;

    const dets = await faceapi
      .detectAllFaces(candidate, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.2 }))
      .withFaceLandmarks()
      .withFaceDescriptors();

    const picked = pickPrimaryDetection(dets);
    if (picked && picked.detection.box.width > 18 && picked.detection.box.height > 18) {
      bestCanvas = candidate;
      primaryDet = picked;
      break;
    }
  }

  if (!bestCanvas || !primaryDet) {
    return {
      ok: false,
      reason: 'No se detectó un rostro claro en la imagen.'
    };
  }

  const b = primaryDet.detection.box;
  const primaryBox = [b.x, b.y, b.width, b.height];
  const descriptors = [Array.from(primaryDet.descriptor)];

  // Pass 2: tight zoomed crop around the primary portrait (isolates DNI text/holograms)
  const zoomed = cropPaddedFaceCanvas(bestCanvas, primaryBox, 0.42, 360);
  if (zoomed) {
    const refined = await faceapi
      .detectSingleFace(zoomed, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.2 }))
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (refined?.descriptor) {
      // Prefer the clean zoomed portrait descriptor first
      descriptors.unshift(Array.from(refined.descriptor));
    }

    // Contrast-normalized variant for faded/laminated DNI prints
    const enhanced = createContrastNormalizedCanvas(zoomed);
    if (enhanced) {
      const enhancedDet = await faceapi
        .detectSingleFace(enhanced, new faceapi.SsdMobilenetv1Options({ minConfidence: 0.2 }))
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (enhancedDet?.descriptor) {
        descriptors.push(Array.from(enhancedDet.descriptor));
      }
    }
  }

  // Optional anti-spoof metadata for static file validation
  let realScore = null;
  let liveScore = null;
  if (human) {
    try {
      const hRes = await human.detect(zoomed || bestCanvas, { cacheSensitivity: 0 });
      const hFace = hRes?.face?.[0];
      if (typeof hFace?.real === 'number') realScore = hFace.real;
      if (typeof hFace?.live === 'number') liveScore = hFace.live;
    } catch {
      // Optional telemetry
    }
  }

  return {
    ok: true,
    descriptors,
    descriptor: descriptors[0],
    snapshotSource: bestCanvas,
    snapshotBox: primaryBox,
    realScore,
    liveScore
  };
}

export function compareDescriptors(faceapi, liveDescriptor, enrolledDescriptors) {
  if (!faceapi || !liveDescriptor?.length || !enrolledDescriptors?.length) return 0;
  const targets = Array.isArray(enrolledDescriptors[0])
    ? enrolledDescriptors
    : [enrolledDescriptors];

  let minDist = Number.POSITIVE_INFINITY;
  for (const ref of targets) {
    if (!ref?.length) continue;
    const dist = faceapi.euclideanDistance(liveDescriptor, ref);
    if (dist < minDist) minDist = dist;
  }

  if (!Number.isFinite(minDist)) return 0;
  // Calibrated logistic curve for ResNet-34 128-D L2 distance:
  // dist=0.25 -> ~96%, dist=0.45 -> ~77%, dist=0.52 -> ~64%, dist=0.78 -> ~13%, dist=0.93 -> ~3%
  const score = 1 / (1 + Math.exp((minDist - 0.58) * 9.5));
  return Math.max(0, Math.min(1, score));
}

export function captureFaceSnapshot(sourceEl, faceBox) {
  if (!sourceEl) return null;
  const srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width;
  const srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height;
  if (!srcW || !srcH) return null;

  const [bx, by, bw, bh] = faceBox || [0, 0, srcW, srcH];
  const padX = bw * 0.22;
  const padY = bh * 0.24;
  const sx = Math.max(0, bx - padX);
  const sy = Math.max(0, by - padY);
  const sw = Math.min(srcW - sx, bw + padX * 2);
  const sh = Math.min(srcH - sy, bh + padY * 2);

  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const side = Math.min(sw, sh);
  const cx = sx + (sw - side) / 2;
  const cy = sy + (sh - side) / 2;
  ctx.drawImage(sourceEl, cx, cy, side, side, 0, 0, 192, 192);
  return canvas.toDataURL('image/jpeg', 0.88);
}

export function drawBiometricOverlay(canvas, video, result, options = {}) {
  if (!canvas || !video) return;
  const width = video.videoWidth || 640;
  const height = video.videoHeight || 480;

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);

  const faces = result?.face || [];
  if (faces.length === 0) return;

  const { showMesh = true, tone = 'scanning', mirrored = true } = options;

  const palette =
    tone === 'verified'
      ? { stroke: '#30d158', glow: 'rgba(48, 209, 88, 0.35)', dot: 'rgba(48, 209, 88, 0.72)' }
      : tone === 'warning'
      ? { stroke: '#f59e0b', glow: 'rgba(245, 158, 11, 0.35)', dot: 'rgba(245, 158, 11, 0.72)' }
      : { stroke: '#2997ff', glow: 'rgba(41, 151, 255, 0.35)', dot: 'rgba(56, 189, 248, 0.68)' };

  ctx.save();
  if (mirrored) {
    ctx.translate(width, 0);
    ctx.scale(-1, 1);
  }

  const primaryFace = faces[0];

  if (showMesh && primaryFace.mesh && primaryFace.mesh.length > 0) {
    ctx.fillStyle = palette.dot;
    for (let i = 0; i < primaryFace.mesh.length; i += 3) {
      const pt = primaryFace.mesh[i];
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    const contours = [
      primaryFace.annotations?.silhouette,
      primaryFace.annotations?.leftEyeUpper0,
      primaryFace.annotations?.leftEyeLower0,
      primaryFace.annotations?.rightEyeUpper0,
      primaryFace.annotations?.rightEyeLower0,
      primaryFace.annotations?.lipsUpperOuter,
      primaryFace.annotations?.lipsLowerOuter
    ].filter(Boolean);

    ctx.strokeStyle = palette.glow;
    ctx.lineWidth = 1.1;
    for (const contour of contours) {
      if (contour.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(contour[0][0], contour[0][1]);
      for (let j = 1; j < contour.length; j += 1) {
        ctx.lineTo(contour[j][0], contour[j][1]);
      }
      ctx.stroke();
    }

    const irises = [
      primaryFace.annotations?.leftEyeIris?.[0],
      primaryFace.annotations?.rightEyeIris?.[0]
    ].filter(Boolean);
    ctx.strokeStyle = palette.stroke;
    ctx.lineWidth = 1.5;
    for (const irisPt of irises) {
      ctx.beginPath();
      ctx.arc(irisPt[0], irisPt[1], 4.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  if (primaryFace.box) {
    const [x, y, w, h] = primaryFace.box;
    const corner = Math.max(14, Math.min(26, Math.min(w, h) * 0.16));
    const r = 10;

    ctx.strokeStyle = palette.stroke;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.shadowColor = palette.glow;
    ctx.shadowBlur = 10;

    ctx.beginPath();
    ctx.moveTo(x, y + corner);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.lineTo(x + corner, y);

    ctx.moveTo(x + w - corner, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + corner);

    ctx.moveTo(x + w, y + h - corner);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + w - corner, y + h);

    ctx.moveTo(x + corner, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + h - corner);
    ctx.stroke();
  }

  ctx.restore();
}
