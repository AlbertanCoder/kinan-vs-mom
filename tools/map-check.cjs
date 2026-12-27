// node tools/map-check.cjs [root] [world ...]   ('x1' ... 'x4' are the Christmas maps)
// The new look's maps: what stands on the trail, on a stop, on a road, on a railway or in the water, and which names run off the edge.
// Prints "OK" when there is nothing; every line has the place in map pixels and what stands there.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const [, , root = path.join(__dirname, '..'), ...only] = process.argv;
const M = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': M[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); });
srv.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch(), c = await b.newContext({ serviceWorkers: 'block', viewport: { width: 932, height: 430 } }); let bad = 0;
  for (const xmas of [false, true]) {
    if (only.length && !only.some((n) => (n[0] === 'x') === xmas)) continue;
    const p = await c.newPage(); p.on('pageerror', (e) => { bad++; console.log('PAGE ERROR', e.message); }); p.on('console', (m) => { if (/look map|\[map\]/.test(m.text())) { bad++; console.log(m.text().slice(0, 400)); } });
    await p.addInitScript(() => { window.KV_MAPCHECK = {}; const s = { unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', xopen: true, bonus3dMoved: true, beltSeen: 12, endingSeen: true, s2FinalSeen: true, muted: true }; for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify(s)); });
    await p.goto('http://127.0.0.1:' + srv.address().port + '/index.html?devtools=1&look=1'); await p.waitForFunction(() => window.__k11 && window.KinanLevels && KinanLevels.ready); await p.waitForTimeout(300);
    await p.evaluate((x) => document.querySelector(x ? '#xmasBtn' : '#startBtn').click(), xmas); await p.waitForFunction(() => window.KINAN && KINAN.state && KINAN.state().world, null, { timeout: 20000 }); await p.waitForTimeout(800);
    const r = await p.evaluate(() => { KINAN.full(); return window.KV_MAPCHECK; });
    for (const k of Object.keys(r).sort((a, b) => parseFloat(a) - parseFloat(b) || (a < b ? -1 : 1))) { if (only.length && !only.includes(k)) continue; bad += r[k].length; console.log('== ' + (k[0] === 'x' ? 'Christmas ' + k[1] : 'World ' + k) + ': ' + (r[k].length ? r[k].length + ' to look at' : 'OK')); for (const q of r[k]) console.log('   ' + q[0] + ' at (' + q[1] + ',' + q[2] + ') ' + q[3] + (q[4] ? '   near: ' + q[4] : '')); }
    await p.close();
  }
  await b.close(); srv.close(); process.exit(bad ? 1 : 0);
});
