#!/usr/bin/env python3
"""Planche de comparaison des modes de calage : gros plans agrandis au plus proche voisin (dépend de Pillow).
usage : python outils/montage-calage.py captures/calage captures/calage-comparaison.png"""
import sys
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
modes = [('libre', 'aucun (temoin)'), ('lisse', 'net lisse, taille libre'), ('adaptatif', 'adaptatif (defaut)'), ('paliers', 'paliers entiers, lisse'), ('entier', 'pixel entier (finale)')]
zooms = ['31', '22', '17.5', '9.3']; C = 380
W = Image.new('RGB', (len(modes) * (C + 8) + 8, len(zooms) * (C + 8) + 40), (20, 20, 24)); d = ImageDraw.Draw(W)
for i, (m, nom) in enumerate(modes):
    d.text((12 + i * (C + 8), 12), nom, fill=(240, 220, 160))
    for j, z in enumerate(zooms):
        im = Image.open(f'{src}/{m}-z{z}.png').convert('RGB').resize((C, C), Image.NEAREST)
        W.paste(im, (8 + i * (C + 8), 36 + j * (C + 8)))
W.save(out)
