# Notas técnicas

## Estructura general

Mi Quincena es una interfaz web (`app/`) que corre dentro de un `WebView` de Android (`android/`).

La parte web se carga desde los `assets` del APK. No usa red ni librerías externas en tiempo de ejecución. Las únicas dependencias son los dos archivos minificados de terceros, y se cargan recién cuando hace falta (al exportar o importar).

| Archivo | Responsabilidad |
|---|---|
| `app/core.js` | Lógica pura y testeable: validación de datos, cálculo de horas y extras, tarifas con vigencia, resumen por período, historial, saldo arrastrado, búsqueda. Se usa en el navegador (`window.Core`) y en Node (`module.exports`). |
| `app/js/00-boot.js` | Aplica el tema guardado en `<head>`, antes del primer dibujo (sin destello blanco). |
| `app/js/01-util.js` … `10-main.js` | Interfaz dividida por responsabilidad: utilidades, estado (carga/guardado/deshacer), pantallas, formularios, datos (copias, Drive, importar), exportar, seguridad (PIN, huella, bloqueo), búsqueda, guía y arranque. Son scripts clásicos (no módulos ES, que el WebView no permite desde `file://`) y comparten el ámbito global: **el orden de `index.html` importa** y solo `10-main.js` ejecuta código al cargar. |
| `app/style.css` | Diseño en secciones (tokens, base, estructura, controles, superficies, listas, ventanas, pantallas, bloqueo, adaptable, preferencias, confirmación). Los temas (`:root[data-theme]`, `:root.amoled`) y “Reducir transparencia” (`body.no-glass`) **solo cambian variables**; los tokens derivados viven en `body`. Para cambios de estilo: `tests/visual/` captura 120 pantallas y compara. |

## Datos

Todo se guarda en un único JSON (versión 2):

```js
{
  version: 2,
  rows:        [{ date, place, start, end, status, note, breakMinutes, overnight, paid?, multiplier? }],
  rules:       [{ from, mode: 'day'|'hour'|'month', rate, extra, extraCalc, extraPct, hours, dayPolicy, monthPolicy, extraMode, ... }],
  payments:    [{ id, date, allocatedDate, amount, note }],
  adjustments: [{ id, date, amount, note }],
  closed:      ['AAAA-MM:1' | 'AAAA-MM:2'],
  templates:   [...],
  settings:    { theme, accent, name, job, employer, reminder…, specialPay, holidays, checks, payday, placeStats, ... }
}
```

- `Core.validateState` rechaza cualquier archivo inválido antes de guardar o restaurar.
- `Core.migrate` actualiza datos viejos a la versión actual sin perder nada.

## Puente con Android

La parte nativa expone el objeto `window.Android` (`MainActivity$Bridge`):

| Método | Uso |
|---|---|
| `load()` / `save(json)` | Leer y escribir los datos en el almacenamiento privado de la app, guardando una copia antes de escribir. |
| `backups()` / `readBackup(id)` | Versiones locales automáticas. |
| `exportFile(nombre, mime, base64)` | Muestra el diálogo “Guardar en Archivos o Drive / Compartir archivo”. |
| `shareText(texto)` / `copyText(texto)` | Compartir texto (WhatsApp, etc.) o copiarlo. |
| `importFile()` | Selector de archivos. Devuelve el resultado por `window.receiveFile(nombre, base64)`. |
| `cloudConnect` / `cloudSync` / `cloudRead` / … | Archivo de respaldo vinculado mediante el selector de documentos de Android. |
| `configureReminder(json)` | Recordatorio programado con `JobScheduler`. |
| `setTheme(oscuro)` / `setDarkColor(color)` | Colores de las barras del sistema (negro puro en AMOLED). |
| `setPayday(json)` | Fechas de cobro (sin importes) para la notificación del día de cobro; pide permiso de notificaciones. |
| `bioAvailable()` / `bioAuth()` | Huella con `BiometricPrompt`; responde por `window.onBio('ok'|'pin'|'err', código)`. |
| `setWidget(json)` | Deja escrito qué muestran los widgets: opciones, colores y un cuadro por día (hoy y los próximos 60), con los textos ya armados. Con _Ocultar importes_, los montos no salen de la app. |
| `pinWidget(tamaño)` / `widgetInfo()` | Pide a la pantalla principal que agregue un widget (`'ok'` o `'no'`); colores del fondo de pantalla para la vista previa. |
| `launchAction()` | `'new'` si la app se abrió con el botón de un widget. Se lee una sola vez. |
| `clock()` | `{e, boot}`: milisegundos desde el encendido y número de encendido, para la espera del PIN a prueba de cambios de hora. |
| `setSecure(on)` | Activa o quita `FLAG_SECURE` (oculta en recientes, bloquea capturas). |
| `preference(k)` / `preferenceSave(k, v)` | Preferencias pequeñas del teléfono (PIN, huella, opciones de compartir…). Solo claves de la lista `Bridge.allowed`; `tests/bridge.test.js` verifica que coincida con las que usa la app. |

