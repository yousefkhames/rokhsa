// Real-browser click-through. Usage: node tests/e2e.mjs <base-url> [screenshot-dir]
// Launches headless Chrome, drives the UI over the DevTools protocol (no dependencies).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.argv[2] || 'http://127.0.0.1:8080/';
const SHOTS = process.argv[3] || '';
const PORT = 9300 + Math.floor(Math.random() * 500);
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const chrome = spawn(process.env.CHROME || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/rokhsa-cdp-${PORT}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const p = list.find((x) => x.type === 'page');
      if (p) return p.webSocketDebuggerUrl;
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error('chrome did not start');
}

let id = 0; const pending = new Map(); const errors = [];
const ws = new WebSocket(await getWs());
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pending.has(d.id)) { const { res, rej } = pending.get(d.id); pending.delete(d.id); d.error ? rej(new Error(d.error.message)) : res(d.result); }
  else if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.text + ' ' + (d.params.exceptionDetails.exception?.description || ''));
  else if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push('console.error ' + d.params.args.map((a) => a.value || a.description).join(' '));
});
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('eval failed: ' + expr + ' :: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};
const click = (sel) => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}); if(!e) throw new Error('missing '+${JSON.stringify(sel)}); e.click(); return true})()`);
const exists = (sel) => ev(`!!document.querySelector(${JSON.stringify(sel)})`);
const text = (sel) => ev(`document.querySelector(${JSON.stringify(sel)})?.textContent||''`);
const count = (sel) => ev(`document.querySelectorAll(${JSON.stringify(sel)}).length`);
async function waitFor(sel, ms = 4000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await exists(sel)) return; await sleep(80); } throw new Error('timeout waiting for ' + sel); }
async function shot(name) {
  if (!SHOTS) return;
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${SHOTS}/${name}.png`, Buffer.from(r.data, 'base64'));
}
const results = []; let failed = 0;
function check(name, ok, extra = '') { results.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : '')); if (!ok) failed++; }

async function nav(hash) { await ev(`location.hash=${JSON.stringify(hash)}`); await sleep(150); }
async function answerAll(n, pickFirst = true) {
  for (let i = 0; i < n; i++) {
    await waitFor('.opt');
    await click(pickFirst ? '.opt' : '.opt:nth-child(2)');
    await sleep(60);
    await click('[data-act="next"]');
    await sleep(100);
  }
}

