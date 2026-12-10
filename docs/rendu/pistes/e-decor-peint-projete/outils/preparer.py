# Prépare les assets du jeu à partir des images IA brutes.
# usage : python preparer.py   (depuis le dossier de la piste ; demande pillow + numpy)
#  1. décor : JPEG léger (pour chaque morceau)
#  2. profondeur : fusion de la profondeur IA (bords fins) et de celle du gabarit (échelle exacte)
#  3. sprites : retour à la vraie grille de pixels, détourage, atlas
import json
import numpy as np
from PIL import Image

A = 'assets/'
PW, PH = 1376, 768  # taille de la carte de profondeur

# ---------- 1 et 2. décor et profondeur, pour chaque morceau ----------
def flou(arr, s):
    r = int(s * 3) + 1; k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * s * s)); k /= k.sum()
    a = np.pad(arr.astype(np.float64), ((0, 0), (r, r)), mode='edge')
    a = np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), 1, a)
    a = np.pad(a, ((r, r), (0, 0)), mode='edge')
    return np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), 0, a)

def morceau(n):
    Image.open(A + 'decor' + n + '-ia-brut.png').convert('RGB').save(A + 'decor' + n + '.jpg', quality=90)
    ai = np.asarray(Image.open(A + 'profondeur' + n + '-ia-brute.png').convert('L').resize((PW, PH), Image.BILINEAR)).astype(np.float64) / 255
    gb = np.asarray(Image.open(A + 'gabarit' + n + '-profondeur.png')).astype(np.float64)
    zb_full = (gb[..., 0] * 256 + gb[..., 1]) / 65535 * 80 + 10       # profondeur vue, en unités du monde
    zb = np.asarray(Image.fromarray(zb_full.astype(np.float32), 'F').resize((PW, PH), Image.NEAREST)).astype(np.float64)
    valide = zb < 89
    # la profondeur IA est une "disparité" relative : on cherche 1/z = p*a + q
    M = np.stack([ai[valide], np.ones(valide.sum())], 1); y = 1 / zb[valide]
    for _ in range(4):
        p = np.linalg.lstsq(M, y, rcond=None)[0]
        r = np.abs(M @ p - y); g = r < np.percentile(r, 80); M, y = M[g], y[g]
    zc = 1 / np.clip(p[0] * ai + p[1], 1 / 200, None)
    err0 = np.abs(zc - zb)[valide]
    # correction basse fréquence : là où les deux cartes sont d'accord, on recale sur le gabarit
    d = zb - zc
    m = (valide & (np.abs(d) < 0.9)).astype(np.float64)
    corr = flou(d * m, 10) / np.maximum(flou(m, 10), 1e-3)
    poids = np.clip(flou(m, 10) / 0.3, 0, 1)
    z = zc + corr * poids
    # le lointain (ciel, toits dans la brume) est repoussé
    t = np.clip(ai / 0.07, 0, 1); t = t * t * (3 - 2 * t)
    z = z + (1 - t) * 26
    z = flou(z, 0.8).astype(np.float64)
    err1 = np.abs(z - zb)[valide & (np.abs(d) < 0.9)]
    print('profondeur' + n + ' : ajustement', p, '| erreur médiane avant', round(float(np.median(err0)), 3), 'après', round(float(np.median(err1)), 3), 'unités')
    q = np.clip((z - 10) / 80, 0, 1) * 65535
    out = np.zeros((PH, PW, 3), np.uint8)
    out[..., 0] = (q // 256).astype(np.uint8); out[..., 1] = (q % 256).astype(np.uint8)
    Image.fromarray(out).save(A + 'profondeur' + n + '.png')
    Image.fromarray((255 * (1 - np.clip((z - 24) / 40, 0, 1))).astype(np.uint8)).save(A + 'profondeur' + n + '-apercu.png')

morceau('')
morceau('2')  # le morceau voisin (test de raccord)

# ---------- 3. sprites ----------
def grille(e, lo=10.5, hi=12.3):
    best = (0, 0, 0)
    n = len(e)
    for pas in np.arange(lo, hi, 0.004):
        for ph in np.arange(0, pas, 0.5):
            idx = np.round(ph + np.arange(0, (n - ph - 1) / pas) * pas).astype(int)
            idx = idx[idx < n]
            s = e[idx].mean()
            if s > best[0]: best = (s, pas, ph)
    return best[1], best[2]

def vers_grille(nom):
    a = np.asarray(Image.open(A + nom).convert('RGB')).astype(np.int32)
    H, W, _ = a.shape
    ex = np.abs(np.diff(a, axis=1)).sum(2).sum(0).astype(np.float64)
    ey = np.abs(np.diff(a, axis=0)).sum(2).sum(1).astype(np.float64)
    px, fx = grille(ex); py, fy = grille(ey)
    nx = int((W - fx) / px); ny = int((H - fy) / py)
    art = np.zeros((ny, nx, 3), np.uint8)
    for j in range(ny):
        cy = int(fy + 1 + (j + 0.5) * py)
        for i in range(nx):
            cx = int(fx + 1 + (i + 0.5) * px)
            bloc = a[max(cy - 2, 0):cy + 3, max(cx - 2, 0):cx + 3].reshape(-1, 3)
            art[j, i] = np.median(bloc, axis=0)
    print(nom, ': pas de pixel', round(px, 3), round(py, 3), '-> image d\'art', nx, 'x', ny)
    return art

def composantes(masque):
    H, W = masque.shape; lab = np.zeros((H, W), np.int32); n = 0; infos = []
    for y0 in range(H):
        for x0 in range(W):
            if masque[y0, x0] and not lab[y0, x0]:
                n += 1; pile = [(y0, x0)]; lab[y0, x0] = n; pts = []
                while pile:
                    y, x = pile.pop(); pts.append((y, x))
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            yy, xx = y + dy, x + dx
                            if 0 <= yy < H and 0 <= xx < W and masque[yy, xx] and not lab[yy, xx]:
                                lab[yy, xx] = n; pile.append((yy, xx))
                pts = np.array(pts); infos.append((n, len(pts), pts[:, 1].mean(), pts))
    return lab, infos

def decouper(nom, noms, miroir):
    art = vers_grille(nom).astype(np.int32)
    r, g, b = art[..., 0], art[..., 1], art[..., 2]
    fond = (r > 150) & (b > 150) & (g < 130) & (np.abs(r - b) < 90)
    lab, infos = composantes(~fond)
    gros = sorted([c for c in infos if c[1] > 400], key=lambda c: c[2])
    assert len(gros) == len(noms), (len(gros), [c[1] for c in infos])
    sorties = []
    for k, (n, aire, cx, pts) in enumerate(gros):
        m = lab == n
        # petits morceaux détachés (étincelles, pointe d'arme) : rattachés s'ils sont tout près
        for (n2, a2, cx2, pts2) in infos:
            if a2 <= 400 and a2 >= 3:
                dmin = min(np.abs(pts2[:, None, :] - pts[None, ::7, :]).sum(2).min(), 99)
                if dmin < 6 and min(gros, key=lambda c: abs(c[2] - cx2))[0] == n: m |= lab == n2
        ys, xs = np.where(m); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
        rgba = np.zeros((y1 - y0 + 1, x1 - x0 + 1, 4), np.uint8)
        rgba[..., :3] = art[y0:y1 + 1, x0:x1 + 1]; rgba[..., 3] = m[y0:y1 + 1, x0:x1 + 1] * 255
        rgba[rgba[..., 3] == 0] = 0
        if miroir: rgba = rgba[:, ::-1]
        sorties.append((noms[k], rgba))
    return sorties

sprites = decouper('sprites-heros-ia-brut.png', ['gardien', 'archere', 'mage', 'soigneuse'], False) \
        + decouper('sprites-ennemis-ia-brut.png', ['oublie1', 'oublie2', 'chevalier'], True)
CW, CH = 112, 128
atlas = np.zeros((CH, CW * len(sprites), 4), np.uint8); meta = {}
for k, (nom, im) in enumerate(sprites):
    h, w, _ = im.shape
    assert w <= CW and h <= CH, (nom, w, h)
    bas = im[int(h * 0.88):, :, 3] > 0
    xs = np.where(bas.any(0))[0]; pied = (xs.min() + xs.max() + 1) / 2
    ox = int(round(CW / 2 - pied)); ox = max(0, min(CW - w, ox))
    atlas[CH - h:, k * CW + ox:k * CW + ox + w] = im
    meta[nom] = {'case': k, 'l': int(w), 'h': int(h), 'pied': float(ox + pied)}
    print(' ', nom, w, 'x', h)
Image.fromarray(atlas, 'RGBA').save(A + 'sprites.png')
json.dump({'caseL': CW, 'caseH': CH, 'n': len(sprites), 'sprites': meta}, open(A + 'sprites.json', 'w'), indent=1)
Image.fromarray(atlas, 'RGBA').resize((atlas.shape[1] * 3, CH * 3), Image.NEAREST).save(A + 'sprites-apercu-x3.png')
