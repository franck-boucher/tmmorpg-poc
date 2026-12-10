"""Nettoyage des images generees par IA -> assets de jeu.
Usage : python nettoie.py <dossier brut> <dossier propre> <image cible>
Etapes : detourage du fond magenta, decoupe en objets, palette commune, grille de pixels des sprites,
textures raccordables, normal map et masque de lumiere derives. Rien n'est retouche a la main."""
import sys, json, os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
from scipy.spatial import cKDTree

BRUT, PROPRE, CIBLE = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(PROPRE, exist_ok=True)
META = {}

def load(name):
    return np.asarray(Image.open(os.path.join(BRUT, name)).convert('RGB')).astype(np.float32)

def lum(a):
    return a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114

# ---------- palette commune, tiree de l'image cible ----------
def build_palette(sprite_imgs):
    t = Image.open(CIBLE).convert('RGB').resize((688, 384), Image.LANCZOS)
    pt = np.asarray(t.quantize(40, method=Image.MEDIANCUT).convert('RGB')).reshape(-1, 3)
    cols = {tuple(c) for c in pt}
    px = np.concatenate([s.reshape(-1, 3) for s in sprite_imgs])
    px = px[(np.minimum(px[:, 0], px[:, 2]) - px[:, 1]) < 110]          # sans le fond magenta
    im = Image.fromarray(px[:: max(1, len(px) // 400000)].astype(np.uint8).reshape(-1, 1, 3))
    ps = np.asarray(im.quantize(72, method=Image.MEDIANCUT).convert('RGB')).reshape(-1, 3)
    cols |= {tuple(c) for c in ps}
    pal = np.array(sorted(cols, key=lambda c: (c[0] * .3 + c[1] * .59 + c[2] * .11)), dtype=np.float32)
    sw = np.repeat(np.repeat(pal.reshape(1, -1, 3), 16, 0), 16, 1).astype(np.uint8)
    Image.fromarray(sw).save(os.path.join(PROPRE, 'palette.png'))
    META['palette'] = ['#%02x%02x%02x' % tuple(int(v) for v in c) for c in pal]
    return pal

def snap(rgb, pal, k=1.0):
    tree = cKDTree(pal)
    _, idx = tree.query(rgb.reshape(-1, 3), workers=-1)
    near = pal[idx].reshape(rgb.shape)
    return rgb * (1 - k) + near * k

# ---------- detourage ----------
def key_alpha(a):
    m = np.minimum(a[..., 0], a[..., 2]) - a[..., 1]
    return np.clip((165 - m) / 60.0, 0, 1)

def despill(a, alpha):
    near = ndi.binary_dilation(alpha < 0.99, iterations=4)
    ex = np.clip(np.minimum(a[..., 0], a[..., 2]) - a[..., 1] - 12, 0, None) * near
    out = a.copy(); out[..., 0] -= ex * 0.9; out[..., 2] -= ex * 0.9
    return out

def components(alpha, min_frac=0.004, scale=8, grow=3):
    small = alpha[::scale, ::scale] > 0.5
    small = ndi.binary_dilation(small, iterations=grow)
    lab, n = ndi.label(small)
    out = []
    for i, sl in enumerate(ndi.find_objects(lab)):
        area = (lab[sl] == i + 1).sum()
        if area < min_frac * small.size: continue
        y0, y1, x0, x1 = sl[0].start * scale, sl[0].stop * scale, sl[1].start * scale, sl[1].stop * scale
        out.append((x0, y0, x1, y1, lab, i + 1, scale))
    return out

def normal_map(height, strength):
    gx = ndi.sobel(height, axis=1) * strength; gy = ndi.sobel(height, axis=0) * strength
    n = np.stack([-gx, gy, np.ones_like(gx)], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return ((n * 0.5 + 0.5) * 255).astype(np.uint8)

def emissive_mask(a):
    l = lum(a)
    warm = (a[..., 0] > 165) & ((a[..., 0] - a[..., 2]) > 0.6 * a[..., 0]) & (a[..., 1] > 0.45 * a[..., 0]) & (l > 105)
    return ndi.gaussian_filter(warm.astype(np.float32), 1.5)

def save_cutout(name, a, alpha, height_px, pal, emis=True, bevel=6.0):
    """objet detoure : couleur+alpha, normal map (relief = luminance + biseau du contour), masque de lumiere"""
    H, W = alpha.shape
    s = height_px / H
    size = (max(1, round(W * s)), height_px)
    alpha = ndi.binary_erosion(alpha > 0.5, iterations=2).astype(np.float32) * alpha
    rgb = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize(size, Image.LANCZOS)
    al = Image.fromarray((alpha * 255).astype(np.uint8)).resize(size, Image.LANCZOS)
    c = np.asarray(rgb).astype(np.float32); A = np.asarray(al).astype(np.float32) / 255
    e = emissive_mask(c) * (A > 0.5) if emis else np.zeros_like(A)
    c = snap(c, pal, 0.3)                                              # tirage doux vers la palette commune
    Image.fromarray(np.dstack([np.clip(c, 0, 255), A * 255]).astype(np.uint8)).save(os.path.join(PROPRE, name + '.png'))
    h = ndi.gaussian_filter(lum(c) / 255, 1.2) * 2.2
    h += np.clip(ndi.distance_transform_edt(A > 0.5) / bevel, 0, 1) * 1.5
    Image.fromarray(normal_map(h, 1.6)).save(os.path.join(PROPRE, name + '_n.jpg'), quality=88)
    if emis and e.max() > 0.3:
        Image.fromarray((np.clip(e, 0, 1) * 255).astype(np.uint8)).save(os.path.join(PROPRE, name + '_e.jpg'), quality=85)
    META[name] = {'w': size[0], 'h': size[1], 'emissive': bool(emis and e.max() > 0.3)}

def cut_sheet(file, names_at, pal, heights, emis_names=()):
    a = load(file); alpha = key_alpha(a); a = despill(a, alpha)
    H, W = alpha.shape
    for (x0, y0, x1, y1, lab, i, sc) in components(alpha):
        cx, cy = (x0 + x1) / 2 / W, (y0 + y1) / 2 / H
        name = min(names_at, key=lambda n: (names_at[n][0] - cx) ** 2 + (names_at[n][1] - cy) ** 2)
        mask = np.kron(lab[y0 // sc:y1 // sc, x0 // sc:x1 // sc] == i, np.ones((sc, sc)))[: y1 - y0, : x1 - x0]
        al = alpha[y0:y1, x0:x1] * mask[: alpha[y0:y1, x0:x1].shape[0], : alpha[y0:y1, x0:x1].shape[1]]
        ys, xs = np.where(al > 0.5)
        sl = (slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1))
        save_cutout(name, a[y0:y1, x0:x1][sl], al[sl], heights[name], pal, emis=(name in emis_names) or not emis_names)
        print(' ', file, '->', name, META[name])

# ---------- textures raccordables ----------
def tileable(a, b):
    H, W = a.shape[:2]
    w = np.linspace(0, 1, b)[None, :, None]
    o = a[:, : W - b].copy(); o[:, :b] = a[:, W - b:] * (1 - w) + a[:, :b] * w
    a = o; H, W = a.shape[:2]
    w = np.linspace(0, 1, b)[:, None, None]
    o = a[: H - b].copy(); o[:b] = a[H - b:] * (1 - w) + a[:b] * w
    return o

def textures(pal):
    a = load('g1-textures.png'); S = a.shape[0] // 2; m = 28
    for name, (qx, qy), nstr in [('pave', (0, 0), 3.0), ('pierre', (1, 0), 2.2), ('ardoise', (0, 1), 2.5), ('terre', (1, 1), 2.0)]:
        q = a[qy * S + m:(qy + 1) * S - m, qx * S + m:(qx + 1) * S - m]
        q = q - ndi.gaussian_filter(q, (90, 90, 0)) + q.mean((0, 1))        # aplanit l'eclairage peint
        q = tileable(q, 120)
        im = Image.fromarray(np.clip(q, 0, 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS)
        c = snap(np.asarray(im).astype(np.float32), pal, 0.3)
        Image.fromarray(np.clip(c, 0, 255).astype(np.uint8)).save(os.path.join(PROPRE, 'tex_' + name + '.jpg'), quality=90)
        h = ndi.gaussian_filter(lum(c) / 255, 0.8)
        hn = np.concatenate([h, h, h], 1); hn = np.concatenate([hn, hn, hn], 0)       # sobel sans couture
        n = normal_map(hn, nstr)[512:1024, 512:1024]
        Image.fromarray(n).save(os.path.join(PROPRE, 'tex_' + name + '_n.jpg'), quality=90)
        print('  texture', name)

# ---------- sprites : retrouver la grille de pixels ----------
def find_period(sig, lo=6.0, hi=14.0):
    best = (0, 0, 0); n = len(sig); res = []
    for p in np.arange(lo, hi, 0.02):
        bs = 0; bph = 0
        for ph in np.arange(0, p, 0.5):
            idx = np.round(ph + np.arange(int((n - ph) / p)) * p).astype(int)
            s = sig[idx].mean()
            if s > bs: bs, bph = s, ph
        res.append((bs, p, bph))
    top = max(r[0] for r in res)
    return next((p, ph) for (s, p, ph) in res if s > 0.93 * top)      # la plus petite periode qui explique les contours

def pixel_grid(a, alpha):
    g = lum(a)
    sx = np.abs(np.diff(g, axis=1)).sum(0); sy = np.abs(np.diff(g, axis=0)).sum(1)
    (px, phx), (py, phy) = find_period(sx), find_period(sy)
    p = (px + py) / 2
    xs = np.arange(phx + 1, a.shape[1] - p * 0.5, px); ys = np.arange(phy + 1, a.shape[0] - p * 0.5, py)
    if xs[0] > px * 0.5: xs = np.insert(xs, 0, xs[0] - px)
    if ys[0] > py * 0.5: ys = np.insert(ys, 0, ys[0] - py)
    out = np.zeros((len(ys), len(xs), 4), np.float32)
    for j, y in enumerate(ys):
        for i, x in enumerate(xs):
            y0, y1 = int(max(0, y + py * 0.25)), int(min(a.shape[0], y + py * 0.75) + 1)
            x0, x1 = int(max(0, x + px * 0.25)), int(min(a.shape[1], x + px * 0.75) + 1)
            cell = a[y0:y1, x0:x1].reshape(-1, 3)
            if len(cell) == 0: continue
            out[j, i, :3] = np.median(cell, 0); out[j, i, 3] = np.median(alpha[y0:y1, x0:x1])
    return out, px, py

def sprites(file, names, pal, flip=False, drop_line=False, glow={}):
    a = load(file); alpha = key_alpha(a)
    if drop_line:                                                       # trait de sol dessine par le modele
        rows = (alpha > 0.5).mean(1) > 0.6
        alpha[rows] = 0
    comps = sorted(components(alpha, 0.01, 4, 1), key=lambda c: c[0])
    for name, (x0, y0, x1, y1, lab, i, sc) in zip(names, comps):
        mask = np.kron(lab[y0 // sc:y1 // sc, x0 // sc:x1 // sc] == i, np.ones((sc, sc)))
        al = alpha[y0:y1, x0:x1]; al = al * mask[: al.shape[0], : al.shape[1]]
        px_img, px, py = pixel_grid(a[y0:y1, x0:x1], al)
        A = px_img[..., 3] > 0.5
        lab2, n = ndi.label(A)                                          # garde le plus gros morceau + ses proches
        if n > 1:
            sizes = ndi.sum(A, lab2, range(1, n + 1)); A = np.isin(lab2, [k + 1 for k, s in enumerate(sizes) if s > 12])
        ys, xs = np.where(A); sl = (slice(ys.min(), ys.max() + 1), slice(xs.min(), xs.max() + 1))
        raw = px_img[..., :3][sl]; A = A[sl]
        l = lum(raw); g = glow.get(name)
        e = np.zeros_like(l)
        if g == 'froid': e = ((raw[..., 1] > raw[..., 0] + 30) & (raw[..., 2] > raw[..., 0] + 28) & (l > 125) & A).astype(np.float32)
        if g == 'chaud': e = ((raw[..., 0] > 190) & (raw[..., 0] - raw[..., 2] > 60) & (l > 140) & A).astype(np.float32)
        c = snap(raw, pal, 1.0)              # palette verrouillee : chaque pixel est une couleur de la palette
        l = lum(c)
        rgba = np.dstack([c, A * 255]).astype(np.uint8)
        Image.fromarray(rgba).save(os.path.join(PROPRE, 'sp_' + name + '.png'))
        h = l / 255 * 0.8 + np.clip(ndi.distance_transform_edt(A) / 5.0, 0, 1) * 2.0
        up = lambda im, r=Image.NEAREST: im.resize((im.width * 4, im.height * 4), r)
        hn = np.asarray(up(Image.fromarray((np.clip(h / 2.8, 0, 1) * 255).astype(np.uint8)), Image.BILINEAR)).astype(np.float32) / 255 * 2.8
        Image.fromarray(normal_map(ndi.gaussian_filter(hn, 2.0), 1.2)).save(os.path.join(PROPRE, 'sp_' + name + '_n.png'))
        Image.fromarray((e * 255).astype(np.uint8)).save(os.path.join(PROPRE, 'sp_' + name + '_e.png'))
        up(Image.fromarray(rgba)).save(os.path.join(PROPRE, 'apercu_sp_' + name + '.png'))
        META['sp_' + name] = {'w': int(A.shape[1]), 'h': int(A.shape[0]), 'pixel_source': [round(float(px), 2), round(float(py), 2)], 'emissive': bool(e.max() > 0)}
        print('  sprite', name, META['sp_' + name])

if __name__ == '__main__':
    pal = build_palette([load('g7-heros-v2.png')[::4, ::4], load('g5-ennemis.png')[::4, ::4]])
    print('palette', len(pal), 'couleurs')
    sprites('g7-heros-v2.png', ['gardien', 'archere', 'mage', 'soigneuse'], pal, glow={'soigneuse': 'chaud'})
    sprites('g5-ennemis.png', ['oublie1', 'oublie2', 'chevalier'], pal, drop_line=True, glow={'chevalier': 'froid'})
    textures(pal)
    cut_sheet('g2-facades.png', {'maison_colombages': (.19, .5), 'maison_pierre': (.49, .5), 'taverne': (.82, .6)}, pal,
              {'maison_colombages': 1100, 'maison_pierre': 1100, 'taverne': 860})
    cut_sheet('g9-facades-2.png', {'chapelle': (.17, .5), 'maison_bleue': (.46, .5), 'chai': (.78, .6)}, pal,
              {'chapelle': 1100, 'maison_bleue': 1100, 'chai': 860})
    P = {'reverbere': (.12, .5), 'tonneau': (.33, .22), 'caisses': (.54, .24), 'vigne': (.82, .22), 'arbre': (.28, .7),
         'balustrade': (.57, .57), 'vigne_vierge': (.85, .55), 'balustrade2': (.52, .84), 'charrette': (.82, .83)}
    cut_sheet('g8-objets-v2.png', P, pal, {'reverbere': 900, 'tonneau': 300, 'caisses': 320, 'vigne': 360, 'arbre': 640,
              'balustrade': 256, 'vigne_vierge': 380, 'balustrade2': 256, 'charrette': 330}, emis_names=('reverbere',))
    Image.open(os.path.join(BRUT, 'g6-fond.png')).convert('RGB').resize((2048, 869), Image.LANCZOS).save(os.path.join(PROPRE, 'fond.jpg'), quality=88)
    json.dump(META, open(os.path.join(PROPRE, 'meta.json'), 'w'), indent=1)
