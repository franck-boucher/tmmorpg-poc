// Mesure de performance : lance Chrome sans écran avec la vraie carte graphique, attend le banc (?bench=N) et lit son résultat.
// usage : node outils/bench.mjs [N] ["paramètres en plus"] [metal|swiftshader]   (serveur : python3 -m http.server 8810)
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const N = process.argv[2] || 40, extra = process.argv[3] || '', mode = process.argv[4] || 'metal', port = 9333 + Math.floor(Math.random() * 500);
const args = ['--headless=new', `--remote-debugging-port=${port}`, '--window-size=1600,900', '--hide-scrollbars', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'banc-'))}`,
  ...(mode === 'metal' ? ['--use-angle=metal', '--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), `http://localhost:8810/?bench=${N}${extra ? '&' + extra : ''}`];
const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args, { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  for (let i = 0; i < 40; i++) {
    await sleep(1500);
    let tabs; try { tabs = await (await fetch(`http://localhost:${port}/json`)).json(); } catch { continue; }
    const tab = tabs.find(t => t.url.includes('bench')); if (!tab) continue;
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    const txt = await new Promise(ok => { ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: 'window.__bench || ""' } })); ws.onmessage = e => ok(JSON.parse(e.data).result?.result?.value); });
    ws.close();
    if (txt) { console.log(txt); break; }
  }
} finally { ch.kill(); }
