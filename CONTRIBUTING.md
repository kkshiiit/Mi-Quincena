# Cómo colaborar

¡Gracias por querer ayudar! Mi Quincena es una app chica, sin frameworks, pensada para quien cobra por día o por hora.

## Reportar un error o proponer una idea

Usá las plantillas de [Issues](https://github.com/kkshiiit/Mi-Quincena/issues/new/choose). Si es un problema de seguridad, seguí [SECURITY.md](SECURITY.md).

## Cambiar código

```bash
npm test              # cálculos, 3000 escenarios, versión y puente Android
npm run test:ui       # prueba de interfaz (necesita: npm i --no-save playwright)
npm run test:contrast # contraste WCAG en 80 combinaciones de tema
npm run serve         # abrir la app en http://localhost:8765
npm run format        # dar formato al código
```

- Antes de tocar estilos, sacá capturas con `node tests/visual/capture.js antes` y compará con `python3 tests/visual/compare.py antes despues`.
- La guía de `docs/GUIA.md` se genera con `node scripts/guia-md.js` desde `app/js/09-guide.js`.
- Detalles técnicos: [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md).

## Pedidos de cambios

- Un tema por pedido, explicado en castellano simple.
- Las pruebas tienen que pasar (GitHub las corre solas).
- Al aportar código aceptás publicarlo bajo la [GPL-3.0](LICENSE).
