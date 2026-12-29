#!/usr/bin/env node
/* When is each line of a World 12 level said, and is it still about the place where he is? The robot plays the route with a clock of the game's own (one step = 1/60 s), so a
   level takes seconds. Prints every line: second, his column, the column it was written for, how far he is past it (docs/BAHAMAS-KIT.md).
     node tools/sea-talk.cjs <level id> [port] [slow: he stands this many frames now and then, like a child who looks around] */
const path = require('path'), shot = require('./sea-shot.cjs'), [, , id, port = '5345', slow = '0'] = process.argv;
(async () => {
  const { server, pw } = shot; await new Promise((ok) => server.listen(Number(port), ok)); const b = await pw.chromium.launch();
  try {
    const c = await b.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), p = await c.newPage(); p.on('pageerror', (e) => console.log('ERROR', e.message));
    await p.addInitScript(() => {
      localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', muted: true, bah12: true }));
      const raf = window.requestAnimationFrame.bind(window), st = window.setTimeout.bind(window), ct = window.clearTimeout.bind(window), pn = performance.now.bind(performance), dn = Date.now.bind(Date); let on = false, t = 0, d0 = 0, n = 1e9, q = [];
      HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; Object.defineProperty(HTMLMediaElement.prototype, 'paused', { get: () => true });   /* (a recording runs by the real clock: a line lasts as long as its recording is, by the list) */
      window.requestAnimationFrame = (f) => (window.__stop ? 0 : raf(f));
      window.setTimeout = (f, ms, ...a) => { if (!on || typeof f !== 'function') return st(f, ms, ...a); q.push({ id: ++n, at: t + Math.max(0, ms || 0), f: f, a: a }); return n; };
      window.clearTimeout = (i) => { if (i > 1e9) q = q.filter((x) => x.id !== i); else ct(i); };
      performance.now = () => (on ? t : pn()); Date.now = () => (on ? d0 + t : dn());
      window.__clock = { on() { t = pn(); d0 = dn() - t; on = true; }, add(ms) { t += ms; for (;;) { q.sort((x, y) => x.at - y.at || x.id - y.id); if (!q.length || q[0].at > t) break; const x = q.shift(); x.f(...x.a); } } };
    });
    await p.goto('http://localhost:' + port + '/index.html?devtools=1&look=1'); await p.waitForFunction(() => window.__k11 && window.KinanLevels && window.KinanLevels.ready); await p.addScriptTag({ path: path.join(__dirname, 'sea-bot.js') });
    const n = { fort: 'fort', secret: 'secret', castle: 'castle' }[id.slice(3)] || id.slice(3); await p.addScriptTag({ path: path.join(__dirname, '..', 'app/tests/e2e/bahamas-' + n + '.route.js') });
    const r = await p.evaluate(([id, slow]) => {
      const K = window.__k11, R = window.seaBot(), out = []; window.__stop = true; window.__clock.on(); K.playLevel(id); const def = window.KinanLevels.get(id), at = {}; (def.areas || [def]).forEach((a) => (a.talk || []).forEach((t) => { at[t[1] + ': ' + t[2]] = t[0]; }));
      const box = document.getElementById('storyLine'), toast = document.getElementById('toast'); let last = '', lt = '', t = 0, rest = 0;
      const see = () => { t++; window.__clock.add(1000 / 60); const s = box.hidden ? '' : box.textContent.trim(), P = K.petWorld().P, x = Math.round((P.x + 5) / 16), y = Math.round((P.y + 18) / 16), u = toast && !toast.hidden ? toast.textContent.trim() : ''; if (s !== last) { last = s; if (s) out.push([+(t / 60).toFixed(1), x, y, at[s] == null ? null : at[s], s]); } if (u !== lt) { lt = u; if (u) out.push([+(t / 60).toFixed(1), x, y, 'toast', u]); } };
      R.each = () => { see(); if (slow && !rest && t % 420 === 0 && K.petWorld().P.onGround) { rest = 1; for (let i = 0; i < slow; i++) { K.step(1); see(); } rest = 0; } };
      let err = null; try { window.seaRoute(R, K); } catch (e) { err = String(e.message || e).slice(0, 300); } const cleared = t; for (let i = 0; i < 1500; i++) { K.step(1); see(); }
      const said = new Set(out.map((q) => q[4])); return { out, err, secs: +(cleared / 60).toFixed(1), never: Object.keys(at).filter((k) => !said.has(k)).map((k) => [at[k], k]) };
    }, [id, Number(slow)]);
    for (const q of r.out) console.log(String(q[0]).padStart(6) + 's  col ' + String(q[1]).padStart(4) + ' row ' + String(q[2]).padStart(4) + '  ' + (q[3] === 'toast' ? '  (sign)' : q[3] == null ? '  moment' : 'for ' + String(q[3]).padStart(4) + (q[1] - q[3] > 14 ? '  LATE ' + (q[1] - q[3]) : '')) + '  ' + q[4].slice(0, 130));
    console.log('--- goal at ' + r.secs + ' s' + (r.err ? '  ERROR ' + r.err : '')); for (const q of r.never) console.log('NEVER  for ' + q[0] + '  ' + q[1].slice(0, 130));
  } finally { await b.close(); server.close(); }
})();
