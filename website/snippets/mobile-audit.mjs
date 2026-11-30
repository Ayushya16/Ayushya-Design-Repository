// node mobile-audit.mjs <url> <outPrefix> <width> <height> [shots]
import { spawn } from 'node:child_process'; import { writeFileSync, mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
const [url, out, w = '390', h = '844', shots = '0'] = process.argv.slice(2); const W = +w, H = +h;
const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'cdp-'))}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms)); let t;
for (let i = 0; i < 50; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); if (t) break; } catch {} await sleep(200); }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.addEventListener('open', r)); let id = 0; const p = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && p.has(m.id)) { p.get(m.id)(m); p.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; p.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send('Runtime.evaluate', { expression: x, returnByValue: true })).result.result.value;
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
await send('Page.enable'); await send('Page.navigate', { url }); await sleep(4500);
// scroll through so reveal animations fire, then back to top
const total = await ev('document.documentElement.scrollHeight');
for (let y = 0; y < total; y += H) { await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(250); }
await sleep(1200); await ev("window.scrollTo({top:0,behavior:'instant'})"); await sleep(400);
const report = await ev(`(() => {
  const vw = innerWidth, out = [], small = [];
  const scroller = el => { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX) && p !== document.body && p !== document.documentElement) return true; } return false; };
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('#intro, #probe, svg')) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.position === 'fixed') continue;
    if ((r.right > vw + 1 || r.left < -1) && !scroller(el)) out.push((el.tagName + '.' + (el.className.baseVal ?? el.className)).slice(0, 70) + ' [' + Math.round(r.left) + '..' + Math.round(r.right) + ']');
    if (el.matches('a, button, [role=tab], input, select, textarea, summary') && !el.closest('p, li > p')) {
      const inText = el.tagName === 'A' && getComputedStyle(el).display === 'inline';
      if (!inText && (r.height < 24 || r.width < 24)) small.push((el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 30) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    }
  }
  return { scrollWidth: document.documentElement.scrollWidth, vw, overflow: [...new Set(out)].slice(0, 15), smallTargets: [...new Set(small)].slice(0, 20), height: document.documentElement.scrollHeight };
})()`);
console.log(JSON.stringify(report));
for (let i = 0, y = 0; i < +shots && y < report.height; i++, y += H) {
  await ev(`window.scrollTo({top:${y},behavior:'instant'})`); await sleep(500);
  const s = await send('Page.captureScreenshot', { format: 'jpeg', quality: 55 });
  writeFileSync(`${out}-${String(i).padStart(2, '0')}.jpg`, Buffer.from(s.result.data, 'base64'));
}
ws.close(); proc.kill();
