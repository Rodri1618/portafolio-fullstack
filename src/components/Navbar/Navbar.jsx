import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import StyleStudio from './StyleStudio';
import { loadStyleFonts } from '../../utils/loadStyleFonts';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [webStyle, setWebStyle] = useState(() => {
    if (typeof window === 'undefined') return 'editorial';
    const allowed = new Set(['editorial', 'navidad', 'sanvalentin', 'blackfriday']);
    const saved = localStorage.getItem('web-style') || 'editorial';
    const normalized = allowed.has(saved) ? saved : 'editorial';
    if (normalized !== 'editorial') {
      document.documentElement.setAttribute('data-style', normalized);
    } else {
      document.documentElement.removeAttribute('data-style');
    }
    return normalized;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (webStyle === 'editorial') {
      document.documentElement.removeAttribute('data-style');
    } else {
      loadStyleFonts();
      document.documentElement.setAttribute('data-style', webStyle);
    }
    localStorage.setItem('web-style', webStyle);
  }, [webStyle]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const navLinks = [
    { name: 'Soluciones', href: '#solutions' },
    { name: 'Proyectos', href: '#projects' },
    { name: 'Demos', href: '#demos' },
    { name: 'Proceso', href: '#workflow' },
    { name: 'Respaldo', href: '#certifications' }
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#home" className="navbar-brand">
          <img src="/favicon.svg" alt="Logo Rodrigo Dulanto" className="brand-favicon" width="24" height="24" />
          <span className="brand-name">Rodrigo Dulanto</span>
        </a>

        <nav className="desktop-nav-wrapper" aria-label="Navegación principal">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">{link.name}</a>
              </li>
            ))}
          </ul>

          <div className="navbar-right">
            <StyleStudio webStyle={webStyle} onChangeStyle={setWebStyle} />
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Cambiar tema">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a href="#contact" className="navbar-cta-link">
              <span>Cotizar</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </nav>

        <div className="mobile-controls">
          <StyleStudio webStyle={webStyle} onChangeStyle={setWebStyle} />
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Cambiar tema">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            className="mobile-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="nav-links-mobile">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="nav-link-mobile"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="mobile-cta-item">
                <a
                  href="#contact"
                  className="btn btn-primary mobile-cta-btn"
                  onClick={() => setIsOpen(false)}
                >
                  <span>Cotizar proyecto</span>
                  <ArrowUpRight size={15} />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
