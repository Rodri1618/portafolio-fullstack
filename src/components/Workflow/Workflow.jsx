import { motion } from 'framer-motion';
import { MessageSquare, Smartphone, ShieldCheck } from 'lucide-react';
import './Workflow.css';

const easeEditorial = [0.22, 1, 0.36, 1];

const Workflow = () => {
  const steps = [
    {
      num: '01',
      icon: <MessageSquare size={17} />,
      title: 'Cotización en el día',
      detail: 'Definimos alcance, plazos y presupuesto fijo por WhatsApp.'
    },
    {
      num: '02',
      icon: <Smartphone size={17} />,
      title: 'Avances verificables en vivo',
      detail: 'Revisas el progreso en enlaces reales durante cada etapa.'
    },
    {
      num: '03',
      icon: <ShieldCheck size={17} />,
      title: 'Entrega y garantía',
      detail: 'Publicamos tu sistema con capacitación y soporte directo.'
    }
  ];

  return (
    <section id="workflow" className="section section-workflow workflow-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
        >
          <span className="section-index">04 · Proceso</span>
          <h2 className="section-heading">De la primera reunión a tu sistema en línea</h2>
        </motion.div>

        <div className="workflow-track-container">
          <div className="workflow-rail" aria-hidden="true">
            <motion.span
              className="workflow-beam"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.15, ease: easeEditorial }}
            />
          </div>

          <ol className="workflow-timeline">
            {steps.map((item, idx) => (
              <motion.li
                key={item.num}
                className="workflow-step"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.48, delay: 0.12 + idx * 0.1, ease: easeEditorial }}
              >
                <div className="workflow-node">
                  <motion.span
                    className="workflow-icon-badge"
                    animate={{ y: [0, -3.5, 0] }}
                    transition={{
                      duration: 3.8 + idx * 0.55,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                  >
                    {item.icon}
                  </motion.span>
                  <span className="workflow-num-tag">{item.num}</span>
                </div>
                <h3 className="workflow-title">{item.title}</h3>
                <p className="workflow-desc">{item.detail}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
