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
    detail: 'Alcance y precio fijo por WhatsApp.'
  },
  {
    num: '02',
    icon: <Smartphone size={17} />,
    title: 'Avances en vivo',
    detail: 'Pruebas reales por cada etapa.'
  },
  {
    num: '03',
    icon: <ShieldCheck size={17} />,
    title: 'Entrega y respaldo',
    detail: 'Publicación en la nube con soporte.'
  }
];

const TERMS = [
  {
    title: 'Pago 50 / 50',
    detail: 'Mitad al iniciar y contra avance.'
  },
  {
    title: 'Código propio',
    detail: 'Accesos tuyos; nube según el plan.'
  },
  {
    title: '1 a 6 semanas',
    detail: 'Web en días; Cloud por alcance.'
  },
  {
    title: 'Garantía y soporte',
    detail: 'Backups y soporte post-entrega.'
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
                <div className="workflow-step-copy">
                  <span className="workflow-step-kicker">{item.num}</span>
                  <h3 className="workflow-title">{item.title}</h3>
                  <p className="workflow-desc">{item.detail}</p>
                </div>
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
                <div className="workflow-term-head">
                  <span className="workflow-term-dot" aria-hidden="true" />
                  <strong>{item.title}</strong>
                </div>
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
