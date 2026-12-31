<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/banner-oscuro.png">
  <img src="docs/img/banner.png" alt="Mi Quincena, una app de Shitakoi 下恋: jornadas, horas y cobros, quincena por quincena" width="100%">
</picture>

<br>

[![Última versión](https://img.shields.io/github/v/release/kkshiiit/Mi-Quincena?label=versi%C3%B3n&style=flat-square&color=d7263d)](https://github.com/kkshiiit/Mi-Quincena/releases/latest)
[![Descargas](https://img.shields.io/github/downloads/kkshiiit/Mi-Quincena/total?label=descargas&style=flat-square&color=1b1b1b)](https://github.com/kkshiiit/Mi-Quincena/releases)
[![Pruebas](https://img.shields.io/github/actions/workflow/status/kkshiiit/Mi-Quincena/ci.yml?branch=main&label=pruebas&style=flat-square)](https://github.com/kkshiiit/Mi-Quincena/actions/workflows/ci.yml)
[![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84?style=flat-square&logo=android&logoColor=white)](#instalar)

<b>Español</b> · <a href="README.en.md">English</a>

**Anotá tus jornadas y sabé cuánto te deben cada quincena: lo generado, lo cobrado y el saldo pendiente.**<br>
Sin internet, sin cuenta y sin publicidad: tus datos quedan en el teléfono.

<a href="https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk"><img src="https://img.shields.io/badge/Descargar_APK-Android-d7263d?style=for-the-badge&logo=android&logoColor=white" alt="Descargar el APK de Mi Quincena" height="44"></a>

</div>

---

<p align="center"><img src="docs/img/capturas.png" alt="Capturas: Inicio, Registrar jornada, Horarios en calendario, Pagos y Widgets" width="100%"></p>

### Uso

<p align="center"><img src="docs/img/demo.gif" alt="Demostración: inicio, registro de una jornada, horarios, pagos y compartir" width="300"></p>

1. Con **+** anotás la jornada: fecha, asistencia, obra, ingreso y egreso.
2. La app calcula horas, extras y el importe con la tarifa vigente.
3. En **Pagos** anotás cada cobro y ves el saldo pendiente de cada quincena.
4. Con **Compartir** le mandás a tu empleador un resumen formal por WhatsApp, imagen, PDF con firmas o Excel.

## Contenido

- [Para quién es](#para-quién-es)
- [Qué hace](#qué-hace)
- [Instalar](#instalar)
- [Privacidad](#privacidad)
- [Cómo calcula](#cómo-calcula)
- [Para desarrollar](#para-desarrollar)
- [Apoyar](#apoyar)
- [Autor](#autor)
- [Licencia](#licencia)

## Para quién es

Para vos, si cobrás **por día, por hora o con sueldo mensual** y querés saber exactamente cuánto te corresponde cada quincena: trabajo en obra, changas, turnos rotativos o empleo informal. Si trabajás en distintas obras, la app te detalla lo trabajado en cada una.

## Qué hace

**Anotar**

| | |
|---|---|
| 🗓️ **Registro de jornada en pasos** | Fecha (Hoy/Ayer), asistencia, obra con sugerencias, ingreso y egreso. |
| 💰 **Pago doble o especial** | Normal, ×1,5, doble u otro. En domingos y feriados **consulta** si corresponde un pago distinto (nunca lo aplica solo). |
| 📈 **Tarifas por vigencia** | Por día, hora o mes. Aumentos por % o importe desde una fecha; los días anteriores conservan su valor. |

**Cobrar y compartir**

| | |
|---|---|
| 📊 **Inicio** | El saldo pendiente y cuándo se cobra, los días de la quincena con los que faltan registrar y las últimas quincenas en un gráfico. |
| 📱 **Widgets** | Cuatro tamaños para la pantalla principal, con botón para registrar la jornada. Estilo, opacidad y qué mostrar, con vista previa en vivo; los importes se pueden ocultar. |
| 📅 **Horarios** | El mes en calendario o la quincena en lista, con filtros por asistencia. |
| 🧾 **Pagos** | Registro de cada cobro por quincena (con el saldo de cada una), ajustes (viáticos, adelantos) y cierre. |
| 🏗️ **Historial** | Promedio por quincena y por hora, y el resumen por obra: días, horas y extras. |
| 📤 **Compartir** | WhatsApp, imagen, PDF con firmas o Excel, en tono formal para enviar al empleador. Atajos: *Saldo pendiente*, *Resumen completo* o *Solo horas*. |

**Cuidar tus datos**

| | |
|---|---|
| 🔒 **Privacidad** | PIN o huella, ocultar en apps recientes, sin permiso de internet. |
| 💾 **Datos** | Copias completas, versiones automáticas, Google Drive e importación de Excel. |
| 🎨 **Apariencia** | Auto, claro, oscuro o AMOLED, 8 colores de acento, sin animaciones. |

La guía completa, con ejemplos, está dentro de la app y en [docs/GUIA.md](docs/GUIA.md).

## Instalar

1. Descargá **[Mi-Quincena.apk](https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk)** (siempre la última versión).
2. Abrilo en Android (8.0 o posterior) y aceptá instalar desde esa fuente.
3. **Google Play Protect puede avisar** que la app es desconocida, porque todavía no está en Play Store. Tocá "Más detalles" y "Instalar de todas formas".

**Actualizaciones automáticas:** instalá [Obtainium](https://github.com/ImranR98/Obtainium) y tocá este botón:

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/kkshiiit/Mi-Quincena"><img src="https://img.shields.io/badge/Actualizaciones_autom%C3%A1ticas-Obtainium-152e4d?style=for-the-badge" alt="Agregar a Obtainium" height="40"></a>

Próximamente también en F-Droid ([cómo se publica](docs/FDROID.md)).

> [!IMPORTANT]
> **Si ya tenés la app**, exportá una copia antes de actualizar: *Ajustes → Datos → Copias de seguridad → Exportar copia completa*. Si Android pide desinstalar (pasa cuando cambia la firma del APK), desinstalá, instalá y cargá la copia con *Restaurar archivo*.

## Privacidad

- **Sin permiso de internet**: la app no puede mandar tus datos a ningún lado.
- **Sin cuentas, publicidad ni estadísticas.**
- PIN guardado con PBKDF2, huella validada por Android, política de seguridad de contenido estricta.

Detalle completo en [docs/SEGURIDAD.md](docs/SEGURIDAD.md). Para avisar de un problema de seguridad, mirá [SECURITY.md](SECURITY.md).

## Cómo calcula

```
Horas      = egreso − ingreso
Extras     = horas − jornada normal        (o lo trabajado fuera de un horario fijo)
Valor hora = día ÷ jornada  ·  hora  ·  mes ÷ (25 × jornada)
Día        = (base + extras × valor extra) × pago del día
Saldo      = Σ días + sueldo mensual + ajustes − cobrado
```

Todo al centavo, con la tarifa vigente en cada fecha, y verificado con una prueba de 3000 escenarios al azar.

## Apoyar

Mi Quincena es **gratis, sin publicidad y de código abierto**, y la hago en mi tiempo libre.

Si te sirve, ayuda dejar una ⭐ en el repositorio y recomendar la app a alguien que cobre por quincena.

## Para desarrollar

Interfaz web (HTML, CSS y JavaScript sin frameworks) dentro de una ventana nativa de Android.

```
app/           Interfaz: core.js (cálculos con tests), js/00-boot … 10-main, style.css
android/       Contenedor nativo (proyecto apktool: manifiesto, recursos, smali)
tests/         Cálculos, 3000 escenarios, puente Android, interfaz y contraste
scripts/       build.sh (APK), fetch-tools.sh (herramientas verificadas), guia-md.js
docs/          Guía, arquitectura, seguridad, firma
```

```bash
npm test               # cálculos y puente
npm run test:ui        # interfaz
npm run test:contrast  # contraste
npm run test:ux        # leyes de UX: todas las pantallas, claro y oscuro
npm run serve          # localhost:8765
bash scripts/fetch-tools.sh   # herramientas para el APK
npm run build               # arma el APK
```

Todo cambio visible sigue las [leyes de UX de Shitakoi](docs/LEYES-UX.md): `npm run test:ux` saca capturas de todas las pantallas y diálogos en un celular de 360 px, en claro y oscuro, y falla si algo que se toca mide menos de 48 px, si algo se sale de la pantalla o si un botón no tiene nombre para TalkBack.

Cada cambio corre todas las pruebas en GitHub, y cada versión nueva en `main` publica sola el APK en [Releases](https://github.com/kkshiiit/Mi-Quincena/releases).

[Cómo colaborar](CONTRIBUTING.md) · [Arquitectura](docs/ARQUITECTURA.md) · [Seguridad](docs/SEGURIDAD.md) · [Firma](docs/FIRMA.md) · [Cambios](CHANGELOG.md)

## Autor

Hecho por **[kkshiiit](https://github.com/kkshiiit)**.

[![TikTok](https://img.shields.io/badge/TikTok-@kkshiiitt-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@kkshiiitt)
[![Instagram](https://img.shields.io/badge/Instagram-@kkshiii.t-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/kkshiii.t)
[![YouTube](https://img.shields.io/badge/YouTube-@kkshiii.t-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@kkshiii.t)

Mi Quincena es una app de **Shitakoi 下恋**, apps chiquitas hechas con cuidado.

[![Shitakoi en TikTok](https://img.shields.io/badge/TikTok-@shitakoiapps-d7263d?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@shitakoiapps)
[![Shitakoi en Instagram](https://img.shields.io/badge/Instagram-@shitakoiapps-d7263d?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/shitakoiapps)
[![Shitakoi en X](https://img.shields.io/badge/X-@shitakoiapps-d7263d?style=for-the-badge&logo=x&logoColor=white)](https://x.com/shitakoiapps)

## Licencia

Software libre bajo la [GNU GPL v3.0](LICENSE): se puede usar, estudiar, modificar y compartir, siempre que lo distribuido también se publique con la misma licencia.

Usa [ExcelJS](https://github.com/exceljs/exceljs) (MIT) para crear el Excel, [SheetJS](https://sheetjs.com) (Apache-2.0) para importarlo y [jsPDF](https://github.com/parallax/jsPDF) (MIT) para PDF. Sus textos de licencia están en la app, en _Ajustes → Acerca de_, y en [app/licencias.js](app/licencias.js).

---

<p align="center">
  <b>Por Shitakoi 下恋</b><br>
  <sub>侘び寂び: lo simple e imperfecto también es lindo.</sub>
</p>
