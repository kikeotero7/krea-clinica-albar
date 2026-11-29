# Clínica Albar · web de demostración (KREAVANCE)

Web demo de una clínica dental **ficticia** en Sevilla, para enseñar a clínicas reales. Después vendrá **MiDental** (CRM de clínicas, con selector de temas de color y MCP propio); la web no lleva selector de colores.

- `index.html`: la web (una sola página) · `legal.html`: textos legales · `assets/app.js`: todo el JavaScript.
- Todo está alojado en la propia web: fuentes (`assets/fonts`), GSAP y Lenis (`assets/vendor`), fotos (`assets/clinica`, `assets/img`) y vídeo (`assets/video`). No se carga nada de terceros.
- Paleta: blanco de base, verde de marca `#2b5a52`, verde agua para zonas. Nada de crema, celeste ni rosa.
- Logo: `recorrido/logo-clinica-albar.svg` (muela con ranura) · rótulo de pared: `recorrido/logo-rotulo-clinica-albar.svg` · ropa de trabajo: `recorrido/logo-ropa/`.
- Recorrido en vídeo: clips de Google Flow (Veo 3.1), montados con `ffmpeg`. Rótulos cambiados por el logo fotograma a fotograma. Material de trabajo en `recorrido/`.

## Legal

Protocolo KREAVANCE (`krea-legal-apps`). Revisado el 29-11-2026.

- **Datos:** en la demo **ninguno** (el formulario de cita, el de seguros y el asistente no envían ni guardan nada). En la versión real: nombre, teléfono, correo opcional y motivo de la cita (**dato de salud**).
- **Titular:** la demo la publica KREAVANCE (`contacto@kreavance.es`). Los datos de la clínica son de ejemplo y van marcados en cursiva en `legal.html`.
- **Hecho:**
  - aviso legal, privacidad, cookies (no hay ninguna), condiciones de uso, accesibilidad (Ley 11/2023) e IA (art. 50 RIA), todo en `legal.html` con versión 1.0 y fecha, enlazado desde el pie;
  - casillas separadas y sin marcar en la cita: privacidad (obligatoria), datos de salud (obligatoria), WhatsApp y comunicaciones (opcionales), y aviso para menores;
  - el consentimiento se muestra con versión, fecha y hora al confirmar;
  - imágenes y vídeo marcados como generados con IA;
  - asistente que dice que no es una persona.
- **Publicidad sanitaria:** NICA en el pie (ejemplo), sin testimonios como publicidad, «dedicación preferente» y no «especialista», precios finales (exentos de IVA) y TAE en la financiación.
- **Licencias:**
  - fuentes Fraunces y Figtree: SIL OFL;
  - GSAP: licencia estándar, gratis también para uso comercial;
  - Lenis: MIT;
  - fotos de tratamientos y equipo: Unsplash, con fotos retocadas (periodoncia con el logo de ropa y Dra. Lucía con la pared blanca);
  - fachada, salas, portada y vídeo: generados con IA (Gemini, Veo), con SynthID.
- **Falta para una clínica real:**
  - sus datos reales y el contrato de encargado del tratamiento con el hosting;
  - backend con registro trazable de consentimientos y una EIPD, porque trata datos de salud;
  - fotos reales de la clínica y del equipo;
  - revisión por un abogado.

## Seguridad

- `index.html` y `legal.html` llevan CSP en etiqueta `meta`: solo recursos propios, ningún script en línea, sin iframes.
- `.htaccess` (Apache, OVH): HTTPS obligatorio, HSTS, nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, CSP con `frame-ancestors`, sin listado de carpetas y sin servir `.md`, `.py`, `.sh` ni `.git`.
- Lo que escribe el usuario se pinta con `textContent` o se escapa (`esc()`). No hay `eval` ni dependencias de terceros en tiempo de ejecución.

## Publicación

- Repo público: https://github.com/kikeotero7/krea-clinica-albar (rama `main`, GitHub Pages desde la raíz).
- Dirección: https://clinica-albar.kreavance.es. En OVH, zona DNS de kreavance.es: `CNAME clinica-albar → kikeotero7.github.io.`. HTTPS forzado.
- GitHub Pages no lee `.htaccess`. La protección la da la CSP en `meta`. Si algún día se pasa al hosting de OVH, el `.htaccess` ya está preparado.
- Portfolio en PDF: `../portfolio-clinica-albar/Clinica-Albar-Portfolio-Web-KREAVANCE.pdf` (fuente: `portfolio.html`).
- El material pesado de `recorrido/` (clips, vídeo maestro y fotos originales) no se sube: está en `.gitignore`.

## Calidad (Lighthouse, móvil, 30-11-2026)

- Rendimiento 98 · Accesibilidad 100 · Buenas prácticas 100 · SEO 66.
- El SEO sale bajo a propósito: la demo lleva `noindex`. En una web real, al quitarlo, sale 100.
- Medidas: FCP 1,0 s · LCP 2,2 s · TBT 0 ms · CLS 0,003.
- Para comprobarlo de nuevo: https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fclinica-albar.kreavance.es%2F&form_factor=mobile
