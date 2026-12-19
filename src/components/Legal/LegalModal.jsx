import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { APPLE_EASE } from '../../utils/appleMotion';
import './LegalModal.css';

const LEGAL_CONTENT = {
  terms: {
    eyebrow: 'Condiciones de servicio',
    title: 'Términos y alcance de desarrollo',
    icon: FileText,
    items: [
      {
        heading: '1. Alcance y presupuesto cerrado',
        body: 'Todo proyecto inicia con un documento de alcance aprobado donde se detallan módulos, plazos referenciales y monto total cerrado antes de comenzar el desarrollo.'
      },
      {
        heading: '2. Modalidad de pago (50% / 50%)',
        body: 'El 50% inicial respalda el inicio y reserva de agenda junto al alcance firmado; el 50% restante se abona tras validar los avances en enlaces reales previo a la publicación final.'
      },
      {
        heading: '3. Propiedad del código e infraestructura cloud',
        body: 'Al completar el 100% del pago se transfieren repositorio y accesos propios al cliente. Los servicios de nube, dominio, bases de datos o APIs externas según el plan elegido se asumen aparte acorde al consumo.'
      },
      {
        heading: '4. Garantía, cambios y confidencialidad',
        body: 'Cada entrega incluye soporte de estabilización sobre el alcance pactado; módulos nuevos o ampliaciones futuras se cotizan por separado. Disponible acuerdo de confidencialidad (NDA) para proyectos corporativos.'
      }
    ]
  },
  privacy: {
    eyebrow: 'Ley N.° 29733 · Perú',
    title: 'Política de privacidad y datos',
    icon: ShieldCheck,
    items: [
      {
        heading: '1. Titular del sitio web',
        body: 'Este portafolio (rodrigodulantotejeda.online) es operado por Rodrigo Arturo Dulanto Tejeda, desarrollador de software con base en Lima, Perú.'
      },
      {
        heading: '2. Comunicación directa y sin formularios ocultos',
        body: 'El sitio no almacena bases de datos de formularios web. Cualquier contacto se inicia voluntariamente por el visitante a través de WhatsApp (+51 984 207 998) o redes vinculadas.'
      },
      {
        heading: '3. Analítica técnica anónima',
        body: 'Se emplea medición agregada básica mediante Vercel Analytics para evaluar rendimiento y visitas generales, sin venta, alquiler ni cesión de datos personales a terceros.'
      },
      {
        heading: '4. Derechos de acceso y eliminación',
        body: 'Puedes solicitar acceso, rectificación o eliminación de cualquier información compartida en cotizaciones escribiendo directamente al +51 984 207 998.'
      }
    ]
  }
};

const LegalModal = ({ activeDoc, onClose }) => {
  const doc = activeDoc ? LEGAL_CONTENT[activeDoc] : null;
  const Icon = doc?.icon || FileText;

  useEffect(() => {
    if (!activeDoc || typeof document === 'undefined') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDoc, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {doc && (
        <motion.div
          className="legal-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: APPLE_EASE }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={doc.title}
        >
          <motion.div
            className="legal-modal-sheet"
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="legal-modal-header">
              <div className="legal-modal-title-group">
                <span className="legal-modal-eyebrow">
                  <Icon size={13} aria-hidden="true" />
                  <span>{doc.eyebrow}</span>
                </span>
                <h3>{doc.title}</h3>
              </div>

              <button
                type="button"
                className="legal-modal-close"
                onClick={onClose}
                aria-label="Cerrar aviso legal"
              >
                <X size={17} />
              </button>
            </div>

            <div className="legal-modal-body">
              {doc.items.map((item) => (
                <div key={item.heading} className="legal-clause">
                  <h4>{item.heading}</h4>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default LegalModal;
