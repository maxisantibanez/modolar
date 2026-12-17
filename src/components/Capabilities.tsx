import { useState } from 'react';
import { ArrowRight, Blocks, ChevronDown, PanelsTopLeft, Workflow, Cable } from 'lucide-react';

const services = [
  {
    icon: PanelsTopLeft,
    title: 'Software a medida',
    text: '¿Una planilla se convirtió en el sistema central de tu empresa? Diseñamos una aplicación con las reglas de tu negocio, permisos por rol e historial de cambios.',
  },
  {
    icon: Blocks,
    title: 'Gestión de operaciones',
    text: '¿Necesitas llamar a planta para saber si un pedido está listo? Reunimos órdenes, avances y entregas parciales en una misma vista para producción y despacho.',
  },
  {
    icon: Cable,
    title: 'Integración de sistemas',
    text: '¿Tu equipo digita el mismo pedido en dos plataformas? Conectamos las herramientas que ya usas para compartir los datos sin reemplazar tu ERP.',
  },
  {
    icon: Workflow,
    title: 'Automatización',
    text: '¿Preparas etiquetas, listados o informes a mano? Generamos documentos a partir de datos ya revisados y conservamos las aprobaciones que necesita tu equipo.',
  },
];

export function Capabilities() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="services" id="que-resolvemos" aria-label="Soluciones">
      <div className="wrap" id="soluciones">
        <div className="service-list">
          {services.map(({ icon: Icon, title }, i) => (
            <button
              key={title}
              aria-expanded={active === i}
              aria-controls="detalle"
              onClick={() => setActive(active === i ? null : i)}
            >
              <Icon aria-hidden="true" />
              {title}
              <ChevronDown size={16} />
            </button>
          ))}
        </div>
        <div id="detalle" aria-live="polite">
          {active !== null && (
            <div className="service-info">
              <p>{services[active].text}</p>
              <a className="text-link" href="#contacto">
                Consultar por esta solución <ArrowRight />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
