#!/usr/bin/env bash
# Descarga apktool y uber-apk-signer y verifica su SHA-256 antes de usarlos.
# Si alguien alterara el archivo publicado, la compilación se detiene.
# Uso: scripts/fetch-tools.sh [carpeta]   (por defecto ~/tools)
set -euo pipefail
DIR="${1:-$HOME/tools}"
mkdir -p "$DIR"
fetch() { # url destino sha256
  curl -fsSL -o "$2" "$1"
  echo "$3  $2" | sha256sum -c --quiet - || { echo "Checksum inválido: $2" >&2; rm -f "$2"; exit 1; }
}
fetch https://github.com/iBotPeaches/Apktool/releases/download/v3.0.3/apktool_3.0.3.jar \
  "$DIR/apktool.jar" dbf930b076c6b9be08d57c449cacefc3bdd6b71ebd59b3066fc0e1f5b14f9423
fetch https://github.com/patrickfav/uber-apk-signer/releases/download/v1.3.0/uber-apk-signer-1.3.0.jar \
  "$DIR/signer.jar" e1299fd6fcf4da527dd53735b56127e8ea922a321128123b9c32d619bba1d835
echo "Herramientas verificadas en $DIR"
