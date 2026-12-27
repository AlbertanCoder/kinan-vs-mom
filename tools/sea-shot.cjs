#!/usr/bin/env node
/* A picture of a World 12 level, the way he sees it (docs/BAHAMAS-KIT.md).
     node tools/sea-shot.cjs <level id> <col[,row]> <look 0|1> <phone|tablet|laptop|upright|small> <out.png> [keys]
   row: where his feet are put (left out: the surface or the ground there). keys: what is held before the picture, for example "down:30 right:40 kick:1"
   (key:frames, one after the other; right+down:40 holds two). Its own little server on a free port; needs only the Playwright of this machine. */
const http = require('http'), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const ROOT = path.join(__dirname, '..'), [, , id = '12-1', at = '2', look = '0', dev = 'phone', out = 'sea.png', keys = ''] = process.argv;
const DEV = { phone: { viewport: { width: 932, height: 430 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, small: { viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, tablet: { viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1.5 }, upright: { viewport: { width: 430, height: 932 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, laptop: { viewport: { width: 1440, height: 860 }, deviceScaleFactor: 1 } }[dev];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f.endsWith('/') ? f + 'index.html' : f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); });
module.exports = { DEV, ROOT, server, pw };
if (require.main === module) (async () => {
  await new Promise((ok) => server.listen(0, ok)); const port = server.address().port, b = await pw.chromium.launch(); let bad = [];
  try {
    const c = await b.newContext(Object.assign({ serviceWorkers: 'block' }, DEV)), p = await c.newPage(); p.on('pageerror', (e) => bad.push(String(e))); p.on('console', (m) => { if (m.type() === 'error' || /^(look|sea)/.test(m.text())) bad.push(m.text()); });
    await p.addInitScript(() => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: 'medium' })); const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => (window.__stop ? 0 : raf(f)); });
    await p.goto('http://localhost:' + port + '/index.html?devtools=1&look=' + look + (DEV.hasTouch ? '&touch=1' : '')); await p.waitForFunction(() => window.__k11 && window.KinanLevels && window.KinanLevels.ready);
    await p.evaluate((i) => window.__k11.playLevel(i), id); await p.waitForTimeout(look === '1' ? 1800 : 700);
    const [col, row] = at.split(',').map(Number);
    await p.evaluate(([c0, r0, ks]) => { const k = window.__k11; window.__stop = true; k.seaPut(c0, r0); k.step(24, {}); for (const q of ks.split(' ').filter(Boolean)) { const [n, f] = q.split(':'), o = { left: false, right: false, up: false, down: false, jump: false, fire: false }; for (const x of n.split('+')) if (x !== 'wait') o[x === 'kick' ? 'fire' : x] = true; k.step(Number(f) || 1, Object.assign(o, { tapJump: o.jump, tapFire: o.fire })); } k.drawOnce(); }, [col, Number.isFinite(row) ? row : null, keys]);
    await p.waitForTimeout(60); await p.screenshot({ path: out }); console.log(out, JSON.stringify(await p.evaluate(() => { const s = window.__k11.sea() || {}; return { d: s.d, breath: s.breath, toys: s.toys }; }))); if (bad.length) console.log('ERRORS', bad.slice(0, 6));
  } finally { await b.close(); server.close(); }
})();
