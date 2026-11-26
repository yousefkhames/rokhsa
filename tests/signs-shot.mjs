// Full sign library (all signs on one tall image). Usage: node tests/signs-shot.mjs <base-url> <out.png>
import puppeteer from 'puppeteer-core';
const [base, out] = [process.argv[2] || 'http://127.0.0.1:8765/', process.argv[3] || 'docs/screenshots/learn-signs-all-en.png'];
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const p = await b.newPage(); await p.setViewport({ width: 1000, height: 800, deviceScaleFactor: 1 });
await p.evaluateOnNewDocument(() => { try { if (!localStorage.getItem('rokhsa.v1')) localStorage.setItem('rokhsa.v1', JSON.stringify({ settings: { lang: 'en' } })); } catch (e) {} });
await p.goto(base + '#/learn', { waitUntil: 'networkidle0' });
const n = await p.$$eval('[class*="sign"], .sg, .card', e => e.length);
const count = await p.evaluate(() => document.querySelectorAll('main svg').length);
console.log('svg in main:', count);
await p.screenshot({ path: out, fullPage: true });
await b.close();
