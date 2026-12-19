import { motion } from 'framer-motion';
import { MessageSquare, Smartphone, ShieldCheck } from 'lucide-react';
import { AppleSection, AppleSequence, AppleItem } from '../Motion/AppleMotion';
import { APPLE_EASE } from '../../utils/appleMotion';
import './Workflow.css';

const STEPS = [
  {
    num: '01',
    icon: <MessageSquare size={17} />,
    title: 'Cotización en el día',
    detail: 'Alcance, plazos y precio fijo por WhatsApp.'
  },
  {
    num: '02',
    icon: <Smartphone size={17} />,
    title: 'Avances en vivo',
    detail: 'Pruebas reales en enlaces durante cada etapa.'
  },
  {
    num: '03',
    icon: <ShieldCheck size={17} />,
    title: 'Entrega y respaldo',
    detail: 'Publicación en la nube con soporte directo.'
  }
];

const TERMS = [
  {
    title: 'Pago 50 / 50',
    detail: 'Adelanto al iniciar y saldo contra avances probados.'
  },
  {
    title: 'Código propio',
    detail: 'Accesos tuyos; nube y dominio según el plan elegido.'
  },
  {
    title: '1 a 6 semanas',
    detail: 'Web o catálogo en días; sistema Cloud según alcance.'
  },
  {
    title: 'Garantía y soporte',
    detail: 'Estabilización incluida post-entrega, inducción y backups.'
  }
];

const Workflow = () => {
  return (
    <AppleSection id="workflow" className="section section-workflow workflow-section">
      <div className="container">
        <AppleSequence className="section-header" stagger={0.14} amount={0.28}>
          <AppleItem as="span" className="section-index">04 · Proceso</AppleItem>
          <AppleItem as="h2" className="section-heading">De la idea a producción</AppleItem>
        </AppleSequence>

        <div className="workflow-track-container">
          <div className="workflow-rail" aria-hidden="true">
            <motion.span
              className="workflow-beam"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.25, delay: 0.16, ease: APPLE_EASE }}
            />
          </div>

          <ol className="workflow-timeline">
            {STEPS.map((item, idx) => (
              <motion.li
                key={item.num}
                className="workflow-step"
                initial={{ opacity: 0, y: 24, scale: 0.978 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.82, delay: 0.18 + idx * 0.18, ease: APPLE_EASE }}
              >
                <div className="workflow-node">
                  <span className="workflow-icon-badge">{item.icon}</span>
                  <span className="workflow-num-tag">{item.num}</span>
                </div>
                <h3 className="workflow-title">{item.title}</h3>
                <p className="workflow-desc">{item.detail}</p>
              </motion.li>
            ))}
          </ol>

          <motion.div
            className="workflow-terms-strip"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.2, ease: APPLE_EASE }}
          >
            {TERMS.map((item) => (
              <div key={item.title} className="workflow-term-item">
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </AppleSection>
  );
};

export default Workflow;