Cuando la app corre en un navegador común, `window.Android` no existe y se usan `localStorage` y descargas del navegador.

## Proyecto Android (`android/`)

Es un proyecto de [apktool](https://apktool.org): manifiesto, recursos y código `smali`. Los cambios hechos sobre el original fueron:

- **`res/values-v35/styles.xml`:** `windowOptOutEdgeToEdgeEnforcement`, para que el contenido no quede debajo de la barra de estado en Android 15.
- **`res/drawable-anydpi-v26/icon.xml` + `drawable-nodpi/`:** ícono adaptable (moneda surfeando una ola de billetes), ícono clásico y el de la pantalla de arranque.
- **`res/values-night*/styles.xml`:** tema nativo oscuro cuando el sistema está en modo oscuro. Con targetSdk 33+ el WebView informa `prefers-color-scheme: dark` solo si el tema de la app es oscuro; sin esto, el tema “Auto” (antes «Sistema») no funcionaba.
- **`res/drawable/launch.xml`:** pantalla de arranque para Android 8 a 11.
- **`res/values-v31/styles.xml`:** pantalla de inicio.
- **`ExportProvider.smali` → `getType`:** devuelve el tipo correcto para `.pdf`, `.png`, `.docx`, `.xlsx` y `.txt`, para que las otras apps reconozcan los archivos compartidos.
- **`MainActivity$Bridge.smali`:** campo `darkColor` y método `setDarkColor`.
- **`ReminderService.smali`:** `checkPayday` (notificación del día de cobro, una vez por día; usa las fechas que prepara la app y, si no hay, calcula por regla con `first`/`second`) y `paydayOn` (programa el trabajo periódico aunque el recordatorio diario esté apagado).
- **`MainActivity$Secure.smali` / `MainActivity$AskNotify.smali`:** ejecutan en el hilo de la interfaz `FLAG_SECURE` y el pedido de permiso de notificaciones.
- **`MainActivity.smali` → `onBackPressed`:** el botón Atrás llama a `atras()` (`app/js/10-main.js`), que cierra lo que esté abierto o vuelve a la pantalla anterior.
- **`MainActivity.smali` → `onNewIntent`:** un toque en el widget con la app ya abierta.

### Widgets

`nativo/ar/miquincena/QuincenaWidget.java` dibuja los cuatro tamaños (`res/layout/widget_*.xml`). No calcula nada: elige el cuadro de hoy entre los que dejó la app (`app/js/09-widgets.js`) y, pasada la medianoche, pasa al siguiente con una alarma que no despierta el teléfono. Es la única parte nativa con fuente en Java; después de tocarla, `scripts/nativo.sh` la pasa a `android/smali`, que es lo que se compila.

`tests/android/prueba.py` instala la app en un emulador, agrega los widgets, toca su botón y pasa un día (workflow _Android_).

La compilación copia `app/` a `assets/` y firma el APK (ver `scripts/build.sh`).

## Tests

`tests/core.test.js` cubre:
- cambio de período;
- historial de quincenas;
- saldo arrastrado;
- búsqueda por día, fecha, lugar e importe;
- validación del tema AMOLED.

```bash
node tests/core.test.js
```
