# Recorrido en vídeo de Clínica Albar con Gemini y Google Labs

Vídeo de 50 a 60 segundos: entramos desde la calle, pasamos por recepción, sala de espera, pasillo, gabinete de implantes, esterilización, gabinete infantil y terminamos en el despacho de diagnóstico, con el logo.

**Herramientas (gratis, con tu cuenta de Google):**

| Paso | Herramienta | Dónde |
|---|---|---|
| Fotos de cada sala | **Nano Banana** (imagen) | App de Gemini (gemini.google.com → «Crear imagen») o dentro de Flow |
| Vídeos entre salas | **Flow → Frames to Video** (Veo 3.1, foto de inicio + foto de final) | flow.google.com |
| Música | **Flow Music** | labs.google/fx/tools/music-fx |
| Montaje final | Lo hago yo aquí (ffmpeg): une los clips, pone los nombres de las salas y saca MP4 + WebM ligeros para la web | — |

Archivos de esta carpeta para subir como referencia: `plano-clinica-albar.png` (el plano) y `logo-clinica-albar.png` (el logo).

> Los límites gratuitos cambian; si se acaban, se sigue al día siguiente. Las imágenes y vídeos de Google llevan marca de agua invisible SynthID (no se ve). Es una clínica ficticia: no usar caras de personas reales.

---

## Paso 1 · Fotos de las 8 salas (Nano Banana)

Hazlas **todas en el mismo chat**, una detrás de otra, para que parezcan la misma clínica. Formato **horizontal 16:9**.

### 1.1 Primer mensaje (pégalo tal cual, con el plano y el logo adjuntos)

```
I'm going to create 8 photorealistic interior photos of the SAME fictional dental clinic, "Clínica Albar" in Seville, Spain. Attached: the floor plan and the logo. Keep this style in EVERY image:

STYLE BIBLE
- Warm Mediterranean minimalism, calm, premium but friendly. Feels like a boutique hotel, not a hospital.
- Palette: warm ivory walls (#f6f2ea), deep sage green accents (#2b5a52), light natural oak wood, soft sand/cream fabrics, small touches of terracotta (#c8664a). Matte finishes.
- Floor: large light-grey microcement tiles. Ceilings: white with indirect warm LED coves.
- Light: soft natural daylight from windows + warm 3000K indirect light. No harsh hospital light.
- Dental chairs: white with sage green upholstery. Equipment modern and clean, no visible brand names.
- Staff (only when asked): wear WHITE coats, never blue or dark scrubs.
- Plants: olive trees and Mediterranean plants in terracotta pots.
- Camera: eye level (1.6 m), 24 mm lens, straight verticals, architectural photography, 16:9, 4K, photorealistic.
- No text except the logo on the reception wall. No watermarks. No real brands.

Reply only "OK" and wait for my first room.
```

### 1.2 Una foto por sala (envíalas de una en una)

| N.º | Sala | Prompt (pegar en el mismo chat) |
|---|---|---|
| 01 | **Fachada y entrada** | `Image 1 – Street façade at golden hour: ground-floor clinic in a classic white Seville building with ochre trim, large glass shopfront with sage green frames, glass door slightly open, the logo in a small brass-and-sage sign next to the door, an olive tree in a terracotta pot, cobblestone pavement. Camera on the pavement looking straight at the door.` |
| 02 | **Recepción** | `Image 2 – Reception, seen from just inside the entrance door: curved reception desk in light oak with a ribbed front, sage green wall behind it with the round logo (exactly as attached) in the centre, warm indirect light, a small olive tree, the waiting area visible on the left.` |
| 03 | **Sala de espera** | `Image 3 – Waiting room, same space as image 2 seen from the reception desk: two cream bouclé sofas facing each other, round oak coffee table with books and a ceramic vase, large street window with sheer linen curtains, olive trees, warm and quiet. No people.` |
| 04 | **Pasillo** | `Image 4 – Long corridor, eye level, looking down its length: ivory walls with vertical light-oak slats, five sage green doors on the left (treatment rooms) with small numbers 1 to 5, warm cove lighting along the ceiling, microcement floor, at the end a large window with daylight.` |
| 05 | **Gabinete de implantes** | `Image 5 – Treatment room 3 (implants and surgery), seen from its doorway: white dental chair with sage green upholstery in the centre, overhead surgical light, a large wall screen showing a 3D jaw scan, oak cabinets, window with daylight. A dentist in a WHITE coat stands next to the chair, back three-quarters to camera, face not visible.` |
| 06 | **Esterilización** | `Image 6 – Sterilisation room seen through a floor-to-ceiling glass wall from the corridor: stainless steel worktop, autoclave, neatly sealed instrument pouches on shelves, sage green cabinet doors, bright and spotless, conveys hygiene and trust.` |
| 07 | **Gabinete infantil** | `Image 7 – Children's treatment room 4: same dental chair style but with a soft peach wall, a painted mural of rolling hills and a hot-air balloon in pastel sage and terracotta, a small toy shelf, ceiling with soft cloud-shaped lights, a monitor on the ceiling showing a cartoon. Cheerful but calm. No people.` |
| 08 | **Despacho de diagnóstico** | `Image 8 – Diagnosis room: round oak table with two chairs, a large wall screen showing a colourful 3D scan of teeth, a dentist in a WHITE coat pointing at the screen while a patient listens (both seen from behind, faces not visible), warm light, plant in the corner, the logo small on the wall.` |

