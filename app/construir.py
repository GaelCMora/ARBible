"""Construye la app a partir de web/ y android/.

  python construir.py apk             -> salida/ar-bible.apk
  python construir.py apk --ligera    -> salida/ar-bible-ligera.apk, sin la voz natural (usa la del telefono)
  python construir.py ficha           -> salida/version.json, lo que consulta la app para saber si hay version nueva
  python construir.py apk --revisar   -> version que se puede inspeccionar desde la computadora
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

AQUI = Path(__file__).resolve().parent
WEB, AND, LIBS, SALIDA = AQUI / "web", AQUI / "android", AQUI / "android" / "libs", AQUI / "salida"
SDK = Path(os.environ.get("ANDROID_HOME") or "E:/android-sdk")
VERSION, NUMERO = "5.3", 6
NOVEDADES = "141 historias nuevas, la voz puede leer las palabras de tu propia Biblia y los avisos de versiones llegan al abrir la app."
REPO = "https://github.com/GaelCMora/ARBible/releases/download/v"
LIGERA = "--ligera" in sys.argv  # sin la voz natural: cabe en un mensaje y sirve en celulares mas viejos
PROCESADORES = ["arm64-v8a", "armeabi-v7a"] if LIGERA else ["arm64-v8a"]
VOZ = AQUI / "voces" / "modelos" / "sherpa-onnx-supertonic-3-tts-int8-2026-05-11"


def correr(*c):
    r = subprocess.run([str(x) for x in c], capture_output=True, text=True, errors="replace")
    if r.returncode:
        sys.exit(f"Fallo {Path(str(c[0])).name}:\n{(r.stdout + r.stderr)[-3000:]}")
    return r.stdout


def preparar_libs(t, aapt2):
    """Abre las bibliotecas de Google una sola vez y las deja listas para unir."""
    listo = AND / "_libs"
    if (listo / "ok").exists():
        return listo
    shutil.rmtree(listo, ignore_errors=True)
    for d in ("jar", "res", "lib", "assets"):
        (listo / d).mkdir(parents=True)
    paquetes = []
    for f in sorted(LIBS.iterdir()):
        if f.suffix == ".jar":
            shutil.copy(f, listo / "jar")
            continue
        with zipfile.ZipFile(f) as z:
            nombres = z.namelist()
            if "classes.jar" in nombres:
                (listo / "jar" / (f.stem + ".jar")).write_bytes(z.read("classes.jar"))
            for n in nombres:
                if n.startswith("jni/") and n.endswith(".so") and "-c-api" not in n and "-cxx-api" not in n:
                    p = listo / "lib" / n[4:]
                    p.parent.mkdir(parents=True, exist_ok=True)
                    p.write_bytes(z.read(n))
                if n.startswith("assets/") and not n.endswith("/"):
                    p = listo / n
                    p.parent.mkdir(parents=True, exist_ok=True)
                    p.write_bytes(z.read(n))
            if any(n.startswith("res/") and not n.endswith("/") for n in nombres):
                paquetes.append(re.search(r'package="([^"]+)"', z.read("AndroidManifest.xml").decode("utf-8"))[1])
                crudo = t / "res" / f.stem
                z.extractall(crudo, [n for n in nombres if n.startswith("res/")])
                correr(aapt2, "compile", "--dir", crudo / "res", "-o", listo / "res" / (f.stem + ".zip"))
    (listo / "paquetes.txt").write_text(":".join(dict.fromkeys(paquetes)))
    (listo / "ok").write_text("")
    return listo


def apk(revisar):
    bt = max((SDK / "build-tools").iterdir(), key=lambda p: [int(x) for x in p.name.split(".") if x.isdigit()])
    jar, aapt2, t = SDK / "platforms" / "android-36" / "android.jar", bt / "aapt2.exe", SALIDA / ("_apk-ligera" if LIGERA else "_apk")
    shutil.rmtree(t, ignore_errors=True)
    (t / "clases").mkdir(parents=True)
    libs = preparar_libs(t, aapt2)
    shutil.copytree(libs / "assets", t / "assets")
    shutil.copytree(WEB, t / "assets" / "web", ignore=shutil.ignore_patterns("sw.js", "*.webmanifest", "_*"))
    (t / "assets" / "voz").mkdir()
    for f in [] if LIGERA else [*VOZ.glob("*.onnx"), *VOZ.glob("*.bin"), VOZ / "tts.json", *VOZ.glob("LICENSE*")]:
        shutil.copy(f, t / "assets" / "voz")
    correr(aapt2, "compile", "--dir", AND / "res", "-o", t / "res.zip")
    correr(aapt2, "link", "-I", jar, "--manifest", AND / "AndroidManifest.xml", "-A", t / "assets", "--java", t / "gen", "-o", t / "base.apk", "--auto-add-overlay", "-0", "onnx", "-0", "bin",
           "--extra-packages", (libs / "paquetes.txt").read_text(), "--min-sdk-version", "26", "--target-sdk-version", "36", "--version-code", NUMERO, "--version-name", VERSION,
           *(["--debug-mode"] if revisar else []), *(x for r in sorted((libs / "res").iterdir()) for x in ("-R", r)), "-R", t / "res.zip")
    jars = sorted((libs / "jar").iterdir())
    (t / "java.txt").write_text("\n".join('"' + str(p).replace("\\", "/") + '"' for p in [*(AND / "java").rglob("*.java"), *(t / "gen").rglob("*.java")]), encoding="utf-8")
    correr("javac", "-nowarn", "-encoding", "UTF-8", "--release", "11", "-classpath", os.pathsep.join(map(str, [jar, *jars])), "-d", t / "clases", f"@{t / 'java.txt'}")
    with zipfile.ZipFile(t / "app.jar", "w") as z:
        for p in (t / "clases").rglob("*.class"):
            z.write(p, p.relative_to(t / "clases").as_posix())
    correr("java", "-cp", bt / "lib" / "d8.jar", "com.android.tools.r8.D8", "--release", "--lib", jar, "--min-api", "26", "--output", t, t / "app.jar", *jars)
    with zipfile.ZipFile(t / "base.apk", "a", zipfile.ZIP_DEFLATED) as z:
        for d in sorted(t.glob("classes*.dex")):
            z.write(d, d.name)
        for p in PROCESADORES:
            for so in sorted((libs / "lib" / p).glob("*.so")):
                if LIGERA and re.search("onnx", so.name):
                    continue
                z.write(so, f"lib/{p}/{so.name}")
    nombre = "ar-bible" + ("-ligera" if LIGERA else "") + ("-revisar" if revisar else "") + ".apk"
    correr(bt / "zipalign.exe", "-f", "-p", "4", t / "base.apk", t / "alineado.apk")
    # firma de pruebas de Android Studio; para la tienda hara falta una firma propia
    correr(bt / "apksigner.bat", "sign", "--ks", Path.home() / ".android" / "debug.keystore", "--ks-pass", "pass:android", "--out", SALIDA / nombre, t / "alineado.apk")
    correr(bt / "apksigner.bat", "verify", SALIDA / nombre)
    shutil.rmtree(t)
    (SALIDA / (nombre + ".idsig")).unlink(missing_ok=True)
    print(f"{nombre}: {(SALIDA / nombre).stat().st_size / 1e6:.1f} MB")


def ficha():
    """version.json va en cada publicacion de GitHub junto a los dos APK."""
    d = {"codigo": NUMERO, "version": VERSION, "novedades": NOVEDADES}
    for n, f in (("completa", "ar-bible.apk"), ("ligera", "ar-bible-ligera.apk")):
        b = (SALIDA / f).read_bytes()
        d[n] = {"url": f"{REPO}{VERSION}/{f}", "bytes": len(b), "sha256": hashlib.sha256(b).hexdigest()}
    (SALIDA / "version.json").write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
    print("version.json", VERSION)


SALIDA.mkdir(exist_ok=True)
if "ficha" in sys.argv:
    ficha()
if "apk" in sys.argv:
    apk("--revisar" in sys.argv)
