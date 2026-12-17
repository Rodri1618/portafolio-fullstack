import { useEffect, useState, lazy, Suspense } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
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
import StyleMascot from './components/Background/StyleMascot';
import './App.css';

const TechLaunchpad = lazy(() => import('./components/Projects/TechLaunchpad'));
const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const [projectFilter, setProjectFilter] = useState('all');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001
  });

  // Smooth studio scroll with Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true
    });

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -72 });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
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
          <Suspense fallback={<div style={{ minHeight: '460px' }} aria-hidden="true" />}>
            <TechLaunchpad onSelectCategory={setProjectFilter} />
          </Suspense>
          <Workflow />
          <Certifications />
          <Contact />
        </main>
        <footer className="site-footer" style={{ backgroundColor: 'var(--bg-closing)', borderTop: '1px solid rgba(255, 255, 255, 0.1)', color: '#94a3b8', fontSize: '0.84rem', textAlign: 'center' }}>
          <div className="container" style={{ paddingTop: '1.85rem', paddingBottom: '4.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 1rem' }}>
            <p>© {CURRENT_YEAR} <strong style={{ color: '#f8fafc' }}>Rodrigo Dulanto</strong> · Ingeniería de Software &amp; Soluciones para Empresas</p>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>· Lima, Perú</span>
          </div>
        </footer>
        <FloatingAdvisor />
        <StyleMascot />
        <Analytics />
      </div>
    </MotionConfig>
  );
}

export default App;
