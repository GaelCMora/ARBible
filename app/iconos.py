"""Dibuja el icono (una Biblia abierta de la que se levanta un paisaje de papel) en todos los tamaños que piden iPhone, la PWA y Android."""
import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

AQUI = Path(__file__).resolve().parent
FONDO = (23, 80, 76)


def puntos(d):
    n, i, c, p, out = re.findall(r"[MLCQZ]|-?\d*\.?\d+", d), 0, "M", (0, 0), []
    while i < len(n):
        if n[i] in "MLCQZ":
            c = n[i]; i += 1
            continue
        k = {"M": 2, "L": 2, "Q": 4, "C": 6}[c]
        v = [float(x) for x in n[i:i + k]]; i += k
        q = [p] + list(zip(v[::2], v[1::2]))
        pasos = 1 if k == 2 else 24
        for s in range(1, pasos + 1):
            pts, t = q, s / pasos
            while len(pts) > 1:
                pts = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(pts, pts[1:])]
            out.append(pts[0] if k > 2 else q[1])
        p = q[-1]
    return out


import math

RAYOS = [(f"M{100 + 40 * math.cos(q - .075):.2f} {74 + 40 * math.sin(q - .075):.2f} L{100 + R * math.cos(q - .06):.2f} {74 + R * math.sin(q - .06):.2f} L{100 + R * math.cos(q + .06):.2f} {74 + R * math.sin(q + .06):.2f} L{100 + 40 * math.cos(q + .075):.2f} {74 + 40 * math.sin(q + .075):.2f} Z", c)
         for k in range(13) for q in [math.pi * (1 + k / 12)] for R, c in [((62, "#ffe2a0") if k % 2 else (72, "#ffcf4d"))]]
CAPAS = [*RAYOS, ("M66 74 C66 28 134 28 134 74 C134 120 66 120 66 74 Z", "#ffd58a"), ("M71 74 C71 35 129 35 129 74 C129 113 71 113 71 74 Z", "#f7ad3a"),
         ("M30 122 L30 100 C44 78 60 74 74 90 C84 101 92 106 100 107 C110 106 118 98 128 86 C142 70 158 78 170 98 L170 122 Z", "#9fbcb0"),
         ("M28 128 L28 104 C40 90 56 92 70 104 C82 114 92 120 100 121 L100 128 Z", "#c9713f"), ("M172 128 L172 102 C160 88 146 92 132 103 C120 113 110 120 100 121 L100 128 Z", "#7d8c47"),
         ("M14 158 L14 124 L186 124 L186 158 C160 151 124 152 100 162 C76 152 40 151 14 158 Z", "#4a2420"),
         ("M20 150 L28 120 C54 112 84 114 100 124 L100 156 C78 146 46 145 20 150 Z", "#f6eedc"), ("M180 150 L172 120 C146 112 116 114 100 124 L100 156 C122 146 154 145 180 150 Z", "#efe3c8"),
         *[(f"M{38 - k * 1.6:.1f} {126 + k * 7} C{56 - k} {122.500 + k * 7} {76} {123.500 + k * 7} {92} {128.500 + k * 7} L{92} {130.500 + k * 7} C{76} {125.500 + k * 7} {56 - k} {124.500 + k * 7} {38 - k * 1.6:.1f} {128 + k * 7} Z", "#b9a37c") for k in range(3)],
         *[(f"M{162 + k * 1.6:.1f} {126 + k * 7} C{144 + k} {122.500 + k * 7} {124} {123.500 + k * 7} {108} {128.500 + k * 7} L{108} {130.500 + k * 7} C{124} {125.500 + k * 7} {144 + k} {124.500 + k * 7} {162 + k * 1.6:.1f} {128 + k * 7} Z", "#b9a37c") for k in range(3)],
         ("M97 121 C94 132 104 140 98 157 L103 157 C108 142 99 132 103 121 Z", "#4f9aa8")]


def dibujar(lado, escala, fondo=True, cx=100, cy=86):
    """escala = que parte del lado ocupa la figura (172 unidades de ancho)."""
    S = lado * 2
    im = Image.new("RGBA", (S, S), FONDO + (255,) if fondo else (0, 0, 0, 0))
    k = S * escala / 172
    for d, color in CAPAS:
        poli = [((x - cx) * k + S / 2, (y - cy) * k + S / 2) for x, y in puntos(d)]
        if color != "#b9a37c":
            m = Image.new("L", (S, S)); ImageDraw.Draw(m).polygon([(x + S * .004, y + S * .009) for x, y in poli], fill=100)
            capa = Image.new("RGBA", (S, S), (10, 20, 20, 0)); capa.putalpha(m.filter(ImageFilter.GaussianBlur(S * .007))); im = Image.alpha_composite(im, capa)
        ImageDraw.Draw(im).polygon(poli, fill=color)
    return im.resize((lado, lado), Image.LANCZOS)


web, res = AQUI / "web" / "iconos", AQUI / "android" / "res" / "drawable-nodpi"
dibujar(192, .9).convert("RGB").save(web / "icono-192.png")
dibujar(512, .9).convert("RGB").save(web / "icono-512.png")
dibujar(512, .68).convert("RGB").save(web / "icono-mascara-512.png")
dibujar(180, .9).convert("RGB").save(web / "icono-apple-180.png")
frente = dibujar(432, .48, fondo=False)
frente.save(res / "icono_frente.png")
if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        hoja = Image.new("RGB", (1400, 460), (230, 230, 230)); x = 20
        for f in ("icono-512", "icono-mascara-512"):
            hoja.paste(Image.open(web / f"{f}.png").resize((420, 420)), (x, 20)); x += 440
        circ = Image.new("RGBA", (432, 432), FONDO + (255,)); circ = Image.alpha_composite(circ, frente).crop((72, 72, 360, 360)).resize((420, 420))
        mm = Image.new("L", (420, 420)); ImageDraw.Draw(mm).ellipse([0, 0, 420, 420], fill=255); hoja.paste(circ.convert("RGB"), (x, 20), mm)
        hoja.save(sys.argv[1])
