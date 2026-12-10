#!/usr/bin/env python3
"""Fabrique 8 directions (méthode 2, mannequin 3D). Reprend les briques de la fabrique de la finale (fabrique_finale.py, copie sans changement) :
grille de pixels, palette verrouillée sur la référence validée du Gardien, nettoyage, contour.
Deux entrées possibles, même sortie (atlas + JSON + normales) :
  variante a : les rendus 3D du dossier rendus/ (8 pixels rendus par pixel de sprite)
  variante b : des planches redessinées par l'IA à partir des mêmes rendus (assets/src/m2-b-*.png), recalées sur le mannequin
Usage : python outils/fabrique8.py a|b
"""
import sys, os, json, time
import numpy as np
from PIL import Image
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.join(ICI, '..')
sys.path.insert(0, ICI)
import fabrique_finale as F

DIRS = ['S', 'SO', 'O', 'NO', 'N', 'NE', 'E', 'SE']
ANIMS = ['attente', 'marche']
cuis = json.load(open(os.path.join(RAC, 'rendus', 'cuisson.json')))
K, CELL, AX, AY = cuis['K'], cuis['CELL'], cuis['AX'], cuis['AY']

def lit_rendu(anim, d, i):
    """Rendu 3D -> (couleur, opacité, normales) en pleine définition, avec les traits intérieurs tirés des normales."""
    c = np.asarray(Image.open(os.path.join(RAC, 'rendus', f'{anim}_{d}_{i}.png')).convert('RGBA')).astype(np.float32) / 255
    n = np.asarray(Image.open(os.path.join(RAC, 'rendus', f'{anim}_{d}_{i}_n.png')).convert('RGBA')).astype(np.float32) / 255
    return c[..., :3], c[..., 3], n[..., :3]

def traits(rgb, alpha, nrm, pas=4, seuil=0.30, force=0.42):
    """Traits intérieurs : là où la normale change brusquement (pli, bord d'une pièce d'armure), on assombrit, comme un trait de dessin."""
    d = np.zeros(alpha.shape, np.float32)
    for dy, dx in ((pas, 0), (0, pas)):
        a = np.roll(nrm, (dy, dx), (0, 1)); d = np.maximum(d, np.abs(nrm - a).max(-1))
    m = (d > seuil) & (alpha > 0.9)
    out = rgb.copy(); out[m] *= force
    return out

