#!/usr/bin/env python3
"""Montages pour le dossier : comparaison étiquetée, planche des sprites, 4 instants de l'animation.
Usage : python outils/montages.py [dossier des 4 captures anim*.png]   (Pillow)"""
import os, sys
from PIL import Image, ImageDraw, ImageFont
ICI = os.path.dirname(os.path.abspath(__file__)); os.chdir(os.path.join(ICI, '..'))
def font(sz):
    for p in ['/System/Library/Fonts/Supplemental/Georgia.ttf', '/System/Library/Fonts/Helvetica.ttc']:
        try: return ImageFont.truetype(p, sz)
        except Exception: pass
    return ImageFont.load_default()
base = '../../propositions-v2/p2-oubliance/concept-art/'
ims = [('1. La cible (image IA)', Image.open(base + '01-key-art.png')), ('2. Ancien rendu par le code (« Minecraft »)', Image.open(base + '05-rendu-code.png')), ('3. Finale : kit 3D + matières IA + sprites IA animés', Image.open('captures/meilleure-sans-interface.png'))]
W, H, pad, lab = 1200, 675, 14, 54
o = Image.new('RGB', (W * 3 + pad * 4, H + lab + pad * 2), (22, 22, 26)); d = ImageDraw.Draw(o); f = font(30)
for i, (t, im) in enumerate(ims):
    im = im.convert('RGB')
    if im.width / im.height > 16 / 9: nw = int(im.height * 16 / 9); im = im.crop(((im.width - nw) // 2, 0, (im.width - nw) // 2 + nw, im.height))
    x = pad + i * (W + pad); o.paste(im.resize((W, H), Image.LANCZOS), (x, pad + lab)); d.text((x + 4, pad + 8), t, fill=(233, 223, 200), font=f)
o.save('captures/comparaison.png')
ns = ['gardien', 'archere', 'mage', 'soigneuse', 'oublie', 'oubliee', 'chevalier']
sp = [Image.open('assets/sprites/%s.png' % n) for n in ns]
Wm = max(i.width for i in sp); Hm = sum(i.height for i in sp)
o = Image.new('RGB', (Wm, Hm), (58, 62, 70)); y = 0
for i in sp: o.paste(i, (0, y), i); y += i.height
o.resize((Wm * 2, Hm * 2), Image.NEAREST).save('captures/planche-sprites.png')
if len(sys.argv) > 1:
    fr = [Image.open(os.path.join(sys.argv[1], 'anim%d.png' % t)).crop((430, 400, 1230, 860)) for t in (3500, 5000, 6500, 8000)]
    o = Image.new('RGB', (1600, 920))
    for i, fz in enumerate(fr): o.paste(fz, ((i % 2) * 800, (i // 2) * 460))
    o.save('captures/animation.png')
