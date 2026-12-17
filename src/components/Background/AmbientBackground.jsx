import { useEffect, useRef, useState } from 'react';
import './AmbientBackground.css';

function createParticles(mode, width, height) {
  const isCompact = width < 640;
  const baseCount = mode === 'navidad' ? 38 : mode === 'sanvalentin' ? 22 : 24;
  const count = isCompact ? Math.max(10, Math.round(baseCount * 0.45)) : baseCount;
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: mode === 'navidad' ? 1.4 + Math.random() * 2.2 : mode === 'sanvalentin' ? 3.5 + Math.random() * 3.2 : 1.5 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.34,
    vy: mode === 'navidad' ? 0.45 + Math.random() * 0.75 : -(0.28 + Math.random() * 0.46),
    alpha: (mode === 'sanvalentin' ? 0.16 + Math.random() * 0.26 : 0.2 + Math.random() * 0.36) * (isCompact ? 0.75 : 1),
    phase: i * 0.7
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
        tick += 0.018;
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, idx) => {
          p.x += p.vx + Math.sin(tick + p.phase) * 0.28;
          p.y += p.vy;

          if (p.y > height + 14) p.y = -14;
          if (p.y < -14) p.y = height + 14;
          if (p.x > width + 14) p.x = -14;
          if (p.x < -14) p.x = width + 14;

          ctx.globalAlpha = p.alpha;

          if (visualState.style === 'navidad') {
            ctx.fillStyle = visualState.isLight
              ? (idx % 4 === 0 ? 'rgba(217, 119, 6, 0.55)' : 'rgba(100, 116, 139, 0.45)')
              : (idx % 5 === 0 ? '#fde68a' : '#f8fafc');
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          } else if (visualState.style === 'sanvalentin') {
            ctx.fillStyle = idx % 2 === 0
              ? (visualState.isLight ? '#e11d48' : '#fb7185')
              : (visualState.isLight ? '#db2777' : '#fda4af');
            drawMiniHeart(ctx, p.x, p.y, p.r);
          } else {
            ctx.fillStyle = idx % 2 === 0
              ? (visualState.isLight ? '#dc2626' : '#facc15')
              : (visualState.isLight ? '#09090b' : '#ff1e42');
            ctx.fillRect(p.x, p.y, p.r * 1.65, p.r * 1.65);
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
        <div className="ambient-grid-pattern" />
        <div className="ambient-top-wash" />
        <div className="ambient-orb ambient-orb-cobalt" />
        <div className="ambient-orb ambient-orb-cyan" />
        <div className="ambient-orb ambient-orb-emerald" />
        <div className="ambient-orb ambient-orb-amber" />
      </div>
      <canvas ref={canvasRef} className="ambient-fx-canvas" aria-hidden="true" />
    </>
  );
};

export default AmbientBackground;
