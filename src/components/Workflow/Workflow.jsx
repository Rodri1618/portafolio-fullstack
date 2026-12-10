import { MessageSquare, Smartphone, ShieldCheck } from 'lucide-react';
import './Workflow.css';

const Workflow = () => {
  const steps = [
    {
      num: '01',
      icon: <MessageSquare size={18} />,
      title: 'Cotización en el día',
      detail: 'Conversamos por WhatsApp sobre tu negocio y definimos alcance, plazos y presupuesto fijo.'
    },
    {
      num: '02',
      icon: <Smartphone size={18} />,
      title: 'Avances en tu celular',
      detail: 'Recibes enlaces de prueba en vivo durante el desarrollo para revisar cada detalle.'
    },
    {
      num: '03',
      icon: <ShieldCheck size={18} />,
      title: 'Entrega y garantía',
      detail: 'Publicamos tu proyecto en producción con capacitación y soporte técnico directo.'
    }
  ];

  return (
    <section id="workflow" className="section section-workflow workflow-section">
      <div className="container">
        <div className="section-header">
          <span className="section-index">03 · Cómo trabajamos contigo</span>
          <h2 className="section-heading">De la primera charla a tu sistema funcionando</h2>
          <p className="section-lead">
            Acompañamiento directo para dueños de negocio: presupuesto fijo desde el día uno y avances visibles en tu celular.
          </p>
        </div>

        <ol className="workflow-timeline">
          {steps.map((item) => (
            <li key={item.num} className="workflow-step">
              <div className="workflow-node">
                <span className="workflow-icon-badge">{item.icon}</span>
                <span className="workflow-num-tag">{item.num}</span>
              </div>
              <h3 className="workflow-title">{item.title}</h3>
              <p className="workflow-desc">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Workflow;
