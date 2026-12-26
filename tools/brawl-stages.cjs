/* The small pictures of the 15 story stages of Family Brawl, taken from the paper 3D look: fx/brawl-stages.webp (five in a row, 480 x 262 each).
   Needed again when a stage looks different (fx/paper-brawl.js, fx/paper-worlds.js). Serve the game's folder, then:
     NODE_PATH=$(npm root -g) node tools/brawl-stages.cjs http://127.0.0.1:8080 raw-folder
   It writes one PNG for each stage into raw-folder; tools/brawl_stages.py makes the one file of them. */
const { chromium } = require('playwright');
(async () => {
  const [base, out] = process.argv.slice(2), only = process.argv[4] ? process.argv[4].split(',').map(Number) : [...Array(15).keys()];
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: 1296, height: 740 }, serviceWorkers: 'block' }), p = await c.newPage();
  await p.route('**/*', (r) => (/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(r.request().url()) ? r.continue() : r.abort()));
  await p.addInitScript(() => { localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 30, beaten: [...Array(20).keys()], introSeen: true, portraitOk: true })); localStorage.setItem('kinan-fx', JSON.stringify({ pick: 'high' })); localStorage.setItem('kinan-paper-test', '1'); });
  await p.goto(base + '/index.html?devtools=1'); await p.waitForFunction(() => window.__k11 && window.KinanLevels && window.KinanLevels.ready);
  await p.evaluate(() => window.__k11.smash.menu()); await p.waitForTimeout(6000);
  for (const i of only) {
    await p.evaluate((a) => { const k = window.__k11; k.freeze(false); k.smash.start({ arena: a, items: false, players: [{ who: 'kinan' }, { who: 'mom', cpu: false }] }); k.step(2, {}); k.smash.tweak(0, { x: 200 }); k.smash.tweak(1, { x: 216 }); }, i);
    await p.addStyleTag({ content: '.hud,.keysline,#keys,.toast,.pad,#cv,.paperhud,.fightbar{visibility:hidden!important}' }); await p.waitForTimeout(500);
    await p.evaluate(() => { for (const s of [0, 1]) window.__k11.smash.tweak(s, { ko: 99999, x: -2000 }); }); await p.waitForTimeout(3600);   /* nobody there; the picture goes back to the whole stage, the confetti falls */
    await p.screenshot({ path: out + '/' + String(i).padStart(2, '0') + '.png' }); console.log(i, await p.evaluate(() => JSON.stringify(window.__k11.smash.state().cam)));
  }
  await b.close();
})();
