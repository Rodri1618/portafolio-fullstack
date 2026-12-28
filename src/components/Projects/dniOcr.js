// Local browser OCR helper for Peruvian DNI (Azul & DNIe) using lazy-loaded tesseract.js.
// All worker, WASM core, and Spanish language files are served from /tesseract/.

let workerPromise = null;

const DNI_STOPWORDS = new Set([
  'REPUBLICA',
  'DEL',
  'PERU',
  'RENIEC',
  'REGISTRO',
  'DOCUMENTO',
  'NACIONAL',
  'IDENTIDAD',
  'IDENTIFICACION',
  'DNI',
  'DNIE',
  'CUI',
  'PRIMER',
  'SEGUNDO',
  'APELLIDO',
  'APELLIDOS',
  'PATERNO',
  'MATERNO',
  'PRE',
  'NOMBRES',
  'PRENOMBRES',
  'NOMBRE',
  'FIRST',
  'SECOND',
  'SURNAME',
  'GIVEN',
  'NAMES',
  'FECHA',
  'NACIMIENTO',
  'BIRTH',
  'DATE',
  'SEXO',
  'SEX',
  'ESTADO',
  'CIVIL',
  'EMISION',
  'CADUCIDAD',
  'INSCRIPCION',
  'DONACION',
  'ORGANOS',
  'SOLTERO',
  'SOLTERA',
  'CASADO',
  'CASADA',
  'VIUDO',
  'VIUDA',
  'DIVORCIADO',
  'DIVORCIADA',
  'PERUANO',
  'PERUANA',
  'PER',
  'TARJETA'
]);

const HEADER_LINE_RE =
  /(REPUBLICA|REGISTRO\s+NACIONAL|DOCUMENTO\s+NACIONAL|IDENTIFICACION|IDENTIDAD)/;
const PRIMER_LABEL_RE = /(PR[I1L]M[E3]R\s*AP|AP\.?\s*PAT|PAT[E3]RN[O0])/;
const SEGUNDO_LABEL_RE = /(S[E3]GUND[O0]\s*AP|AP\.?\s*MAT|MAT[E3]RN[O0])/;
const NOMBRE_LABEL_RE = /(PR[E3]\s*[NM][O0]M|N[O0]M[B0O]R[E3]?S?|M[O0]M[B0O]R[E3]?S?|G[I1]V[E3]N\s*NAM)/;
const STOP_SECTION_RE =
  /(FECHA|NAC[I1]M|B[I1]RTH|S[E3]X[O0]?|NACIONALIDAD|ESTAD[O0]\s*C[I1]V|EM[I1]S[I1]|CADUC|TARJETA|SOLTER|CASAD)/;

async function getOcrWorker() {
  if (workerPromise) return workerPromise;

  workerPromise = (async () => {
    const mod = await import('tesseract.js');
    const createWorker = mod.createWorker || mod.default?.createWorker;
    const worker = await createWorker('spa', 1, {
      workerPath: '/tesseract/worker.min.js',
      corePath: '/tesseract',
      langPath: '/tesseract/lang',
      workerBlobURL: false
    });
    await worker.setParameters({
      tessedit_pageseg_mode: '6'
    });
    return worker;
  })();

  try {
    return await workerPromise;
  } catch (err) {
    workerPromise = null;
    throw err;
  }
}

