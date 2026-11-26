// Takes the README screenshots against a running copy of the app, with a realistic seeded progress state.
// Usage: node tests/screenshots.mjs <base-url> <out-dir>
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:8765/';
const OUT = process.argv[3] || 'docs/screenshots';
mkdirSync(OUT, { recursive: true });
const PORT = 9800 + Math.floor(Math.random() * 100);
const chrome = spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/rokhsa-shot-${PORT}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
for (let i = 0; i < 50 && !ws; i++) {
  try { const p = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((x) => x.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch { await sleep(200); }
}
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result); pending.delete(d.id); } });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`${OUT}/${name}.png`, Buffer.from(r.data, 'base64')); console.log('saved', name); };
const click = (s) => ev(`document.querySelector(${JSON.stringify(s)}).click()`);
const setLang = async (l) => { await ev(`(()=>{const s=window.__rokhsa.state(); s.settings.lang='${l}'; localStorage.setItem('rokhsa.v1', JSON.stringify(s));})()`); await send('Page.navigate', { url: BASE }); await sleep(700); };

await send('Page.enable'); await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.confirm=()=>true' });
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: BASE }); await sleep(800);
await ev('localStorage.clear()');
await send('Page.navigate', { url: BASE }); await sleep(800);

// seed a believable learner: 9 active days, ~55% of the bank mastered, a few fresh mistakes
await ev(`(()=>{
  const C = RokhsaCore, s = window.__rokhsa.state(), bank = window.__rokhsa.bank, DAY = C.DAY, now = Date.now();
  let k = 0;
  bank.forEach((q, i) => {
    if (i % 9 === 4) return;               // leave some unseen
    const ok = (i * 7) % 11 !== 0;         // a few wrong
    const reps = ok ? 3 + (i % 3) : 1;
    for (let r = 0; r < reps; r++) C.record(s, q.id, ok || r < reps - 1, now - (9 - (i % 9)) * DAY + r * 1000);
    k++;
  });
  const sev = [18, 22, 15, 30, 26, 12, 20, 28, 14];
  sev.forEach((n, d) => { const key = C.dayKey(now - (8 - d) * DAY); s.days[key] = { n: n, ok: Math.round(n * (0.62 + d * 0.035)) }; });
  s.days[C.dayKey(now)] = { n: 7, ok: 6 };
  [['exam', 10, 7], ['smart', 10, 8], ['topic', 10, 9], ['smart', 10, 8], ['mistakes', 6, 5]].forEach((h, i) => C.addSession(s, { mode: h[0], n: h[1], ok: h[2], at: now - i * 0.7 * DAY }));
  s.settings.goal = 15;
  localStorage.setItem('rokhsa.v1', JSON.stringify(s));
})()`);

await setLang('ar'); await shot('home-ar');
await setLang('en'); await sleep(200); await shot('home-en');

// quiz with feedback: a sign question, answered
await click('[data-act="topic"][data-topic="signs"]'); await sleep(300);
for (let i = 0; i < 12; i++) { if (await ev(`!!document.querySelector('.qsign')`)) break; await click('.opt'); await sleep(80); await click('[data-act="next"]'); await sleep(120); }
await click('.opt'); await sleep(200); await shot('quiz-sign-en');
await click('[data-act="quit"]'); await sleep(200);

await ev('location.hash="#/learn"'); await sleep(300); await shot('learn-signs-en');
await click('[data-act="seg"][data-v="rules"]'); await sleep(300); await shot('learn-rules-en');
await ev('location.hash="#/stats"'); await sleep(300); await shot('progress-en');
await setLang('ar'); await ev('location.hash="#/practice"'); await sleep(300); await shot('practice-ar');
await ev('location.hash="#/learn"'); await sleep(300); await shot('learn-signs-ar');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
await setLang('en'); await ev('location.hash="#/home"'); await sleep(400); await shot('desktop-home-en');
ws.close(); chrome.kill(); process.exit(0);
