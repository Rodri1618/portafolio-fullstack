import { motion } from 'framer-motion';
import { GraduationCap, ArrowUpRight, BadgeCheck } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import './Certifications.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const Certifications = () => {
  const degree = {
    title: 'Bachiller en Desarrollo de Software',
    issuer: 'Grado Académico · Formación Técnica Profesional',
    image: '/titulobachiller.webp'
  };

  const certs = [
    {
      id: 1,
      title: 'Desarrollo Web Full Stack',
      issuer: 'Udemy · Certificación',
      image: '/UC-1fa52804-b92b-4b41-a2bc-f5c9501c12be.webp'
    },
    {
      id: 2,
      title: 'Arquitectura y Bases de Datos',
      issuer: 'Udemy · Certificación',
      image: '/UC-211072b8-9973-4d30-bde0-c16e4ddfe290.webp'
    },
    {
      id: 3,
      title: 'Interfaces Modernas & React',
      issuer: 'Udemy · Certificación',
      image: '/UC-6e468abe-c4ae-4325-ace2-bf5b402b4dd3.webp'
    }
  ];

  return (
    <section id="certifications" className="section section-certs cert-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
        >
          <span className="section-index">05 · Respaldo</span>
          <h2 className="section-heading">Ingeniería formal aplicada a negocios reales</h2>
        </motion.div>

        <motion.div
          className="cert-ledger"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.58, ease: easeEditorial }}
        >
          <div className="cert-degree-row">
            <div className="degree-left">
              <motion.div
                className="degree-icon-motion"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <GraduationCap size={26} className="degree-icon" />
              </motion.div>
              <div>
                <div className="degree-title-row">
                  <h3>{degree.title}</h3>
                  <span className="degree-verified-badge">
                    <BadgeCheck size={14} />
                    <span>Verificado</span>
                  </span>
                </div>
                <p>{degree.issuer}</p>
              </div>
            </div>

            <a
              href={degree.image}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-verify-btn"
            >
              <span>Ver título</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="cert-strip">
            {certs.map((cert, idx) => (
              <motion.div
                key={cert.id}
                className="cert-segment"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: 0.08 + idx * 0.08, ease: easeEditorial }}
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
        </motion.div>

        <motion.div
          className="cert-linkedin-wrap"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.15, ease: easeEditorial }}
        >
          <motion.a
            href="https://www.linkedin.com/in/rodrigo-arturo-dulanto-tejeda-1a99a5318/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            whileTap={{ scale: 0.98 }}
          >
            <FaLinkedin size={17} color="#0a66c2" />
            <span>Conectar en LinkedIn</span>
            <ArrowUpRight size={15} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
