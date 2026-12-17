import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectDemo } from './ProjectDemo';
import { projects, steelProject } from './Projects';

export function CaseStudies({ steel }: { steel: boolean }) {
  const [selected, setSelected] = useState(steelProject);
  return (
    <section className="section wrap" id="proyectos">
      <div id="casos">
        <h2>{steel ? 'Experiencia en una planta de armaduras' : 'Proyectos seleccionados'}</h2>
        <p className="lead">
          {steel
            ? 'Un proyecto por encargo que el fundador de Modolar realizó como desarrollador independiente.'
            : 'Trabajos que el fundador de Modolar realizó para clientes como desarrollador independiente.'}
        </p>
      </div>
      {!steel && (
        <div className="choices" role="group" aria-label="Seleccionar proyecto">
          {projects.map((project) => (
            <button
              key={project.sector}
              aria-pressed={selected === project}
              onClick={() => setSelected(project)}
            >
              {project.sector}
            </button>
          ))}
        </div>
      )}
      <article className="case-layout">
        <div className="story" aria-live="polite">
          <h3>{selected.title}</h3>
          <p>{selected.problem}</p>
          <p>{selected.solution}</p>
          {steel && (
            <p>
              La pantalla y el servidor comparten el mismo motor de cálculo. Se validó con casos reales
              de la planta y solo redondea los valores al mostrarlos.
            </p>
          )}
          {selected === steelProject && (
            <>
              <p className="evidence">
                <strong>5 usuarios activos</strong> en el sistema y <strong>más de 15 personas</strong>{' '}
                que reciben documentos e instrucciones.
              </p>
              <a className="text-link" href={steel ? '#contacto' : '/soluciones/armaduras-de-acero/'}>
                {steel ? 'Consultar por un desarrollo propio' : 'Explorar soluciones para armadoras'}{' '}
                <ArrowUpRight />
              </a>
            </>
          )}
        </div>
        <ProjectDemo key={selected.sector} project={selected} />
      </article>
    </section>
  );
}
