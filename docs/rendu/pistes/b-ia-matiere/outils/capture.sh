#!/bin/sh
# usage : outils/capture.sh <sortie.png> [paramètres d'URL]
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=1600,900 --virtual-time-budget=9000 --screenshot="$1" "http://localhost:8802/?$2" 2>/dev/null
