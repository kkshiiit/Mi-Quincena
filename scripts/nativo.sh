#!/usr/bin/env bash
# Pasa nativo/*.java (los widgets) a android/smali. Hace falta solo al cambiar esos archivos: el smali queda en el repo.
# Requisitos (Ubuntu): sudo apt install libandroid-23-java dalvik-exchange, un JDK 17 a 21 y apktool.jar (scripts/fetch-tools.sh).
set -euo pipefail
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
APKTOOL_JAR="${APKTOOL_JAR:-$HOME/tools/apktool.jar}"
ANDROID_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
T="$(mktemp -d)"
trap 'rm -r "$T"' EXIT
mkdir -p "$T/base/ar/miquincena" "$T/base/android/appwidget" "$T/clases" "$T/salida"

# Lo mínimo para compilar: el resto de MainActivity ya está en smali y estos dos métodos son de Android 8.
cat > "$T/base/ar/miquincena/MainActivity.java" <<'J'
package ar.miquincena;
public class MainActivity extends android.app.Activity { void js(String s) {} }
J
cat > "$T/base/android/appwidget/AppWidgetManager.java" <<'J'
package android.appwidget;
public class AppWidgetManager {
  public static final String OPTION_APPWIDGET_MIN_WIDTH = "appWidgetMinWidth", OPTION_APPWIDGET_MAX_HEIGHT = "appWidgetMaxHeight";
  public static AppWidgetManager getInstance(android.content.Context c) { return null; }
  public android.os.Bundle getAppWidgetOptions(int i) { return null; }
  public int[] getAppWidgetIds(android.content.ComponentName n) { return null; }
  public void updateAppWidget(int i, android.widget.RemoteViews v) {}
  public boolean isRequestPinAppWidgetSupported() { return false; }
  public boolean requestPinAppWidget(android.content.ComponentName n, android.os.Bundle b, android.app.PendingIntent p) { return false; }
}
J
javac -nowarn -Xlint:-options -encoding UTF-8 -source 8 -target 8 -bootclasspath "$ANDROID_JAR" -sourcepath "$T/base" -d "$T/clases" \
  "$RAIZ"/nativo/ar/miquincena/*.java "$T"/base/android/appwidget/AppWidgetManager.java "$T"/base/ar/miquincena/MainActivity.java
rm "$T/clases/ar/miquincena/MainActivity.class" "$T/clases/android/appwidget/AppWidgetManager.class"
(cd "$T/clases" && zip -qr "$T/clases.jar" ar)
dalvik-exchange --dex --min-sdk-version=26 --output="$T/classes.dex" "$T/clases.jar"
(cd "$T" && zip -q dex.zip classes.dex)
java -jar "$APKTOOL_JAR" d -f -r -o "$T/salida" "$T/dex.zip" >/dev/null 2>&1 || true
ls "$T"/salida/smali/ar/miquincena/*.smali >/dev/null
cp "$T"/salida/smali/ar/miquincena/*.smali "$RAIZ/android/smali/ar/miquincena/"
echo "Listo: $(ls "$T"/salida/smali/ar/miquincena | tr '\n' ' ')"
