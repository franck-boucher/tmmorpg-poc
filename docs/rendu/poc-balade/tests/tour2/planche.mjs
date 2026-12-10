// planche.mjs sortie.png cols largeur fichiers... : planche-contact de captures
import { ouvrir, pause, CAP } from './lib.mjs'; import fs from 'node:fs';
const [out, cols, w, ...files] = process.argv.slice(2); const b = await ouvrir({ logiciel: true }), p = await b.newPage(); const W = +w, H = Math.round(W * 9 / 16), C = +cols;
await p.setViewport({ width: C * W, height: Math.ceil(files.length / C) * H });
await p.setContent(`<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(${C},${W}px)">` + files.map(f => `<div style="position:relative;width:${W}px;height:${H}px"><img src="data:image/png;base64,${fs.readFileSync(f.startsWith('/') ? f : CAP + f).toString('base64')}" style="width:${W}px;height:${H}px;object-fit:cover"><span style="position:absolute;left:4px;top:2px;color:#fff;font:12px monospace;background:#000a">${f.split('/').pop()}</span></div>`).join('') + '</body>');
await pause(500); await p.screenshot({ path: CAP + out }); await b.close();
