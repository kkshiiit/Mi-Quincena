<div align="center">

<img src="docs/img/banner.png" alt="Mi Quincena: tus horarios y lo que te pagan, quincena por quincena" width="100%">

<br>

[![Última versión](https://img.shields.io/github/v/release/kkshiiit/Mi-Quincena?label=versi%C3%B3n&style=flat-square&color=0a6f66)](https://github.com/kkshiiit/Mi-Quincena/releases/latest)
[![Descargas](https://img.shields.io/github/downloads/kkshiiit/Mi-Quincena/total?label=descargas&style=flat-square&color=152e4d)](https://github.com/kkshiiit/Mi-Quincena/releases)
[![Pruebas](https://img.shields.io/github/actions/workflow/status/kkshiiit/Mi-Quincena/ci.yml?branch=main&label=pruebas&style=flat-square)](https://github.com/kkshiiit/Mi-Quincena/actions/workflows/ci.yml)
[![Licencia GPL-3.0](https://img.shields.io/badge/licencia-GPL--3.0-0a6f66?style=flat-square)](LICENSE)
[![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84?style=flat-square&logo=android&logoColor=white)](#-instalar)

**Registrás cada día que trabajás y la app calcula sola cuánto generaste, cuánto cobraste y cuánto te deben.**
Sin internet, sin cuenta y sin publicidad: tus datos quedan en tu teléfono.

<a href="https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk"><img src="https://img.shields.io/badge/Descargar_APK-Android-0a6f66?style=for-the-badge&logo=android&logoColor=white" alt="Descargar APK" height="44"></a>
&nbsp;
<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/kkshiiit/Mi-Quincena"><img src="https://img.shields.io/badge/Actualizaciones_autom%C3%A1ticas-Obtainium-152e4d?style=for-the-badge" alt="Agregar a Obtainium" height="44"></a>
&nbsp;
<a href="https://cafecito.app/kkshiiit"><img src="https://img.shields.io/badge/Invitame_un_cafecito-%E2%98%95-ffc93c?style=for-the-badge" alt="Invitame un cafecito" height="44"></a>

</div>

---

<p align="center"><img src="docs/img/capturas.png" alt="Capturas: Tu quincena, Registrar un día, Pagos, Por obra y modo AMOLED" width="100%"></p>

## ¿Para quién es?

Para quien cobra **por día, por hora o con sueldo mensual** y quiere saber exactamente cuánto le corresponde cada quincena: trabajo en obra, changas, turnos rotativos o empleo informal. Si tu empresa te manda a distintas obras, la app te muestra cuánto trabajaste en cada una.

## ✨ Qué hace

| | |
|---|---|
| 🗓️ **Registrar el día en pasos** | Hoy/Ayer, ¿trabajaste?, obra con sugerencias, entrada y salida, descanso en un toque. El turno noche se detecta solo. |
| 💰 **Pago doble o especial** | Normal, ×1,5, doble, triple u otro. En domingos y feriados te **pregunta** si te lo pagan distinto (nunca lo aplica solo). |
| 📊 **Tu quincena** | Lo que te deben, lo generado, lo cobrado con %, horas y extras. Avisos de día de cobro y de días sin registrar. |
| 🧾 **Pagos** | Registrás cada cobro eligiendo la quincena (ves cuánto te deben de cada una), ajustes (viáticos, adelantos) y cierre. |
| 🏗️ **Por obra** | Días, horas y extras en cada obra; dónde más fuiste y dónde más extras hiciste. |
| 📈 **Tarifas por vigencia** | Por día, hora o mes. Aumentos por % o importe desde una fecha; los días anteriores conservan su valor. |
| 📤 **Compartir** | WhatsApp, imagen, PDF con firmas o Excel, con atajos como “Reclamar lo que me deben”. |
| 🔒 **Privacidad** | PIN o huella, ocultar en apps recientes, sin permiso de internet. |
| 💾 **Tus datos** | Copias completas, versiones automáticas, Google Drive e importación de Excel. |
| 🎨 **A tu gusto** | Claro, oscuro, AMOLED o del sistema, 8 colores de acento, sin animaciones. |

La guía completa, con ejemplos, está dentro de la app y en [docs/GUIA.md](docs/GUIA.md).

## 📲 Instalar

1. Descargá **[Mi-Quincena.apk](https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk)** (siempre la última versión).
2. Abrilo en tu Android (8.0 o más nuevo) y aceptá instalar desde esa fuente.

**Para que se actualice sola**, instalá [Obtainium](https://github.com/ImranR98/Obtainium) y tocá el botón *Actualizaciones automáticas* de arriba.

> [!IMPORTANT]
> **¿Ya tenés la app?** Antes de actualizar exportá una copia: *Ajustes → Tus datos → Copias de seguridad → Exportar*. Si Android pide desinstalar (pasa cuando cambia la firma del APK), desinstalá, instalá y restaurá la copia.

## 🛡️ Privacidad y seguridad

- **Sin permiso de internet**: la app no puede mandar tus datos a ningún lado.
- **Sin cuentas, publicidad ni estadísticas.**
- PIN guardado con PBKDF2, huella validada por Android, política de seguridad de contenido estricta.

Detalle completo en [docs/SEGURIDAD.md](docs/SEGURIDAD.md). ¿Encontraste un problema? Mirá [SECURITY.md](SECURITY.md).

## 🧮 Cómo calcula

```
Horas      = salida − entrada − descanso   (+24 h si sale al día siguiente)
Extras     = horas − jornada normal        (o lo trabajado fuera de un horario fijo)
Valor hora = día ÷ jornada  ·  hora  ·  mes ÷ (25 × jornada)
Día        = (base + extras × valor extra) × pago del día
Me deben   = Σ días + sueldo mensual + ajustes − cobrado
```

Todo al centavo, con la tarifa vigente en cada fecha, y verificado con una prueba de 3000 escenarios al azar.

## ☕ Apoyá el proyecto

Mi Quincena es **gratis, sin publicidad y de código abierto**, y lo hago en mi tiempo libre. Si te sirve, podés invitarme un cafecito:

<a href="https://cafecito.app/kkshiiit"><img src="https://img.shields.io/badge/Invitame_un_cafecito-%E2%98%95-ffc93c?style=for-the-badge" alt="Invitame un cafecito" height="40"></a>

También ayuda un montón dejar una ⭐ en el repositorio y recomendar la app a alguien que cobre por quincena.

## 👋 Autor

Hecho por **[kkshiiit](https://github.com/kkshiiit)**.

[![TikTok](https://img.shields.io/badge/TikTok-@kkshiiitt-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@kkshiiitt)
[![Instagram](https://img.shields.io/badge/Instagram-@kkshiii.t-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/kkshiii.t)
[![YouTube](https://img.shields.io/badge/YouTube-@kkshiii.t-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@kkshiii.t)

## 🛠️ Para desarrollar

Interfaz web (HTML, CSS y JavaScript sin frameworks) dentro de una ventana nativa de Android.

```
app/           Interfaz: core.js (cálculos con tests), js/00-boot … 10-main, style.css
android/       Contenedor nativo (proyecto apktool: manifiesto, recursos, smali)
tests/         Cálculos, 3000 escenarios, puente Android, interfaz y contraste
scripts/       build.sh (APK), fetch-tools.sh (herramientas verificadas), guia-md.js
docs/          Guía, arquitectura, seguridad, firma
```

```bash
npm test                 # cálculos, escenarios, versión y puente Android
npm run test:ui          # prueba de interfaz (playwright)
npm run test:contrast    # contraste WCAG en 80 combinaciones
npm run serve            # la app en http://localhost:8765
bash scripts/fetch-tools.sh && APKTOOL_JAR=~/tools/apktool.jar SIGNER_JAR=~/tools/signer.jar npm run build
```

Cada cambio corre todas las pruebas en GitHub, y cada versión nueva en `main` publica sola el APK en [Releases](https://github.com/kkshiiit/Mi-Quincena/releases).

[Cómo colaborar](CONTRIBUTING.md) · [Arquitectura](docs/ARQUITECTURA.md) · [Seguridad](docs/SEGURIDAD.md) · [Firma](docs/FIRMA.md) · [Cambios](CHANGELOG.md)

## 📄 Licencia

Software libre bajo la [GNU GPL v3.0](LICENSE): podés usarlo, estudiarlo, modificarlo y compartirlo, siempre que lo que distribuyas también se publique con la misma licencia.

Usa [SheetJS](https://sheetjs.com) (Apache-2.0) para Excel y [jsPDF](https://github.com/parallax/jsPDF) (MIT) para PDF.
