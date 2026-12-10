#!/bin/zsh
# Un tour de la boucle "capturer, regarder, corriger" pour un asset : ./tour.sh <asset> <n° du tour> [recadrage de la référence x,y,w,h en fractions] [référence]
# Produit comparaisons/<asset>-tourN.png (rendu du code seul) et comparaisons/<asset>-tourN-cote-a-cote.png (référence IA | code + mesure).
cd "$(dirname "$0")"; A=$1; N=$2; CROP=$3; REF=${4:-$A}; PORT=8803
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CH" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=800,887 --virtual-time-budget=6000 --enable-logging=stderr --screenshot=comparaisons/$A-tour$N.png "http://localhost:$PORT/asset.html?a=$A" 2>&1 | grep -E "CONSOLE" | grep -v "GPU stall" | head -5
"$CH" --headless=new --hide-scrollbars --window-size=1600,1000 --virtual-time-budget=3000 --screenshot=comparaisons/$A-tour$N-cote-a-cote.png "http://localhost:$PORT/compare.html?ref=assets/refs/ref-$REF.png&out=comparaisons/$A-tour$N.png&label=$A%20tour%20$N${CROP:+&crop=$CROP}" 2>/dev/null
"$CH" --headless=new --virtual-time-budget=3000 --dump-dom "http://localhost:$PORT/compare.html?ref=assets/refs/ref-$REF.png&out=comparaisons/$A-tour$N.png&label=$A%20tour%20$N${CROP:+&crop=$CROP}" 2>/dev/null | awk '/<div id="m">/{f=1} f{print} /<\/div>/{if(f)exit}' | sed 's/<[^>]*>//g' | tee -a comparaisons/mesures.txt
