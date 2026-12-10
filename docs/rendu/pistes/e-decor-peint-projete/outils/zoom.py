# usage : python zoom.py image.png x0 y0 x1 y1 facteur sortie.png  (agrandit une zone pour l'inspecter)
import sys
from PIL import Image
f, x0, y0, x1, y1, k, out = sys.argv[1], *map(int, sys.argv[2:7]), sys.argv[7]
im = Image.open(f).convert('RGB').crop((x0, y0, x1, y1)); im.resize((im.width * k, im.height * k), Image.NEAREST).save(out)
