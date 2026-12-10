#!/bin/sh
# usage : capture.sh <sortie.png> <url> [largeur,hauteur] [budget ms]
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=${3:-1600,900} --virtual-time-budget=${4:-9000} --screenshot="$1" "$2" 2>&1 | grep -v -E "^$|DevTools|bytes written|CVDisplayLink|allocator|ReadPixels|ailbox|installwebapp|install source" | head -20
