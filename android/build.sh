#!/usr/bin/env bash
# Builds SomaSafari.apk without Gradle: bundles the web app, compiles resources,
# dexes the Java source and signs the APK with a local debug key.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
APP="$(cd "$(dirname "$0")" && pwd)"
JAVA_HOME="${JAVA_HOME:-$HOME/tools/jdk}"
SDK="${ANDROID_SDK_ROOT:-$HOME/tools/sdk}"
BT="$SDK/build-tools/34.0.0"
PLATFORM="$SDK/platforms/android-34/android.jar"
export JAVA_HOME PATH="$JAVA_HOME/bin:$PATH"

WORK="$APP/build"
WWW="$APP/app/assets/www"
rm -rf "$WORK" "$WWW"
mkdir -p "$WORK/res" "$WORK/classes" "$WWW"

# 1. web bundle
cp -r "$ROOT/index.html" "$ROOT/assets" "$ROOT/js" "$WWW/"
find "$WWW" -name "*.js" -exec sed -i 's/?v=[0-9]*//g' {} +
(cd "$ROOT" && ./node_modules/.bin/esbuild "$WWW/js/main.js" --bundle --format=iife --outfile="$WWW/app.bundle.js" --log-level=warning)
rm -rf "$WWW/js"
sed -i 's|<script type="module" src="js/main.js[^"]*"></script>|<script src="app.bundle.js"></script>|' "$WWW/index.html"
sed -i 's|assets/styles.css?v=[0-9]*|assets/styles.css|' "$WWW/index.html"

# 2. resources + manifest
"$BT/aapt2" compile --dir "$APP/app/res" -o "$WORK/res.zip"
"$BT/aapt2" link -o "$WORK/base.apk" -I "$PLATFORM" \
  --manifest "$APP/app/AndroidManifest.xml" -A "$APP/app/assets" \
  --java "$WORK/gen" --min-sdk-version 21 --target-sdk-version 34 "$WORK/res.zip"

# 3. java -> dex
javac -source 8 -target 8 -bootclasspath "$PLATFORM" -classpath "$PLATFORM" \
  -d "$WORK/classes" "$APP/app/src/com/somasafari/app/MainActivity.java" \
  "$WORK/gen/com/somasafari/app/R.java" 2>/dev/null
"$BT/d8" --lib "$PLATFORM" --min-api 21 --output "$WORK" $(find "$WORK/classes" -name "*.class")

# 4. package, align, sign
python3 - "$WORK" <<'PY'
import shutil, sys, zipfile
work = sys.argv[1]
shutil.copy(f"{work}/base.apk", f"{work}/unsigned.apk")
with zipfile.ZipFile(f"{work}/unsigned.apk", "a", zipfile.ZIP_DEFLATED) as z:
    z.write(f"{work}/classes.dex", "classes.dex")
PY
"$BT/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"
if [ ! -f "$WORK/debug.keystore" ]; then
  keytool -genkeypair -keystore "$WORK/debug.keystore" -storepass android -keypass android \
    -alias androiddebugkey -dname "CN=Android Debug,O=Android,C=US" -keyalg RSA -keysize 2048 -validity 10000
fi
"$BT/apksigner" sign --ks "$WORK/debug.keystore" --ks-pass pass:android --ks-key-alias androiddebugkey \
  --out "$APP/SomaSafari.apk" "$WORK/aligned.apk"
cp "$APP/SomaSafari.apk" "$ROOT/SomaSafari.apk"
"$BT/apksigner" verify --print-certs "$APP/SomaSafari.apk" | head -1
echo "Built $APP/SomaSafari.apk"
