#!/usr/bin/env python3
"""Fabrique de sprites (reprise de la piste F, sans la vidéo) : transforme les planches IA (assets/src) en planches de pixel art propres.
Étapes par image : détourage du fond uni -> réduction à la taille du jeu (grille régulière) -> palette verrouillée
-> nettoyage des pixels isolés -> contour -> carte de relief (normales) + masque de lumière -> planche + JSON.
Usage : python outils/fabrique.py   (dépend de Pillow et numpy)"""
import sys, json, time, os
import numpy as np
from PIL import Image

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, '..', 'assets', 'src')
OUT = os.path.join(ICI, '..', 'assets', 'sprites')
VID = sys.argv[1] if len(sys.argv) > 1 else None

# ---------- 1. détourage ----------
def detoure(img, fond='vert'):
    a = np.asarray(img.convert('RGB')).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = (g - np.maximum(r, b)) if fond == 'vert' else (np.minimum(r, b) - g)
    alpha = np.clip(1 - (d - 0.10) / 0.22, 0, 1)
    if fond == 'vert':  # retire le reflet vert sur les bords
        g2 = np.minimum(g, np.maximum(r, b) + 0.02); a = np.stack([r, g2, b], -1)
    else:
        m = np.minimum(np.minimum(r, b), g + 0.02); a = np.stack([np.where(r > g, np.minimum(r, np.maximum(m, g) + (r - b).clip(0)), r), g, np.where(b > g, np.minimum(b, np.maximum(m, g) + (b - r).clip(0)), b)], -1)
    return a, alpha

def boite(alpha, seuil=0.5):
    ys, xs = np.where(alpha > seuil)
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1

def composantes(masque):
    """Étiquetage simple des zones connexes (4-voisins), sans scipy."""
    h, w = masque.shape; lab = np.zeros((h, w), np.int32); n = 0; zones = []
    for y0, x0 in zip(*np.where(masque)):
        if lab[y0, x0]: continue
        n += 1; pile = [(y0, x0)]; lab[y0, x0] = n; px = []
        while pile:
            y, x = pile.pop(); px.append((y, x))
            for yy, xx in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                if 0 <= yy < h and 0 <= xx < w and masque[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n; pile.append((yy, xx))
        zones.append(np.array(px))
    return lab, zones

# ---------- 2. réduction sur une grille régulière ----------
def reduit(rgb, alpha, f):
    h, w = alpha.shape; nw, nh = max(1, round(w * f)), max(1, round(h * f))
    pm = rgb * alpha[..., None]
    can = [np.asarray(Image.fromarray(pm[..., i]).resize((nw, nh), Image.BOX)) for i in range(3)]
    al = np.asarray(Image.fromarray(alpha).resize((nw, nh), Image.BOX))
    col = np.stack(can, -1) / np.maximum(al[..., None], 1e-4)
    return np.clip(col, 0, 1), al

# ---------- 3. palette verrouillée ----------
def kmeans(pts, k, tours=24, graine=7):
    rng = np.random.default_rng(graine)
    c = pts[rng.choice(len(pts), k, replace=False)].copy()
    for _ in range(tours):
        d = ((pts[:, None, :] - c[None]) ** 2).sum(-1); i = d.argmin(1)
        for j in range(k):
            s = pts[i == j]
            c[j] = s.mean(0) if len(s) else pts[rng.integers(len(pts))]
    return c

W3 = np.array([0.9, 1.2, 0.7], np.float32)  # distance de couleur pondérée (le vert compte plus pour l'oeil)
def vers_palette(col, pal):
    d = (((col[..., None, :] - pal) * W3) ** 2).sum(-1)
    return d.argmin(-1)

def luma(c): return c[..., 0] * 0.2126 + c[..., 1] * 0.7152 + c[..., 2] * 0.0722

# ---------- 4. nettoyage ----------
def nettoie(idx, op):
    h, w = idx.shape
    # petites îles d'opacité
    _, zones = composantes(op)
    if zones:
        gros = max(len(z) for z in zones)
        for z in zones:
            if len(z) < max(5, gros * 0.004): op[z[:, 0], z[:, 1]] = False
    # trous d'un pixel
    p = np.pad(op, 1); v4 = p[:-2, 1:-1] & p[2:, 1:-1] & p[1:-1, :-2] & p[1:-1, 2:]
    trous = ~op & v4
    # pixels orphelins (aucun voisin de la même couleur) -> couleur majoritaire du voisinage
    pi = np.pad(np.where(op, idx, -1), 1, constant_values=-1)
    vois = np.stack([pi[1+dy:h+1+dy, 1+dx:w+1+dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1) if (dy, dx) != (0, 0)], 0)
    seul = op & ~(vois == idx[None]).any(0)
    out = idx.copy()
    for y, x in zip(*np.where(seul | trous)):
        v = vois[:, y, x]; v = v[v >= 0]
        if len(v): out[y, x] = np.bincount(v).argmax()
    op = op | trous
    return out, op

# ---------- 5. contour ----------
def contour(rgb, op, force=0.34):
    h, w = op.shape; p = np.pad(op, 1)
    bord = ~op & (p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:])
    pr = np.pad(rgb * op[..., None], ((1, 1), (1, 1), (0, 0)))
    somme = pr[:-2, 1:-1] + pr[2:, 1:-1] + pr[1:-1, :-2] + pr[1:-1, 2:]
    nb = (p[:-2, 1:-1].astype(np.float32) + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:])[..., None]
    teinte = somme / np.maximum(nb, 1)
    c = teinte * force * 0.6 + np.array([0.035, 0.03, 0.05])  # contour sombre teinté par la couleur voisine
    out = rgb.copy(); out[bord] = c[bord]
    return out, op | bord

