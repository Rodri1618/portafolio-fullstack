import { useEffect, useRef, useState } from 'react';
import './AmbientBackground.css';

function createParticles(mode, width, height) {
  const isCompact = width < 640;
  const baseCount = mode === 'navidad' ? 18 : 14;
  const count = isCompact ? Math.max(7, Math.round(baseCount * 0.5)) : baseCount;

  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: mode === 'sanvalentin' ? 2.6 + Math.random() * 1.8 : 1.2 + Math.random() * 1.4,
    vx: (Math.random() - 0.5) * 0.18,
    vy: mode === 'navidad' ? 0.28 + Math.random() * 0.36 : -(0.18 + Math.random() * 0.28),
    alpha: (0.1 + Math.random() * 0.14) * (isCompact ? 0.75 : 1),
    phase: i * 0.8
  }));
}

function drawMiniHeart(ctx, x, y, size) {
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(x, y + s * 0.35);
  ctx.bezierCurveTo(x, y, x - s, y, x - s, y + s * 0.35);
  ctx.bezierCurveTo(x - s, y + s * 0.78, x, y + s * 1.1, x, y + s * 1.35);
  ctx.bezierCurveTo(x, y + s * 1.1, x + s, y + s * 0.78, x + s, y + s * 0.35);
  ctx.bezierCurveTo(x + s, y, x, y, x, y + s * 0.35);
  ctx.fill();
}

/**
 * Minimalist ambient wash + whisper-subtle sparse motes for secondary themes.
 */
const AmbientBackground = () => {
  const canvasRef = useRef(null);
  const [visualState, setVisualState] = useState(() => {
    if (typeof document === 'undefined') return { style: 'editorial', isLight: false };
    return {
      style: document.documentElement.getAttribute('data-style') || 'editorial',
      isLight: document.documentElement.getAttribute('data-theme') === 'light'
    };
  });

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const syncState = () => {
      setVisualState({
        style: document.documentElement.getAttribute('data-style') || 'editorial',
        isLight: document.documentElement.getAttribute('data-theme') === 'light'
      });
    };
    const obs = new MutationObserver(syncState);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-style', 'data-theme']
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || visualState.style === 'editorial') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return undefined;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles = createParticles(visualState.style, width, height);
    let rafId = 0;
    let tick = 0;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const draw = () => {
      if (!document.hidden) {
        tick += 0.014;
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, idx) => {
          p.x += p.vx + Math.sin(tick + p.phase) * 0.18;
          p.y += p.vy;

          if (p.y > height + 14) p.y = -14;
          if (p.y < -14) p.y = height + 14;
          if (p.x > width + 14) p.x = -14;
          if (p.x < -14) p.x = width + 14;

          ctx.globalAlpha = p.alpha;

          if (visualState.style === 'navidad') {
            ctx.fillStyle = visualState.isLight
              ? (idx % 3 === 0 ? '#b45309' : '#64748b')
              : (idx % 4 === 0 ? '#fde68a' : '#f8fafc');
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (visualState.style === 'sanvalentin') {
            ctx.fillStyle = visualState.isLight ? '#be123c' : '#fda4af';
            drawMiniHeart(ctx, p.x, p.y, p.r);
          } else {
            ctx.fillStyle = visualState.isLight
              ? (idx % 2 === 0 ? '#18181b' : '#dc2626')
              : '#facc15';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [visualState]);

  return (
    <>
      <div className="ambient-bg-root" aria-hidden="true">
        <div className="ambient-top-wash" />
      </div>
      <canvas ref={canvasRef} className="ambient-fx-canvas" aria-hidden="true" />
    </>
  );
};

export default AmbientBackground;
