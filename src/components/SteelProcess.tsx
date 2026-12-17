import { useState } from 'react';

const steps = [
  [
    'Obra y planos',
    '¿Qué versión del plano aprobó el cliente?',
    'Registrar la obra, importar planos desde Excel o ingresarlos a mano y conservar el respaldo de cada aprobación.',
  ],
  [
    'Despiece',
    '¿Cuánto se fabrica y cuánto se cobra?',
    'Registrar las marcas de cada elemento por forma, diámetro, cotas y cantidad. Calcular largos y kilos con precisión decimal, redondeando solo al mostrar los resultados.',
  ],
  [
    'Secuencias',
    '¿Qué piezas pasan a producción?',
    'Agrupar piezas de planos aprobados en una orden de producción y preparar los listados de fabricación y montaje.',
  ],
  [
    'Etiquetado',
    '¿A qué pedido corresponde el paquete?',
    'Imprimir una etiqueta numerada para cada paquete y registrar quién la emitió y a qué secuencia pertenece.',
  ],
  [
    'Despacho',
    '¿Qué carga salió y qué queda por cobrar?',
    'Preparar una lista de carga con kilos por calidad y diámetro. Finanzas conserva la emisión de la guía legal y la factura en su ERP.',
  ],
];

export function SteelProcess() {
  const [current, setCurrent] = useState(0);
  return (
    <section className="process section" id="que-resolvemos">
      <div className="wrap">
        <h2>¿Dónde se pierde el hilo del pedido?</h2>
        <p className="lead">
          Elige una etapa para explorar qué podría resolver un sistema propio en tu planta.
        </p>
        <div className="choices" role="group" aria-label="Etapas del pedido">
          {steps.map(([stage], i) => (
            <button key={stage} aria-pressed={current === i} onClick={() => setCurrent(i)}>
              {i + 1}. {stage}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{steps[current][1]}</h3>
          <p>{steps[current][2]}</p>
        </div>
      </div>
    </section>
  );
}
