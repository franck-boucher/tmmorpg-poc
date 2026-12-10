#!/usr/bin/env python3
"""Fabrique 8 directions du Gardien (méthode 1 : tout en image IA).
Reprend les étapes de la finale (outils/fabrique_finale.py, copie non modifiée) : détourage, grille de pixels, palette verrouillée,
nettoyage, contour, relief. Ajoute : découpe de planches dont les poses se touchent, même échelle et même ancrage pour les 8 directions,
attente par le code, atlas unique + JSON.
Usage : outils/.venv/bin/python outils/fabrique.py      (Pillow + numpy)"""
import os, json, time, sys
import numpy as np
from PIL import Image
ICI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ICI)
from fabrique_finale import detoure, boite, composantes, reduit, kmeans, vers_palette, luma, nettoie, contour, relief

SRC = os.path.join(ICI, '..', 'assets', 'src'); OUT = os.path.join(ICI, '..', 'sprites')
H_PX = 63            # hauteur du Gardien debout, casque compris (finale : 1,84 m x 34 px par mètre)
AVANCE = 44          # pixels de sprite parcourus par cycle de marche (2 pas), mesuré sur le profil E
K = 32               # couleurs de la palette commune aux 8 directions
DIRS = ['S', 'SO', 'O', 'NO', 'N', 'NE', 'E', 'SE']
lit = lambda n: detoure(Image.open(os.path.join(SRC, n)))

