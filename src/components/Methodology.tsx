const phases = [
  ['Entender', 'Recorremos un pedido real junto a quienes lo reciben, lo procesan y lo entregan.'],
  [
    'Definir',
    'Acordamos el primer flujo a resolver, sus límites, el presupuesto y cómo comprobar que funciona.',
  ],
  [
    'Implementar',
    'Construimos un piloto, lo probamos con tu equipo y hacemos la puesta en marcha por etapas.',
  ],
  ['Acompañar', 'Entregamos documentación y definimos contigo el soporte y las mejoras que necesites.'],
];

export function Methodology({ steel }: { steel: boolean }) {
  return (
    <section id="metodologia" className="method section">
      <div className="wrap">
        <h2>Cómo trabajamos</h2>
        {steel && (
          <p className="lead">
            Podemos empezar por una sola obra y validar el recorrido de un pedido antes de extender el
            sistema al resto de la planta.
          </p>
        )}
        <ol>
          {phases.map(([title, text], i) => (
            <li key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
