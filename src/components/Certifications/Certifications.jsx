import { motion } from 'framer-motion';
import { GraduationCap, ArrowUpRight } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import './Certifications.css';

const DEGREE = {
  title: 'Bachiller en Desarrollo de Software',
  issuer: 'Grado Académico Verificado',
  image: '/titulobachiller.webp'
};

const CERTS = [
  {
    id: 1,
    title: 'Desarrollo Web Full Stack',
    issuer: 'Udemy',
    image: '/UC-1fa52804-b92b-4b41-a2bc-f5c9501c12be.webp'
  },
  {
    id: 2,
    title: 'Arquitectura y Bases de Datos',
    issuer: 'Udemy',
    image: '/UC-211072b8-9973-4d30-bde0-c16e4ddfe290.webp'
  },
  {
    id: 3,
    title: 'Interfaces Modernas & React',
    issuer: 'Udemy',
    image: '/UC-6e468abe-c4ae-4325-ace2-bf5b402b4dd3.webp'
  }
];

const Certifications = () => {
  return (
    <AppleSection id="certifications" className="section section-certs cert-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.09} amount={0.3}>
          <AppleItem as="span" className="section-index">05 · Respaldo</AppleItem>
          <AppleItem as="h2" className="section-heading">Formación técnica verificada</AppleItem>
        </AppleSequence>

        <div className="cert-ledger">
          <motion.div
            className="cert-degree-row"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.58, ease: APPLE_EASE }}
          >
            <div className="degree-left">
              <div className="degree-icon-motion" aria-hidden="true">
                <GraduationCap size={24} className="degree-icon" />
              </div>
              <div>
                <div className="degree-title-row">
                  <h3>{DEGREE.title}</h3>
                </div>
                <p>{DEGREE.issuer}</p>
              </div>
            </div>

            <a
              href={DEGREE.image}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-verify-btn"
            >
              <span>Ver título</span>
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

          <div className="cert-strip">
            {CERTS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                className="cert-segment"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.52, delay: 0.1 + idx * 0.12, ease: APPLE_EASE }}
              >
                <span className="segment-issuer">{cert.issuer}</span>
                <h4>{cert.title}</h4>
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="segment-link"
                >
                  <span>Ver credencial</span>
                  <ArrowUpRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="cert-linkedin-wrap"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.2, ease: APPLE_EASE }}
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
    </AppleSection>
  );
};

export default Certifications;
