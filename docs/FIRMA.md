# Firma de las versiones

Android solo deja instalar una actualización **encima** de la app si está firmada con **la misma clave**.
Si la clave cambia, pide desinstalar, y eso borra los datos del teléfono.

| Versión | Firmada con |
|---|---|
| 3.2.1 | **Clave propia** (`CN=Mi Quincena`, SHA-256 `95921c5d…c9dcf`) |
| 3.3.0 → 3.13.1 | Clave de prueba (`CN=Android Debug`, SHA-256 `1E:08:A9:03…`) |
| 3.14.0 en adelante | **Clave propia nueva** (`CN=Shitakoi, OU=Mi Quincena`, SHA-256 `2D:B7:E3:69:72:33:8F:2F:33:8C:8F:97:85:5F:F7:0F:B7:58:12:06:48:3E:C3:D2:45:75:26:A8:74:EB:ED:17`) |

Para comprobar un APK: `apksigner verify --print-certs Mi-Quincena.apk` tiene que mostrar esa huella.

## 1. Localizar la clave (recomendado)

Busque en la computadora o en Drive el archivo de la clave de Shitakoi (la que firma desde la 3.14.0): termina en **`.jks`** o **`.keystore`**.
También se necesitan el **alias** y la o las **contraseñas**.

Para comprobar que es la correcta (necesita Java):

```bash
keytool -list -v -keystore clave.jks
```

Tiene que mostrar `Propietario: CN=Shitakoi, OU=Mi Quincena` y la huella SHA-256 `2D:B7:E3:69:…:74:EB:ED:17`.

## 1-bis. Si no se encuentra: crear una nueva

```bash
keytool -genkeypair -keystore mi-quincena.jks -storetype PKCS12 -alias miquincena \
  -keyalg RSA -keysize 4096 -validity 10000 -dname "CN=Shitakoi, OU=Mi Quincena"
```

Guarde el archivo y la contraseña en **dos lugares seguros** (por ejemplo, un gestor de contraseñas y un pendrive).
Si se pierden, no se podrá volver a actualizar la app sin desinstalar.

> Con una clave nueva hay que desinstalar **una sola vez**: exporte una copia, desinstale, instale la nueva versión y restaure.

## 2. Cargarla en GitHub

1. Convierta el archivo a texto:
   - Linux/Mac: `base64 -w0 clave.jks > clave.txt` (en Mac: `base64 -i clave.jks -o clave.txt`)
   - Windows (PowerShell): `[Convert]::ToBase64String([IO.File]::ReadAllBytes("clave.jks")) > clave.txt`
2. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**, y cree:

| Nombre | Valor |
|---|---|
| `MQ_KEYSTORE_B64` | Todo el contenido de `clave.txt` |
| `MQ_KEY_ALIAS` | El alias (por ejemplo `miquincena`) |
| `MQ_KEY_PASS` | La contraseña de la clave |
| `MQ_STORE_PASS` | Solo si el archivo tiene otra contraseña distinta; si no, no lo cree |

3. Borre `clave.txt` de la computadora.

Desde ese momento, cada Release se firma con la clave propia.

> Sin la clave en los secretos, el flujo **Release** no publica nada: nunca vuelve a subir un APK con la clave de prueba.
**Nunca** subas el `.jks` ni las contraseñas al repositorio: el `.gitignore` ya los excluye.
