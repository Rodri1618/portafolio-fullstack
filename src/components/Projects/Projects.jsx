import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Projects.css';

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
    <div className={`project-visual-frame ${featured ? 'project-visual-featured' : ''}`}>
      <img
        src={currentImageSrc}
        alt={`${project.title} - ${currentImg + 1}`}
        className={`project-image ${project.imageClass || ''} ${isLogoImage ? 'project-image-logo' : ''}`}
        loading="lazy"
      />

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

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const allProjects = [
    {
      id: 5,
      category: 'ecommerce',
      featured: true,
      tag: 'Bot WhatsApp IA',
      title: 'Mini Asistente Virtual',
      description:
        'Asistente automatizado conectado a la base de datos de inventario. Responde precios, consulta stock real al instante y prepara pedidos por WhatsApp las 24 horas.',
      images: ['/mini-chatbot.webp'],
      imageClass: 'project-image-bot',
      tech: 'WhatsApp API · Node.js',
      live: 'https://wa.me/51944228935?text=Hola%20Mini,%20quiero%20consultar%20sobre%20sus%20perfumes%20y%20decants.',
      ctaLabel: 'Probar asistente en WhatsApp',
      isWhatsapp: true
    },
    {
      id: 4,
      category: 'ecommerce',
      tag: 'E-Commerce',
      title: 'Mini Fragancias',
      description: 'Catálogo online con carrito conectado a WhatsApp y panel de gestión de productos.',
      images: ['/image-minifragancia.webp'],
      tech: 'React · Supabase',
      live: 'https://www.minifragancia.com/',
      ctaLabel: 'Visitar sitio'
    },
    {
      id: 2,
      category: 'qr',
      tag: 'App Eventos QR',
      title: 'Vibe Pass',
      description: 'Emisión de entradas digitales y validación QR en puerta desde cualquier celular.',
      images: ['/image-vibepass.webp'],
      imageClass: 'project-image-vibepass',
      tech: 'React · Node.js · Supabase',
      live: 'https://vibepass-one.vercel.app/',
      ctaLabel: 'Ver plataforma'
    },
    {
      id: 3,
      category: 'saas',
      tag: 'Sistema Gestión',
      title: 'Control y Reportes HSE',
      description: 'Digitalización de inspecciones, seguimiento de tareas y reportes empresariales.',
      images: ['/image-hse.webp'],
      imageClass: 'project-image-hse',
      tech: 'React · PostgreSQL',
      live: 'https://app.riskpreventionperu.com/login',
      ctaLabel: 'Ver sistema'
    },
    {
      id: 1,
      category: 'saas',
      tag: 'Software SaaS',
      title: 'RPP Bowtie SaaS',
      description: 'Plataforma corporativa multi-empresa para análisis de riesgos y control por roles.',
      images: ['/image-bowtie.webp'],
      imageClass: 'project-image-hse',
      tech: 'React · TypeScript · PostgreSQL',
      live: 'https://bowtie.riskpreventionperu.com/login',
      ctaLabel: 'Ver plataforma'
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
        <div className="section-header">
          <span className="section-index">02 · Negocios que ya operan con nosotros</span>
          <h2 className="section-heading">Resultados reales en producción</h2>
          <p className="section-lead">
            No son conceptos: son asistentes de WhatsApp, tiendas virtuales y sistemas empresariales atendiendo clientes reales hoy.
          </p>
        </div>

        <div className="projects-filters" role="group" aria-label="Filtrar proyectos">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`filter-pill ${filter === f.id ? 'filter-pill-active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {featuredProject && (
          <article className="project-featured-row">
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
              <span className="project-meta-text">{featuredProject.tag} · {featuredProject.tech}</span>
              <h3 className="project-featured-title">{featuredProject.title}</h3>
              <p className="project-featured-desc">{featuredProject.description}</p>

              <a
                href={featuredProject.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn project-action-wa"
              >
                <FaWhatsapp size={17} />
                <span>{featuredProject.ctaLabel}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        )}

        <div className={`projects-gallery ${galleryProjects.length === 1 ? 'projects-gallery-single' : ''}`}>
          {galleryProjects.map((project) => (
            <article key={project.id} className="project-entry">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-entry-media"
              >
                <ProjectVisual project={project} />
              </a>

              <div className="project-entry-body">
                <span className="project-meta-text">{project.tag} · {project.tech}</span>
                <h3 className="project-entry-title">{project.title}</h3>
                <p className="project-entry-desc">{project.description}</p>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-text-link ${project.isWhatsapp ? 'project-wa-text' : ''}`}
                >
                  {project.isWhatsapp ? <FaWhatsapp size={15} /> : null}
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
