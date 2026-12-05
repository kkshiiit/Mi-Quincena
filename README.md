<div align="center">

<img src="docs/img/banner.png" alt="Mi Quincena: jornadas, horas y cobros, quincena por quincena" width="100%">

<br>

[![Última versión](https://img.shields.io/github/v/release/kkshiiit/Mi-Quincena?label=versi%C3%B3n&style=flat-square&color=0a6f66)](https://github.com/kkshiiit/Mi-Quincena/releases/latest)
[![Descargas](https://img.shields.io/github/downloads/kkshiiit/Mi-Quincena/total?label=descargas&style=flat-square&color=152e4d)](https://github.com/kkshiiit/Mi-Quincena/releases)
[![Pruebas](https://img.shields.io/github/actions/workflow/status/kkshiiit/Mi-Quincena/ci.yml?branch=main&label=pruebas&style=flat-square)](https://github.com/kkshiiit/Mi-Quincena/actions/workflows/ci.yml)
[![Licencia GPL-3.0](https://img.shields.io/badge/licencia-GPL--3.0-0a6f66?style=flat-square)](LICENSE)
[![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84?style=flat-square&logo=android&logoColor=white)](#-instalar)

**Registro de jornadas de trabajo con cálculo automático de lo generado, lo cobrado y el saldo pendiente de cada quincena.**
Sin internet, sin cuenta y sin publicidad: los datos quedan en el teléfono.

<a href="https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk"><img src="https://img.shields.io/badge/Descargar_APK-Android-0a6f66?style=for-the-badge&logo=android&logoColor=white" alt="Descargar APK" height="44"></a>
&nbsp;
<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/kkshiiit/Mi-Quincena"><img src="https://img.shields.io/badge/Actualizaciones_autom%C3%A1ticas-Obtainium-152e4d?style=for-the-badge" alt="Agregar a Obtainium" height="44"></a>
&nbsp;
<a href="https://cafecito.app/kkshiiit"><img src="https://img.shields.io/badge/Invitar_un_cafecito-%E2%98%95-ffc93c?style=for-the-badge" alt="Invitar un cafecito" height="44"></a>

</div>

---

<p align="center"><img src="docs/img/capturas.png" alt="Capturas: Resumen de quincena, Registrar jornada, Horarios, Pagos y Compartir" width="100%"></p>

<table><tr><td width="340"><img src="docs/img/demo.gif" alt="Demostración: resumen, registro de una jornada, horarios, pagos y compartir" width="320"></td><td>

### Uso

1. Con **+** se registra la jornada: fecha, asistencia, obra, ingreso y egreso.
2. La app calcula horas, extras y el importe con la tarifa vigente.
3. En **Pagos** se registra cada cobro y se consulta el saldo pendiente de cada quincena.
4. Con **Compartir** se envía al empleador un resumen formal por WhatsApp, imagen, PDF con firmas o Excel.

</td></tr></table>

## ¿Para quién es?

Para quien cobra **por día, por hora o con sueldo mensual** y quiere saber exactamente cuánto le corresponde cada quincena: trabajo en obra, changas, turnos rotativos o empleo informal. Si el trabajo se reparte entre distintas obras, la app detalla lo trabajado en cada una.

## ✨ Qué hace

| | |
|---|---|
| 🗓️ **Registro de jornada en pasos** | Fecha (Hoy/Ayer), asistencia, obra con sugerencias, ingreso y egreso. El turno noche se detecta solo. |
| 💰 **Pago doble o especial** | Normal, ×1,5, doble u otro. En domingos y feriados **consulta** si corresponde un pago distinto (nunca lo aplica solo). |
| 📊 **Resumen de quincena** | Saldo pendiente, lo generado, lo cobrado con %, horas y extras. Avisos de día de cobro y de días sin registrar. |
| 🧾 **Pagos** | Registro de cada cobro por quincena (con el saldo de cada una), ajustes (viáticos, adelantos) y cierre. |
| 🏗️ **Por obra** | Días, horas y extras en cada obra; obras con más jornadas y con más horas extra. |
| 📈 **Tarifas por vigencia** | Por día, hora o mes. Aumentos por % o importe desde una fecha; los días anteriores conservan su valor. |
| 📤 **Compartir** | WhatsApp, imagen, PDF con firmas o Excel, en tono formal para enviar al empleador. Atajos: *Saldo pendiente*, *Resumen completo* o *Solo horas*. |
| 🔒 **Privacidad** | PIN o huella, ocultar en apps recientes, sin permiso de internet. |
| 💾 **Datos** | Copias completas, versiones automáticas, Google Drive e importación de Excel. |
| 🎨 **Apariencia** | Claro, oscuro, AMOLED o del sistema, 8 colores de acento, sin animaciones. |

La guía completa, con ejemplos, está dentro de la app y en [docs/GUIA.md](docs/GUIA.md).

## 📲 Instalar

1. Descargue **[Mi-Quincena.apk](https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk)** (siempre la última versión).
2. Ábralo en Android (8.0 o posterior) y acepte instalar desde esa fuente.

**Actualizaciones automáticas:** instale [Obtainium](https://github.com/ImranR98/Obtainium) y use el botón *Actualizaciones automáticas* de arriba. Próximamente también en F-Droid ([cómo se publica](docs/FDROID.md)).

> [!IMPORTANT]
> **Si la app ya está instalada**, exporte una copia antes de actualizar: *Ajustes → Tus datos → Copias de seguridad → Exportar*. Si Android pide desinstalar (ocurre cuando cambia la firma del APK), desinstale, instale y restaure la copia.

## 🛡️ Privacidad y seguridad

- **Sin permiso de internet**: la app no puede enviar los datos a ningún lado.
- **Sin cuentas, publicidad ni estadísticas.**
- PIN guardado con PBKDF2, huella validada por Android, política de seguridad de contenido estricta.

Detalle completo en [docs/SEGURIDAD.md](docs/SEGURIDAD.md). Para reportar un problema, consulte [SECURITY.md](SECURITY.md).

## 🧮 Cómo calcula

```
Horas      = salida − entrada   (+24 h si sale al día siguiente)
Extras     = horas − jornada normal        (o lo trabajado fuera de un horario fijo)
Valor hora = día ÷ jornada  ·  hora  ·  mes ÷ (25 × jornada)
Día        = (base + extras × valor extra) × pago del día
Saldo      = Σ días + sueldo mensual + ajustes − cobrado
```

Todo al centavo, con la tarifa vigente en cada fecha, y verificado con una prueba de 3000 escenarios al azar.

## ☕ Apoyar el proyecto

Mi Quincena es **gratis, sin publicidad y de código abierto**, y se desarrolla en tiempo libre. Si le resulta útil, puede invitar un cafecito:

<a href="https://cafecito.app/kkshiiit"><img src="https://img.shields.io/badge/Invitar_un_cafecito-%E2%98%95-ffc93c?style=for-the-badge" alt="Invitar un cafecito" height="40"></a>

También ayuda dejar una ⭐ en el repositorio y recomendar la app a alguien que cobre por quincena.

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
npm test               # cálculos y puente
npm run test:ui        # interfaz
npm run test:contrast  # contraste
npm run serve          # localhost:8765
bash scripts/fetch-tools.sh   # herramientas para el APK
npm run build               # arma el APK
```

Cada cambio corre todas las pruebas en GitHub, y cada versión nueva en `main` publica sola el APK en [Releases](https://github.com/kkshiiit/Mi-Quincena/releases).

[Cómo colaborar](CONTRIBUTING.md) · [Arquitectura](docs/ARQUITECTURA.md) · [Seguridad](docs/SEGURIDAD.md) · [Firma](docs/FIRMA.md) · [Cambios](CHANGELOG.md)

## 📄 Licencia

Software libre bajo la [GNU GPL v3.0](LICENSE): se puede usar, estudiar, modificar y compartir, siempre que lo distribuido también se publique con la misma licencia.

Usa [SheetJS](https://sheetjs.com) (Apache-2.0) para Excel y [jsPDF](https://github.com/parallax/jsPDF) (MIT) para PDF.
