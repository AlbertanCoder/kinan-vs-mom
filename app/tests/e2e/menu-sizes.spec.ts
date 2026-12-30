import { test, expect, type Browser } from '@playwright/test';
/* THREE WORD SIZES ON A PHONE (2026-12-29, docs/MENU_NOTES.md: five reviews in a row said the words were hard to read; there were 22 sizes, down to 12 px).
   A title 20 (24 on a tall phone), a button or a name 16, a note 14; on a tablet or a laptop 34, 21 and 17. What does not fit is taken away, never made smaller */
type Any = any;
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, bTour: 1, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } };
const open = async (browser: Browser, w: number, h: number) => { const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, serviceWorkers: 'block' }), page = await c.newPage(); await page.addInitScript((s) => localStorage.setItem('kinan-remaster-v1', s), JSON.stringify(SEED)); await page.goto(URL); await page.waitForFunction(() => !!(window as Any).__k11 && (window as Any).KinanLevels.ready && !!(window as Any).KV_BUILDER); return { c, page }; };

for (const [w, h] of [[844, 390], [667, 375], [390, 844], [360, 640], [1180, 820], [820, 1180], [1366, 768]] as const) test(`every menu page has three word sizes, none under 14 px (${w}x${h})`, async ({ browser }) => {
  test.setTimeout(90_000); const { c, page } = await open(browser, w, h), big = Math.min(w, h) >= 500, title = big ? 34 : h > 700 ? 24 : 20, sizes = big ? [17, 21, 34] : [14, 16, title], bad: string[] = [];
  const look = async (name: string) => { await page.waitForTimeout(350); for (const q of await page.evaluate((ok) => { const out: string[] = [], W = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (W.nextNode()) { const s = W.currentNode.textContent!.trim(), e = W.currentNode.parentElement!; if (!s || !/[A-Za-z0-9]/.test(s) || /^(SCRIPT|STYLE|OPTION)$/.test(e.tagName) || e.closest('.vs,#owPlay')) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom < 1 || r.top > innerHeight) continue; const m = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!m || !(e.contains(m) || m.contains(e))) continue; const f = Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10; if (f && !ok.includes(f)) /* (0: a button shown as its picture alone) */ out.push(`${f} ${s.slice(0, 24)}`); } return out; }, sizes)) bad.push(name + ': ' + q); };
  const js = (f: string) => page.evaluate((q) => { for (const s of q.split(' ')) { const [g, m] = s.split('.'); if (s[0] === '#' || s[0] === '[') document.querySelector<HTMLElement>(s)!.click(); else { const k = (window as Any).__k11; k.goHome(); if (m) k[g][m](); } } }, f);
  await look('front'); await js('#homeMore'); await look('more'); await js('home'); for (const n of ['#navShop', '#navRoom', '#navPets', '#navSet', '#setHowBtn']) { await js(n); await look(n); }
  for (const [g, go] of [['smash.menu', '#smCpu'], ['kart.menu', '#kRace']]) { await js(g); await look(g); await js(go); await page.waitForTimeout(300); for (const t of [0, 1, 2]) { await js(`[data-ptab="${t}"]`); await look(g + ' tab ' + t); } await js('#partyShut'); await look(g + ' locked'); }
  await js('builder.menu'); await look('builder'); await js('home'); await page.evaluate(() => (window as Any).__k11.worldMap()); await page.waitForFunction(() => { const q = (window as Any).__k11.mapState(); return q.mounted && !q.busy; }); await look('the world map'); await js('#menuBtn'); await look('its menu');
  expect(bad).toEqual([]); await c.close();
});

test('the pick pages: open places first and big, one card for the locked ones; the same strip under the fighters and the rides', async ({ browser }) => {
  for (const [w, h] of [[844, 390], [390, 844], [1366, 768]] as const) { const { c, page } = await open(browser, w, h), at = `${w}x${h}`;
    for (const [g, go, info] of [['smash', '#smCpu', '#smInfo'], ['kart', '#kRace', '#kInfo']]) { await page.evaluate((q) => { (window as Any).__k11.goHome(); (window as Any).__k11[q].menu(); }, g); await page.locator(go).click(); await expect(page.locator(info)).toContainText('Kinan'); await page.locator('.pickgrid [data-who="dad"]').click(); await expect(page.locator(info)).toContainText('Dad'); await expect(page.locator(info + ' .kstat i')).toHaveCount(4);
      await page.locator('[data-ptab="2"]').click(); await page.waitForTimeout(300); const r = await page.evaluate(() => { const B = [...document.querySelectorAll('.arenarow .picbtn')].map((e) => ({ e, r: e.getBoundingClientRect() })).filter((q) => q.r.width > 1); return { shut: B.filter((q) => (q.e as Any).disabled).length, n: B.length, low: Math.min(...B.map((q) => q.r.height)), out: B.filter((q) => q.r.bottom > innerHeight || q.r.right > innerWidth).length }; });
      expect(r.shut, at).toBe(0); expect(r.n, at).toBeLessThanOrEqual(9); expect(r.low, at).toBeGreaterThan(95); expect(r.out, at).toBe(0);
      await page.locator('#partyShut').click(); await expect(page.locator('.arenarow .arenabtn:disabled').first()).toBeVisible(); await expect(g === 'kart' ? page.locator('.pk.shutview .arenabtn:disabled .ph').first() : page.locator('.pk.shutview .phead')).toBeVisible(); await page.locator('#partyShut').click(); await expect(page.locator('.arenarow .arenabtn:disabled').first()).toBeHidden(); }
    await c.close(); }
});

/* The game's pixel letters: its own small c was almost shut, so "Pick" read as "Piok" and "10 locked" as "10 looked"; its a was an o with a tail (tools/font/clear.py draws both) */
test('the letters c, a and e do not read as an o', async ({ browser }) => {
  const { c, page } = await open(browser, 844, 390);
  const got = await page.evaluate(async () => { await Promise.all(['400', '700'].map((w) => document.fonts.load(`${w} 70px 'Pixelify Sans'`, 'caeo')));
    const draw = (ch: string, w: string) => { const k = document.createElement('canvas'); k.width = k.height = 100; const g = k.getContext('2d')!; g.font = `${w} 70px 'Pixelify Sans'`; g.textBaseline = 'alphabetic'; g.fillText(ch, 10, 80); return g.getImageData(0, 0, 100, 100).data; };
    const right = (d: Uint8ClampedArray, y: number) => { let n = 0; for (let x = 32; x < 60; x++) if (d[(y * 100 + x) * 4 + 3] > 120) n++; return n; }, left = (d: Uint8ClampedArray, y: number) => { let n = 0; for (let x = 8; x < 24; x++) if (d[(y * 100 + x) * 4 + 3] > 120) n++; return n; };
    return ['400', '700'].map((w) => ({ o: right(draw('o', w), 64) > 3, c: Math.max(...[58, 61, 64, 68, 71].map((y) => right(draw('c', w), y))), a: left(draw('a', w), 58) })); });
  for (const q of got) { expect(q.o, 'an o is shut on its right side').toBe(true); expect(q.c, 'a c is open there, from top to bottom').toBe(0); expect(q.a, 'an a is open on its upper left').toBe(0); }
  await c.close();
});