function buildDniTextRoiCanvas(sourceCanvas, faceBox) {
  if (!sourceCanvas) return null;
  const srcW = sourceCanvas.width;
  const srcH = sourceCanvas.height;
  if (!srcW || !srcH) return null;

  let sx = 0;
  let sy = 0;
  let sw = srcW;
  let sh = srcH;

  if (faceBox) {
    const [bx, by, bw, bh] = faceBox;
    // Peruvian DNIe places Primer Apellido, Segundo Apellido & Prenombres to the right of the portrait.
    // Ensure we clear the dark portrait frame (1.15*bw), avoid the right-side ghost oval (~4.4*bw),
    // and keep enough headroom above Primer Apellido without over-upscaling.
    const leftSpace = bx;
    const rightSpace = srcW - (bx + bw);
    if (rightSpace > bw * 2.1 && rightSpace > leftSpace * 1.25) {
      sx = Math.max(0, Math.floor(bx + bw * 1.15));
      sy = Math.max(0, Math.floor(by - bh * 0.36));
      sw = Math.min(srcW - sx, Math.ceil(bw * 2.95));
      sh = Math.min(srcH - sy, Math.ceil(bh * 1.72));
    }
  }

  if (sw < 48 || sh < 32) {
    sx = 0;
    sy = 0;
    sw = srcW;
    sh = srcH;
  }

  const scale = Math.min(2.2, Math.max(1.25, 720 / sw));
  const out = document.createElement('canvas');
  out.width = Math.round(sw * scale);
  out.height = Math.round(sh * scale);
  const ctx = out.getContext('2d');
  if (!ctx) return null;

  ctx.filter = 'grayscale(100%) contrast(1.12) brightness(1.02)';
  ctx.drawImage(sourceCanvas, sx, sy, sw, sh, 0, 0, out.width, out.height);
  ctx.filter = 'none';
  return out;
}

