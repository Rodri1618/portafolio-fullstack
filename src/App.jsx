import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar/Navbar';
import AmbientBackground from './components/Background/AmbientBackground';
import Hero from './components/Hero/Hero';
import Solutions from './components/Solutions/Solutions';
import Projects from './components/Projects/Projects';
import Workflow from './components/Workflow/Workflow';
import Certifications from './components/Certifications/Certifications';
import Contact from './components/Contact/Contact';
import FloatingAdvisor from './components/FloatingAdvisor/FloatingAdvisor';
import './App.css';

const TechLaunchpad = lazy(() => import('./components/Projects/TechLaunchpad'));
const StyleMascot = lazy(() => import('./components/Background/StyleMascot'));
const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const [projectFilter, setProjectFilter] = useState('all');
  const [showLaunchpad, setShowLaunchpad] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#demos'
  );
  const [hasCustomStyle, setHasCustomStyle] = useState(() =>
    typeof document !== 'undefined' &&
    (document.documentElement.getAttribute('data-style') || 'editorial') !== 'editorial'
  );
  const demosRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  // Track active custom style so StyleMascot only downloads when needed
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const obs = new MutationObserver(() => {
      const style = document.documentElement.getAttribute('data-style') || 'editorial';
      setHasCustomStyle(style !== 'editorial');
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-style'] });
    return () => obs.disconnect();
  }, []);

  // Defer TechLaunchpad chunk until user approaches #demos or clicks a #demos link
  useEffect(() => {
    if (showLaunchpad || typeof window === 'undefined') return undefined;
    const el = demosRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShowLaunchpad(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowLaunchpad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);

    const handleHashOrClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href="#demos"]') : null;
      if (link || window.location.hash === '#demos') {
        setShowLaunchpad(true);
      }
    };
    window.addEventListener('hashchange', handleHashOrClick);
    document.addEventListener('click', handleHashOrClick);
    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashOrClick);
      document.removeEventListener('click', handleHashOrClick);
    };
  }, [showLaunchpad]);

  // Smooth studio scroll with Lenis on fine-pointer desktop only, loaded after idle
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    let cancelled = false;
    let lenis = null;
    let rafId = 0;

    const handleAnchorClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      if (hash === '#demos') setShowLaunchpad(true);
      const target = document.querySelector(hash);
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72 });
      }
    };

    const startLenis = async () => {
      const { default: Lenis } = await import('lenis');
      if (cancelled) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
      document.addEventListener('click', handleAnchorClick);
    };

    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => startLenis(), { timeout: 1500 })
        : window.setTimeout(() => startLenis(), 400);

    return () => {
      cancelled = true;
      if ('cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      document.removeEventListener('click', handleAnchorClick);
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  // Pointer-driven optical edge glint and reflection angle (zero layout tilt/movement)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let activeTarget = null;
    let lastX = 0;
    let lastY = 0;

    const resetTarget = (el) => {
      if (!el) return;
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    };

    const updateMirrorOptics = () => {
      rafId = 0;
      if (!activeTarget) return;
      const rect = activeTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = lastX - rect.left;
      const y = lastY - rect.top;
      const nx = ((x / rect.width) - 0.5) * 2;
      const ny = ((y / rect.height) - 0.5) * 2;

      activeTarget.style.setProperty('--mx', `${x.toFixed(1)}px`);
      activeTarget.style.setProperty('--my', `${y.toFixed(1)}px`);
      activeTarget.style.setProperty('--px', nx.toFixed(3));
      activeTarget.style.setProperty('--py', ny.toFixed(3));
    };

    const handlePointerMove = (e) => {
      const target = e.target instanceof Element ? e.target.closest('[data-mirror]') : null;
      if (!target) {
        if (activeTarget) {
          resetTarget(activeTarget);
          activeTarget = null;
        }
        return;
      }
      if (activeTarget && activeTarget !== target) {
        resetTarget(activeTarget);
      }
      activeTarget = target;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(updateMirrorOptics);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-root">
        <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
        <AmbientBackground />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1 }}>
          <Hero />
          <Solutions />
          <Projects filter={projectFilter} setFilter={setProjectFilter} />
          {showLaunchpad ? (
            <Suspense fallback={<div style={{ minHeight: '520px' }} aria-hidden="true" />}>
              <TechLaunchpad onSelectCategory={setProjectFilter} />
            </Suspense>
          ) : (
            <section
              id="demos"
              ref={demosRef}
              className="section section-demos demos-section"
              style={{ minHeight: '520px' }}
              aria-label="Simulador por rubro"
            />
          )}
          <Workflow />
          <Certifications />
          <Contact />
        </main>
        <footer className="site-footer" style={{ backgroundColor: 'var(--bg-closing)', borderTop: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8', fontSize: '0.84rem', textAlign: 'center' }}>
          <div className="container" style={{ paddingTop: '1.85rem', paddingBottom: '4.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
            <p>© {CURRENT_YEAR} <strong style={{ color: '#f8fafc' }}>Rodrigo Dulanto</strong> · Ingeniería de Software &amp; Soluciones para Empresas</p>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>· Lima, Perú</span>
          </div>
        </footer>
        <FloatingAdvisor />
        {hasCustomStyle && (
          <Suspense fallback={null}>
            <StyleMascot />
          </Suspense>
        )}
        <Analytics />
      </div>
    </MotionConfig>
  );
}

export default App;
