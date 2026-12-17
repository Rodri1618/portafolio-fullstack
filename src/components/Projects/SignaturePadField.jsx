import { useEffect, useRef, useState } from 'react';
import SignaturePad from 'signature_pad';
import { Eraser } from 'lucide-react';

/**
 * Interactive signature capture field backed by signature_pad.
 */
const SignaturePadField = ({ onSignedChange, onInteract }) => {
  const canvasRef = useRef(null);
  const padRef = useRef(null);
  const interactRef = useRef(onInteract);
  const signedRef = useRef(onSignedChange);
  const [hasInk, setHasInk] = useState(false);

  useEffect(() => {
    interactRef.current = onInteract;
    signedRef.current = onSignedChange;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const pad = new SignaturePad(canvas, {
      penColor: '#0f172a',
      backgroundColor: 'rgba(255, 255, 255, 0)',
      minWidth: 1.1,
      maxWidth: 2.3
    });
    padRef.current = pad;

    const syncCanvasSize = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      const width = canvas.offsetWidth || 320;
      const height = canvas.offsetHeight || 104;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(ratio, ratio);
      pad.clear();
      setHasInk(false);
      if (signedRef.current) signedRef.current(false);
    };

    syncCanvasSize();

    const handleBegin = () => {
      if (interactRef.current) interactRef.current();
    };

    const handleEnd = () => {
      const signed = !pad.isEmpty();
      setHasInk(signed);
      if (signedRef.current) signedRef.current(signed);
    };

    pad.addEventListener('beginStroke', handleBegin);
    pad.addEventListener('endStroke', handleEnd);
    window.addEventListener('resize', syncCanvasSize);

    return () => {
      window.removeEventListener('resize', syncCanvasSize);
      pad.removeEventListener('beginStroke', handleBegin);
      pad.removeEventListener('endStroke', handleEnd);
      pad.off();
    };
  }, []);

  const handleClear = () => {
    if (interactRef.current) interactRef.current();
    if (padRef.current) {
      padRef.current.clear();
    }
    setHasInk(false);
    if (signedRef.current) signedRef.current(false);
  };

  return (
    <div className="sig-pad-wrap">
      <div className="sig-canvas-box">
        <canvas ref={canvasRef} className="sig-canvas" aria-label="Recuadro para firmar con el mouse o dedo" />
        {!hasInk && <span className="sig-placeholder">Dibuja una firma aquí con tu mouse o dedo</span>}
        <span className="sig-baseline" aria-hidden="true" />
      </div>
      <div className="sig-actions">
        <span className="sys-hint">
          {hasInk ? 'Firma capturada lista para guardar' : 'Trazo libre en pantalla'}
        </span>
        {hasInk && (
          <button type="button" className="sys-action-chip" onClick={handleClear}>
            <Eraser size={12} />
            <span>Borrar</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SignaturePadField;
