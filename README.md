# Clínica Albar · web de demostración

Web de una **clínica dental ficticia en Sevilla**, creada por **KREAVANCE** para enseñar a clínicas reales cómo sería su web. Todos los datos son de ejemplo.

**Dirección pública:** https://clinica-albar.kreavance.es

## Qué tiene

- Portada con una foto del gabinete y cita online en 4 pasos, con consentimientos separados y aviso de datos de salud.
- Recorrido en vídeo por la clínica (entrada → recepción → sala de espera → pasillo → implantes → esterilización → infantil → diagnóstico), siguiendo el plano, y galería de las 8 salas.
- Tratamientos con precios finales, primera visita, tecnología, equipo, financiación con TAE, plan de la clínica, seguros, dos sedes con mapa, urgencias y preguntas frecuentes.
- Asistente automático (demo con respuestas fijas) que avisa de que no es una persona.
- Página legal (`legal.html`): aviso legal, privacidad, cookies (no hay ninguna), condiciones, accesibilidad e información sobre la IA.

## Cómo está montada

- HTML, CSS y JavaScript sin frameworks: `index.html`, `legal.html` y `assets/app.js`.
- Animaciones con GSAP 3.13 (ScrollTrigger y SplitText) y desplazamiento suave con Lenis, todo alojado en `assets/vendor`. Respeta «reducir movimiento».
- Fuentes Fraunces y Figtree alojadas en `assets/fonts` (licencia SIL OFL). No se carga nada de terceros ni hay cookies.
- Fotos de las salas, portada y vídeo generados con IA (Google Gemini y Veo, con SynthID) y montados con ffmpeg. El logo de los rótulos se cambió fotograma a fotograma.
- Logos: `recorrido/logo-clinica-albar.svg`, `recorrido/logo-rotulo-clinica-albar.svg` y `recorrido/logo-ropa/`. Plano: `recorrido/plano-clinica-albar.svg`.
- Seguridad: CSP en `meta` y cabeceras en `.htaccess` (para alojamiento Apache).

© 2026 KREAVANCE · Creación y desarrollo · https://kreavance.es · contacto@kreavance.es
