export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'maximiliano.santibanezh@gmail.com';
export const contactEndpoint = import.meta.env.VITE_CONTACT_API_URL;

export interface Inquiry {
  nombre: string;
  empresa: string;
  correo: string;
  operacionDetalle: string;
  industria: string;
}

export function emailLink(data: Inquiry) {
  const subject = `${data.industria}: ${data.empresa} | Modolar`;
  const body = `${data.operacionDetalle}\r\n\r\n${data.nombre}\r\n${data.empresa}\r\n${data.correo}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function submitInquiry(data: Inquiry) {
  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...data,
      origin: window.location.href,
      submittedAt: new Date().toISOString(),
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok || response.headers.get('content-type')?.includes('text/html')) return false;
  if (response.status === 204) return true;
  const reply = await response.json();
  return reply?.success === true;
}
