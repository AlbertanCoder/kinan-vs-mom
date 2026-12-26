#!/usr/bin/env node
/* Lets the sea robot play a route and says what happened (docs/BAHAMAS-KIT.md).
     node tools/sea-run.cjs <level id> <route file .js> [look 0|1] [port] [folder for pictures, one every 4 seconds of play]
   The route file says window.seaRoute = (R, K) => { R.walk(...); R.swim(...); return anything; }; (the same file as the level's browser test uses:
   app/tests/e2e/bahamas-<n>.route.js) */
const fs = require('fs'), path = require('path'), shot = require('./sea-shot.cjs'), [, , id, file, look = '0', port = '5343', dir] = process.argv;
(async () => {
  const { server, pw } = shot; await new Promise((ok) => server.listen(Number(port), ok)); const b = await pw.chromium.launch(), bad = [];
  try {
    const c = await b.newContext({ viewport: { width: 932, height: 430 }, deviceScaleFactor: 1, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', (e) => bad.push(String(e.stack || e).slice(0, 400))); p.on('console', (m) => { if (m.type() === 'error' || /^(look|sea)/.test(m.text())) bad.push(m.text().slice(0, 300)); });
    await p.addInitScript(() => { localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: 'medium' })); const raf = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = (f) => (window.__stop ? 0 : raf(f)); });
    await p.goto('http://localhost:' + port + '/index.html?devtools=1&look=' + look); await p.waitForFunction(() => window.__k11 && window.KinanLevels && window.KinanLevels.ready); await p.addScriptTag({ path: path.join(__dirname, 'sea-bot.js') });
    await p.evaluate((i) => window.__k11.playLevel(i), id); await p.waitForTimeout(look === '1' ? 1800 : 600); await p.evaluate(() => { window.__stop = true; });
    const pics = dir ? 1 : 0; if (dir) fs.mkdirSync(dir, { recursive: true });
    await p.addScriptTag({ path: path.resolve(file) }); const r = await p.evaluate((k) => { const R = window.seaBot(), K = window.__k11, out = { pics: [] }; if (k) R.each = (t) => { if (t % 240 === 0) { K.drawOnce(); out.pics.push(document.querySelector('canvas#game, canvas').toDataURL('image/jpeg', 0.9)); } }; try { out.ret = window.seaRoute(R, K); out.ok = true; } catch (e) { out.err = String(e.message || e); if (k) { K.drawOnce(); out.pics.push(document.querySelector('canvas#game, canvas').toDataURL('image/jpeg', 0.9)); } } out.t = R.t; out.secs = +(R.t / 60).toFixed(1); out.done = R.done(); out.log = R.log; out.sea = K.sea(); return out; }, pics);
    r.pics.forEach((u, i) => fs.writeFileSync(path.join(dir, String(i).padStart(3, '0') + '.jpg'), Buffer.from(u.split(',')[1], 'base64'))); delete r.pics; console.log(JSON.stringify(r, null, 1).slice(0, 5000)); if (bad.length) console.log('ERRORS', [...new Set(bad)].slice(0, 5));
  } finally { await b.close(); server.close(); }
})();
