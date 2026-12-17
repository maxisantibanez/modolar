import { ContactDirect } from './ContactDirect';
import { ContactForm } from './ContactForm';

export function ContactSection({ steel }: { steel: boolean }) {
  return (
    <section className="section contact" id="contacto">
      <div className="wrap contact-layout">
        <div>
          <h2>{steel ? 'Hablemos de tu planta' : 'Hablemos de tu proyecto'}</h2>
          <p>
            Cuéntame qué necesitas resolver. En una primera conversación revisaremos el proceso y veremos
            por dónde conviene empezar.
          </p>
          <ContactDirect />
        </div>
        <ContactForm steel={steel} />
      </div>
    </section>
  );
}