def reduit_k(x, alpha):
    """Réduction exacte par K (moyenne de blocs), couleurs pondérées par l'opacité."""
    h, w = alpha.shape; a = alpha.reshape(h // K, K, w // K, K)
    al = a.mean((1, 3))
    if x.ndim == 3:
        c = (x * alpha[..., None]).reshape(h // K, K, w // K, K, 3).mean((1, 3)) / np.maximum(al[..., None], 1e-4)
        return np.clip(c, 0, 1), al
    return x.reshape(h // K, K, w // K, K).mean((1, 3)), al

def palette_reference(k=30, luma_cible=0.24, hauteur=63):
    """Même palette que la finale : tirée de l'image de référence validée du Gardien."""
    g = F.Perso('gardien', hauteur, k, luma_cible=luma_cible)
    rgb, al = F.detoure(Image.open(os.path.join(RAC, 'assets', 'src', 'f-g1-gardien-ref.png'))); g.calibre(rgb, al)
    x0, y0, x1, y1 = F.boite(al); col, a2 = F.reduit(rgb[y0:y1, x0:x1], al[y0:y1, x0:x1], g.f)
    pts = col[a2 > 0.6]; return g.pal, g.pal[F.vers_palette(pts, g.pal)], g.ref_hist

def accord(frames, ref_px):
    """Accorde les couleurs du rendu 3D à la référence : même répartition des valeurs (du sombre au clair) et même force de couleur.
    Une seule courbe pour toutes les images, calculée sur les vues de face."""
    src = np.concatenate([f['col'][f['op']] for f in frames if f['dir'] in ('S', 'SE', 'SO')])
    ls, lr = F.luma(src), F.luma(ref_px)
    q = np.linspace(0, 1, 33); xs, xr = np.quantile(ls, q), np.quantile(lr, q)
    cs = np.abs(src - ls[:, None]).mean(); cr = np.abs(ref_px - lr[:, None]).mean()
    def f(col):
        l = F.luma(col); l2 = np.interp(l, xs, xr)
        c = (col - l[..., None]) * (cr / cs) * (np.maximum(l2, 1e-3) / np.maximum(l, 1e-3))[..., None] + l2[..., None]
        return np.clip(c, 0, 1)
    return f

def normales(nrm, op_avec_contour, op):
    n = nrm * 2 - 1; l = np.linalg.norm(n, axis=-1, keepdims=True); n = np.where(l > 0.2, n / np.maximum(l, 1e-4), np.array([0, 0, 1.0]))
    # contour : on recopie la normale du pixel voisin le plus proche, aplatie vers la caméra
    out = np.where(op[..., None], n, 0)
    p = np.pad(out, ((1, 1), (1, 1), (0, 0))); s = p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]
    s = s + np.array([0, 0, 1.2]); s /= np.maximum(np.linalg.norm(s, axis=-1, keepdims=True), 1e-4)
    out = np.where(op[..., None], n, np.where(op_avec_contour[..., None], s, np.array([0, 0, 1.0])))
    return out * 0.5 + 0.5

def emballe(frames, pal, nom, meta_plus, t0):
    """Atlas : une ligne par (direction, animation), cellule commune recadrée au plus juste, ancre au même pixel partout."""
    x0 = min(np.where(f['op'].any(0))[0].min() for f in frames); x1 = max(np.where(f['op'].any(0))[0].max() for f in frames) + 1
    y0 = min(np.where(f['op'].any(1))[0].min() for f in frames); y1 = max(np.where(f['op'].any(1))[0].max() for f in frames) + 1
    demi = max(AX - x0, x1 - AX) + 2; cx0, cx1 = AX - demi, AX + demi; cy0, cy1 = y0 - 2, max(y1 + 2, AY + 3)
    cw, ch = cx1 - cx0, cy1 - cy0; nmax = max(cuis['anims'][a]['n'] for a in ANIMS)
    lignes = [(d, a) for d in DIRS for a in ANIMS]
    atlas = np.zeros((ch * len(lignes), cw * nmax, 4), np.float32); atn = np.zeros_like(atlas); atn[..., :3] = (0.5, 0.5, 1.0)
    for f in frames:
        rgb = pal[f['idx']]; rgb, opc = F.contour(rgb, f['op'].copy())
        r = lignes.index((f['dir'], f['anim'])); c = f['i']
        def colle(dst, src):
            pad = np.pad(src, ((8, 8), (8, 8), (0, 0))); dst[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw] = pad[cy0 + 8:cy1 + 8, cx0 + 8:cx1 + 8]
        colle(atlas, np.dstack([rgb * opc[..., None], opc.astype(np.float32)]))
        nn = normales(f['nrm'], opc, f['op']) if f.get('nrm') is not None else relief_plat(rgb, opc)
        colle(atn, np.dstack([nn, np.zeros_like(opc, np.float32)]))   # alpha = masque de lumière propre (aucune pour le Gardien), comme en finale
    out = os.path.join(RAC, 'sprites'); os.makedirs(out, exist_ok=True)
    Image.fromarray((atlas * 255).round().astype(np.uint8)).save(os.path.join(out, f'{nom}.png'))
    nimg = (atn * 255).round().astype(np.uint8); nimg[..., 3] = 255
    Image.fromarray(nimg[..., :3]).save(os.path.join(out, f'{nom}_n.png'))
    Image.new('RGB', (atlas.shape[1], atlas.shape[0]), (0, 0, 0)).save(os.path.join(out, f'{nom}_e.png'))   # lumière propre : aucune pour le Gardien (fichier attendu par le chargeur de la finale)
    m = cuis['anims']['marche']
    meta = dict(nom=nom, image=f'{nom}.png', normales=f'{nom}_n.png', lumiere=f'{nom}_e.png', dureeImageMs=dict(attente=round(1000 / cuis['anims']['attente']['ips']), marche=round(1000 / cuis['anims']['marche']['ips'])), celluleL=int(cw), celluleH=int(ch), ancre=dict(x=int(AX - cx0), y=int(AY - cy0)),
                hauteurPx=63, pxParMetre=round(cuis['ppm'], 2), plongeeCamera=cuis['PITCH'], couleurs=int(len(pal)), directions=DIRS,
                note_directions="S = le personnage vient vers la caméra, N = il s'éloigne, O = il va vers la gauche de l'écran. 8 directions rendues, aucun miroir.",
                anims=dict(attente=dict(n=cuis['anims']['attente']['n'], ips=cuis['anims']['attente']['ips'], boucle=True, dureeS=round(cuis['anims']['attente']['n'] / cuis['anims']['attente']['ips'], 3)),
                           marche=dict(n=m['n'], ips=m['ips'], boucle=True, dureeS=round(m['n'] / m['ips'], 3), fouleeM=round(m['foulee'], 3), vitesseMS=round(m['foulee'] / (m['n'] / m['ips']), 3),
                                       note="avancer de fouleeM mètres par cycle (vitesseMS) pour que les pieds ne glissent pas")),
                lignes={f'{a}_{d}': i for i, (d, a) in enumerate(lignes)}, secondesFabrique=round(time.time() - t0, 2), **meta_plus)
    json.dump(meta, open(os.path.join(out, f'{nom}.json'), 'w'), ensure_ascii=False, indent=1)
    return meta

def relief_plat(rgb, op):
    return F.relief(rgb, op, np.zeros(op.shape, np.float32))[..., :3]

def mesure(frames, pal, ref_hist):
    """Mêmes mesures que la finale : part des couleurs communes avec la référence, variation de surface dans un cycle."""
    res = {}
    for d in DIRS:
        for a in ANIMS:
            fs = [f for f in frames if f['dir'] == d and f['anim'] == a]
            inter = [np.minimum(np.bincount(f['idx'][f['op']], minlength=len(pal)) / f['op'].sum(), ref_hist).sum() for f in fs]
            aires = np.array([f['op'].sum() for f in fs], np.float32)
            res[f'{a}_{d}'] = dict(couleurs_communes=round(float(np.mean(inter)) * 100, 1), variation_surface=round(float(aires.std() / aires.mean()) * 100, 1))
    return res

def variante_a(nom='gardien'):
    t0 = time.time(); pal, ref_px, ref_hist = palette_reference()
    frames = []
    for a in ANIMS:
        for d in DIRS:
            for i in range(cuis['anims'][a]['n']):
                rgb, al, nrm = lit_rendu(a, d, i); rgb = traits(rgb, al, nrm)
                col, a2 = reduit_k(rgb, al); n2, _ = reduit_k(nrm, al)
                frames.append(dict(anim=a, dir=d, i=i, col=col, op=a2 > 0.5, nrm=n2))
    f = accord(frames, ref_px)
    for fr in frames:
        idx = F.vers_palette(f(fr['col']), pal); fr['idx'], fr['op'] = F.nettoie(idx, fr['op'].copy())
    meta = emballe(frames, pal, nom, dict(methode='a : rendu 3D réduit et nettoyé', mesures=mesure(frames, pal, ref_hist)), t0)
    print(nom, meta['celluleL'], 'x', meta['celluleH'], 'ancre', meta['ancre'], round(time.time() - t0, 1), 's')
    return frames, pal

if __name__ == '__main__':
    if (sys.argv[1:] or ['a'])[0] == 'a': variante_a(sys.argv[2] if len(sys.argv) > 2 else 'gardien')
    else:
        import fabrique8b; fabrique8b.main()
