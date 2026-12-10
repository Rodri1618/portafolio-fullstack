import { GraduationCap, ArrowUpRight } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import './Certifications.css';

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

  return (
    <section id="certifications" className="section section-certs cert-section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04 · Quién respalda tu proyecto</span>
          <h2 className="section-heading">Ingeniería formal aplicada a negocios reales</h2>
          <p className="section-lead">
            Combino formación técnica profesional en desarrollo de software con experiencia práctica desplegando plataformas seguras en la nube.
          </p>
        </div>

        <div className="cert-showcase">
          <div className="cert-degree-banner">
            <div className="degree-left">
              <GraduationCap size={22} className="degree-icon" />
              <div>
                <h3>{degree.title}</h3>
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
            {certs.map((cert) => (
              <div key={cert.id} className="cert-segment">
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
              </div>
            ))}
          </div>
        </div>

        <div className="cert-linkedin-wrap">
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
        </div>
      </div>
    </section>
  );
};

export default Certifications;
