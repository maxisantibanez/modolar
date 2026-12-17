import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Wordmark } from './Wordmark';

export function Navbar({ steel }: { steel: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);

  return (
    <header
      className="header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="wrap bar">
        <Wordmark />
        <button
          className="menu"
          ref={toggle}
          aria-expanded={open}
          aria-controls="navegacion"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navegacion" aria-label="Principal" className={open ? 'open' : ''} onClick={close}>
          <a href="#que-resolvemos">{steel ? 'Proceso de planta' : 'Soluciones'}</a>
          <a href="#proyectos">Experiencia</a>
          <a href="#metodologia">Cómo trabajamos</a>
          <a href="#sobre-modolar">Nosotros</a>
        </nav>
        <a href="#contacto" className="btn small" onClick={close}>
          Conversemos <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
