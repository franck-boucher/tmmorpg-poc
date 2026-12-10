#!/usr/bin/env python3
"""Variante b : le rendu 3D sert de mannequin de pose, l'IA d'édition d'image le redessine dans le style de la planche validée
(une planche 3 x 3 par direction : 1 attente + 8 marche, assets/src/m2-b-<dir>.png), puis ce script :
détoure le vert -> remet chaque pose à la place exacte de son mannequin (recalage par silhouette) -> grille de pixels
-> palette verrouillée -> nettoyage -> contour -> normales reprises du mannequin 3D.
L'attente : une seule pose dessinée par direction, la respiration est faite par os (même code que la finale).
Usage : python outils/fabrique8.py b"""
import os, sys, time, json
import numpy as np
from PIL import Image
import fabrique_finale as F
import fabrique8 as A

RAC = A.RAC; K = A.K
SOMBRE, POIDS_SOMBRE = float(os.environ.get('SOMBRE', 0.10)), float(os.environ.get('PS', 0.30))
SUFFIXE = dict(x.split(':') for x in os.environ.get('SUFFIXE', '').split(',') if x)   # pour essayer une autre planche : SUFFIXE=S:-1k
VOTE = os.environ.get('VOTE', '1') == '1'
CADRE = (84, 144, 684, 744)     # place d'une pose dans le rendu de 768 x 768 (voir outils/mannequin.py)

def redim(x, taille):
    return np.asarray(Image.fromarray(x.astype(np.float32)).resize(taille, Image.BOX))

def pose_ia(rgb, al, k, echelle=1.0, dx=0, dy=0, pal=None):
    """Pose n° k de la planche IA, remise dans le repère du rendu 3D (768 x 768) puis réduite à la grille du sprite."""
    h, w = al.shape; cw, ch = w / 3, h / 3; c, r = k % 3, k // 3
    x0, y0, x1, y1 = round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)
    t = round(600 * echelle); pm = rgb[y0:y1, x0:x1] * al[y0:y1, x0:x1, None]
    a2 = redim(al[y0:y1, x0:x1], (t, t)); c2 = np.stack([redim(pm[..., i], (t, t)) for i in range(3)], -1)
    can = np.zeros((768 + 400, 768 + 400, 4), np.float32)
    # le centre bas de la pose reste en place quand on change l'échelle
    ox = 200 + CADRE[0] + (600 - t) // 2 + dx; oy = 200 + CADRE[3] - t + round((t - 600) * 0.1) + dy
    can[oy:oy + t, ox:ox + t, :3] = c2; can[oy:oy + t, ox:ox + t, 3] = a2
    can = can[200:968, 200:968]
    al8 = can[..., 3].reshape(96, K, 96, K).mean((1, 3)); col = can[..., :3].reshape(96, K, 96, K, 3).mean((1, 3)) / np.maximum(al8[..., None], 1e-4)
    if pal is not None:   # réduction par vote : chaque pixel de sprite prend la couleur de palette la plus fréquente dans son bloc (plus net que la moyenne)
        a = can[..., 3]; rgbh = can[..., :3] / np.maximum(a[..., None], 1e-4); idx = F.vers_palette(np.clip(rgbh, 0, 1), pal)
        blocs = idx.reshape(96, K, 96, K).transpose(0, 2, 1, 3).reshape(96, 96, K * K); poids = (a > 0.5).reshape(96, K, 96, K).transpose(0, 2, 1, 3).reshape(96, 96, K * K)
        votes = np.stack([((blocs == j) & poids).sum(-1) for j in range(len(pal))], -1).astype(np.float32)
        votes *= np.where(F.luma(pal) < SOMBRE, POIDS_SOMBRE, 1.0)   # les traits sombres ne gagnent que s'ils remplissent vraiment le bloc, sinon le sprite se couvre de points noirs
        return votes.argmax(-1), al8
    return np.clip(col, 0, 1), al8

