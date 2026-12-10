// Mesure de performance : lance Chrome sans tête, attend le banc d'essai (?bench=N) et lit son résultat.
// usage : node outils/bench.mjs [metal|swiftshader] [N]
import { spawn } from 'node:child_process';
const mode = process.argv[2] || 'metal', N = process.argv[3] || 200, port = 9333 + Math.floor(Math.random() * 500);
const args = ['--headless=new', `--remote-debugging-port=${port}`, '--window-size=1600,900', '--hide-scrollbars', `--user-data-dir=/tmp/bench-chrome-${port}`,
  ...(mode === 'metal' ? ['--use-angle=metal', '--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), `http://localhost:8802/?bench=${N}`];
const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args, { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
try {
  for (let i = 0; i < 40; i++) {
    await sleep(1500);
    let tabs; try { tabs = await (await fetch(`http://localhost:${port}/json`)).json(); } catch { continue; }
    const tab = tabs.find(t => t.url.includes('bench')); if (!tab) continue;
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    const txt = await new Promise(ok => { ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: 'Runtime.evaluate', params: { expression: "(document.getElementById('bench')||{}).textContent || ('ERR ' + document.getElementById('err').textContent)" } })); ws.onmessage = e => ok(JSON.parse(e.data).result?.result?.value); });
    ws.close();
    if (txt && txt.startsWith('BENCH')) { console.log(txt); break; }
    if (txt && txt.length > 5) { console.log(txt); break; }
  }
} finally { ch.kill(); }