# ---------- découpe d'une rangée de poses, même quand elles se touchent ----------
def decoupe_rangee(rgb, al, n, y0=0, y1=None):
    """Coupe une rangée en n poses : la coupe passe par la colonne la moins couverte près de chaque frontière théorique,
    puis chaque pose ne garde que ses gros morceaux (les bouts d'épée du voisin, détachés, sont retirés)."""
    rgb, al = rgb[y0:y1], al[y0:y1]; h, w = al.shape
    cols = (al > 0.5).sum(0).astype(np.float32)
    xs = np.where(cols > 0)[0]; g, d = xs.min(), xs.max() + 1; pas = (d - g) / n
    coupes = [g]
    for k in range(1, n):
        c = int(g + k * pas); r = int(pas * 0.30)
        fen = np.convolve(cols[c - r:c + r], np.ones(5) / 5, 'same')
        coupes.append(c - r + int(fen.argmin()))
    coupes.append(d); res = []
    for k in range(n):
        a = al[:, coupes[k]:coupes[k + 1]].copy(); c = rgb[:, coupes[k]:coupes[k + 1]]
        petit = np.asarray(Image.fromarray(a).resize((a.shape[1] // 4, h // 4), Image.BOX)) > 0.5
        lab, zones = composantes(petit)
        if zones:
            gros = max(len(z) for z in zones); garde = np.zeros_like(petit)
            for z in zones:
                if len(z) >= gros * 0.05: garde[z[:, 0], z[:, 1]] = True
            p = np.pad(garde, 1); garde = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
            big = np.kron(garde, np.ones((4, 4), bool)); m = np.zeros(a.shape, bool); m[:big.shape[0], :big.shape[1]] = big[:a.shape[0], :a.shape[1]]
            a = a * m
        res.append((c, a))
    return res

def hauteur(al):
    b = boite(al); return b[3] - b[1]

# ---------- une image de jeu : réduite, mise en palette, nettoyée, ancrée ----------
def image(pal, rgb, al, f, miroir=False):
    if miroir: rgb, al = rgb[:, ::-1], al[:, ::-1]
    x0, y0, x1, y1 = boite(al)
    col, a = reduit(rgb[y0:y1, x0:x1], al[y0:y1, x0:x1], f)
    op = a > 0.5; idx = vers_palette(col, pal); idx, op = nettoie(idx, op)
    ys, xs = np.where(op); H = ys.max() + 1 - ys.min()
    haut = ys < ys.min() + 0.22 * H                      # ancrage horizontal : le casque (la partie la plus stable d'une marche)
    ax = int(round((xs[haut].min() + xs[haut].max()) / 2))
    return dict(idx=idx, op=op, ax=ax, bas=int(ys.max()) + 1, casque=int(xs[haut].max() - xs[haut].min() + 1), h=int(H))

def respire(im, tete=0.30, torse=0.62):
    """Attente par le code (reprise de la finale) : le torse puis la tête descendent d'un pixel. 4 images."""
    ys = np.where(im['op'].any(1))[0]; y0, y1 = ys.min(), ys.max() + 1; H = y1 - y0
    yt, yb = y0 + int(H * tete), y0 + int(H * torse); out = []
    for dt, dh in [(0, 0), (1, 0), (1, 1), (0, 1)]:
        n = dict(im)
        for cle in ('idx', 'op'):
            s = im[cle]; o = s.copy()
            for y in range(y0, yb + dt):
                src = y - dh if y < yt + dh else max(y - dt, yt)
                o[y] = s[src] if src >= y0 else np.zeros_like(s[0])
            n[cle] = o
        out.append(n)
    return out

# ---------- sources : pose debout + planche de marche, par direction ----------
# echelle : comment relier l'échelle de la planche de marche à celle de la pose debout.
#   'meme'  = même échelle : pose debout tirée de la même planche, ou redessinée par l'IA à partir d'une image de marche (taille conservée)
#   'casque'= rapport retrouvé en égalant la largeur du casque (objet rond, identique dans toutes les vues)
def sources():
    m = lambda f, n, **k: decoupe_rangee(*lit(f), n, **k)
    att = m('g16-attente-S-O-NO-E.png', 4)            # 4 poses debout redessinées à partir d'images de marche : S, O, NO, E
    nne = lit('g15-marche-N-NE.png'); n8 = decoupe_rangee(*nne, 8, y1=672); ne8 = decoupe_rangee(*nne, 8, y0=672)
    se = lit('g17-SE-mince.png'); se6 = decoupe_rangee(*se, 6, y1=690); se4 = decoupe_rangee(*se, 4, y0=690)
    return {
        'S':  dict(debout=att[0], marche=m('g3-marche-S.png', 6), ordre=[0, 1, 2, 3, 4, 5], echelle='meme'),
        'SO': dict(debout=lit('g11-rotation-SO.png'), marche=m('g12-marche-SO.png', 6, y1=672), ordre=[0, 1, 2, 3, 4, 5], echelle='casque'),
        'O':  dict(debout=att[1], marche=m('g7-marche-O.png', 6), ordre=[0, 1, 2, 3, 4, 5], echelle='meme'),
        'NO': dict(debout=att[2], marche=m('g6-marche-NO.png', 6), ordre=[3, 1, 2, 3, 4, 5], echelle='meme'),
        'N':  dict(debout=n8[1],  marche=n8, ordre=[0, 1, 2, 3], echelle='meme'),
        'NE': dict(debout=ne8[1], marche=ne8, ordre=[0, 1, 2, 1], echelle='meme'),
        'E':  dict(debout=att[3], marche=m('g9-marche-E-v2.png', 6), ordre=[0, 1, 2, 3, 4, 5], echelle='meme'),
        'SE': dict(debout=se6[0], marche=se6 + se4, ordre=[1, 0, 6, 0], echelle='meme'),
    }

def main():
    t0 = time.time(); S = sources(); os.makedirs(OUT, exist_ok=True)
    # palette commune : les 8 poses debout, réduites à la taille du jeu
    pts = []
    for d in DIRS:
        rgb, al = S[d]['debout']; x0, y0, x1, y1 = boite(al); S[d]['f0'] = H_PX / (y1 - y0)
        col, a = reduit(rgb[y0:y1, x0:x1], al[y0:y1, x0:x1], S[d]['f0']); pts.append(col[a > 0.6])
    pts = np.concatenate(pts).astype(np.float32)
    pal = kmeans(pts, K); pal = pal[np.argsort(luma(pal))]
    m = luma(pal[vers_palette(pts, pal)]).mean(); cible = 0.24      # verrou de valeur de la finale : pas plus clair que le décor
    if m > cible:
        g = np.log(cible) / np.log(m); l = luma(pal)[:, None]; pal = np.clip(pal * (np.maximum(l, 1e-3) ** (g - 1)), 0, 1)
    ref_hist = np.bincount(vers_palette(pts, pal), minlength=K) / len(pts)

    lignes = {}; stats = {}
    for d in DIRS:
        t = time.time(); s = S[d]
        deb = image(pal, *s['debout'], s['f0'])
        e = s['echelle']
        if e == 'casque':
            hm = np.median([hauteur(a) for _, a in s['marche']]); f = H_PX / hm
            for _ in range(4):
                essai = [image(pal, c, a, f) for c, a in s['marche']]
                k = deb['casque'] / np.median([x['casque'] for x in essai])
                if abs(k - 1) < 0.02: break
                f *= k
        else:
            f = s['f0']
            essai = [image(pal, c, a, f) for c, a in s['marche']]
        marche = [essai[i] for i in s['ordre']]
        lignes[d] = respire(deb) + marche
        inter = [np.minimum(np.bincount(im['idx'][im['op']], minlength=K) / im['op'].sum(), ref_hist).sum() for im in marche]
        aires = np.array([im['op'].sum() for im in marche], np.float32)
        stats[d] = dict(hauteurDebout=deb['h'], hauteursMarche=[im['h'] for im in marche], casqueDebout=deb['casque'], casqueMarche=[im['casque'] for im in marche],
                        couleursCommunes=round(float(np.mean(inter)) * 100, 1), variationSurface=round(float(aires.std() / aires.mean()) * 100, 1), secondes=round(time.time() - t, 2))

    # atlas : 8 lignes (directions) x 10 colonnes (4 attente + 6 marche), cellules identiques, pied au même point
    g = max(im['ax'] for l in lignes.values() for im in l) + 2
    dr = max(im['op'].shape[1] - im['ax'] for l in lignes.values() for im in l) + 2
    demi = max(g, dr); cw = demi * 2; ch = max(im['bas'] for l in lignes.values() for im in l) + 4
    nc = 4 + max(len(l) - 4 for l in lignes.values()); atlas = np.zeros((ch * 8, cw * nc, 4), np.float32); norm = np.zeros_like(atlas); norm[..., :3] = (0.5, 0.5, 1.0)
    for r, d in enumerate(DIRS):
        for c, im in enumerate(lignes[d]):
            rgb, op = contour(pal[im['idx']], im['op'].copy()); rl = relief(rgb, op, np.zeros(op.shape, np.float32))
            h, w = op.shape; ox = c * cw + demi - im['ax']; oy = (r + 1) * ch - 2 - im['bas']   # 1 px de marge sous le pied pour le contour
            atlas[oy:oy + h, ox:ox + w, :3] = rgb * op[..., None]; atlas[oy:oy + h, ox:ox + w, 3] = op
            norm[oy:oy + h, ox:ox + w] = rl
    norm[..., 3] = atlas[..., 3]
    Image.fromarray((atlas * 255).round().astype(np.uint8)).save(os.path.join(OUT, 'gardien.png'))
    Image.fromarray((norm * 255).round().astype(np.uint8)).save(os.path.join(OUT, 'gardien_n.png'))
    meta = dict(nom='gardien', image='gardien.png', normales='gardien_n.png', celluleL=cw, celluleH=ch, hauteurPx=H_PX, pxParMetre=34, couleurs=K,
                ancrage=dict(x=demi, y=ch - 2, note="point posé au sol, en pixels depuis le coin haut-gauche de la cellule"),
                directions={d: dict(ligne=r, miroir=False, attente=[0, 1, 2, 3], marche=list(range(4, len(lignes[d])))) for r, d in enumerate(DIRS)},
                animations=dict(attente=dict(dureeMs=1400, boucle=True, methode='code : respiration sur la pose debout IA'),
                                marche=dict(dureeMs=760, boucle=True, methode='planche IA (6 poses, ou 4 pour N, NE et SE)', avancePxParCycle=AVANCE,
                                            note="image à afficher = colonnes de la direction, parcourues en dureeMs. Pour que les pieds ne glissent pas, le personnage doit avancer de avancePxParCycle pixels de sprite (avancePxParCycle / pxParMetre mètres) par cycle.")),
                mesures=stats, secondesTotal=round(time.time() - t0, 1))
    json.dump(meta, open(os.path.join(OUT, 'gardien.json'), 'w'), ensure_ascii=False, indent=1)
    print('cellule', cw, 'x', ch, '| atlas', atlas.shape[1], 'x', atlas.shape[0], '|', round(time.time() - t0, 1), 's')
    for d in DIRS: print(d, stats[d])

if __name__ == '__main__': main()
