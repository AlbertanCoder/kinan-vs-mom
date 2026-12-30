// filmshots.cjs <outdir> [id ...]: one picture per how-to film, taken just before its last step, without the hand and the words
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 640 }, deviceScaleFactor: 2 }); await p.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await p.addInitScript(() => { window.KV_TRY = 1; localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 12, beaten: [1,2,3,4,5,6,7,8,9,10,11,12], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, muted: true, bTour: 1, bonus3dMoved: true, bah12: true })); });
  await p.goto('http://localhost:' + (process.env.PT || 5384) + '/index.html?devtools=1'); await p.waitForFunction(() => window.__k11 && window.KV_BUILDER && window.KinanLevels && window.KinanLevels.ready);
  const learn = async () => { await p.evaluate(() => __k11.builder.menu()); await p.locator('[data-folder=learn]').click(); await p.waitForTimeout(250); };
  await learn();
  let ids = process.argv.slice(3);
  if (!ids.length) for (let i = 0; i < 7; i++) { await p.locator('[data-shelf="' + i + '"]').click(); await p.waitForTimeout(150); ids.push(...await p.evaluate(() => [...document.querySelectorAll('[data-film]')].map((e) => e.dataset.film))); }
  for (const id of ids) {
    await learn(); await p.evaluate((i) => { const f = __k11.builder.films(); f.speed(4); f.watch(i); }, id); let shot = null;
    for (let i = 0; i < 300; i++) {
      await p.waitForTimeout(120); const s = await p.evaluate(() => __k11.builder.films().state()); if (s.end) break;
      if (i % 3 === 0) { await p.addStyleTag({ content: '.fmshoot body *{visibility:hidden!important}.fmshoot #cv{visibility:visible!important}' }).catch(() => {}); await p.evaluate(() => document.documentElement.classList.add('fmshoot')); shot = await p.screenshot({ type: 'png' }); await p.evaluate(() => document.documentElement.classList.remove('fmshoot')); }
    }
    if (shot) fs.writeFileSync(out + '/' + id + '.png', shot); console.log(id, !!shot);
    await p.reload(); await p.waitForFunction(() => window.__k11 && window.KV_BUILDER && window.KinanLevels && window.KinanLevels.ready);
  }
  await b.close();
})();
