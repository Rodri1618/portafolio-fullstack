import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import './Certifications.css';

const DEGREE = {
  id: 'degree',
  meta: 'ISIL · Registro MINEDU',
  title: 'Bachiller en Desarrollo de Sistemas',
  image: '/titulobachiller.webp',
  isPortrait: true
};

const CERTS = [
  {
    id: 'iso-ai',
    meta: 'Especialización · IA',
    title: 'Gobernanza de IA · ISO 42001',
    image: '/UC-1fa52804-b92b-4b41-a2bc-f5c9501c12be.webp',
    verifyUrl: 'https://ude.my/UC-1fa52804-b92b-4b41-a2bc-f5c9501c12be'
  },
  {
    id: 'nextjs-saas',
    meta: 'Arquitectura · SaaS',
    title: 'SaaS Full Stack · Next.js 15',
    image: '/UC-211072b8-9973-4d30-bde0-c16e4ddfe290.webp',
    verifyUrl: 'https://ude.my/UC-211072b8-9973-4d30-bde0-c16e4ddfe290'
  },
  {
    id: 'vector-rag',
    meta: 'IA Aplicada · RAG',
    title: 'Bases Vectoriales y LLM RAG',
    image: '/UC-6e468abe-c4ae-4325-ace2-bf5b402b4dd3.webp',
    verifyUrl: 'https://ude.my/UC-6e468abe-c4ae-4325-ace2-bf5b402b4dd3'
  }
];

const Certifications = () => {
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    if (!activeDoc || typeof document === 'undefined') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeDoc]);

  return (
    <AppleSection id="certifications" className="section section-certs cert-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.14} amount={0.28}>
          <AppleItem as="span" className="section-index">05 · Respaldo</AppleItem>
          <AppleItem as="h2" className="section-heading">Formación técnica verificada</AppleItem>
        </AppleSequence>

        <div className="cert-showcase">
          <motion.div
            className="cert-degree-band"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, delay: 0.08, ease: APPLE_EASE }}
          >
            <div className="cert-degree-copy">
              <span className="cert-meta-label cert-meta-verified">
                <ShieldCheck size={13} aria-hidden="true" />
                <span>{DEGREE.meta}</span>
              </span>
              <h3>{DEGREE.title}</h3>
            </div>
            <button
              type="button"
              className="cert-text-action"
              aria-label={`Ver título: ${DEGREE.title}`}
              onClick={() => setActiveDoc(DEGREE)}
            >
              <span className="cert-action-label">Ver título</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </motion.div>

          <div className="cert-columns">
            {CERTS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                className="cert-col-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.72, delay: 0.16 + idx * 0.14, ease: APPLE_EASE }}
              >
                <span className="cert-meta-label">{cert.meta}</span>
                <h4>{cert.title}</h4>
                <button
                  type="button"
                  className="cert-text-action cert-col-action"
                  aria-label={`Ver credencial: ${cert.title}`}
                  onClick={() => setActiveDoc(cert)}
                >
                  <span className="cert-action-label">Ver credencial</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="cert-linkedin-wrap"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.68, delay: 0.28, ease: APPLE_EASE }}
        >
          <a
            href="https://www.linkedin.com/in/rodrigo-arturo-dulanto-tejeda-1a99a5318/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaLinkedin size={17} color="#0a66c2" />
            <span>Conectar en LinkedIn</span>
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeDoc && (
              <motion.div
                className="cert-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: APPLE_EASE }}
                onClick={() => setActiveDoc(null)}
                role="dialog"
                aria-modal="true"
                aria-label={activeDoc.title}
              >
                <motion.div
                  className="cert-lightbox-inner"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 8 }}
                  transition={{ duration: 0.26, ease: APPLE_EASE }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="cert-lightbox-close"
                    onClick={() => setActiveDoc(null)}
                    aria-label="Cerrar vista previa"
                  >
                    <X size={17} />
                  </button>

                  <div className={`cert-lightbox-frame ${activeDoc.isPortrait ? 'is-portrait' : ''}`}>
                    <img
                      src={activeDoc.image}
                      alt={activeDoc.title}
                      className="cert-lightbox-img"
                    />
                  </div>

                  {activeDoc.verifyUrl && (
                    <a
                      href={activeDoc.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-lightbox-verify"
                    >
                      <span>Verificar en Udemy</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </AppleSection>
  );
};

export default Certifications;
