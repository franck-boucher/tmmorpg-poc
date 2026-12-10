#!/bin/sh
# Lance le POC : un petit serveur de fichiers, rien à compiler. Ctrl+C pour arrêter.
cd "$(dirname "$0")"
PORT="${1:-8820}"
echo "POC balade : http://localhost:$PORT/"
echo "  mesure automatique : http://localhost:$PORT/?bench=1"
exec python3 -m http.server "$PORT"
