import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EcosystemDiagram } from './EcosystemDiagram';

export function Hero({ steel }: { steel: boolean }) {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="pitch">
          <h1>
            {steel ? (
              <>
                Software para
                <br /> plantas de{' '}
                <em>
                  corte
                  <br /> y doblado.
                </em>
              </>
            ) : (
              <>
                Software a medida
                <br /> para empresas que
                <br /> <em>trabajan distinto.</em>
              </>
            )}
          </h1>
          <p>
            {steel
              ? 'Desarrollamos sistemas a medida para seguir cada pedido de armaduras de acero, desde el plano aprobado hasta el despacho.'
              : 'Diseñamos y desarrollamos sistemas que se adaptan a los procesos de tu empresa, desde la oficina hasta la planta.'}
          </p>
          <div className="actions">
            <a href="#contacto" className="btn">
              {steel ? 'Hablemos de tu planta' : 'Hablemos de tu proyecto'} <ArrowUpRight />
            </a>
            <a href="#proyectos" className="text-link">
              {steel ? 'Ver caso' : 'Ver proyectos'} <ArrowDown />
            </a>
          </div>
        </div>
        <div className="drawing">
          <EcosystemDiagram />
        </div>
      </div>
    </section>
  );
}
