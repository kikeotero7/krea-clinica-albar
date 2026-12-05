# Clínica Albar · ficha

- **Qué es:** web de demostración de una clínica dental **ficticia** en Sevilla, para enseñar a clínicas reales cómo sería su web. Titular de la demo: KREAVANCE. Los datos de la clínica son de ejemplo (en cursiva en `legal.html`).
- **Dirección:** https://clinica-albar.kreavance.es · GitHub Pages (repo `kikeotero7/krea-clinica-albar`, rama `main`). La app de la clínica es la instalación de DentalRise (https://app.clinica-albar.kreavance.es), en otro repo.

## Funciones

| Función | Estado |
|---|---|
| Página única: portada, cifras, tratamientos, primera visita, equipo, tecnología, recorrido en vídeo, precios y financiación, sedes, preguntas | hecha |
| Pedir cita en 4 pasos (motivo, sede y profesional, día y hora, datos), con código y archivo de calendario al final | hecha (demo: no envía ni guarda nada) |
| Consulta de seguros | hecha (demo) |
| Asistente «¿Te ayudo?» con respuestas fijas, avisa de que no es una persona | hecho (demo) |
| Barra móvil Llamar · WhatsApp · Pedir cita | hecha |
| Textos legales (`legal.html`) | hechos, v1.0 |

## Usuarios y roles

No hay cuentas: cualquiera visita la web.

## Datos que recoge

En la demo, **ninguno**. En la versión real: nombre, teléfono, correo opcional y motivo de la cita (dato de salud). Ver «Legal» en `CLAUDE.md`.

## Servicios de fuera

Ninguno desde el navegador: fuentes, GSAP, Lenis, fotos y vídeo se sirven desde la propia web. Alojamiento: GitHub Pages (EE. UU.).

## Cobros

No cobra.

## Estado de alta

| Sección de `krea-alta-proyecto` | Estado |
|---|---|
| 0. Ficha | ✅ |
| 1. Antes de construir | ✅ |
| 2. Mientras se construye | ✅ (casillas separadas y sin marcar, consentimiento con versión y fecha, IA indicada, información básica bajo «Confirmar cita») · cuentas y correos: no aplica (no hay) |
| 3. Antes de publicar | ✅ legal (aviso legal con titular y NIF de ejemplo en el pie, privacidad, cookies: no hay ninguna, fuentes propias) · ✅ calidad (Lighthouse móvil 98/100/100; SEO 66 a propósito por `noindex`) · ❌ chequeo de seguridad de KREAVANCE Clients sin anotar |
| 4. Tiendas | no aplica (es una web) |
| 5. Entrega al cliente | no aplica (demo de KREAVANCE) |
| 6. Mantenimiento | no aplica mientras sea demo |

## Pendiente para una clínica real

- Sus datos reales en el pie y en `legal.html`, y contrato de encargado del tratamiento con el hosting.
- Backend en OVH con registro trazable de consentimientos y una EIPD (trata datos de salud).
- Fotos reales de la clínica y del equipo, y revisión por un abogado.
