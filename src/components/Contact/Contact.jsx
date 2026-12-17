import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const Contact = () => {
  return (
    <section id="contact" className="section contact-closing-band">
      <motion.div
        className="container contact-centered"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: easeEditorial }}
      >
        <span className="closing-index">06 · Contacto</span>

        <div className="contact-availability">
          <span className="availability-dot" aria-hidden="true" />
          <span>Agenda abierta · Diagnóstico sin costo</span>
        </div>

        <h2 className="contact-heading">¿Listo para digitalizar tu negocio?</h2>
        <p className="contact-sub">
          Cuéntame cómo trabajas hoy por WhatsApp y definimos la mejor solución.
        </p>

        <motion.a
          href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n."
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
          whileTap={{ scale: 0.98 }}
        >
          <FaWhatsapp size={20} />
          <span>Hablar por WhatsApp</span>
          <ArrowUpRight size={16} />
        </motion.a>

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
      </motion.div>
    </section>
  );
};

export default Contact;
