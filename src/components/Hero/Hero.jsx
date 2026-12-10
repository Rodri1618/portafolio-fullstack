import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Hero.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-layout">
        <div className="hero-content">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeEditorial }}
          >
            Rodrigo Dulanto · Lima, Perú
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: easeEditorial }}
          >
            Webs, catálogos IA y{' '}
            <span className="hero-highlight">sistemas a medida</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: easeEditorial }}
          >
            Automatizo tus ventas por WhatsApp y ordeno la operación de tu empresa en la nube.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: easeEditorial }}
          >
            <a
              href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20web%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FaWhatsapp size={17} />
              <span>Cotizar por WhatsApp</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span>Ver proyectos</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-portrait-col"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: easeEditorial }}
        >
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-stage">
              <div className="portrait-backdrop" aria-hidden="true">
                <span className="portrait-plate" />
                <svg className="portrait-svg-orbit" viewBox="0 0 300 300" fill="none">
                  <circle
                    cx="150"
                    cy="150"
                    r="138"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                    opacity="0.45"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="118"
                    stroke="var(--accent-warm)"
                    strokeWidth="1.5"
                    strokeDasharray="52 44 14 44"
                    opacity="0.72"
                  />
                </svg>
              </div>

              <div className="hero-portrait-mask">
                <img
                  src="/profile.jpg"
                  alt="Rodrigo Dulanto - Ingeniero de Software"
                  className="hero-portrait-img"
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="hero-portrait-caption">
              <p className="portrait-name">Rodrigo Dulanto</p>
              <p className="portrait-role">Bachiller en Desarrollo de Software</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#solutions"
        className="hero-scroll-cue"
        aria-label="Explorar servicios"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
      >
        <span className="scroll-cue-dot" aria-hidden="true" />
      </motion.a>
    </section>
  );
};

export default Hero;
