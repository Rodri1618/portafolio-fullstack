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

const CURRENT_YEAR = new Date().getFullYear();

function App() {
  return (
    <div className="app-root">
      <AmbientBackground />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <Solutions />
        <Projects />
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
      <Analytics />
    </div>
  );
}

export default App;
