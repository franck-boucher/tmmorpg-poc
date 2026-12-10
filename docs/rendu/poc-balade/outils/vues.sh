#!/bin/sh
# Les points de vue de contrôle, avec la vraie carte graphique. usage : outils/vues.sh <préfixe> ["paramètres en plus"]
cd "$(dirname "$0")/.."; P="captures/$1"; X="ui=0&t=12${2:+&$2}"
node outils/photo.mjs "$P-ouverture.png" "$X" "$P-place.png" "$X&x=0&z=3" "$P-ruelle.png" "$X&x=-20&z=-5&zoom=7&tangage=14&regard=180" "$P-haut-escalier.png" "$X&x=3.5&z=-15.2&zoom=19&tangage=11&lacet=150&regard=150" \
  "$P-porte.png" "$X&x=15&z=-2.6&zoom=5.5&tangage=5&lacet=-6" "$P-large.png" "$X&x=0&z=6&zoom=32&tangage=24&lacet=-25" "$P-ciel.png" "$X&x=0&z=14&zoom=26&tangage=2&lacet=-12" \
  "$P-contre-jour.png" "$X&x=2&z=2&zoom=18&tangage=5&lacet=115" "$P-cour.png" "$X&x=-22&z=-16&zoom=14&tangage=16&lacet=-140" "$P-rue-ouest.png" "$X&x=-24&z=1.5&zoom=13&tangage=10&lacet=90" \
  "$P-rue-est.png" "$X&x=20&z=0&zoom=16&tangage=12&lacet=-80&regard=90" "$P-esplanade.png" "$X&x=-7&z=-17&zoom=20&tangage=8&lacet=-150&regard=200" "$P-nuit.png" "$X&heure=nuit" "$P-jour-gris.png" "$X&heure=gris"
