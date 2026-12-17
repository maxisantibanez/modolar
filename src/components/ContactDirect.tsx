import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { contactEmail } from '../services/contact';

export function ContactDirect() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }
  return (
    <div className="direct">
      <a href={`mailto:${contactEmail}`}>Escribir por correo</a>
      <button type="button" aria-label="Copiar dirección de correo" title="Copiar dirección de correo" onClick={copy}>
        {status === 'copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span role="status">
        {status === 'copied' && 'Correo copiado'}
        {status === 'failed' && (
          <>Copia la dirección manualmente: <bdi>{contactEmail}</bdi></>
        )}
      </span>
    </div>
  );
}
