/* Menu › Jump to a level: the little picture on each world's card is a piece of that world's own map (map/engine.js), drawn by the game.
   Run again when a map changes: serve the repository on a port, then
     NODE_PATH=$(npm root -g) node tools/menu-pics/shoot.cjs http://127.0.0.1:PORT OUT_FOLDER 0     (the original look)
     python3 tools/menu-pics/pack.py OUT_FOLDER index.html               (cuts the pieces and puts them in index.html as WORLD_PICS)
     NODE_PATH=$(npm root -g) node tools/menu-pics/shoot.cjs http://127.0.0.1:PORT OUT_FOLDER_2 1   (the new look, looks/maps/)
     python3 tools/menu-pics/pack.py OUT_FOLDER_2 looks/world-pics.jpg   (the same pieces for the new look, half as big again)
     python3 tools/menu-pics/pack.py OUT_FOLDER_2 looks/worlds/          (one big piece a world, for the page of its levels)
     python3 tools/menu-pics/pack.py OUT_FOLDER_2 looks/levels/          (a sheet a world: the place of every stop, 160 x 100, four in a row) */
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const [, , url, out, look = '0'] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1180, height: 746 }, serviceWorkers: 'block' })).newPage();
  const boot = async () => { await p.goto(url + '/index.html?devtools=1&look=' + look); await p.waitForFunction(() => window.__k11 && KinanLevels.ready); };
  const keep = (n, d) => fs.writeFileSync(out + '/' + n + '.png', Buffer.from(d.split(',')[1], 'base64'));
  const stops = {};   /* where the stops stand, for the little picture on every level's card */
  await boot(); await p.evaluate(() => __k11.worldMap()); await p.waitForSelector('#owPlay'); await p.waitForTimeout(800);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]) { const id = 'w' + String(n).padStart(2, '0'), [pic, at] = await p.evaluate((n) => { const w = KINAN.W.find((q) => q.n === n && !q.bonus); window.__maps([n]); return [w.base.toDataURL(), w.stops.map((s) => s.at)]; }, n); keep(id, pic); stops[id] = at; }   /* the ground and the places, no names or stops */
  await boot(); await p.evaluate(async () => { document.querySelector('#xmasBtn').click(); await new Promise((r) => setTimeout(r, 700)); document.querySelector('.hplay').click(); }); await p.waitForFunction(() => window.KINAN && KINAN.X && KINAN.X.length > 3, null, { timeout: 60000 }); await p.waitForTimeout(3000);   /* (December only: the front page's Christmas card, then its yellow button) */
  const x = await p.evaluate(() => { KINAN.full(); for (const w of KINAN.X) { w.labels = []; w.texts = []; w.signs = []; } return KINAN.full(); });
  x.forEach((d, i) => keep('x' + (i + 1), d));
  fs.writeFileSync(out + '/stops.json', JSON.stringify(Object.assign(stops, await p.evaluate(() => Object.fromEntries(KINAN.X.map((w) => ['x' + w.n, w.stops.map((q) => q.at)]))))));
  await b.close();
})();
