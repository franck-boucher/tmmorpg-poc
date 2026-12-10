// Range des captures en grille dans une seule image. usage : node outils/montage.mjs <sortie.png> <colonnes> <largeur de case> <fichier>...
import { ouvrir, BASE } from './chrome.mjs';
import { resolve, basename, relative } from 'node:path';
const racine = new URL('..', import.meta.url).pathname;   // les fichiers sont servis par le serveur du POC
const [out, cols, w, ...f] = process.argv.slice(2), b = await ouvrir({ logiciel: true, w: cols * (+w + 4) + 4, h: 400 }), p = await b.newPage();
await p.goto(BASE + 'vendor/', { waitUntil: 'load' }).catch(() => {}); await p.setContent(`<body style="margin:4px;background:#14161b;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:4px;font:12px Menlo;color:#e9dfc8">` +
  f.map(x => `<div><img src="${BASE + relative(racine, resolve(x))}" style="width:${w}px;display:block;image-rendering:pixelated"><div>${basename(x, '.png')}</div></div>`).join('') + '</body>', { waitUntil: 'networkidle0' });
await (await p.$('body')).screenshot({ path: out }); await b.close();
