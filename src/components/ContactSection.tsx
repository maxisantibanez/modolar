import { ContactDirect } from './ContactDirect';
import { ContactForm } from './ContactForm';

export function ContactSection({ steel }: { steel: boolean }) {
  return (
    <section className="section contact" id="contacto">
      <div className="wrap contact-layout">
        <div>
          <h2>{steel ? 'Hablemos de tu planta' : 'Hablemos de tu proyecto'}</h2>
          <p>
            Cuéntanos cómo trabaja tu equipo y qué necesitas mejorar. En la primera conversación
            definiremos juntos por dónde empezar.
          </p>
          <ContactDirect />
        </div>
        <ContactForm steel={steel} />
      </div>
    </section>
  );
}