def recale(op, ref, portee=6):
    """Décalage entier (en pixels de sprite) qui superpose au mieux la silhouette dessinée à celle du mannequin."""
    best = (-1, 0, 0)
    for dy in range(-portee, portee + 1):
        for dx in range(-portee, portee + 1):
            s = np.roll(op, (dy, dx), (0, 1)); iou = (s & ref).sum() / max(1, (s | ref).sum())
            if iou > best[0] + 1e-6 or (abs(iou - best[0]) <= 1e-6 and abs(dx) + abs(dy) < abs(best[1]) + abs(best[2])): best = (iou, dx, dy)
    return best

def haut(op): ys = np.where(op.any(1))[0]; return ys.max() - ys.min() + 1

def main(nom=None):
    nom = nom or os.environ.get('NOM', 'gardien')
    t0 = time.time(); pal, ref_px, ref_hist = A.palette_reference()
    frames, bilan = [], {}
    for d in A.DIRS:
        f = os.path.join(RAC, 'assets', 'src', f'm2-b-{d}{SUFFIXE.get(d, "")}.png')
        if not os.path.exists(f): print('pas de planche pour', d); continue
        rgb, al = F.detoure(Image.open(f))
        # silhouettes et normales du mannequin
        mann = []
        for k in range(9):
            anim, i = ('attente', 0) if k == 0 else ('marche', k - 1)
            _, a3, n3 = A.lit_rendu(anim, d, i); n2, a2 = A.reduit_k(n3, a3); mann.append((anim, i, a2 > 0.5, n2))
        # échelle : une seule pour la planche (médiane des rapports de hauteur)
        brut = [pose_ia(rgb, al, k)[1] > 0.5 for k in range(9)]
        ech = float(np.median([haut(m[2]) / haut(b) for m, b in zip(mann, brut)])); ech = ech if abs(ech - 1) > 0.015 else 1.0
        ious, decs = [], []
        for k in range(9):
            anim, i, mop, mn = mann[k]
            col, a2 = pose_ia(rgb, al, k, ech); iou, dx, dy = recale(a2 > 0.5, mop)
            col, a2 = pose_ia(rgb, al, k, ech, dx * K, dy * K)       # recalage fait en pleine définition, avant la réduction
            op = a2 > 0.5
            if VOTE: idx, _ = pose_ia(rgb, al, k, ech, dx * K, dy * K, pal)
            else: idx = F.vers_palette(col, pal)
            idx, op = F.nettoie(idx, op)
            # normales : celles du mannequin là où il existe, sinon relief calculé sur le dessin
            rel = F.relief(pal[idx], op, np.zeros(op.shape, np.float32))[..., :3]
            nrm = np.where(mop[..., None], mn, rel)
            ious.append(iou); decs.append((dx, dy))
            fr = dict(anim=anim, dir=d, i=i, idx=idx, op=op, nrm=nrm, emis=np.zeros_like(op), brut=col)
            if anim == 'attente':   # respiration par os : torse puis tête descendent d'un pixel
                resp = F.os_attente(fr)
                for j, q in enumerate([resp[0], resp[1], resp[2], resp[4]]): q.update(anim='attente', dir=d, i=j, nrm=nrm); frames.append(q)
            else: frames.append(fr)
        bilan[d] = dict(echelle=round(ech, 3), recouvrement_moyen=round(float(np.mean(ious)) * 100, 1), pire=round(float(np.min(ious)) * 100, 1), decalages=decs)
        print(d, bilan[d])
    meta = A.emballe(frames, pal, nom, dict(methode='b : mannequin 3D redessiné par IA, recalé et nettoyé', recalage=bilan, mesures=A.mesure(frames, pal, ref_hist)), t0)
    print(nom, meta['celluleL'], 'x', meta['celluleH'], 'ancre', meta['ancre'], round(time.time() - t0, 1), 's')

if __name__ == '__main__': main()
