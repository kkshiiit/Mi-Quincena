# Mi Quincena: guía para agentes

App Android para registrar jornadas y cobros por quincena: interfaz web (HTML, CSS y JS sin frameworks) dentro de una ventana nativa. Ver README.md, CONTRIBUTING.md y docs/ARQUITECTURA.md.

<!-- leyes-ux:inicio -->
## Leyes de UX de Shitakoi (obligatorio)

Esta app es parte de la familia Shitakoi 下恋. Toda pantalla, texto visible, README y página sigue [`docs/LEYES-UX.md`](docs/LEYES-UX.md): Fitts, Hick, Miller, Jakob, Tesler, Zeigarnik, Zajonc, Uniformidad, Proximidad y Prägnanz.

- Leé `docs/LEYES-UX.md` antes de tocar cualquier cosa que se vea.
- Después de cada cambio visible, hacé el **repaso**: capturas de todas las pantallas, ventanas, menús y diálogos (claro y oscuro, celular y compu donde aplique), lista de chequeo pantalla por pantalla, arreglar y repetir hasta que una vuelta entera no encuentre nada. Buscá también bugs (botones que no hacen nada, textos cortados, cosas fuera de pantalla, Atrás que no vuelve) sin que te los pidan.
- La revisión automática corre en GitHub Actions: `npm run test:ux` (necesita `npm i --no-save playwright` y Chromium): saca capturas de todas las pantallas y diálogos en un celular de 360 px, claro y oscuro, y revisa que todo lo que se toca mida 48 px o más, que nada se salga de la pantalla y que los botones tengan nombre. Si agregás una pantalla o un diálogo, sumalo a `VISTAS` en `tests/ux/revision.js`. Tiene que quedar en verde.
- En la PR, completá las casillas de la plantilla y poné capturas de antes y después.
- No digas que algo está revisado si no miraste las capturas.
<!-- leyes-ux:fin -->

<!-- leyes-documentos:inicio -->
## Leyes de documentos de Shitakoi (obligatorio)

Todo lo que la app exporta o comparte (PDF, Excel, imágenes, texto para WhatsApp o para copiar) sigue [`docs/LEYES-DOCUMENTOS.md`](docs/LEYES-DOCUMENTOS.md): jerarquía, grilla, números a la derecha, letra legible, tablas que se escanean, gráficos simples (Tufte), marca de la familia, formato argentino, PDF A4 con metadatos y páginas, Excel con fórmulas y encabezado congelado, imagen de 1080 px y texto con un renglón vacío entre ítems y sin emojis.

- Antes de tocar una salida, leé `docs/LEYES-DOCUMENTOS.md`.
- Después de cada cambio, generá muestras reales y miralas **como imagen** (el PDF y el Excel pasados a PNG, el texto en una burbuja de chat). Repetí hasta que una vuelta entera no encuentre nada.
- La revisión automática: `npm run test:docs (necesita playwright y Chromium; deja las muestras y revision-docs.txt)`. Tiene que quedar en verde.
<!-- leyes-documentos:fin -->
