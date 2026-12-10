"""Planche de contrôle : l'atlas final (variante b) agrandi x2 sur fond neutre, avec le nom de chaque ligne, et la variante a à côté.
Usage : python outils/planche.py  -> captures/planche.png"""
import json
from PIL import Image, ImageDraw, ImageFont
POLICE = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 13)
Z = 2
def pan(nom):
    m = json.load(open(f'sprites/{nom}.json')); im = Image.open(f'sprites/{nom}.png'); C, H = m['celluleL'], m['celluleH']
    W = Image.new('RGBA', (90 + 12 * C * Z, 8 * H * Z + 30), (122, 127, 134, 255)); d = ImageDraw.Draw(W)
    d.text((8, 8), f"{nom} — {m['methode']} — attente (4 images) puis marche (8 images), x{Z}", fill=(20, 22, 26), font=POLICE)
    for r, dr in enumerate(m['directions']):
        d.text((8, 30 + r * H * Z + H), dr, fill=(20, 22, 26), font=POLICE)
        for k, (a, n) in enumerate((('attente', 4), ('marche', 8))):
            l = m['lignes'][f'{a}_{dr}']
            for i in range(n):
                t = im.crop((i * C, l * H, (i + 1) * C, (l + 1) * H)).resize((C * Z, H * Z), Image.NEAREST)
                W.alpha_composite(t, (90 + (k * 4 + i) * C * Z, 30 + r * H * Z))
    return W
b, a = pan('gardien'), pan('gardien_a')
W = Image.new('RGB', (b.width, b.height + a.height + 6), (40, 42, 46)); W.paste(b.convert('RGB'), (0, 0)); W.paste(a.convert('RGB'), (0, b.height + 6)); W.save('captures/planche.png')
n = Image.open('sprites/gardien_n.png'); n.resize((n.width * 2, n.height * 2), Image.NEAREST).crop((0, 0, n.width * 2, n.height)).save('captures/normales.png')
