import { useState, useRef, useEffect } from 'react';
import { MapPin, ArrowUpRight, CheckCircle2, Copy, Check } from 'lucide-react';
import { FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import './Contact.css';

const Contact = () => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText('+51 984 207 998');
      setCopiedPhone(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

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
            <span><CheckCircle2 size={14} className="contact-check" /> Código y accesos propios</span>
          </AppleItem>

          <AppleItem className="contact-meta-list">
            <button
              type="button"
              onClick={handleCopyPhone}
              className="contact-copy-btn"
              title="Copiar teléfono"
            >
              {copiedPhone ? <Check size={13} className="contact-check" /> : <Copy size={13} />}
              <span>{copiedPhone ? 'Copiado: +51 984 207 998' : '+51 984 207 998'}</span>
            </button>
            <span className="meta-dot">·</span>
            <span><MapPin size={14} /> Lima, Perú</span>
            <span className="meta-dot">·</span>
            <a
              href="https://www.linkedin.com/in/rodrigo-arturo-dulanto-tejeda-1a99a5318/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={13} />
              <span>LinkedIn</span>
            </a>
            <span className="meta-dot">·</span>
            <a
              href="https://github.com/Rodrigodulanto"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
              aria-label="GitHub"
            >
              <FaGithub size={13} />
              <span>GitHub</span>
            </a>
          </AppleItem>
        </AppleSequence>
      </div>
    </AppleSection>
  );
};

export default Contact;