# ---------- 6. relief (normales) + lumière propre ----------
def relief(rgb, op, emis):
    h, w = op.shape
    d = np.where(op, 99.0, 0.0).astype(np.float32)
    for _ in range(10):
        p = np.pad(d, 1); d = np.minimum(d, np.minimum(np.minimum(p[:-2, 1:-1], p[2:, 1:-1]), np.minimum(p[1:-1, :-2], p[1:-1, 2:])) + 1)
    ht = (1 - np.exp(-d / 3.5)) * 5.0 + luma(rgb) * 2.2
    p = np.pad(ht, 1, mode='edge'); ht = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:] + 2 * ht) / 6
    gy, gx = np.gradient(ht)
    n = np.stack([-gx, gy, np.full_like(ht, 1.6)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    out = np.zeros((h, w, 4), np.float32); out[..., :3] = n * 0.5 + 0.5; out[..., 3] = emis
    out[~op, :3] = (0.5, 0.5, 1.0)
    return out

# ---------- personnage : assemble les animations ----------
class Perso:
    def __init__(self, nom, hauteur, nb_couleurs=28, emis=None, luma_cible=None, accord=None):
        self.nom, self.hauteur, self.k, self.emis, self.luma_cible, self.accord = nom, hauteur, nb_couleurs, emis, luma_cible, accord
        self.pal = None; self.f = None; self.anims = []; self.ref_hist = None; self.stats = {}

    def calibre(self, rgb, alpha):
        """L'image de référence fixe l'échelle et la palette pour toutes les animations."""
        x0, y0, x1, y1 = boite(alpha)
        self.f = self.hauteur / (y1 - y0)
        col, al = reduit(rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1], self.f)
        pts = col[al > 0.6]
        self.pal = kmeans(pts.astype(np.float32), self.k)
        self.pal = self.pal[np.argsort(luma(self.pal))]
        if self.luma_cible:  # verrou de valeur : un personnage ne doit pas être plus clair que le décor
            idx = vers_palette(pts, self.pal); m = luma(self.pal[idx]).mean()
            if m > self.luma_cible:
                g = np.log(self.luma_cible) / np.log(m)
                l = luma(self.pal)[:, None]; self.pal = np.clip(self.pal * (np.maximum(l, 1e-3) ** (g - 1)), 0, 1)
        if self.accord:  # accord de style : contraste et teinte tirés vers ceux des héros
            c, t = self.accord; m = luma(self.pal).mean(); self.pal = np.clip((m + (self.pal - m) * c) * np.array(t, np.float32), 0, 1)
        self.pal_affiche = self.pal
        idx = vers_palette(pts, self.pal)
        self.ref_hist = np.bincount(idx, minlength=self.k) / len(idx)

    def image(self, rgb, alpha, ancre='pieds', miroir=False, cadre=None, f=None):
        """Renvoie (indices palette, opacité, ancre x, masque lumière) d'une image, déjà réduite et nettoyée."""
        if miroir: rgb, alpha = rgb[:, ::-1], alpha[:, ::-1]
        x0, y0, x1, y1 = cadre if cadre else boite(alpha)
        col, al = reduit(rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1], f or self.f)
        op = al > 0.5
        emis = self.emis(col) & op if self.emis else np.zeros_like(op)
        idx = vers_palette(col, self.pal)
        idx, op = nettoie(idx, op)
        ys, xs = np.where(op); h = op.shape[0]
        if ancre == 'pieds': sel = ys >= ys.max() - max(2, int(0.10 * (ys.max() - ys.min())))
        else: sel = (ys > ys.min() + 0.25 * (ys.max() - ys.min())) & (ys < ys.min() + 0.6 * (ys.max() - ys.min()))
        ax = float(np.median(xs[sel])) if cadre is None else None
        bas = int(ys.max()) + 1
        return dict(idx=idx, op=op, ax=ax, bas=bas, emis=emis, brut=col)

    def ajoute(self, nom, images, ips, boucle=True, methode='', secondes=0.0, note=''):
        self.anims.append(dict(nom=nom, images=images, ips=ips, boucle=boucle, methode=methode, secondes=secondes, note=note))

    def mesure(self, images):
        """Cohérence : part des couleurs communes avec la référence, et variation de surface de la silhouette."""
        inter, aires = [], []
        for im in images:
            hst = np.bincount(im['idx'][im['op']], minlength=self.k) / max(1, im['op'].sum())
            inter.append(np.minimum(hst, self.ref_hist).sum()); aires.append(im['op'].sum())
        aires = np.array(aires, np.float32)
        return dict(couleurs_communes=round(float(np.mean(inter)) * 100, 1), pire_image=round(float(np.min(inter)) * 100, 1), variation_surface=round(float(aires.std() / aires.mean()) * 100, 1))

    def emballe(self):
        g = d = hmax = 0
        for a in self.anims:
            for im in a['images']:
                w = im['op'].shape[1]; g = max(g, im['ax']); d = max(d, w - im['ax']); hmax = max(hmax, im['bas'])
        demi = int(np.ceil(max(g, d))) + 2; cw, ch = demi * 2, hmax + 3
        nmax = max(len(a['images']) for a in self.anims)
        planche = np.zeros((ch * len(self.anims), cw * nmax, 4), np.float32)
        normales = np.zeros_like(planche); normales[..., :3] = (0.5, 0.5, 1.0)
        meta = dict(nom=self.nom, celluleL=cw, celluleH=ch, hauteurPx=self.hauteur, couleurs=self.k, anims={})
        for r, a in enumerate(self.anims):
            for c, im in enumerate(a['images']):
                rgb = self.pal[im['idx']]
                if im['emis'].any(): rgb = np.where(im['emis'][..., None], im['brut'], rgb)  # les zones lumineuses gardent leur dégradé
                rgb, op = contour(rgb, im['op'].copy())
                em = np.pad(im['emis'], 0)
                rl = relief(rgb, op, em.astype(np.float32))
                h, w = op.shape; ox = int(round(c * cw + demi - im['ax'])); oy = r * ch + (ch - 1 - im['bas'])
                oy = max(oy, r * ch)
                hh = min(h, (r + 1) * ch - oy)
                planche[oy:oy+hh, ox:ox+w, :3] = rgb[:hh] * op[:hh, :, None]; planche[oy:oy+hh, ox:ox+w, 3] = op[:hh]
                normales[oy:oy+hh, ox:ox+w] = rl[:hh]
            meta['anims'][a['nom']] = dict(ligne=r, n=len(a['images']), ips=a['ips'], boucle=a['boucle'], methode=a['methode'], secondesCode=round(a['secondes'], 2), note=a['note'], **self.mesure(a['images']))
        Image.fromarray((planche * 255).round().astype(np.uint8)).save(os.path.join(OUT, f'{self.nom}.png'))
        Image.fromarray((normales * 255).round().astype(np.uint8)).save(os.path.join(OUT, f'{self.nom}_n.png'))
        em = planche.copy(); em[..., :3] *= normales[..., 3:4]; em[..., 3] = 1
        Image.fromarray((em[..., :3] * 255).round().astype(np.uint8)).save(os.path.join(OUT, f'{self.nom}_e.png'))
        return meta

