import { MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-closing-band">
      <div className="container contact-centered">
        <span className="closing-index">05 · Da el siguiente paso</span>
        <h2 className="contact-heading">¿Listo para digitalizar y hacer crecer tu negocio?</h2>
        <p className="contact-sub">
          Escríbeme por WhatsApp, cuéntame cómo trabajas hoy y definimos juntos la solución que te ayude a vender más y ordenarte.
        </p>

        <a
          href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          <FaWhatsapp size={20} />
          <span>Hablar por WhatsApp</span>
          <ArrowUpRight size={16} />
        </a>

        <div className="contact-guarantees">
          <span><CheckCircle2 size={14} className="contact-check" /> Respuesta en el día</span>
          <span><CheckCircle2 size={14} className="contact-check" /> Diagnóstico gratuito</span>
          <span><CheckCircle2 size={14} className="contact-check" /> Presupuesto cerrado</span>
        </div>

        <div className="contact-meta-list">
          <span>+51 984 207 998</span>
          <span className="meta-dot">·</span>
          <span><MapPin size={14} /> Lima, Perú</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
