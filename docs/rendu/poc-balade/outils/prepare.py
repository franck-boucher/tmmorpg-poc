#!/usr/bin/env python3
"""Prépare les matières et les découpes du décor à partir des planches IA (assets/src).
- planche de 9 matières -> 9 textures raccordables de 512 px + leur relief (normal map)
- planche de feuillages -> atlas de 4 cartes détourées
- planche de fenêtres et portes -> atlas couleur + atlas de lumière (ce qui brille la nuit)
Aucune retouche à la main. Usage : python outils/prepare.py   (Pillow + numpy)"""
import os, sys, time, json
import numpy as np
from PIL import Image, ImageFilter

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, '..', 'assets', 'src')
TEX = os.path.join(ICI, '..', 'assets', 'tex')
os.makedirs(TEX, exist_ok=True)
t0 = time.time()

def flou(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255

def raccorde(a, bande=0.14):
    """Rend une image raccordable : près des bords, on fond vers la même image décalée d'une demi-tuile."""
    h, w = a.shape[:2]
    r = np.roll(np.roll(a, h // 2, 0), w // 2, 1)
    y = np.minimum(np.arange(h), h - 1 - np.arange(h)) / (h * bande)
    x = np.minimum(np.arange(w), w - 1 - np.arange(w)) / (w * bande)
    k = np.clip(np.minimum(y[:, None], x[None, :]), 0, 1); k = k * k * (3 - 2 * k)
    return a * k[..., None] + r * (1 - k[..., None])

def aplanit(a, force=0.7):
    """Retire les grandes taches claires ou sombres : c'est elles qui trahissent la répétition."""
    l = a.mean(-1); big = np.asarray(Image.fromarray((l * 255).astype(np.uint8)).resize((16, 16), Image.BOX).resize(l.shape[::-1], Image.BICUBIC)).astype(np.float32) / 255
    return np.clip(a * (1 + force * (l.mean() / np.maximum(big, 0.03) - 1))[..., None], 0, 1)

def relief(a, force=2.2):
    l = a.mean(-1); l = np.asarray(Image.fromarray((l * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32) / 255
    gx = (np.roll(l, -1, 1) - np.roll(l, 1, 1)) * force * 4; gy = (np.roll(l, -1, 0) - np.roll(l, 1, 0)) * force * 4
    n = np.stack([-gx, gy, np.ones_like(l)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5

def sauve(a, nom, q=90):
    Image.fromarray((np.clip(a, 0, 1) * 255).round().astype(np.uint8)).save(os.path.join(TEX, nom), quality=q)

def detoure_magenta(img):
    a = np.asarray(img.convert('RGB')).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = np.minimum(r, b) - g
    alpha = np.clip(1 - (d - 0.12) / 0.25, 0, 1)
    m = np.minimum(r, b); ex = np.clip(m - g, 0, 1) * (alpha < 1)      # retire le liseré rose
    a = np.stack([r - ex * (r >= b), g, b - ex * (b >= r)], -1)
    a = np.stack([np.minimum(a[..., 0], np.maximum(g, a[..., 2]) + 0.25), g, np.minimum(a[..., 2], np.maximum(g, a[..., 0]) + 0.05)], -1)
    return np.clip(a, 0, 1), alpha

# ---------- 1. matières ----------
noms = ['dalle', 'moellon', 'enduit', 'brique', 'poutre', 'planche', 'pierre_lisse', 'ardoise_mousse', 'bronze']
g = Image.open(os.path.join(SRC, 'g1-textures.png')).convert('RGB'); W = g.width; c = W / 3; m = int(c * 0.035)
for i, nom in enumerate(noms):
    x0, y0 = int((i % 3) * c) + m, int((i // 3) * c) + m
    t = g.crop((x0, y0, int(x0 + c - 2 * m), int(y0 + c - 2 * m))).resize((512, 512), Image.LANCZOS)
    a = np.asarray(t).astype(np.float32) / 255
    a = raccorde(aplanit(a, 0.75 if nom not in ('bronze', 'enduit') else 0.4))
    sauve(a, f'{nom}.jpg'); sauve(relief(a, 1.4 if nom in ('enduit', 'pierre_lisse', 'bronze') else 2.4), f'{nom}_n.jpg', 92)
print('matières :', len(noms), round(time.time() - t0, 1), 's')

# ---------- 2. feuillages ----------
g = Image.open(os.path.join(SRC, 'g3-feuillage.png')); rgb, al = detoure_magenta(g); H = g.height // 2; C = 320
atlas = np.zeros((C, C * 4, 4), np.float32)
for k, (cx, cy) in enumerate([(0, 0), (1, 0), (0, 1), (1, 1)]):
    a = al[cy * H:(cy + 1) * H, cx * H:(cx + 1) * H]; ys, xs = np.where(a > 0.5)
    x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; s = max(x1 - x0, y1 - y0); mx, my = (x0 + x1) // 2, (y0 + y1) // 2
    bx0, by0 = max(0, mx - s // 2), max(0, my - s // 2)
    im = np.dstack([rgb[cy * H:(cy + 1) * H, cx * H:(cx + 1) * H], a])[by0:by0 + s, bx0:bx0 + s]
    pm = im.copy(); pm[..., :3] *= pm[..., 3:]                       # réduction en alpha prémultiplié : pas de frange
    pm = np.asarray(Image.fromarray((pm * 255).astype(np.uint8)).resize((C - 8, C - 8), Image.LANCZOS)).astype(np.float32) / 255
    pm[..., :3] /= np.maximum(pm[..., 3:], 1e-3)
    atlas[4:C - 4, k * C + 4:(k + 1) * C - 4] = pm
# couleur débordée sous l'alpha (évite un bord sombre au filtrage)
rgbA = atlas[..., :3].copy(); aA = atlas[..., 3]
for _ in range(6):
    b = flou(rgbA * (aA > 0.05)[..., None], 2); wgt = flou((aA > 0.05).astype(np.float32), 2)
    rgbA = np.where((aA > 0.05)[..., None], rgbA, b / np.maximum(wgt[..., None], 1e-3))
atlas[..., :3] = rgbA
Image.fromarray((np.clip(atlas, 0, 1) * 255).round().astype(np.uint8)).save(os.path.join(TEX, 'feuilles.png'))
print('feuillages : 4 cartes')

# ---------- 3. fenêtres et portes ----------
p = os.path.join(SRC, 'g8-fenetres.png')
if os.path.exists(p):
    g = Image.open(p); rgb, al = detoure_magenta(g); h, w = al.shape
    petit = np.asarray(Image.fromarray(al).resize((w // 8, h // 8), Image.BOX)) > 0.5
    # boîtes des 8 pièces : projections par rangée puis par colonne
    def plages(v, mini):
        out = []; d = None
        for i, x in enumerate(list(v) + [False]):
            if x and d is None: d = i
            if not x and d is not None:
                if i - d >= mini: out.append((d, i))
                d = None
        return out
    pieces = []
    for (ya, yb) in plages(petit.mean(1) > 0.04, 12):
        for (xa, xb) in plages(petit[ya:yb].mean(0) > 0.08, 8):
            sub = petit[ya:yb, xa:xb]; ys = np.where(sub.mean(1) > 0.3)[0]
            pieces.append((xa * 8, (ya + ys.min()) * 8, xb * 8, (ya + ys.max() + 1) * 8))
    print('pièces trouvées :', len(pieces), pieces)
    def coupe(b, tw, th, rogne=0.045):
        x0, y0, x1, y1 = b; dx, dy = int((x1 - x0) * rogne), int((y1 - y0) * rogne)
        im = Image.fromarray((rgb[y0 + dy:y1 - dy, x0 + dx:x1 - dx] * 255).astype(np.uint8)).resize((tw, th), Image.LANCZOS)
        return np.asarray(im).astype(np.float32) / 255
    fen = [coupe(b, 128, 192) for b in pieces[:6]]; por = [coupe(b, 128, 256) for b in pieces[6:8]]
    A = np.concatenate(fen, 1); E = np.zeros_like(A)
    for i in range(4):                                               # les 4 premières sont allumées
        f = fen[i]; chaud = np.clip((f[..., 0] - f[..., 2]) * 2.2 - 0.25, 0, 1) * np.clip(f.max(-1) * 1.6 - 0.35, 0, 1)
        E[:, i * 128:(i + 1) * 128] = f * chaud[..., None]
    for i in (4, 5): E[:, i * 128:(i + 1) * 128] = fen[i] * 0.03
    sauve(A, 'fenetres.jpg', 92); sauve(E, 'fenetres_e.jpg', 92); sauve(np.concatenate(por, 1), 'portes.jpg', 92)
    print('fenêtres : 6, portes : 2')
print('total', round(time.time() - t0, 1), 's')
