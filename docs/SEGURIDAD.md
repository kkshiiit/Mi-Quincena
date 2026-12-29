# Seguridad y privacidad

Auditoría vigente: **diciembre de 2026 (3.11.1)**. Cómo reportar un problema: [SECURITY.md](../SECURITY.md).

## Tratamiento de los datos

| | |
|---|---|
| **Internet** | La app **no tiene permiso de Internet**: no puede mandar nada a ningún servidor. |
| **Cuentas, publicidad, estadísticas** | Ninguna. |
| **Dónde viven los datos** | Almacenamiento privado de la app en el teléfono. Se escriben de forma atómica y se guarda una versión anterior antes de cada cambio. |
| **Copia automática de Google** | Desactivada (`allowBackup="false"`): los datos no se suben solos a la nube. |
| **Notificaciones** | Texto genérico, sin importes ni lugares. |
| **Copias exportadas (.json) y Drive** | **Sin cifrar**: contienen nombre, empleador, obras e importes. Conviene guardarlas en un lugar privado. |
| **“Copiar texto”** | Deja el resumen en el portapapeles, donde otras apps pueden leerlo. |
| **Nombres de archivo exportados** | Incluyen el nombre si está cargado en el perfil. |

## Protecciones de la app

| Capa | Qué hace |
|---|---|
| **Content-Security-Policy** | Solo scripts de la propia app (`script-src 'self'`, sin código inline), sin red (`connect-src 'none'`), sin objetos, frames ni formularios externos. |
| **WebView** | Carga solo `file:///android_asset`, bloquea toda navegación externa, sin acceso a archivos del teléfono, sin acceso universal desde `file://`, sin contenido mixto, sin depuración remota. |
| **Puente Android** | `window.Android` solo existe para la página propia. Las preferencias pasan por una lista cerrada (`Bridge.allowed`) y los nombres de copias se validan contra recorridos de carpeta. |
| **Archivos exportados** | `FileProvider` no exportado, con permiso temporal solo para la app elegida. |
| **Importar** | Todo archivo (.json o .xlsx) se valida completo (`Core.validateState`) antes de mostrarse; Excel con vista previa; restauración por partes y con deshacer. |
| **Texto del usuario** | Siempre escapado antes de mostrarse (sin `eval`, sin manejadores inline). |
| **PIN** | Guardado solo como PBKDF2-SHA256 (210.000 iteraciones, sal de 128 bits) en el teléfono; nunca viaja en las copias. Cada 5 errores hay una espera creciente medida con el reloj del sistema desde el encendido (cambiar la hora no la acorta). |
| **Huella** | La valida Android (`BiometricPrompt`); la app nunca ve la huella. |
| **Ocultar en recientes** | `FLAG_SECURE`: tapa la app en recientes y bloquea capturas. |

## Protecciones del repositorio

| | |
|---|---|
| **Escaneo de secretos** | Activado, con bloqueo al subir. Revisado todo el historial: sin claves ni contraseñas. |
| **Claves de firma** | Solo como secretos cifrados de GitHub; `.gitignore` excluye `*.jks`, `*.keystore`, `*.p12`, `.env`. |
| **Acciones de GitHub** | Fijadas por SHA de commit y actualizadas por Dependabot; permisos mínimos (`contents: read`, salvo el Release); sin credenciales persistentes en el checkout. |
| **Herramientas de compilación** | apktool y uber-apk-signer se descargan con verificación SHA-256 (`scripts/fetch-tools.sh`). |
| **Librerías** | SheetJS 0.20.3 (Apache-2.0), ExcelJS 4.4.0 (MIT) y jsPDF 4.2.1 (MIT), empaquetadas en el APK y cargadas solo al exportar o importar. Sin CDN. |
| **Pruebas automáticas** | Cálculos (3000 escenarios), versión, puente de preferencias, interfaz y contraste en cada cambio. |

## Pendiente o aceptado

1. **Datos sin cifrar en el teléfono.** Están en el almacenamiento privado de la app (Android lo aísla), pero no cifrados aparte. Se puede sumar cifrado con la clave del sistema en la migración a Kotlin.
2. **Copias .json sin contraseña.** Mejora propuesta: exportar con contraseña.
3. **Archivos exportados en la caché.** Quedan hasta que Android la limpia. Mejora propuesta: borrarlos al abrir la app.
4. **`style-src 'unsafe-inline'`** en la CSP, necesario para los colores de acento por variable. Riesgo bajo: no permite ejecutar código.
5. **Versiones 3.3.0 a 3.13.1 firmadas con clave de prueba.** Desde la 3.14.0 el APK se firma con la clave propia ([FIRMA.md](FIRMA.md)); pasar a ella exige desinstalar una sola vez.

## Historial de auditorías

| Versión | Hallazgos corregidos |
|---|---|
| 3.6.1 | jsPDF 2.5.2 → 4.2.1 (CVE-2025-29907, CVE-2025-57810). |
| 3.9.1 | PIN con PBKDF2; CSP; guardado y pantalla consistentes ante errores; bloqueo `inert`. |
| 3.9.5 | Espera del PIN inmune a cambios de hora. |
| 3.10.0 | Preferencias descartadas por Android (PIN, huella, ocultar en recientes). |
| 3.11.1 | CSP sin scripts inline; WebView sin acceso a archivos; acciones fijadas por SHA; herramientas con SHA-256; Dependabot. |
