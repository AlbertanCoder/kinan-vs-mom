/* A real picture of every move, for the brawl's Moves page: each one played on the stage by the game itself and cut out around the fighter.
     node tools/menu-pics/moves.cjs http://127.0.0.1:PORT OUT_FOLDER            (all frames of every move, for choosing)
     python3 tools/menu-pics/movepack.py OUT_FOLDER looks/moves.webp            (the chosen ones: a row a fighter, 96 x 60 each) */
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [, , url, out] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1296, height: 720 }, serviceWorkers: 'block' })).newPage();
  p.on('pageerror', (e) => console.log('ERR', String(e).slice(0, 200)));
  await p.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: Array.from({ length: 60 }, (_, i) => i + 1), stars: {}, introSeen: true, portraitOk: true, toughSet: true, muted: true, levelsBeaten: { '1-1': 1 } })));
  await p.route(/index\.html/, async (r) => { const q = await r.fetch(); await r.fulfill({ response: q, body: (await q.text()).replace('function youPlate(f, lab, cx, y) {', 'function youPlate(f, lab, cx, y) { return;') }); });   /* no YOU over his head */
  await p.goto(url + '/index.html?devtools=1'); await p.waitForFunction(() => window.__k11 && KinanLevels.ready);
  for (const who of ['kinan', 'shad', 'chenoa', 'mom', 'dad']) {
    const pics = await p.evaluate(async (who) => {
      const k = __k11, res = {}, none = { left: false, right: false, up: false, down: false, jump: false }; k.freeze(true); CanvasRenderingContext2D.prototype.fillText = CanvasRenderingContext2D.prototype.strokeText = () => {};   /* no names and no words in the pictures */
      const ARENA = 2, shots = async (name, n, every, go, dx, dy) => {
        k.smash.start({ arena: ARENA, items: false, players: [{ who }, { who: who === 'mom' ? 'dad' : 'mom', cpu: true }] }); k.smash.tweak(1, { cpu: false }); k.step(260, none);
        const f = k.smash.state().fighters[0]; k.smash.tweak(1, { x: f.x + (dx || 26), y: f.y + (dy || 0) }); go(k);
        const list = [];
        for (let i = 0; i < n; i++) { k.step(every, none); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); const cv = document.querySelector('#cv'), s = k.smash.state().fighters[0], c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0); const e = k.smash.eye() || k.smash.state().cam; list.push([Math.round((s.x - e.left) * e.z), Math.round((s.y - e.top) * e.z), c.toDataURL(), e.z]); if (i === 0) res.size = [cv.width, cv.height]; }
        res[name] = list; };
      for (const [n, d] of [['side', {}], ['up', { up: true }], ['down', { down: true }]]) await shots(n, 14, 2, () => k.step(1, Object.assign({}, none, d, { tapFire: true })));
      await shots('super', 12, 6, () => { k.smash.tweak(0, { meter: 100 }); k.step(1, Object.assign({}, none, { tapFire: true })); });
      for (const id of ['jab3', 'fsmash', 'utilt', 'dtilt', 'dash']) await shots(id, 10, 2, () => k.smash.tweak(0, { move: { id, t: 0, hit: [], p: 1, again: false }, onGround: true }));
      await shots('fair', 10, 2, () => k.smash.tweak(0, { move: { id: 'fair', t: 0, hit: [], p: 1, again: false }, onGround: false, y: k.smash.state().fighters[0].y - 22, vy: -2 }));
      return res; }, who);
    fs.writeFileSync(out + '/' + who + '.json', JSON.stringify(pics)); console.log(who, pics.size, Object.keys(pics).map((q) => q + ':' + pics[q].length).join(' '), pics.side && pics.side[0].slice(0, 2));
  }
  await b.close();
})();
