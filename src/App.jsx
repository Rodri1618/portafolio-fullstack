import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar/Navbar';
import AmbientBackground from './components/Background/AmbientBackground';
import Hero from './components/Hero/Hero';
import './App.css';

const Solutions = lazy(() => import('./components/Solutions/Solutions'));
const Projects = lazy(() => import('./components/Projects/Projects'));
const TechLaunchpad = lazy(() => import('./components/Projects/TechLaunchpad'));
const Workflow = lazy(() => import('./components/Workflow/Workflow'));
const Certifications = lazy(() => import('./components/Certifications/Certifications'));
const Contact = lazy(() => import('./components/Contact/Contact'));
const FloatingAdvisor = lazy(() => import('./components/FloatingAdvisor/FloatingAdvisor'));
const LegalModal = lazy(() => import('./components/Legal/LegalModal'));
const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const [projectFilter, setProjectFilter] = useState('all');
  const [legalDoc, setLegalDoc] = useState(null);
  const [demoIndustry, setDemoIndustry] = useState('emprendedores');
  const [showLaunchpad, setShowLaunchpad] = useState(() =>
    typeof window !== 'undefined' && window.location.hash === '#demos'
  );
  const demosRef = useRef(null);
  const lenisRef = useRef(null);

  const openSimulatorIndustry = (industry) => {
    setDemoIndustry(industry);
    setShowLaunchpad(true);
    setTimeout(() => {
      const target = document.getElementById('demos') || demosRef.current;
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: 0, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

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

  // Reliable anchor scrolling from first paint (Lenis when active, smooth native fallback otherwise)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleAnchorClick = (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      if (hash === '#demos') setShowLaunchpad(true);
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      // Sections already have generous top padding (92px–136px) to clear the navbar;
      // inner sub-anchors get a negative offset so they sit cleanly below the header.
      const isSectionBand = target.matches('section.section, #home');
      const offset = isSectionBand ? 0 : -84;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset, duration: 1.15 });
      } else {
        const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
        window.scrollTo({
          top,
          behavior: reducedMotion ? 'auto' : 'smooth'
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Silky Apple-like inertial scroll with Lenis on fast fine-pointer desktops
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.getAttribute('data-perf') === 'lite';
    if (!finePointer || reducedMotion || isLite) return undefined;

    let cancelled = false;
    let lenis = null;
    let rafId = 0;

    const startLenis = async () => {
      const { default: Lenis } = await import('lenis');
      if (cancelled) return;
      lenis = new Lenis({
        lerp: 0.072,
        wheelMultiplier: 0.88,
        smoothWheel: true
      });
      lenisRef.current = lenis;
      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => startLenis(), { timeout: 1500 })
        : window.setTimeout(() => startLenis(), 400);

    return () => {
      cancelled = true;
      lenisRef.current = null;
      if ('cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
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
          <Suspense fallback={<section id="solutions" className="section section-muted solutions-section" style={{ minHeight: '620px' }} aria-label="Soluciones" />}>
            <Solutions onOpenBiometrics={() => openSimulatorIndustry('biometria')} />
          </Suspense>
          <Suspense fallback={<section id="projects" className="section projects-section" style={{ minHeight: '1100px' }} aria-label="Proyectos" />}>
            <Projects filter={projectFilter} setFilter={setProjectFilter} />
          </Suspense>
          {showLaunchpad ? (
            <Suspense fallback={<div style={{ minHeight: '520px' }} aria-hidden="true" />}>
              <TechLaunchpad
                onSelectCategory={setProjectFilter}
                controlledIndustry={demoIndustry}
                onSelectIndustry={setDemoIndustry}
              />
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
          <Suspense fallback={<section id="workflow" className="section section-workflow workflow-section" style={{ minHeight: '420px' }} aria-label="Proceso" />}>
            <Workflow />
          </Suspense>
          <Suspense fallback={<section id="certifications" className="section section-certs cert-section" style={{ minHeight: '460px' }} aria-label="Formación técnica" />}>
            <Certifications />
          </Suspense>
          <Suspense fallback={<section id="contact" className="section contact-closing-band" style={{ minHeight: '440px' }} aria-label="Contacto" />}>
            <Contact />
          </Suspense>
        </main>
        <footer
          className="site-footer"
          style={{
            backgroundColor: 'var(--bg-closing)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            color: '#94a3b8',
            fontSize: '0.84rem',
            textAlign: 'center'
          }}
        >
          <div
            className="container"
            style={{
              paddingTop: '1.85rem',
              paddingBottom: '4.5rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem 1rem'
            }}
          >
            <p>
              © {CURRENT_YEAR} <strong style={{ color: '#f8fafc' }}>Rodrigo Dulanto</strong> · Desarrollo de Software
              &amp; Soluciones para Empresas
            </p>
            <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>· Lima, Perú</span>
            <span aria-hidden="true" style={{ color: '#475569' }}>·</span>
            <button type="button" className="footer-legal-link" onClick={() => setLegalDoc('terms')}>
              Términos y alcance
            </button>
            <span aria-hidden="true" style={{ color: '#475569' }}>·</span>
            <button type="button" className="footer-legal-link" onClick={() => setLegalDoc('privacy')}>
              Privacidad
            </button>
          </div>
        </footer>
        {legalDoc && (
          <Suspense fallback={null}>
            <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
          </Suspense>
        )}
        <Suspense fallback={null}>
          <FloatingAdvisor />
        </Suspense>
        <Analytics />
      </div>
    </MotionConfig>
  );
}

export default App;