# ---------- méthode 3 : animation par os (morceaux rigides déplacés par le code) ----------
def os_attente(im, tete=0.30, torse=0.62, balance=False):
    """Respiration : le torse puis la tête descendent d'un pixel, avec un temps de retard (2 os + 1 fixe)."""
    ys = np.where(im['op'].any(1))[0]; y0, y1 = ys.min(), ys.max() + 1; H = y1 - y0
    yt, yb = y0 + int(H * tete), y0 + int(H * torse)
    out = []
    for dt, dh, dx in [(0, 0, 0), (1, 0, 0), (1, 1, -1 if balance else 0), (1, 1, -1 if balance else 0), (0, 1, 0), (0, 0, 0)]:
        n = {k: (v.copy() if isinstance(v, np.ndarray) else v) for k, v in im.items()}
        for cle in ('idx', 'op', 'emis', 'brut'):
            s = im[cle]; o = s.copy()
            for y in range(y0, yb + dt):
                if y < yt + dh: src = y - dh; decal = dx
                else: src = max(y - dt, yt); decal = 0
                ligne = s[src] if src >= y0 else np.zeros_like(s[0])
                o[y] = np.roll(ligne, decal, axis=0) if decal else ligne
            n[cle] = o
        out.append(n)
    return out

def lit(nom): return Image.open(os.path.join(SRC, nom))

