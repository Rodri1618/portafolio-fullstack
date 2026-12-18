import { MapPin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import './Contact.css';

const Contact = () => {
  return (
    <AppleSection id="contact" className="section contact-closing-band" isClosing>
      <div className="container">
        <AppleSequence className="contact-centered" stagger={0.14} delay={0.08} amount={0.22}>
          <AppleItem as="span" className="closing-index">06 · Contacto</AppleItem>

          <AppleItem className="contact-availability">
            <span className="availability-dot" aria-hidden="true" />
            <span>Agenda abierta · Diagnóstico gratuito</span>
          </AppleItem>

          <AppleItem as="h2" className="contact-heading">Hablemos de tu proyecto</AppleItem>

          <AppleItem as="p" className="contact-sub">
            Escríbeme por WhatsApp y revisamos tu proyecto hoy.
          </AppleItem>

          <AppleItem>
            <a
              href="https://wa.me/51984207998?text=Hola%20Rodrigo,%20vengo%20de%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20solicitar%20una%20cotizaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <FaWhatsapp size={19} />
              <span>Hablar por WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </AppleItem>

          <AppleItem className="contact-guarantees">
            <span><CheckCircle2 size={14} className="contact-check" /> Respuesta en el día</span>
            <span><CheckCircle2 size={14} className="contact-check" /> Presupuesto cerrado</span>
          </AppleItem>

          <AppleItem className="contact-meta-list">
            <span>+51 984 207 998</span>
            <span className="meta-dot">·</span>
            <span><MapPin size={14} /> Lima, Perú</span>
          </AppleItem>
        </AppleSequence>
      </div>
    </AppleSection>
  );
};

export default Contact;
