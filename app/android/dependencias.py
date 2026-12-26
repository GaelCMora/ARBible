"""Resuelve las bibliotecas de Google que usa la app (lector de texto ML Kit), sin Gradle.
  python dependencias.py lista     -> que hace falta y cuanto pesa
  python dependencias.py bajar     -> las guarda en android/libs
"""
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

LIBS = Path(__file__).resolve().parent / "libs"
REPOS = ["https://dl.google.com/dl/android/maven2/", "https://repo1.maven.org/maven2/"]
RAIZ = ("com.google.mlkit", "text-recognition", "16.0.1")


def pedir(ruta, metodo="GET"):
    for r in REPOS:
        try:
            return urllib.request.urlopen(urllib.request.Request(r + ruta, method=metodo, headers={"User-Agent": "curl/8"}), timeout=25), r
        except Exception:
            pass
    return None, None


def num(v):
    return [int(x) if x.isdigit() else -1 for x in re.split(r"[.-]", v)]


def pom(g, a, v):
    r, _ = pedir(f"{g.replace('.', '/')}/{a}/{v}/{a}-{v}.pom")
    x = ET.fromstring(re.sub(rb'xmlns="[^"]+"', b"", r.read(), count=1))
    deps = []
    for d in x.findall("dependencies/dependency"):
        t = {c.tag: (c.text or "").strip() for c in d}
        if t.get("scope", "compile") in ("compile", "runtime") and t.get("optional") != "true" and "$" not in t.get("version", "$"):
            deps.append((t["groupId"], t["artifactId"], t["version"].strip("[]")))
    return (x.findtext("packaging") or "jar"), deps


def resolver():
    vistos, elegido, cola = {}, {}, [RAIZ]
    with ThreadPoolExecutor(16) as ex:
        while cola:
            nuevos = [c for c in dict.fromkeys(cola) if c not in vistos]
            cola = []
            for c, (tipo, deps) in zip(nuevos, ex.map(lambda c: pom(*c), nuevos)):
                vistos[c] = (tipo, deps)
                k = c[:2]
                if k not in elegido or num(c[2]) > num(elegido[k]):
                    elegido[k] = c[2]
                cola += deps
        # volver a recorrer solo con las versiones elegidas
        final, cola = {}, [RAIZ[:2]]
        while cola:
            k = cola.pop()
            if k in final:
                continue
            c = (*k, elegido[k])
            if c not in vistos:
                vistos[c] = pom(*c)
            final[k] = c
            cola += [d[:2] for d in vistos[c][1] if d[:2] in elegido]

        def tam(c):
            g, a, v = c
            for ext in ("aar", "jar"):
                ruta = f"{g.replace('.', '/')}/{a}/{v}/{a}-{v}.{ext}"
                r, repo = pedir(ruta, "HEAD")
                if r:
                    return ruta, repo, int(r.headers["Content-Length"])
            return None, None, 0
        return [(c, *t) for c, t in zip(final.values(), ex.map(tam, final.values()))]


if __name__ == "__main__":
    todo = [t for t in resolver() if t[1]]
    if sys.argv[1:] == ["bajar"]:
        LIBS.mkdir(exist_ok=True)

        def bajar(t):
            r, _ = pedir(t[1])
            (LIBS / f"{t[0][0]}__{t[1].rsplit('/', 1)[1]}").write_bytes(r.read())
        with ThreadPoolExecutor(8) as ex:
            list(ex.map(bajar, todo))
    for c, ruta, repo, n in sorted(todo, key=lambda t: -t[3])[:8]:
        print(f"{n / 1e6:7.2f} MB  {':'.join(c)}")
    print(f"{len(todo)} archivos, {sum(t[3] for t in todo) / 1e6:.1f} MB, de {sorted({t[2] for t in todo})}")
