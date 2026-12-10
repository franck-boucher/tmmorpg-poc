#!/bin/zsh
# Capture la scène : ./capture.sh <nom de fichier dans captures/> [paramètres d'URL]
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=1600,900 --virtual-time-budget=9000 --enable-logging=stderr --screenshot=captures/$1 "http://localhost:8803/${2}" 2>&1 | grep -E "CONSOLE|Uncaught" | grep -v "GPU stall" | head -8
