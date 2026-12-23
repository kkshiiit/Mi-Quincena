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