def cellules(rgb, alpha, lignes, colonnes):
    """Découpe une planche IA en personnages : zones connexes fusionnées par cellule de la grille."""
    h, w = alpha.shape; petit = np.asarray(Image.fromarray(alpha).resize((w // 4, h // 4), Image.BOX)) > 0.5
    _, zones = composantes(petit); res = {}
    for z in zones:
        if len(z) < 30: continue
        cy, cx = z[:, 0].mean() * 4, z[:, 1].mean() * 4
        cle = (min(lignes - 1, int(cy / (h / lignes))), min(colonnes - 1, int(cx / (w / colonnes))))
        b = (z[:, 1].min() * 4, z[:, 0].min() * 4, z[:, 1].max() * 4 + 4, z[:, 0].max() * 4 + 4)
        if cle in res: o = res[cle]; b = (min(o[0], b[0]), min(o[1], b[1]), max(o[2], b[2]), max(o[3], b[3]))
        res[cle] = b
    return res

def isole(rgb, alpha, lignes, colonnes, marge=6):
    """Comme cellules + decoupe, mais chaque pose ne garde que ses propres morceaux (une épée voisine qui dépasse est retirée)."""
    h, w = alpha.shape; petit = np.asarray(Image.fromarray(alpha).resize((w // 4, h // 4), Image.BOX)) > 0.5
    lab, zones = composantes(petit); res = {}
    for n, z in enumerate(zones, 1):
        if len(z) < 30: continue
        cy, cx = z[:, 0].mean() * 4, z[:, 1].mean() * 4
        cle = (min(lignes - 1, int(cy / (h / lignes))), min(colonnes - 1, int(cx / (w / colonnes))))
        res.setdefault(cle, []).append(n)
    out = {}
    for cle, ns in res.items():
        m = np.isin(lab, ns); ys, xs = np.where(m); p = np.pad(m, 1)
        m = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
        big = np.zeros((h, w), bool); mm = np.kron(m, np.ones((4, 4), bool)); big[:mm.shape[0], :mm.shape[1]] = mm[:h, :w]
        x0, y0, x1, y1 = max(0, xs.min() * 4 - marge), max(0, ys.min() * 4 - marge), min(w, xs.max() * 4 + 4 + marge), min(h, ys.max() * 4 + 4 + marge)
        out[cle] = (rgb[y0:y1, x0:x1], (alpha * big)[y0:y1, x0:x1], y1 - y0 - 2 * marge)
    return out

def decoupe(rgb, alpha, b, marge=6):
    h, w = alpha.shape; x0, y0, x1, y1 = max(0, b[0] - marge), max(0, b[1] - marge), min(w, b[2] + marge), min(h, b[3] + marge)
    return rgb[y0:y1, x0:x1], alpha[y0:y1, x0:x1]

def video(p, dossier, numeros, ancre='pieds', efface_clair=None):
    """Méthode 1 : images d'une vidéo IA. Même cadre pour toutes -> le mouvement réel est conservé."""
    brutes = [detoure(Image.open(os.path.join(VID, dossier, f'f{n:03d}.png'))) for n in numeros]
    for rgb, al in brutes:  # efface les traînées lumineuses semi-transparentes (effet d'épée ajouté par le modèle)
        al[(al < 0.95) & (luma(rgb) > 0.55)] = 0
        if efface_clair: al[luma(rgb) > efface_clair] = 0
    _, a1 = detoure(Image.open(os.path.join(VID, dossier, 'f001.png'))); b1 = boite(a1); f = p.hauteur / (b1[3] - b1[1])  # échelle : la 1re image de la vidéo est l'image de référence
    bb = [boite(a) for _, a in brutes]
    cadre = (min(b[0] for b in bb), min(b[1] for b in bb), max(b[2] for b in bb), max(b[3] for b in bb))
    ims = [p.image(rgb, al, cadre=cadre, f=f) for rgb, al in brutes]
    # ancre commune : les pieds de la première image
    ys, xs = np.where(ims[0]['op']); ax = float(np.median(xs[ys >= ys.max() - 6]))
    for im in ims: im['ax'] = ax
    return ims

def boucle_marche(dossier, n_total, mini=14, maxi=40):
    """Cherche dans la vidéo deux images presque identiques : entre les deux, un cycle de marche complet."""
    ms = []
    for n in range(1, n_total + 1):
        _, al = detoure(Image.open(os.path.join(VID, dossier, f'f{n:03d}.png')).resize((96, 96), Image.BOX)); ms.append(al)
    ms = np.array(ms); best = (1e9, 0, 0)
    for a in range(8, n_total - mini):
        for b in range(a + mini, min(n_total - 1, a + maxi)):
            d = np.abs(ms[a] - ms[b]).mean() + np.abs(ms[a + 1] - ms[b + 1]).mean()
            mouvement = np.abs(ms[a] - ms[(a + b) // 2]).mean()
            score = d / (mouvement + 1e-3)
            if score < best[0]: best = (score, a + 1, b + 1)
    return best

# Tour de correction 2 : une seule échelle pour tout le monde. 34 pixels par mètre (un humain de 1,78 m = 60 pixels).
# La hauteur ci-dessous est celle de la boîte de la pose d'attente (arme ou bâton compris quand ils dépassent la tête).
PX_PAR_METRE = 34
H_PX = {n: round(m * PX_PAR_METRE) for n, m in dict(gardien=1.84, archere=1.74, mage=1.84, soigneuse=1.56, chevalier=1.92, oublie=1.56, oubliee=1.50).items()}
# Oubliés : palette gris-vert pâle verrouillée (plus de jaune), contraste un peu poussé
ACCORD_OUBLIE = (1.25, (0.965, 1.0, 0.955))

def main():
    metas = {}; t_tot = time.time()
    em_chaud = lambda c: (c[..., 0] > 0.80) & (c[..., 1] > 0.5) & (c[..., 2] < 0.55) & (c[..., 0] - c[..., 2] > 0.3)
    em_lame = lambda c: (luma(c) > 0.70) & (c[..., 2] > 0.68)

    # ----- GARDIEN (planches de la piste F) -----
    g = Perso('gardien', H_PX['gardien'], 30, luma_cible=0.24)
    rgb, al = detoure(lit('f-g1-gardien-ref.png')); g.calibre(rgb, al)
    rgb5, al5 = detoure(lit('f-g5-gardien-planche.png')); cel = cellules(rgb5, al5, 3, 4)
    fp = g.hauteur / (cel[(0, 0)][3] - cel[(0, 0)][1])
    t = time.time(); ims = [g.image(*decoupe(rgb5, al5, cel[(0, c)]), f=fp) for c in range(4)]; g.ajoute('attente', ims, 5, True, 'planche', time.time() - t)
    rgb10, al10 = detoure(lit('f-g10-gardien-marche.png')); cel10 = cellules(rgb10, al10, 1, 6)
    f10 = g.hauteur / (cel10[(0, 2)][3] - cel10[(0, 2)][1])
    t = time.time(); ims = [g.image(*decoupe(rgb10, al10, cel10[(0, c)]), ancre='torse', f=f10) for c in range(6)]; g.ajoute('marche', ims, 8, True, 'planche', time.time() - t)
    t = time.time(); ims = [g.image(*decoupe(rgb5, al5, cel[(2, c)]), f=fp) for c in range(4)]; g.ajoute('attaque', [ims[3], ims[0], ims[1], ims[2], ims[2], ims[3]], 7, True, 'planche', time.time() - t)
    metas['gardien'] = g.emballe()

    # ----- OUBLIÉ (planche de la piste F) -----
    o = Perso('oublie', H_PX['oublie'], 16, luma_cible=0.21, accord=ACCORD_OUBLIE)
    rgb, al = detoure(lit('f-g2-oublie-ref.png')); o.calibre(rgb, al)
    rgb6, al6 = detoure(lit('f-g6-oublie-planche.png')); cel = cellules(rgb6, al6, 3, 4)
    fp = o.hauteur / (cel[(0, 0)][3] - cel[(0, 0)][1])
    miroirs = {1: [True] * 4, 2: [True, True, True, False], 0: [False] * 4}  # le modèle a retourné des poses : on les remet à l'endroit
    for li, (nom, ips, ancre) in enumerate([('attente', 5, 'pieds'), ('marche', 6, 'torse'), ('attaque', 7, 'pieds')]):
        t = time.time(); ims = []
        for c in range(4):
            r2, a2 = decoupe(rgb6, al6, cel[(li, c)]); ims.append(o.image(r2, a2, ancre=ancre, miroir=miroirs[li][c], f=fp))
        if nom == 'attaque': ims = [ims[3], ims[0], ims[1], ims[2], ims[2], ims[3]]
        o.ajoute(nom, ims, ips, True, 'planche', time.time() - t)
    metas['oublie'] = o.emballe()

    # ----- LES 4 AUTRES : référence de la piste F (palette), nouvelles planches attente + action -----
    rgb7, al7 = detoure(lit('f-g7-quatre-persos.png'))
    coupes = [0, 786, 1425, 2052, al7.shape[1]]
    for c, (nom, ht, k, em, lc, planche, action) in enumerate([('archere', H_PX['archere'], 26, None, 0.22, 'g4-archere.png', 'tir'), ('mage', H_PX['mage'], 26, em_chaud, 0.20, 'g5-mage.png', 'sort'), ('soigneuse', H_PX['soigneuse'], 26, em_chaud, 0.26, 'g6-soigneuse.png', 'soin'), ('chevalier', H_PX['chevalier'], 28, em_lame, 0.15, 'c1-g1-chevalier-34.png', 'attaque')]):
        p = Perso(nom, ht, k, emis=em, luma_cible=lc); a_col = al7.copy(); a_col[:, :coupes[c]] = 0; a_col[:, coupes[c + 1]:] = 0
        r2, a2 = decoupe(rgb7, a_col, boite(a_col)); p.calibre(r2, a2)
        rs, as_ = detoure(lit(planche)); cel = isole(rs, as_, 2, 4)
        fp = p.hauteur / cel[(0, 0)][2] * (1.06 if nom == 'chevalier' else 1)   # chevalier : la lame dépasse du corps
        mir = nom == 'chevalier'   # la planche neuve du chevalier est de trois quarts vers la droite : miroir, pour qu'il fasse face aux héros
        t = time.time(); att = [p.image(*cel[(0, i)][:2], f=fp, miroir=mir) for i in range(4)]; p.ajoute('attente', att, 5, True, 'planche', time.time() - t)
        t = time.time(); ims = [p.image(*cel[(1, i)][:2], f=fp, miroir=mir) for i in range(4)]
        p.ajoute(action, [ims[0], ims[1], ims[2], ims[2], att[0], att[0]] if mir else [ims[0], ims[1], ims[2], ims[2], ims[3], ims[3]], 6, True, 'planche', time.time() - t)
        metas[nom] = p.emballe()

    # ----- OUBLIÉE (planche neuve ; le modèle l'a dessinée tournée à droite et plus fine : miroir + réduction à la même grille) -----
    o2 = Perso('oubliee', H_PX['oubliee'], 16, luma_cible=0.21, accord=ACCORD_OUBLIE)
    rs, as_ = detoure(lit('g9-oubliee.png')); cel = isole(rs, as_, 2, 4)
    o2.calibre(*cel[(0, 0)][:2]); fp = o2.hauteur / cel[(0, 0)][2]
    t = time.time(); ims = [o2.image(*cel[(0, i)][:2], f=fp, miroir=True) for i in range(4)]; o2.ajoute('attente', ims, 5, True, 'planche', time.time() - t)
    t = time.time(); ims = [o2.image(*cel[(1, i)][:2], f=fp, miroir=True) for i in range(4)]; o2.ajoute('attaque', [ims[0], ims[1], ims[2], ims[2], ims[3], ims[3]], 6, True, 'planche', time.time() - t)
    metas['oubliee'] = o2.emballe()

    json.dump(dict(persos=metas, secondesTotal=round(time.time() - t_tot, 1)), open(os.path.join(OUT, 'sprites.json'), 'w'), ensure_ascii=False, indent=1)
    for n, m in metas.items():
        print(n, m['celluleL'], 'x', m['celluleH'])
        for an, v in m['anims'].items(): print('   ', an, v['n'], 'images', v['secondesCode'], 's | couleurs communes', v['couleurs_communes'], '% (pire', v['pire_image'], ') | surface ±', v['variation_surface'], '%')
    print('total', round(time.time() - t_tot, 1), 's')

if __name__ == '__main__': main()
