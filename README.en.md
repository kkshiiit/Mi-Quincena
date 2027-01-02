<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/banner-oscuro.png">
  <img src="docs/img/banner.png" alt="Mi Quincena, an app by Shitakoi 下恋: workdays, hours and pay, fortnight by fortnight" width="100%">
</picture>

<br>

[![Latest release](https://img.shields.io/github/v/release/kkshiiit/Mi-Quincena?style=flat-square&color=d7263d)](https://github.com/kkshiiit/Mi-Quincena/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/kkshiiit/Mi-Quincena/total?style=flat-square&color=1b1b1b)](https://github.com/kkshiiit/Mi-Quincena/releases)
[![Tests](https://img.shields.io/github/actions/workflow/status/kkshiiit/Mi-Quincena/ci.yml?branch=main&label=tests&style=flat-square)](https://github.com/kkshiiit/Mi-Quincena/actions/workflows/ci.yml)
[![Android 8+](https://img.shields.io/badge/Android-8%2B-3ddc84?style=flat-square&logo=android&logoColor=white)](#install)

<a href="README.md">Español</a> · <b>English</b>

**Log your workdays and know what you are owed every fortnight: what you earned, what you were paid and what is still pending.**<br>
No internet, no account and no ads: your data stays on your phone.

<a href="https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk"><img src="https://img.shields.io/badge/Download_APK-Android-d7263d?style=for-the-badge&logo=android&logoColor=white" alt="Download the Mi Quincena APK" height="44"></a>

</div>

---

> [!NOTE]
> The app is in Spanish (Argentina). "Quincena" means fortnight: many workers in Argentina are paid twice a month.

<p align="center"><img src="docs/img/capturas.png" alt="Screenshots: fortnight summary, log a workday, schedules, payments and share" width="100%"></p>

### Use

<p align="center"><img src="docs/img/demo.gif" alt="Demo: summary, logging a workday, schedules, payments and sharing" width="300"></p>

1. Tap **+** to log a workday: date, attendance, site, start and end time.
2. The app works out hours, overtime and the amount with the rate in force that day.
3. In **Pagos** (payments) you log every payment and see what is still owed for each fortnight.
4. With **Compartir** (share) you send your employer a formal summary by WhatsApp, image, PDF with signatures or Excel.

## Contents

- [Who it is for](#who-it-is-for)
- [What it does](#what-it-does)
- [Install](#install)
- [Privacy](#privacy)
- [How it calculates](#how-it-calculates)
- [For developers](#for-developers)
- [Support](#support)
- [Author](#author)
- [License](#license)

## Who it is for

For you, if you are paid **by the day, by the hour or a monthly salary** and want to know exactly what you are owed each fortnight: construction work, odd jobs, rotating shifts or informal jobs. If you work at several sites, the app breaks down the work at each one.

## What it does

**Log**

| | |
|---|---|
| 🗓️ **Step-by-step workday log** | Date (Today/Yesterday), attendance, site with suggestions, start and end. |
| 💰 **Double or special pay** | Normal, ×1.5, double or other. On Sundays and holidays it **asks** whether a different rate applies (it never applies one on its own). |
| 📈 **Rates over time** | By day, hour or month. Raises by % or amount from a date; earlier days keep their value. |

**Get paid and share**

| | |
|---|---|
| 📊 **Fortnight summary** | Pending balance, earned, paid with %, hours and overtime. Reminders for payday and for unlogged days. |
| 🧾 **Payments** | Every payment per fortnight (with each one's balance), adjustments (travel money, advances) and closing. |
| 🏗️ **By site** | Days, hours and overtime at each site; sites with the most days and the most overtime. |
| 📤 **Share** | WhatsApp, image, PDF with signatures or Excel, in a formal tone for your employer. |

**Keep your data safe**

| | |
|---|---|
| 🔒 **Privacy** | PIN or fingerprint, hide from recent apps, no internet permission. |
| 💾 **Data** | Full backups, automatic versions, Google Drive and Excel import. |
| 🎨 **Look** | Auto, light, dark or AMOLED, 8 accent colors, no animations. |

The full guide, with examples, is inside the app and in [docs/GUIA.md](docs/GUIA.md) (Spanish).

## Install

1. Download **[Mi-Quincena.apk](https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk)** (always the latest version).
2. Open it on Android (8.0 or later) and allow installs from that source.
3. **Google Play Protect may warn** that the app is unknown, because it is not on the Play Store yet. Tap "More details" and "Install anyway".

**Automatic updates:** install [Obtainium](https://github.com/ImranR98/Obtainium) and tap this button:

<a href="https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/kkshiiit/Mi-Quincena"><img src="https://img.shields.io/badge/Auto_updates-Obtainium-152e4d?style=for-the-badge" alt="Add to Obtainium" height="40"></a>

> [!IMPORTANT]
> **If you already have the app**, export a backup before updating: *Ajustes → Datos → Copias de seguridad → Exportar copia completa*. If Android asks you to uninstall (it happens when the APK signature changes), uninstall, install and load the backup with *Restaurar archivo*.

## Privacy

- **No internet permission**: the app cannot send your data anywhere.
- **No accounts, ads or analytics.**
- PIN stored with PBKDF2, fingerprint checked by Android, strict content security policy.

Details in [docs/SEGURIDAD.md](docs/SEGURIDAD.md) and the [privacy policy](docs/PRIVACIDAD.md) (Spanish). To report a security problem, see [SECURITY.md](SECURITY.md).

## How it calculates

```
Hours       = end − start
Overtime    = hours − normal day         (or work outside a fixed schedule)
Hourly rate = day ÷ normal day  ·  hour  ·  month ÷ (25 × normal day)
Day         = (base + overtime × overtime rate) × day's pay rate
Balance     = Σ days + monthly salary + adjustments − paid
```

Exact to the cent, with the rate in force on each date, and checked with a test of 3000 random scenarios.

## Support

Mi Quincena is **free, ad-free and open source**, and I make it in my spare time. If it helps you, you can buy me a cafecito:

<a href="https://cafecito.app/kkshiiit"><img src="https://img.shields.io/badge/Buy_me_a_cafecito-%E2%98%95-ffc93c?style=for-the-badge" alt="Buy me a cafecito" height="40"></a>

A ⭐ on the repo helps too.

## For developers

A web interface (HTML, CSS and JavaScript, no frameworks) inside a native Android window.

```
app/           Interface: core.js (tested calculations), js/00-boot … 10-main, style.css
android/       Native shell (apktool project: manifest, resources, smali)
tests/         Calculations, 3000 scenarios, Android bridge, interface and contrast
scripts/       build.sh (APK), fetch-tools.sh (verified tools), guia-md.js
docs/          Guide, architecture, security, signing
```

```bash
npm test               # calculations and bridge
npm run test:ui        # interface
npm run test:contrast  # contrast
npm run test:ux        # Shitakoi UX laws: every screen, light and dark
npm run serve          # localhost:8765
bash scripts/fetch-tools.sh   # tools for the APK
npm run build               # builds the APK
```

Every visible change follows the [Shitakoi UX laws](docs/LEYES-UX.md) (Spanish): `npm run test:ux` screenshots every screen and dialog on a 360 px phone, light and dark, and fails if anything you tap is under 48 px, goes off screen or has no TalkBack name.

Every change runs all tests on GitHub, and every new version on `main` publishes the APK to [Releases](https://github.com/kkshiiit/Mi-Quincena/releases) on its own.

[Contributing](CONTRIBUTING.md) · [Architecture](docs/ARQUITECTURA.md) · [Security](docs/SEGURIDAD.md) · [Privacy](docs/PRIVACIDAD.md) · [Signing](docs/FIRMA.md) · [Changelog](CHANGELOG.md)

## Author

Made by **[kkshiiit](https://github.com/kkshiiit)**.

[![TikTok](https://img.shields.io/badge/TikTok-@kkshiiitt-000000?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@kkshiiitt)
[![Instagram](https://img.shields.io/badge/Instagram-@kkshiii.t-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/kkshiii.t)
[![YouTube](https://img.shields.io/badge/YouTube-@kkshiii.t-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@kkshiii.t)

Mi Quincena is an app by **Shitakoi 下恋**, small apps made with care.

[![Shitakoi on TikTok](https://img.shields.io/badge/TikTok-@shitakoiapps-d7263d?style=for-the-badge&logo=tiktok&logoColor=white)](https://www.tiktok.com/@shitakoiapps)
[![Shitakoi on Instagram](https://img.shields.io/badge/Instagram-@shitakoiapps-d7263d?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/shitakoiapps)
[![Shitakoi on X](https://img.shields.io/badge/X-@shitakoiapps-d7263d?style=for-the-badge&logo=x&logoColor=white)](https://x.com/shitakoiapps)

## License

Free software under the [GNU GPL v3.0](LICENSE): you can use, study, change and share it, as long as what you distribute is published under the same license.

Uses [ExcelJS](https://github.com/exceljs/exceljs) (MIT) to create Excel files, [SheetJS](https://sheetjs.com) (Apache-2.0) to import them and [jsPDF](https://github.com/parallax/jsPDF) (MIT) for PDF.

---

<p align="center">
  <b>By Shitakoi 下恋</b><br>
  <sub>侘び寂び (wabi-sabi): simple and imperfect can be beautiful too.</sub>
</p>
