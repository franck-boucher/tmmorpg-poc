"""Planche de contrôle des rendus 3D bruts (avant fabrique). Usage : python outils/planche_brute.py <sortie.png> [directions...]"""
import sys
from PIL import Image
D = sys.argv[2:] or ['S', 'SO', 'O', 'NO', 'N', 'NE', 'E', 'SE']; T = 300
W = Image.new('RGB', (12 * T, len(D) * T), (122, 127, 134))
for r, d in enumerate(D):
    for c in range(12):
        nom = f'rendus/attente_{d}_{c}.png' if c < 4 else f'rendus/marche_{d}_{c - 4}.png'
        im = Image.open(nom).crop((84, 168, 684, 768)).resize((T, T), Image.LANCZOS); W.paste(im, (c * T, r * T), im)
W.save(sys.argv[1])
