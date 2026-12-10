// Ouvre la page dans Chrome sans écran (avec le vrai GPU si possible), relève les erreurs console et la mesure de performance.
// usage : node outils/mesure.mjs [url] [--logiciel]
import { spawn } from 'node:child_process';
const url = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'http://localhost:8805/';
const logiciel = process.argv.includes('--logiciel');
const port = 9333 + Math.floor(Math.random() * 200);
const args = ['--headless=new', `--remote-debugging-port=${port}`, '--window-size=1600,900', '--hide-scrollbars', '--no-first-run', `--user-data-dir=/tmp/mesure-chrome-${port}`,
  ...(logiciel ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--enable-gpu', '--use-angle=metal']), 'about:blank'];
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args, { stdio: 'ignore' });
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  let cibles;
  for (let k = 0; k < 40; k++) { await attendre(250); try { cibles = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch {} }
  const page = cibles.find((c) => c.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const attente = new Map(); const erreurs = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data);
    if (d.id && attente.has(d.id)) { attente.get(d.id)(d.result); attente.delete(d.id); }
    if (d.method === 'Runtime.exceptionThrown') erreurs.push('exception : ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text));
    if (d.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(d.params.type)) erreurs.push(d.params.type + ' : ' + d.params.args.map((a) => a.value ?? a.description).join(' '));
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') erreurs.push('journal : ' + d.params.entry.text + ' ' + (d.params.entry.url || '')); };
  const envoi = (method, params = {}) => new Promise((r) => { const i = ++id; attente.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await envoi('Runtime.enable'); await envoi('Log.enable'); await envoi('Page.enable');
  await envoi('Page.navigate', { url }); await attendre(9000);
  const ev = async (expr) => (await envoi('Runtime.evaluate', { expression: expr, returnByValue: true })).result.value;
  console.log('mesure  :', await ev('document.documentElement.dataset.mesure'));
  console.log('gpu     :', await ev(`(() => { const g = document.querySelector('canvas').getContext('webgl2'); const e = g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'inconnu'; })()`));
  console.log('erreurs :', erreurs.length ? erreurs : 'aucune');
  ws.close();
} finally { chrome.kill(); }
