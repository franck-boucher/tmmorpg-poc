"""Planche mannequin pour l'IA (variante b) : 3 x 3 poses d'une direction (1 attente + 8 marche) sur fond vert, 2048 x 2048.
Usage : python outils/mannequin.py S SO ...   -> assets/mannequins/mannequin_<dir>.png"""
import sys, os
from PIL import Image
os.makedirs('assets/mannequins', exist_ok=True)
CADRE = (84, 144, 684, 744)   # dans le rendu de 768 x 768
for d in sys.argv[1:]:
    W = Image.new('RGBA', (1800, 1800), (0, 255, 0, 255))   # chaque pose est recadrée sur 600 x 600 (boîte CADRE), pour que le personnage soit grand
    noms = [f'rendus/attente_{d}_0.png'] + [f'rendus/marche_{d}_{i}.png' for i in range(8)]
    for k, n in enumerate(noms):
        im = Image.open(n).convert('RGBA'); W.alpha_composite(im.crop(CADRE), ((k % 3) * 600, (k // 3) * 600))
    W.convert('RGB').resize((2048, 2048), Image.LANCZOS).save(f'assets/mannequins/mannequin_{d}.png')
# référence de style réduite (la planche validée de la finale, 1re rangée)
im = Image.open('assets/src/f-g5-gardien-planche.png'); w, h = im.size
im.crop((0, 0, w, h // 3)).resize((1600, round(1600 * (h // 3) / w)), Image.LANCZOS).save('assets/mannequins/style.png')
