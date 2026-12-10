#!/usr/bin/env python3
"""Carte du scintillement : la première image assombrie, les pixels qui clignotent en orange. usage : python outils/carte-scintillement.py <dossier> <sortie.png>"""
import sys, glob, numpy as np
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + '/*.png')); a = [np.asarray(Image.open(f).convert('L')).astype(np.float32) for f in fs]
s = [a[i + 1] - a[i] for i in range(len(a) - 1)]; flip = np.mean([np.minimum(np.abs(s[i]), np.abs(s[i + 1])) * ((s[i] * s[i + 1]) < 0) for i in range(len(s) - 1)], axis=0)
base = np.asarray(Image.open(fs[0]).convert('RGB')).astype(np.float32) * 0.45
base[..., 0] = np.clip(base[..., 0] + flip * 14, 0, 255); base[..., 1] = np.clip(base[..., 1] + flip * 4, 0, 255)
Image.fromarray(base.astype(np.uint8)).save(sys.argv[2])
