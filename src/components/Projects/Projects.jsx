import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AppleSection, AppleSequence, AppleItem, AppleProductStage } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import './Projects.css';

const ProjectVisual = ({ project, featured = false, mediaY = 0 }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const currentImageSrc = project.images[currentImg];

  const nextImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % project.images.length);
  };

  const prevImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImg((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div
      className={`project-visual-frame ${featured ? 'project-visual-featured' : ''} ${project.frameClass || ''}`}
    >
      {project.ambientBackdrop && (
        <img
          src={currentImageSrc}
          alt=""
          aria-hidden="true"
          className="project-ambient-backdrop"
          loading="lazy"
          decoding="async"
        />
      )}
      <motion.div className="project-visual-parallax" style={{ y: mediaY }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageSrc}
            src={currentImageSrc}
            srcSet={project.srcSet}
            sizes="(max-width: 640px) 390px, 520px"
            alt={`${project.title} - ${currentImg + 1}`}
            className={`project-image ${project.imageClass || ''}`}
            width={project.imgWidth}
            height={project.imgHeight}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.25, ease: APPLE_EASE }}
          />
        </AnimatePresence>
      </motion.div>

      {project.images.length > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" onClick={prevImg} aria-label="Imagen anterior">
            <ChevronLeft size={16} />
          </button>
          <button type="button" className="carousel-btn" onClick={nextImg} aria-label="Siguiente imagen">
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

const ALL_PROJECTS = [
  {
    id: 5,
    category: 'ecommerce',
    featured: true,
    tag: '01 · Bot IA & E-Commerce',
    title: 'Bot IA · MinifraganciaPe',
    description:
      'Asistente 24/7 que cotiza, valida stock y arma pedidos por WhatsApp.',
    images: ['/mini-chatbot.webp'],
    srcSet: '/mini-chatbot-sm.webp 420w, /mini-chatbot.webp 760w',
    imgWidth: 760,
    imgHeight: 726,
    imageClass: 'project-img-light',
    frameClass: 'project-frame-light',
    live: 'https://wa.me/51944228935?text=Hola%20Mini,%20quiero%20consultar%20sobre%20sus%20perfumes%20y%20decants.',
    ctaLabel: 'Ver demo de cliente'
  },
  {
    id: 4,
    category: 'ecommerce',
    tag: '02 · Catálogo Web',
    title: 'Mini Fragancias',
    description:
      'Tienda online conectada a WhatsApp con inventario sincronizado en vivo.',
    images: ['/image-minifragancia.webp'],
    srcSet: '/image-minifragancia-sm.webp 400w, /image-minifragancia.webp 740w',
    imgWidth: 740,
    imgHeight: 720,
    imageClass: 'project-img-light project-img-logo',
    frameClass: 'project-frame-light',
    live: 'https://www.minifragancia.com/',
    ctaLabel: 'Visitar sitio'
  },
  {
    id: 2,
    category: 'qr',
    tag: '03 · Eventos QR',
    title: 'Vibe Pass',
    description:
      'Entradas digitales con validación QR instantánea y bloqueo de duplicados.',
    images: ['/image-vibepass.webp'],
    srcSet: '/image-vibepass-sm.webp 440w, /image-vibepass.webp 760w',
    imgWidth: 760,
    imgHeight: 639,
    imageClass: 'project-img-contain project-img-vibepass',
    frameClass: 'project-frame-vibepass',
    ambientBackdrop: true,
    live: 'https://vibepass-one.vercel.app/',
    ctaLabel: 'Ver app QR'
  },
  {
    id: 3,
    category: 'saas',
    tag: '04 · Sistema Gestión',
    title: 'Control y Reportes HSE',
    description:
      'Inspecciones en campo, trazabilidad de hallazgos y reportes cloud automáticos.',
    images: ['/image-hse.webp'],
    srcSet: '/image-hse-sm.webp 480w, /image-hse.webp 840w',
    imgWidth: 840,
    imgHeight: 560,
    imageClass: 'project-img-contain',
    frameClass: 'project-frame-obsidian',
    live: 'https://app.riskpreventionperu.com/',
    ctaLabel: 'Ver sistema'
  },
  {
    id: 1,
    category: 'saas',
    tag: '05 · Software SaaS',
    title: 'RPP Bowtie SaaS',
    description:
      'Plataforma B2B para análisis de riesgos críticos y permisos por rol.',
    images: ['/image-bowtie.webp'],
    srcSet: '/image-bowtie-sm.webp 480w, /image-bowtie.webp 840w',
    imgWidth: 840,
    imgHeight: 560,
    imageClass: 'project-img-contain',
    frameClass: 'project-frame-obsidian',
    live: 'https://bowtie.riskpreventionperu.com/',
    ctaLabel: 'Ver plataforma SaaS'
  }
];

const FILTERS = [
  { id: 'all', label: 'Todos' },
  { id: 'ecommerce', label: 'Tiendas' },
  { id: 'saas', label: 'Sistemas' },
  { id: 'qr', label: 'Eventos QR' }
];

const Projects = ({ filter: controlledFilter, setFilter: setControlledFilter }) => {
  const [localFilter, setLocalFilter] = useState('all');
  const filter = controlledFilter ?? localFilter;
  const setFilter = setControlledFilter ?? setLocalFilter;

  const visibleProjects =
    filter === 'all'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  return (
    <AppleSection id="projects" className="section projects-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.14} amount={0.28}>
          <AppleItem as="span" className="section-index">02 · Portafolio</AppleItem>
          <AppleItem as="h2" className="section-heading">Proyectos en producción</AppleItem>
          <AppleItem as="p" className="section-lead">
            Soluciones a medida operando hoy con clientes reales.
          </AppleItem>
        </AppleSequence>

        <motion.div
          id="projects-gallery-anchor"
          className="projects-filters"
          role="group"
          aria-label="Filtrar proyectos"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.72, delay: 0.12, ease: APPLE_EASE }}
        >
          {FILTERS.map((f) => {
            const isSelected = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`filter-pill ${isSelected ? 'filter-pill-active' : ''}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    className="filter-pill-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{f.label}</span>
              </button>
            );
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            className="projects-sequence"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: APPLE_EASE }}
          >
            {visibleProjects.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <AppleProductStage
                  key={project.id}
                  index={idx}
                  className={`project-showcase-row ${isReversed ? 'project-showcase-reversed' : ''}`}
                >
                  {({ mediaY }) => (
                    <>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-showcase-media"
                        aria-label={project.title}
                      >
                        <ProjectVisual project={project} featured={idx === 0} mediaY={mediaY} />
                      </a>

                      <AppleSequence
                        className="project-showcase-body"
                        stagger={0.12}
                        delay={0.08}
                        amount={0.22}
                      >
                        <AppleItem as="span" className="project-meta-text">
                          <span className="project-live-dot" aria-hidden="true" />
                          <span>{project.tag}</span>
                        </AppleItem>
                        <AppleItem as="h3" className="project-showcase-title">
                          {project.title}
                        </AppleItem>
                        <AppleItem as="p" className="project-showcase-desc">
                          {project.description}
                        </AppleItem>
                        <AppleItem className="project-links-row">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-text-link"
                          >
                            <span>{project.ctaLabel}</span>
                            <ArrowUpRight size={15} />
                          </a>
                          <a
                            href={`https://wa.me/51984207998?text=${encodeURIComponent(
                              `Hola Rodrigo, vi "${project.title}" en tu portafolio y me interesa cotizar una solución similar.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-quote-link"
                          >
                            <span>Cotizar similar</span>
                            <ArrowUpRight size={14} />
                          </a>
                        </AppleItem>
                      </AppleSequence>
                    </>
                  )}
                </AppleProductStage>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </AppleSection>
  );
};

export default Projects;
