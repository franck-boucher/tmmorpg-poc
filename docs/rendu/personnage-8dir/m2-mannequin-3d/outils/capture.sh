#!/bin/sh
# Usage : outils/capture.sh <fichier.png> "<page?paramètres>" [largeur,hauteur]   (serveur : python3 -m http.server 8822)
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=${3:-1600,900} --virtual-time-budget=${VT:-9000} --enable-logging=stderr --v=0 --screenshot="$1" "http://localhost:8822/$2" 2>&1 | grep -E "CONSOLE|Uncaught" | grep -v "GPU stall" | head -12