**Si una sala no encaja con las demás**, escribe: `Same clinic and same style as the previous images. Change only: …` (por ejemplo: «make the light warmer», «remove the person», «the doors must be sage green»).

Descarga las 8 en la mejor calidad y llámalas `01-fachada.png`, `02-recepcion.png`… `08-diagnostico.png`.

---

## Paso 2 · Vídeos entre salas (Flow → Frames to Video)

En **flow.google.com**: nuevo proyecto → **Frames to Video** → sube la foto de **inicio** y la de **final** → pega el prompt → **8 s**, **16:9**, modelo **Veo 3.1 – Fast** (gasta menos; si sobra cupo, Quality). Sin audio o con audio desactivado (la música la ponemos aparte).

| Clip | Inicio → Final | Prompt |
|---|---|---|
| A | 01 → 02 | `Smooth steady gimbal shot walking forward from the pavement through the open glass door into the reception. Slow, continuous, eye level, no cuts, realistic, architectural walkthrough.` |
| B | 02 → 03 | `The camera glides past the reception desk and turns gently to the left to reveal the waiting room. Slow steady movement, eye level, soft daylight, no cuts.` |
| C | 03 → 04 | `The camera turns right and moves out of the waiting room into the long corridor, ending centred down the corridor. Slow, smooth, continuous.` |
| D | 04 → 05 | `The camera walks down the corridor, turns left through the open sage green door of treatment room 3 and stops in the doorway facing the dental chair. Slow and smooth, no cuts.` |
| E | 05 → 06 | `The camera backs out of the treatment room into the corridor and pans right to face the glass wall of the sterilisation room. Slow, steady, realistic.` |
| F | 06 → 07 | `The camera moves along the corridor and enters the children's treatment room through its open door, revealing the mural and cloud lights. Gentle and slow.` |
| G | 07 → 08 | `The camera leaves the children's room and enters the diagnosis room, slowly approaching the round table and the large screen with the 3D scan. Smooth, no cuts.` |
| H | 08 → (sin final) | `Very slow push-in towards the screen and the logo on the wall, light warms up slightly, calm ending shot.` (solo foto de inicio) |

**Consejos:**
- Si un clip sale con saltos raros (paredes que se deforman, personas que cambian), repítelo o baja a 6 s.
- Si el paso de una sala a otra es demasiado brusco, usa solo la foto de inicio («Frames to Video: First») y deja que Veo invente el movimiento.
- Descarga cada clip en **1080p**: `clip-A.mp4` … `clip-H.mp4`.

---

## Paso 3 · Música (Flow Music)

```
Calm, warm, modern instrumental for a premium dental clinic tour video. Soft felt piano, light acoustic guitar, gentle Mediterranean feel, subtle pulse, 90 BPM, optimistic and reassuring, no vocals, 60 seconds, clean ending.
```
Descárgala como `musica.mp3`.

---

## Paso 4 · Me lo pasas y lo monto yo

Deja en esta carpeta (`recorrido/`) las 8 fotos, los 8 clips y la música, o pégamelos en el chat. Yo:

1. Uno los clips con fundidos suaves, en el orden del plano.
2. Pongo el nombre de cada sala abajo, con la tipografía de la web.
3. Termino con el logo y «Clínica Albar · Sevilla».
4. Saco una versión para la web (MP4 H.264 + WebM, ~5–8 MB, sin sonido, en bucle) y otra con música para redes (vertical 9:16 si quieres).
5. Lo coloco en la web: en «La clínica», junto al plano interactivo, y las 8 fotos sustituyen a las de Unsplash del recorrido 3D, para que todo sea la misma clínica.
