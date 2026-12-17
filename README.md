# Modolar

Sitio institucional y página sectorial. React 19, TypeScript y Vite, con dos entradas HTML estáticas y fuentes locales. Las ilustraciones son propias; los registros interactivos son ficticios.

- `/`: software empresarial a medida, experiencia previa del fundador y contacto.
- `/soluciones/armaduras-de-acero/`: página para prospectos de plantas de corte y doblado.

## Desarrollo

Con Node 22 o 24: `npm ci`, `npm run dev`. Verificar con `npm run lint` y `npm run build`; servir `dist` con `npm run preview`. En Vercel, usar Vite sin reescribir todas las rutas a la portada.

`site/` contiene los activos públicos. La carpeta heredada `public/` no se publica en el build. Al cambiar de dominio, actualizar canonical, Open Graph y datos estructurados de ambas entradas HTML. Verificar nombre de contacto, correo y autorización para publicar la experiencia anónima antes de enviar la página a prospectos.

## Contacto

Por defecto se prepara un correo para revisión: el sitio nunca confirma un envío por sí solo. El destinatario actual puede sustituirse con `VITE_CONTACT_EMAIL`. Para recepción directa, configurar `VITE_CONTACT_API_URL` con una URL pública que acepte POST JSON de este origen. No colocar claves ni URLs privadas en variables VITE. El receptor debe validar los datos, gestionar abuso y entregar el mensaje antes de confirmar.

Campos: `nombre`, `empresa`, `correo`, `operacionDetalle`, `industria`, `origin`, `submittedAt`. Confirmar con 204 o 2xx y JSON `{"success":true}`. Ante errores se conserva la consulta con opción de abrirla en el cliente de correo. Volver a compilar después de configurar las variables.

Ver `PRODUCT.md` para la oferta y los límites del caso industrial, `DESIGN.md` para la identidad y `branding/conceptos.svg` para los bocetos de símbolo.
