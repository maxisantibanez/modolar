import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEndpoint, emailLink, submitInquiry } from '../services/contact';

type Status = 'idle' | 'sending' | 'sent' | 'draft' | 'error';

export function ContactForm({ steel }: { steel: boolean }) {
  const [status, setStatus] = useState<Status>('idle');
  const [fallback, setFallback] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (name: string) => String(fields.get(name) ?? '').trim();
    const data = {
      nombre: value('nombre'),
      empresa: value('empresa'),
      correo: value('correo'),
      operacionDetalle: value('operacionDetalle'),
      industria: steel ? 'Armaduras de acero' : 'Software a medida',
    };
    const link = emailLink(data);
    if (!contactEndpoint) {
      setStatus('draft');
      window.location.href = link;
      return;
    }
    setStatus('sending');
    setFallback(link);
    try {
      if (await submitInquiry(data)) {
        form.reset();
        setStatus('sent');
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={submit} onInput={() => setStatus('idle')}>
      <fieldset disabled={status === 'sending'} aria-label="Consulta de proyecto">
        <label>
          Nombre
          <input name="nombre" autoComplete="name" required pattern=".*\S.*" maxLength={70} />
        </label>
        <label>
          Empresa
          <input name="empresa" autoComplete="organization" required pattern=".*\S.*" maxLength={90} />
        </label>
        <label>
          Correo electrónico
          <input type="email" name="correo" autoComplete="email" required maxLength={160} />
        </label>
        <label>
          {steel ? '¿Qué etapa necesitas mejorar?' : '¿Qué proceso necesitas mejorar?'}
          <textarea
            name="operacionDetalle"
            rows={4}
            required
            maxLength={contactEndpoint ? 2000 : 500}
            onChange={(e) =>
              e.currentTarget.setCustomValidity(
                e.target.value.trim() ? '' : 'Describe brevemente el proceso.'
              )
            }
            placeholder={
              steel
                ? 'Por ejemplo, coordinar las entregas parciales por obra.'
                : 'Cuéntanos cómo trabajan hoy y qué les cuesta resolver.'
            }
          />
        </label>
        <button className="btn" type="submit">
          {status === 'sending' ? 'Enviando…' : contactEndpoint ? 'Enviar consulta' : 'Preparar correo'}{' '}
          <ArrowUpRight />
        </button>
      </fieldset>
      <div className="feedback" role="status">
        {status === 'sent' && 'Recibimos tu consulta. Maximiliano te responderá por correo.'}
        {status === 'error' && (
          <>
            No pudimos confirmar el envío. Puedes reintentar o{' '}
            <a href={fallback}>abrir la consulta en tu correo</a>.
          </>
        )}
        {!contactEndpoint &&
          (status === 'draft'
            ? 'El envío se completa en tu aplicación de correo. Si no se abrió, usa la dirección de contacto.'
            : 'Se abrirá tu aplicación de correo para que revises y envíes el mensaje.')}
      </div>
    </form>
  );
}
