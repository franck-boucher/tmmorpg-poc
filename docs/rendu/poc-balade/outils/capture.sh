#!/bin/sh
# Usage : outils/capture.sh <fichier.png> "<paramètres d'URL>"   (serveur : ./lancer.sh)
# Capture sans écran, rendu logiciel (lent mais identique partout). ui=0 masque le panneau, le compteur et l'aide.
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=1600,900 --virtual-time-budget=${VT:-9000} --enable-logging=stderr --v=0 --screenshot="$1" "http://localhost:8820/?$2" 2>&1 | grep -E "CONSOLE|Uncaught" | grep -v "GPU stall" | head -12
