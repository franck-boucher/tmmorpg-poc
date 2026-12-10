#!/usr/bin/env python3
"""Mesure du scintillement : différence moyenne entre images successives d'une rotation très lente (dépend de Pillow et numpy).
Une image stable change peu et régulièrement ; un décor qui scintille change beaucoup, par à-coups. usage : python outils/scintillement.py <dossier>..."""
import sys, glob
import numpy as np
from PIL import Image
for d in sys.argv[1:]:
    fs = sorted(glob.glob(d + '/*.png')); a = [np.asarray(Image.open(f).convert('L')).astype(np.float32) for f in fs]
    df = [np.abs(a[i + 1] - a[i]) for i in range(len(a) - 1)]; m = np.mean(df, axis=0)
    # à-coups : un pixel qui va et vient (signe du changement qui s'inverse d'une image à l'autre) scintille ; un pixel qui glisse ne s'inverse pas
    s = [a[i + 1] - a[i] for i in range(len(a) - 1)]; flip = np.mean([np.minimum(np.abs(s[i]), np.abs(s[i + 1])) * ((s[i] * s[i + 1]) < 0) for i in range(len(s) - 1)], axis=0)
    H, W = m.shape; th, tw = H // 9, W // 16; tiles = [(flip[j * th:(j + 1) * th, i * tw:(i + 1) * tw].mean(), i, j) for j in range(9) for i in range(16)]; tiles.sort(reverse=True)
    print(f"{d}: changement moyen {m.mean():.2f}/255 par image ; va-et-vient moyen {flip.mean():.3f}/255 ; pixels qui clignotent fort (>12/255) {100 * (flip > 12).mean():.3f} % ; pires zones (colonne, ligne sur 16x9) : " + ', '.join(f'({i},{j}) {v:.2f}' for v, i, j in tiles[:4]))
