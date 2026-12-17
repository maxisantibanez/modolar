import { useState } from 'react';
import { ChevronRight, ListFilter, PanelLeft } from 'lucide-react';
import type { Project } from '../types/project';

export function ProjectDemo({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const row = project.samples[index];
  return (
    <figure className="demo">
      <div className="screen">
        <div className="screen-title">
          <PanelLeft size={18} />
          {project.screen}
        </div>
        <div className="row columns" aria-hidden="true">
          <span>
            <ListFilter size={14} />
            Referencia
          </span>
          <span>{project.quantity}</span>
          <span>Estado</span>
        </div>
        {project.samples.map(({ code, name, amount, state }, i) => (
          <button
            type="button"
            key={code}
            className="row"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <span>
              <small>{code}</small>
              {name}
            </span>
            <span>{amount}</span>
            <span>{state}</span>
            <ChevronRight size={15} />
          </button>
        ))}
        <p aria-live="polite">
          <strong>{row.code}</strong> {row.detail}
        </p>
      </div>
      <figcaption>Ejemplo interactivo con datos ficticios. Selecciona una fila.</figcaption>
    </figure>
  );
}