function normalizeAccents(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

function toTitleCase(str) {
  return str
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function isPureUppercaseWord(token) {
  const letters = token.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g, '');
  if (letters.length < 2) return false;
  // On Peruvian DNIs, field labels are Title Case ("Primer", "Prenombres", "Preso", "ibres")
  // while actual personal names/surnames are printed strictly in ALL CAPS ("DULANTO", "RODRIGO").
  if (letters !== letters.toUpperCase()) return false;
  if (/^[IL]{2,}$/.test(normalizeAccents(letters))) return false;
  return true;
}

function extractUppercaseNameValue(rawLine) {
  const tokens = rawLine
    .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  const upperWords = [];
  for (const tok of tokens) {
    if (!isPureUppercaseWord(tok)) continue;
    const norm = normalizeAccents(tok);
    if (DNI_STOPWORDS.has(norm)) continue;
    upperWords.push(tok);
  }

  if (!upperWords.some((w) => w.length >= 3)) return '';
  return upperWords.join(' ');
}

export function parsePeruvianDniName(rawText) {
  if (!rawText) return '';

  // 1. Check MRZ format (back of DNI / bottom of DNIe): SURNAME1<SURNAME2<<GIVEN1<GIVEN2
  const mrzMatch = rawText.match(/([A-ZÑ]{2,}(?:<[A-ZÑ]{2,})*)<<([A-ZÑ]{2,}(?:<[A-ZÑ]{2,})*)/);
  if (mrzMatch) {
    const surnames = mrzMatch[1].replace(/<+/g, ' ').trim();
    const givens = mrzMatch[2].replace(/<+/g, ' ').trim();
    if (surnames && givens) {
      return toTitleCase(`${givens} ${surnames}`);
    }
  }

  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  // 2. Labeled extraction + ALL-CAPS filtering (ignores Title-Case labels even when hologram-mangled)
  let primerApellido = '';
  let segundoApellido = '';
  let primerIdx = -1;
  let segundoIdx = -1;
  let preNombres = '';

  for (let i = 0; i < lines.length; i += 1) {
    const norm = normalizeAccents(lines[i]);
    if (HEADER_LINE_RE.test(norm)) continue;

    if (!primerApellido && PRIMER_LABEL_RE.test(norm)) {
      const sameLine = extractUppercaseNameValue(lines[i]);
      const nextLine = lines[i + 1] ? extractUppercaseNameValue(lines[i + 1]) : '';
      if (sameLine) {
        primerApellido = sameLine;
        primerIdx = i;
      } else if (nextLine) {
        primerApellido = nextLine;
        primerIdx = i + 1;
      }
      continue;
    }

    if (!segundoApellido && SEGUNDO_LABEL_RE.test(norm)) {
      const sameLine = extractUppercaseNameValue(lines[i]);
      const nextLine = lines[i + 1] ? extractUppercaseNameValue(lines[i + 1]) : '';
      if (sameLine) {
        segundoApellido = sameLine;
        segundoIdx = i;
      } else if (nextLine) {
        segundoApellido = nextLine;
        segundoIdx = i + 1;
      }
      continue;
    }

    if (!preNombres && NOMBRE_LABEL_RE.test(norm)) {
      const sameLine = extractUppercaseNameValue(lines[i]);
      const nextLine = lines[i + 1] ? extractUppercaseNameValue(lines[i + 1]) : '';
      preNombres = sameLine || nextLine;
    }
  }

  // Structural fallback: if Segundo Apellido was found without Primer Apellido label (e.g. top border noise),
  // look immediately above Segundo Apellido for the ALL-CAPS surname line.
  if (!primerApellido && segundoIdx > 0) {
    const labelAnchor = SEGUNDO_LABEL_RE.test(normalizeAccents(lines[segundoIdx]))
      ? segundoIdx
      : segundoIdx - 1;
    for (let k = labelAnchor - 1; k >= Math.max(0, labelAnchor - 3); k -= 1) {
      if (HEADER_LINE_RE.test(normalizeAccents(lines[k]))) break;
      const cand = extractUppercaseNameValue(lines[k]);
      if (cand) {
        primerApellido = cand;
        break;
      }
    }
  }

  // Structural fallback: find ALL-CAPS values after Segundo Apellido (or Primer Apellido)
  // even when hologram glare mangled "Prenombres" into e.g. "Preso ibres" or "Prenoni bres"
  const anchorIdx = segundoIdx >= 0 ? segundoIdx : primerIdx;
  if (!preNombres && anchorIdx >= 0) {
    const afterAnchor = [];
    for (let j = anchorIdx + 1; j < Math.min(lines.length, anchorIdx + 6); j += 1) {
      const norm = normalizeAccents(lines[j]);
      if (STOP_SECTION_RE.test(norm) || /\d{5,}/.test(norm) || /\d{2}\s+\d{2}\s+\d{4}/.test(norm)) {
        break;
      }
      const val = extractUppercaseNameValue(lines[j]);
      if (val) afterAnchor.push(val);
    }

    if (segundoIdx >= 0 && afterAnchor.length > 0) {
      preNombres = afterAnchor[0];
    } else if (primerIdx >= 0 && afterAnchor.length >= 2) {
      segundoApellido = afterAnchor[0];
      preNombres = afterAnchor[1];
    }
  }

  if (preNombres && (primerApellido || segundoApellido)) {
    return toTitleCase([preNombres, primerApellido, segundoApellido].filter(Boolean).join(' '));
  }

  // 3. Pure ALL-CAPS positional fallback across the cropped DNI name zone
  const capsCandidates = [];
  for (const line of lines) {
    const norm = normalizeAccents(line);
    if (HEADER_LINE_RE.test(norm)) continue;
    if (STOP_SECTION_RE.test(norm) || /\d{5,}/.test(norm) || /\d{2}\s+\d{2}\s+\d{4}/.test(norm)) {
      if (capsCandidates.length >= 2) break;
      continue;
    }

    const val = extractUppercaseNameValue(line);
    if (val) capsCandidates.push(val);
  }

  if (capsCandidates.length >= 3) {
    return toTitleCase(`${capsCandidates[2]} ${capsCandidates[0]} ${capsCandidates[1]}`);
  }
  if (capsCandidates.length === 2) {
    return toTitleCase(`${capsCandidates[1]} ${capsCandidates[0]}`);
  }
  if (primerApellido || segundoApellido) {
    return toTitleCase([primerApellido, segundoApellido].filter(Boolean).join(' '));
  }

  return '';
}

export async function extractNameFromDni(sourceCanvas, faceBox) {
  if (!sourceCanvas) return '';
  try {
    const worker = await getOcrWorker();
    const roiCanvas = buildDniTextRoiCanvas(sourceCanvas, faceBox);
    if (!roiCanvas) return '';

    const { data } = await worker.recognize(roiCanvas);
    const parsed = parsePeruvianDniName(data?.text || '');
    if (parsed) return parsed;

    if (roiCanvas.width !== sourceCanvas.width) {
      const fullCanvas = buildDniTextRoiCanvas(sourceCanvas, null);
      if (fullCanvas) {
        const fullRes = await worker.recognize(fullCanvas);
        return parsePeruvianDniName(fullRes?.data?.text || '');
      }
    }
    return '';
  } catch {
    return '';
  }
}
