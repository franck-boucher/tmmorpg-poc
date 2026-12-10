#!/bin/sh
# Usage : PY=<python avec Pillow> outils/capture.sh <fichier.png> "<paramètres d'URL>" [largeur] [hauteur]
# Chrome sans écran retire 87 px à la hauteur demandée : on demande 87 px de plus, puis on recadre (sans toucher aux couleurs).
L=${3:-1600}; H=${4:-900}
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=$L,$((H+87)) --virtual-time-budget=${VT:-9000} --enable-logging=stderr --v=0 --screenshot="$1" "http://localhost:8806/?$2" 2>&1 | grep -E "CONSOLE|Uncaught" | grep -v "GPU stall" | head -12
${PY:-python3} -c "
import sys
from PIL import Image
im = Image.open(sys.argv[1]); im.crop((0, 0, int(sys.argv[2]), int(sys.argv[3]))).save(sys.argv[1]); print(Image.open(sys.argv[1]).size)" "$1" $L $H
