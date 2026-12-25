# Publicar en F-Droid

La ficha de la tienda (título, descripciones, ícono, capturas y novedades) está en
`fastlane/metadata/android/es-AR/`. F-Droid e IzzyOnDroid la leen de ahí, así que para
cambiar lo que se ve en la tienda alcanza con editar esos archivos.

Hay dos caminos. Conviene empezar por el primero.

## 1. IzzyOnDroid (recomendado, se hace en minutos)

Es un repositorio compatible con F-Droid que toma el APK de *GitHub Releases*:

- Cada versión nueva que se publica en Releases aparece sola en el cliente.
- Se mantiene **la firma propia**, así que no hay que desinstalar para pasar del APK de GitHub.
- Clientes como **Droid-ify** y **Neo Store** ya lo traen activado. En el F-Droid oficial se agrega en *Ajustes → Repositorios*.

Desde el celular:

1. Ingrese a <https://apt.izzysoft.de/fdroid/> y busque el enlace para **solicitar una app**. Lleva al lugar donde se abren los pedidos.
2. Cree una cuenta en ese sitio, si no la tiene.
3. Abra un pedido nuevo (*New issue*) con este texto:

```
Title: Inclusion request: Mi Quincena (ar.miquincena)

Source: https://github.com/kkshiiit/Mi-Quincena
License: GPL-3.0
APK: https://github.com/kkshiiit/Mi-Quincena/releases/latest/download/Mi-Quincena.apk
Metadata (fastlane): fastlane/metadata/android/es-AR
Description: Registro de jornadas, horas extra y cobros por quincena. Sin permiso de internet, sin anuncios ni rastreadores.
I am the developer.
```

4. Responda si se solicita algún dato. Cuando lo aprueban, la app aparece sola en el repositorio.

## 2. F-Droid oficial (más lento: semanas)

F-Droid **compila la app desde el código** con sus propios servidores y la firma con **su clave**. Consecuencias:

- Quien tenga instalado el APK de GitHub deberá exportar una copia, desinstalar e instalar el de F-Droid, porque las firmas son distintas.
- Puede que pidan compilar desde el código las bibliotecas SheetJS, ExcelJS y jsPDF, que en `app/` están minificadas.

Pasos desde el celular, en el navegador:

1. Cree una cuenta en <https://gitlab.com>.
2. Abra <https://gitlab.com/fdroid/fdroiddata> y toque **Fork**.
3. En la copia, cree el archivo `metadata/ar.miquincena.yml` (*+ → New file*) con el contenido de abajo.
4. Guarde el cambio en una rama nueva y abra un **Merge request** hacia `fdroid/fdroiddata`. Complete la plantilla que aparece.
5. Los revisores prueban la compilación y comentan qué falta.

```yaml
Categories:
  - Money
License: GPL-3.0-only
AuthorName: kkshiiit
SourceCode: https://github.com/kkshiiit/Mi-Quincena
IssueTracker: https://github.com/kkshiiit/Mi-Quincena/issues
Changelog: https://github.com/kkshiiit/Mi-Quincena/blob/main/CHANGELOG.md
Donate: https://cafecito.app/kkshiiit

AutoName: Mi Quincena

RepoType: git
Repo: https://github.com/kkshiiit/Mi-Quincena.git

Builds:
  - versionName: 3.13.1
    versionCode: 32
    commit: v3.13.1
    sudo:
      - apt-get update
      - apt-get install -y apktool
    build:
      - mkdir -p .build/project/assets
      - cp -r android/. .build/project/
      - cp app/*.html app/*.js app/*.css .build/project/assets/
      - cp -r app/js .build/project/assets/js
      - apktool b .build/project -o .build/unsigned.apk
    output: .build/unsigned.apk

AutoUpdateMode: Version
UpdateCheckMode: Tags ^v[\d.]+$
UpdateCheckData: android/apktool.yml|versionCode:\s(\d+)|.|versionName:\s(.*)
CurrentVersion: 3.13.1
CurrentVersionCode: 32
```

Con `AutoUpdateMode` y `UpdateCheckMode`, cada versión nueva (etiqueta `vX.Y.Z`) se compila y publica sola, sin volver a pedir nada.

## Para cada versión nueva

- Agregue `fastlane/metadata/android/es-AR/changelogs/<versionCode>.txt` con las novedades (máximo 500 caracteres).
- Si cambian las pantallas, reemplace las capturas en `images/phoneScreenshots/`.