try {
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Page.navigate', { url: BASE });
  await waitFor('.hero');
  await ev('localStorage.clear()');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.confirm=()=>true' });
  await send('Page.navigate', { url: BASE });
  await waitFor('.hero');

  // language + direction
  const lang0 = await ev('document.documentElement.lang');
  await click('#lang-btn'); await sleep(100);
  const lang1 = await ev('document.documentElement.lang'), dir1 = await ev('document.documentElement.dir');
  check('language toggles and flips direction', lang0 !== lang1 && dir1 === (lang1 === 'ar' ? 'rtl' : 'ltr'), `${lang0}->${lang1} ${dir1}`);
  if (lang1 !== 'ar') { await click('#lang-btn'); await sleep(100); }
  check('Arabic UI shows the disclaimer', (await text('.notice')).includes('وليست الامتحان الرسمي'));
  await shot('01-home-ar');
  await click('#lang-btn'); await sleep(100);
  check('English UI shows the disclaimer', (await text('.notice')).toLowerCase().includes('not the official exam'));
  await shot('02-home-en');

  // smart practice
  await click('[data-act="smart"]'); await waitFor('.qcard');
  check('smart practice opens a question with options', (await count('.opt')) === 4);
  await click('.opt'); await waitFor('.fb');
  check('feedback with explanation appears after answering', (await text('.fb')).length > 20);
  check('next is enabled after answer', await ev('!document.querySelector(\'[data-act="next"]\').disabled'));
  await shot('03-quiz-feedback');
  await click('[data-act="next"]'); await sleep(100);
  await answerAll(9);
  await waitFor('.scorering');
  check('results page after 10 questions', (await count('.rev')) === 10);
  const st = JSON.parse(await ev('localStorage.getItem("rokhsa.v1")'));
  check('progress saved to localStorage', Object.keys(st.cards).length === 10 && st.history.length === 1);
  await shot('04-results');

  // mistakes appear
  let mistakes = Object.values(st.cards).filter((c) => c.lastWrong).length;
  for (let k = 0; k < 3 && mistakes === 0; k++) { await nav('#/practice'); await click('[data-act="smart"]'); await answerAll(10); await waitFor('.scorering'); mistakes = Object.values(JSON.parse(await ev('localStorage.getItem("rokhsa.v1")')).cards).filter((c) => c.lastWrong).length; }
  check('wrong answers become reviewable mistakes', mistakes > 0, String(mistakes));
  await nav('#/practice');
  check('mistake count badge shows on practice screen', (await text('[data-act="mistakes"] .pill')).trim().length > 0);
  await click('[data-act="mistakes"]'); await waitFor('.qcard');
  check('mistake review session starts', await exists('.opt'));
  await ev('window.confirm=()=>true');
  await click('[data-act="quit"]'); await sleep(150);

  // exam simulation
  await nav('#/practice'); await click('[data-act="exam"]'); await waitFor('#timer');
  check('exam shows a countdown timer', /\d/.test(await text('#timer')));
  await click('.opt'); await sleep(60);
  check('exam hides feedback until the end', !(await exists('.fb')));
  await click('[data-act="next"]'); await answerAll(9);
  await waitFor('.scorering');
  check('exam ends with a graded result', (await text('.pill.go, .pill.stop')).length > 3);

  // learn
  await nav('#/learn'); await waitFor('.signcard');
  const total = await count('.signcard');
  await ev(`(()=>{const i=document.getElementById('sign-search'); i.value='stop'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`); await sleep(200);
  const filtered = await count('.signcard');
  check('sign search filters the library', filtered > 0 && filtered < total, `${filtered}/${total}`);
  await click('.signcard'); await waitFor('.modal');
  check('sign detail opens with meaning', (await text('.modal')).length > 30);
  await shot('05-sign-modal');
  await click('[data-act="closem"]'); await sleep(100);
  check('sign detail closes', !(await exists('.modal')));
  await ev(`(()=>{const i=document.getElementById('sign-search'); i.value=''; i.dispatchEvent(new Event('input',{bubbles:true}));})()`); await sleep(150);
  await shot('06-learn-signs');
  await click('[data-act="seg"][data-v="rules"]'); await waitFor('.speedrow');
  check('rules sheet shows speed table', (await count('.speedrow')) === 5);
  await shot('07-learn-rules');

  // sign drill
  await nav('#/practice'); await click('[data-act="signs"]'); await waitFor('.qcard');
  await shot('08-sign-drill');
  await click('[data-act="quit"]'); await sleep(150);

  // keyboard answering and image-option questions
  await nav('#/practice'); await click('[data-act="signs"]'); await waitFor('.qcard');
  await ev(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'2'}))`); await sleep(120);
  check('keyboard key answers a question', await exists('.fb'));
  await ev(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))`); await sleep(120);
  check('Enter moves to the next question', (await text('.count')).includes('2'));
  let sawImg = false; for (let i = 0; i < 25 && !sawImg; i++) { sawImg = await exists('.opts.imgs'); if (!sawImg) { await click('.opt'); await sleep(50); await click('[data-act="next"]'); await sleep(90); } }
  check('sign-picture question renders four sign images', sawImg && (await count('.opts.imgs .opt svg')) === 4);
  await click('[data-act="quit"]'); await sleep(150);

  // mark a question
  await nav('#/practice'); await click('[data-act="smart"]'); await waitFor('.star');
  await click('.star'); await sleep(100);
  check('star marks a question', Object.keys(JSON.parse(await ev('localStorage.getItem("rokhsa.v1")')).marks).length === 1);
  await click('[data-act="quit"]'); await sleep(150);

  // stats + settings
  await nav('#/stats'); await waitFor('.trow');
  check('stats show topic rows', (await count('.trow')) === 9);
  await shot('09-stats');
  await nav('#/more'); await waitFor('#goal');
  await click('[data-act="set"][data-k="theme"][data-v="dark"]'); await sleep(100);
  check('dark theme applies', (await ev('document.documentElement.dataset.theme')) === 'dark');
  await shot('10-more-dark');
  await click('[data-act="set"][data-k="theme"][data-v="light"]');
  await ev(`(()=>{const g=document.getElementById('goal'); g.value='25'; g.dispatchEvent(new Event('change',{bubbles:true}));})()`);
  check('daily goal saved', JSON.parse(await ev('localStorage.getItem("rokhsa.v1")')).settings.goal === 25);
  const exp = await ev(`(()=>{ const s=window.__rokhsa.state(); return RokhsaCore.importJSON(RokhsaCore.exportJSON(s)).settings.goal })()`);
  check('export then import round trip', exp === 25);

  // reload keeps progress
  await send('Page.navigate', { url: BASE }); await waitFor('.hero');
  check('progress survives reload', Object.keys(JSON.parse(await ev('localStorage.getItem("rokhsa.v1")')).cards).length >= 10);
  await click('[data-act="set"]').catch(() => {});

  // desktop layout
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  await sleep(200); await shot('11-desktop-home');
  const overflow = await ev('document.documentElement.scrollWidth > document.documentElement.clientWidth');
  check('no horizontal overflow on desktop', !overflow);
  await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
  await nav('#/learn'); await sleep(250);
  check('no horizontal overflow at 360px', !(await ev('document.documentElement.scrollWidth > document.documentElement.clientWidth')));
  check('no script errors during the run', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  check('click-through completed', false, e.message);
} finally {
  console.log(results.join('\n'));
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  try { ws.close(); } catch { /* ignore */ }
  chrome.kill();
  process.exit(failed ? 1 : 0);
}
