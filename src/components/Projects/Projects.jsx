import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import './Projects.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const ProjectVisual = ({ project, featured = false }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const currentImageSrc = project.images[currentImg];
  const isLogoImage = currentImageSrc === '/image-minifragancia.webp';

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
      className={`project-visual-frame mirror-pane ${featured ? 'project-visual-featured' : ''} ${project.frameClass || ''}`}
      data-mirror
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentImageSrc}
          src={currentImageSrc}
          alt={`${project.title} - ${currentImg + 1}`}
          className={`project-image ${project.imageClass || ''} ${isLogoImage ? 'project-image-logo' : ''}`}
          width={project.imgWidth}
          height={project.imgHeight}
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0.45 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.45 }}
          transition={{ duration: 0.22 }}
        />
      </AnimatePresence>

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

const Projects = ({ filter: controlledFilter, setFilter: setControlledFilter }) => {
  const [localFilter, setLocalFilter] = useState('all');
  const filter = controlledFilter ?? localFilter;
  const setFilter = setControlledFilter ?? setLocalFilter;

  const allProjects = [
    {
      id: 5,
      category: 'ecommerce',
      featured: true,
      tag: 'Proyecto Cliente · Bot IA',
      title: 'Bot IA · MinifraganciaPe',
      description:
        'Asistente de tienda para cliente: cotiza perfumes y arma pedidos con stock real 24/7.',
      images: ['/mini-chatbot.webp'],
      imgWidth: 1040,
      imgHeight: 968,
      imageClass: 'project-image-bot',
      frameClass: 'project-visual-frame-bot',
      live: 'https://wa.me/51944228935?text=Hola%20Mini,%20quiero%20consultar%20sobre%20sus%20perfumes%20y%20decants.',
      ctaLabel: 'Ver demo de cliente'
    },
    {
      id: 4,
      category: 'ecommerce',
      tag: 'E-Commerce',
      title: 'Mini Fragancias',
      description: 'Catálogo online conectado a WhatsApp con gestión de stock.',
      images: ['/image-minifragancia.webp'],
      imgWidth: 1272,
      imgHeight: 1237,
      live: 'https://www.minifragancia.com/',
      ctaLabel: 'Visitar sitio'
    },
    {
      id: 2,
      category: 'qr',
      tag: 'App Eventos QR',
      title: 'Vibe Pass',
      description: 'Entradas digitales con validación QR al instante desde el celular.',
      images: ['/image-vibepass.webp'],
      imgWidth: 1367,
      imgHeight: 1150,
      imageClass: 'project-image-vibepass',
      live: 'https://vibepass-one.vercel.app/',
      ctaLabel: 'Ver app QR'
    },
    {
      id: 3,
      category: 'saas',
      tag: 'Sistema Gestión',
      title: 'Control y Reportes HSE',
      description: 'Inspecciones, seguimiento de tareas y reportes en la nube.',
      images: ['/image-hse.webp'],
      imgWidth: 1536,
      imgHeight: 1024,
      imageClass: 'project-image-hse',
      live: 'https://app.riskpreventionperu.com/',
      ctaLabel: 'Ver sistema'
    },
    {
      id: 1,
      category: 'saas',
      tag: 'Software SaaS',
      title: 'RPP Bowtie SaaS',
      description: 'Plataforma multi-empresa para gestión de riesgos y roles.',
      images: ['/image-bowtie.webp'],
      imgWidth: 1536,
      imgHeight: 1024,
      imageClass: 'project-image-hse',
      live: 'https://bowtie.riskpreventionperu.com/',
      ctaLabel: 'Ver plataforma SaaS'
    }
  ];

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'ecommerce', label: 'E-Commerce & IA' },
    { id: 'saas', label: 'Sistemas & SaaS' },
    { id: 'qr', label: 'Eventos QR' }
  ];

  const featuredProject = filter === 'all' ? allProjects.find((p) => p.featured) : null;
  const galleryProjects =
    filter === 'all'
      ? allProjects.filter((p) => !p.featured)
      : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
        >
          <span className="section-index">02 · Portafolio</span>
          <h2 className="section-heading">Proyectos en producción</h2>
        </motion.div>

        <motion.div
          id="projects-gallery-anchor"
          className="projects-filters"
          role="group"
          aria-label="Filtrar proyectos"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, delay: 0.08, ease: easeEditorial }}
        >
          {filters.map((f) => {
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
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {featuredProject && (
              <motion.article
                className="project-featured-row"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: easeEditorial }}
              >
                <a
                  href={featuredProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-featured-media"
                  aria-label={featuredProject.title}
                >
                  <ProjectVisual project={featuredProject} featured />
                </a>

                <div className="project-featured-body">
                  <span className="project-meta-text">
                    <span className="project-live-dot" aria-hidden="true" />
                    <span>{featuredProject.tag}</span>
                  </span>
                  <h3 className="project-featured-title">{featuredProject.title}</h3>
                  <p className="project-featured-desc">{featuredProject.description}</p>

                  <a
                    href={featuredProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-text-link"
                  >
                    <span>{featuredProject.ctaLabel}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            )}

            <div className={`projects-gallery ${galleryProjects.length === 1 ? 'projects-gallery-single' : ''}`}>
              {galleryProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="project-entry"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: easeEditorial }}
                >
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-entry-media"
                    aria-label={project.title}
                  >
                    <ProjectVisual project={project} />
                  </a>

                  <div className="project-entry-body">
                    <span className="project-meta-text">
                      <span className="project-live-dot" aria-hidden="true" />
                      <span>{project.tag}</span>
                    </span>
                    <h3 className="project-entry-title">{project.title}</h3>
                    <p className="project-entry-desc">{project.description}</p>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-text-link"
                    >
                      <span>{project.ctaLabel}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
