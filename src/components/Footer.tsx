import { ArrowUp } from 'lucide-react';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Wordmark />
        <a href="/soluciones/armaduras-de-acero/">Soluciones para armadoras</a>
        <span>© {new Date().getFullYear()} Modolar · Santiago, Chile</span>
        <a className="text-link" href="#contenido">
          Volver arriba <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
