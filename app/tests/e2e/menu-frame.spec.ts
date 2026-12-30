import { test, expect, type Page } from '@playwright/test';

/* ONE PAGE FRAME (2026-12-29). Every page of the menus has the same two edges, is filled, and loses no word: with the save of somebody who has
   played a lot, too. The checks before this one looked at a new save only, so full lists, the results and the list of all worlds were never seen. */
type Any = any;
const BASE = 'http://127.0.0.1:' + (process.env.KVM_PORT || '4173') + '/index.html?devtools=1';
const LV: Record<string, number> = {};
for (let w = 1; w <= 15; w++) for (const l of [1, 2, 3, 4, 5, 6, 7, 8, 'fort', 'secret', 'castle']) LV[w + '-' + l] = 1;
const NEW = { unlocked: 3, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, bTour: 1, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 } };
const OLD = { ...NEW, unlocked: 165, levelsBeaten: LV, beltSeen: 12, endingSeen: true, s2FinalSeen: true, bah12: true };

const boot = async (page: Page, w: number, h: number, save: Any) => {
  await page.setViewportSize({ width: w, height: h }); await page.addInitScript((s) => { localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(save));
  await page.goto(BASE); await page.waitForFunction(() => { const v = window as Any; return !!v.__k11 && v.KinanLevels?.ready; }); await page.evaluate(() => (window as Any).__k11.goHome());
};
/* a page: how to get there, by its buttons */
const PAGES: [string, string[]][] = [
  ['Ride', ['#titleKart', '#kRace']], ['Kart rules', ['#titleKart', '#kRace', '[data-ptab="1"]']], ['Track', ['#titleKart', '#kRace', '[data-ptab="2"]']], ['Kart help', ['#titleKart', '#homeMore', '#kHow']], ['Race online', ['#titleKart', '#homeMore', '#kOnline']],
  ['Fighter', ['#titleBrawl', '#smCpu']], ['Fight rules', ['#titleBrawl', '#smCpu', '[data-ptab="1"]']], ['Stage', ['#titleBrawl', '#smCpu', '[data-ptab="2"]']], ['Fight help', ['#titleBrawl', '#homeMore', '#smHow']],
  ['Levels', ['#cardMom', '#homeMore', '#homeLevels']], ['Outfits', ['#navShop']], ['Hats', ['#navShop', '[data-shop="hat"]']], ['Brawl costumes', ['#navShop', '[data-shop="costume"]']], ['Pets', ['#navPets']], ['Help', ['#cardMom', '#homeMore', '#homeHow']]];
const open = async (page: Page, steps: string[]) => {
  await page.evaluate(() => (window as Any).__k11.goHome()); await page.waitForTimeout(60);
  const PLAY: Record<string, string> = { '#titleKart': '#kRace', '#titleBrawl': '#smCpu', '#cardMom': '#startBtn' };   /* (the front page remembers the game: a tap on the chosen card starts it) */
  for (const s of steps) { if (PLAY[s] && await page.locator(PLAY[s]).isVisible()) continue; await page.evaluate((q) => { const n = [...document.querySelectorAll<HTMLElement>(q)].find((e) => e.getClientRects().length); if (!n) throw new Error('no ' + q); n.click(); }, s); await page.waitForTimeout(s === '#homeMore' ? 320 : 160); }
  await page.waitForTimeout(240);
};
/* what one sees of the page: the cards and buttons in it (not the head), the words that are cut */
const look = (page: Page) => page.evaluate(() => {
  const root = [...document.querySelectorAll<HTMLElement>('#menu .mpage, #screen')].find((e) => e.getClientRects().length && !e.hidden && (e.id !== 'screen' || document.querySelector<HTMLElement>('#menu')!.hidden)) || document.querySelector<HTMLElement>('#screen')!;
  const seen = (e: Element) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.opacity !== '0' && r.bottom > 0 && r.top < innerHeight; };
  const body = [...root.querySelectorAll<HTMLElement>('.pickbtn,.pickinfo,.arenabtn,.picbtn,.kopts,.smrules,.howto>li,.shopcard,.petcard,.jlevel,.jworld,.jban,.roomcard,.btn.place')].filter((e) => seen(e) && !e.closest('.scrhead,.mhead,.tabline')).map((e) => e.getBoundingClientRect());
  const cut: string[] = [];
  for (const e of root.querySelectorAll<HTMLElement>('b,span,small,h1,h2,p,em,button,li')) {
    if (!seen(e) || !(e.textContent || '').trim() || e.closest('.ep,.lw,.scrcurtain')) continue; const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (r.width < 3 || s.clipPath !== 'none') continue;
    if ((s.overflowX !== 'visible' && e.scrollWidth > e.clientWidth + 2) || r.right > innerWidth + 1 || r.left < -1) cut.push((e.textContent || '').trim().slice(0, 30));
  }
  return { left: Math.round(Math.min(...body.map((r) => r.left))), right: Math.round(innerWidth - Math.max(...body.map((r) => r.right))), top: Math.min(...body.map((r) => r.top)), low: Math.max(...body.map((r) => Math.min(r.bottom, innerHeight))) / innerHeight, n: body.length, cut };
});

for (const [w, h] of [[1366, 768], [1180, 820], [820, 1180], [1920, 1080]]) test(`every page has the same two edges and reaches down (${w}x${h})`, async ({ page }) => {
  test.setTimeout(150_000); await boot(page, w, h, NEW); const got: [string, Any][] = [];
  for (const [name, steps] of PAGES) { await open(page, steps); got.push([name, await look(page)]); }
  const unit = w >= 1600 ? 30 : 16;   /* (the frames of the cards are drawn, a few pixels of them stand outside) */
  const lefts = got.map((g) => g[1].left).sort((a, b) => a - b), rights = got.map((g) => g[1].right).sort((a, b) => a - b), ml = lefts[lefts.length >> 1], mr = rights[rights.length >> 1];
  for (const [name, r] of got) {
    expect(r.n, name).toBeGreaterThan(0); expect(Math.abs(r.left - ml), `${name}: left edge ${r.left}, the others ${ml}`).toBeLessThanOrEqual(unit); expect(Math.abs(r.right - mr), `${name}: right edge ${r.right}, the others ${mr}`).toBeLessThanOrEqual(unit);
    expect(r.low, `${name} reaches down to`).toBeGreaterThan(0.74); expect(r.cut, name).toEqual([]);
  }
});

for (const [w, h] of [[844, 390], [667, 375], [568, 320], [390, 844], [360, 640], [320, 568]]) test(`phones: no word is cut on any page (${w}x${h})`, async ({ page }) => {
  test.setTimeout(120_000); await boot(page, w, h, NEW);
  for (const [name, steps] of PAGES) { await open(page, steps); const r = await look(page); expect(r.cut, name).toEqual([]); expect(r.left, name).toBeGreaterThanOrEqual(0); expect(r.right, name).toBeGreaterThanOrEqual(0);
    if (h === 844) expect(r.low, `${name} fills the tall phone down to`).toBeGreaterThan(0.74); }
});

for (const [w, h] of [[844, 390], [568, 320], [390, 844], [320, 568], [820, 1180], [1366, 768]]) test(`somebody who has seen every world: the list of worlds and of the last one (${w}x${h})`, async ({ page }) => {
  await boot(page, w, h, OLD); await page.evaluate(() => (window as Any).__k11.worldMap()); await page.waitForTimeout(900); await page.evaluate(() => { document.querySelector<HTMLElement>('#menuBtn')!.click(); document.querySelector<HTMLElement>('#jumpBtnP')!.click(); });
  await expect(page.locator('.jworld')).toHaveCount(15); let r = await look(page); expect(r.cut).toEqual([]); expect(r.right).toBeGreaterThanOrEqual(0); expect(r.low).toBeLessThanOrEqual(1);
  await page.locator('.jworld').last().click(); await expect(page.locator('.jlevel')).toHaveCount(11); await page.waitForTimeout(200); r = await look(page); expect(r.cut).toEqual([]);
  expect(await page.evaluate(() => [...document.querySelectorAll('.jlevel')].filter((e) => { const q = e.getBoundingClientRect(); return q.bottom > innerHeight + 1 || q.height < 36; }).length), 'every level is on the page').toBe(0);
});

for (const [w, h] of [[844, 390], [568, 320], [390, 844], [360, 640], [320, 568]]) for (const g of ['kart', 'smash']) test(`after a ${g === 'kart' ? 'race' : 'fight'} every place and all the buttons are on one page, in words one can read (${w}x${h})`, async ({ page }) => {
  test.setTimeout(120_000); await boot(page, w, h, NEW);
  await page.evaluate(async (game) => { const k = (window as Any).__k11, z = (n: number) => new Promise((r) => setTimeout(r, n)), kart = game === 'kart';
    k[game].start({ players: ['kinan', 'mom', 'dad', 'shad', 'chenoa'].map((who, i) => ({ who, cpu: i > 0 })), track: 0, arena: 0 });
    for (let i = 0; i < 80 && !k[game].state(); i++) await z(100); if (!k[game].state()) throw new Error('it never started'); if (kart) k.kart.autopilot(true);
    /* the race drives itself; in the fight the others fall one after the other */
    for (let i = 0; i < 60000 && k[game].state(); i++) { if (!kart) { const s = k.smash.state(); if (i > 60) s.fighters.forEach((f: Any, n: number) => { if (n && !f.out && f.stocks > 1) k.smash.tweak(n, { stocks: 1 }); }); if (i % 200 === 199) { const n = s.fighters.findIndex((f: Any, q: number) => q && !f.out); if (n > 0) k.smash.tweak(n, { y: 2000 }); } } k.step(1, {}); if (i % 400 === 0) await z(0); }
    if (kart) k.kart.autopilot(false); }, g);
  await expect(page.locator('.overwrap')).toBeVisible({ timeout: 20_000 }); await page.waitForTimeout(500);
  const r = await page.evaluate(() => { const v = document.querySelector('#screen .scrv') as Any, rows = [...document.querySelectorAll<HTMLElement>('.overlist li')], btn = [...document.querySelectorAll<HTMLElement>('#screen .btn')].filter((e) => e.getClientRects().length), out = (e: Element) => { const q = e.getBoundingClientRect(); return q.bottom > innerHeight + 1 || q.right > innerWidth + 1 || q.left < -1 || q.top < -1; };
    /* the size on the glass: what a zoom does to it counts, too */
    const size = (e: HTMLElement) => { let z = 1; for (let n: HTMLElement | null = e; n; n = n.parentElement) z *= parseFloat((getComputedStyle(n) as Any).zoom) || 1; return parseFloat(getComputedStyle(e).fontSize) * z; };
    return { pages: v && v._pager ? v._pager.starts.length : 1, rows: rows.length, btn: btn.length, out: [...rows, ...btn].filter(out).map((e) => (e.textContent || '').slice(0, 20)), small: [...document.querySelectorAll<HTMLElement>('.overlist li :is(b,em,span,small)')].filter((e) => e.getClientRects().length && (e.textContent || '').trim() && size(e) < 11.5).map((e) => (e.textContent || '').slice(0, 16) + ' ' + size(e).toFixed(1)) }; });
  expect(r.pages).toBe(1); expect(r.rows).toBe(5); expect(r.btn).toBeGreaterThanOrEqual(3); expect(r.out).toEqual([]); expect(r.small).toEqual([]);
});

/* the tab Friends is there for somebody who met Milo and Aiden in the old stages: the same cards as the pets have, all three on one page */
for (const [w, h] of [[320, 568], [568, 320], [390, 844], [844, 390], [820, 1180], [1920, 1080]]) test(`the shop's Friends: three cards on one page, one is chosen (${w}x${h})`, async ({ page }) => {
  await boot(page, w, h, { ...NEW, friendsUnlocked: ['milo', 'aiden'] }); await open(page, ['#navShop', '[data-shop="mine"]']);
  const at = () => page.evaluate(() => { const v = document.querySelector('#screen .scrv') as Any; return { pages: v && v._pager ? v._pager.starts.length : 1, on: [...document.querySelectorAll<HTMLElement>('.petgrid.three .petcard.on b')].map((e) => e.textContent), cut: [...document.querySelectorAll<HTMLElement>('.petgrid.three .petcard')].filter((c) => { const q = v.getBoundingClientRect(), r = c.getBoundingClientRect(); return r.bottom > q.bottom + 1 || r.right > innerWidth || [...c.children].some((x) => { const y = x.getBoundingClientRect(); return y.bottom > r.bottom || y.top < r.top || y.left < r.left || y.right > r.right; }); }).map((c) => c.textContent), n: document.querySelectorAll('.petgrid.three .petcard').length }; });
  expect(await at()).toEqual({ pages: 1, on: ['Nobody'], cut: [], n: 3 });
  await page.evaluate(() => document.querySelector<HTMLElement>('[data-friend="milo"]')!.click()); await page.waitForTimeout(200);
  expect(await at()).toEqual({ pages: 1, on: ['Milo'], cut: [], n: 3 });
});

/* THE SECOND ROUND (2026-12-29): help with a picture of every move, one list for settings and rules */
for (const [w, h] of [[1366, 768], [1180, 820], [820, 1180], [1920, 1080], [844, 390], [390, 844]]) test(`the help shows a picture for every card, and its words in one line per row (${w}x${h})`, async ({ page }) => {
  await boot(page, w, h, NEW);
  const cards = () => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.howto>li')].map((e) => { const p = e.querySelector<HTMLImageElement>('.hscene'), b = e.querySelector('b')!.getBoundingClientRect(), r = e.getBoundingClientRect(), q = p?.getBoundingClientRect(); return { ok: !!p && p.naturalWidth === 120 && q!.width > 50 && q!.height > 35, row: Math.round(r.top), head: Math.round(b.top), low: r.bottom, over: e.scrollWidth > e.clientWidth + 2 }; }));
  for (const [steps, tabs] of [[['#cardMom', '#homeMore', '#homeHow'], ['moves', 'treasure', 'family', 'games', 'story']], [['#titleKart', '#homeMore', '#kHow'], []], [['#titleBrawl', '#homeMore', '#smHow'], []], [['#xmasBtn', '#homeMore', '#xmHow'], ['xmas', 'moves', 'family', 'games']]] as [string[], string[]][]) {
    await open(page, steps);
    for (const tab of tabs.length ? tabs : ['']) {
      if (tab) await page.locator(`[data-how="${tab}"]`).click(); await page.waitForTimeout(150); const c = await cards(); expect(c.length, tab).toBeGreaterThanOrEqual(4);
      for (const q of c) { expect(q.ok, steps[2] + ' ' + tab).toBe(true); expect(q.over).toBe(false); }
      if (w > 640 && h > 500) for (const q of c) expect(Math.abs(q.head - c.find((z) => z.row === q.row)!.head), tab + ': headings of a row').toBeLessThanOrEqual(1);
    }
  }
});

test('the Christmas special has a help page of its own; the keys are named on a computer, not on a phone', async ({ page }) => {
  await boot(page, 1366, 768, NEW); await open(page, ['#xmasBtn', '#homeMore', '#xmHow']); const list = page.locator('.howto');
  for (const word of ['mysteries', 'Puzzle rooms', 'climbs', 'Golden canes', 'jokes', 'present']) await expect(list).toContainText(word);
  await page.locator('.scrhead .mback').click(); await expect(page.locator('#xmasBtn')).toBeVisible();
  const touch = await page.evaluate(() => matchMedia('(pointer:coarse)').matches); await open(page, ['#titleBrawl', '#homeMore', '#smHow']);
  if (touch) await expect(list).not.toContainText('(Z)'); else for (const k of ['(Z)', '(X)', '(C)']) await expect(list).toContainText(k);
});

for (const [w, h] of [[1366, 768], [1180, 820], [820, 1180], [1920, 1080]]) test(`settings and rules are one list: the question left, the answers right, one row under the other (${w}x${h})`, async ({ page }) => {
  await boot(page, w, h, NEW);
  const rows = (q: string) => page.evaluate((s) => [...document.querySelectorAll<HTMLElement>(s)].filter((e) => e.getClientRects().length).map((e) => { const r = e.getBoundingClientRect(); return { t: Math.round(r.top), b: Math.round(r.bottom), l: Math.round(r.left), r: Math.round(r.right), h: Math.round(r.height), end: Math.max(...[...e.querySelectorAll('button')].map((z) => Math.round(z.getBoundingClientRect().right)), 0) }; }), q);
  const list = (R: Any[], n: number, name: string) => { expect(R.length, name).toBeGreaterThanOrEqual(n); for (let i = 1; i < R.length; i++) { expect(R[i].t, name).toBeGreaterThanOrEqual(R[i - 1].b - 1); expect(Math.abs(R[i].l - R[0].l), name).toBeLessThanOrEqual(1); expect(Math.abs(R[i].r - R[0].r), name).toBeLessThanOrEqual(1); } expect(Math.max(...R.map((q) => q.b)), name).toBeLessThanOrEqual(h); };
  await open(page, ['#navSet']); list(await rows('#menuSettings .setgrp.on>:is(.toughrow,.lookrow,.mitem,.arow)'), 4, 'settings');
  await open(page, ['#titleKart', '#kRace', '[data-ptab="1"]']); let R = await rows('#kRules .opt'); list(R, 4, 'race'); for (const r of R) expect(r.r - r.end, 'the answers stand at the right end').toBeLessThan(60);
  await expect(page.locator('#kRules')).toContainText('the same road the other way round');
  await open(page, ['#titleBrawl', '#smCpu', '[data-ptab="1"]']); R = await rows('#smRules .opt'); list(R, 4, 'fight'); for (const r of R) expect(r.r - r.end).toBeLessThan(60);
});

test('locked stages stand in the order they open and say what opens them; so do locked hats, whole, on the smallest phones', async ({ page }) => {
  await boot(page, 360, 640, NEW);
  await open(page, ['#titleBrawl', '#smCpu', '[data-ptab="2"]']); const n = await page.evaluate(() => [...document.querySelectorAll('.arenabtn .plock')].map((e) => (e.textContent || '').trim())); expect(n.length).toBeGreaterThan(5);
  for (const t of n) expect(t).toMatch(/Beat \d+ levels/); const v = n.map((t) => +t.replace(/\D/g, '')); expect(v).toEqual([...v].sort((a, b) => a - b));
  for (const [w, h] of [[360, 640], [320, 568], [390, 844], [844, 390], [568, 320], [667, 375]]) { await page.setViewportSize({ width: w, height: h }); await open(page, ['#navShop', '[data-shop="hat"]']);
    const bad = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.shopcard.locked')].filter((c) => { const r = c.getBoundingClientRect(), s = c.querySelector('small')!; const g = document.createRange(); g.selectNodeContents(s); const q = g.getBoundingClientRect(); return !/Beat \d+ levels/.test(s.textContent || '') || q.left < r.left || q.right > r.right || q.bottom > r.bottom; }).length);
    expect(await page.locator('.shopcard.locked').count()).toBe(3); expect(bad, `${w}x${h}`).toBe(0); }
});

test('every level has the picture of its own place on its card (and the plain card where there is no room)', async ({ page }) => {
  for (const [w, h, room] of [[1180, 820, true], [820, 1180, true], [390, 844, true], [844, 390, false]] as [number, number, boolean][]) {
    await boot(page, w, h, OLD); await open(page, ['#cardMom', '#homeMore', '#homeLevels']); await page.locator('.jworld').last().click(); await page.waitForTimeout(900);
    const c = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('.jlevel')].map((e) => { const p = e.querySelector<HTMLCanvasElement>('.jspot'), r = e.getBoundingClientRect(), q = p!.getBoundingClientRect(), t = e.querySelector('span')!.getBoundingClientRect(), d = p!.getContext('2d')!.getImageData(0, 0, p!.width, p!.height).data; let s = 0; for (let i = 0; i < d.length; i += 40) s = (s * 31 + d[i]! + d[i + 1]! * 3) >>> 0; return { sum: s, seen: q.height > 20, words: t.bottom <= r.bottom + 1 && t.left >= r.left - 1 && t.right <= r.right + 1 }; }));
    expect(c.length).toBeGreaterThanOrEqual(10); expect(new Set(c.map((q) => q.sum)).size, 'no picture twice').toBeGreaterThanOrEqual(c.length - 1);
    for (const q of c) { expect(q.words, `${w}x${h}`).toBe(true); expect(q.seen, `${w}x${h}`).toBe(room); }
  }
});

test('every move has its picture out of a real fight, another one for every fighter, and all rows fit', async ({ page }) => {
  expect((await page.request.get(BASE.replace(/index.*/, 'looks/moves.webp'))).status()).toBe(200);
  for (const [w, h, room] of [[1180, 820, true], [1366, 768, true], [1920, 1080, true], [820, 1180, true], [390, 844, true], [360, 640, false], [568, 320, false]] as [number, number, boolean][]) {
    await boot(page, w, h, NEW); await open(page, ['#titleBrawl', '#smCpu']); await page.locator('button:visible', { hasText: /moves$/i }).first().click(); await page.waitForTimeout(200); const all = new Set<string>();
    for (const [tab, n] of [['sp', 4], ['at', 6]] as [string, number][]) { await page.locator(`button[data-mt="${tab}"]`).click();
      for (const who of ['kinan', 'dad']) { await page.locator(`[data-mv="${who}"]`).click(); await page.waitForTimeout(80);
        const R = await page.evaluate(() => { const L = [...document.querySelectorAll<HTMLElement>('.mvlist li')].filter((e) => e.getClientRects().length), nav = document.querySelector('#navGames')!.getBoundingClientRect(), end = nav.top > innerHeight / 2 ? nav.top : innerHeight; return L.map((e) => { const r = e.getBoundingClientRect(), p = e.querySelector<HTMLElement>('.mvshot')!, q = p.getBoundingClientRect(), [b, y] = [...e.querySelectorAll('div>b,div>span')].map((z) => z.getBoundingClientRect()), t = { left: Math.min(b!.left, y!.left), right: Math.max(b!.right, y!.right), bottom: Math.max(b!.bottom, y!.bottom) }; return { at: p.style.backgroundPosition, seen: q.width > 40, shape: q.width / q.height, fits: r.bottom <= end + 1 && t.right <= r.right + 1 && t.bottom <= r.bottom + 1 && (!q.width || (q.bottom <= r.bottom + 1 && q.right <= t.left)) }; }); });
        expect(R.length).toBe(n); for (const q of R) { all.add(q.at); expect(q.seen, `${w}x${h}`).toBe(room); if (room) expect(q.shape).toBeCloseTo(1.6, 1); expect(q.fits, `${w}x${h} ${tab} ${who}`).toBe(true); } } }
    expect(all.size).toBe(20);
  }
});

test('small phones held sideways: race rules under each other, a picked outfit whole, the words on the Christmas map clear of Play', async ({ page }) => {
  await boot(page, 568, 320, NEW); await open(page, ['#titleKart', '#kRace', '[data-ptab="1"]']);
  const rows = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('#kRules .opt')].filter((e) => e.getClientRects().length).map((e) => { const r = e.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(e.querySelector('b')!); const q = g.getBoundingClientRect(); return q.top >= r.top - 1 && q.bottom <= r.bottom + 1; }));
  expect(rows.length).toBe(4); expect(rows).not.toContain(false);
  for (const [w, h] of [[568, 320], [667, 375]]) { await page.setViewportSize({ width: w!, height: h! }); await open(page, ['#navShop']); await page.locator('.shopcard', { hasText: 'Blue hoodie' }).click(); await page.waitForTimeout(200);
    expect(await page.evaluate(() => { const c = document.querySelector<HTMLElement>('.shopcard.ask')!, r = c.getBoundingClientRect(); return [...c.querySelectorAll('img,b,small')].every((e) => { const g = document.createRange(); g.selectNodeContents(e); const q = e.tagName === 'IMG' ? e.getBoundingClientRect() : g.getBoundingClientRect(); return q.left >= r.left - 1 && q.right <= r.right + 1; }); }), `${w}`).toBe(true); }
  for (const [w, h] of [[568, 320], [667, 375]]) { await boot(page, w!, h!, NEW); if (!await page.locator('#xmasGo').isVisible()) await page.locator('#xmasBtn').click(); await page.locator('#xmasGo').click(); await page.locator('#owPlay').waitFor(); await page.waitForTimeout(1500);
    const o = await page.evaluate(() => { const s = document.querySelector<HTMLElement>('#storyLineMap')!, p = document.querySelector('#owPlay')!.getBoundingClientRect(), r = s.getBoundingClientRect(); return { on: r.width > 0, end: r.right, play: p.left }; }); if (o.on) expect(o.end, `${w}`).toBeLessThanOrEqual(o.play); }
});

test('a player without candles sees whole shop cards: a colour behind every name and price', async ({ page }) => {
  test.setTimeout(150_000);
  await boot(page, 390, 844, { ...NEW, wallet: 0, beaten: [], levelsBeaten: {} });
  for (const [w, h] of [[390, 844], [360, 640], [844, 390], [820, 1180], [1366, 768]]) { await page.setViewportSize({ width: w!, height: h! });
    for (const tab of ['outfit', 'hat', 'costume']) { await open(page, tab === 'outfit' ? ['#navShop'] : ['#navShop', `[data-shop="${tab}"]`]);
      const clear = await page.evaluate(() => [...document.querySelectorAll('.shopcard')].filter((e) => { const m = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)!.map(Number); return m.length > 3 && m[3]! < 0.9; }).length);
      expect(await page.locator('.shopcard').count()).toBeGreaterThan(3); expect(clear, `${w}x${h} ${tab}`).toBe(0); } }
  /* what is missing for a thing is said where it covers no card */
  for (const [w, h] of [[667, 375], [844, 390], [390, 844], [820, 1180], [1366, 768]]) { await page.setViewportSize({ width: w!, height: h! }); await open(page, ['#navShop']); await page.locator('.shopcard.save:visible').last().click(); await expect(page.locator('#toast')).toContainText('more candles');
    expect(await page.evaluate(() => { const t = document.querySelector('#toast')!.getBoundingClientRect(); return [...document.querySelectorAll('.shopcard')].filter((e) => { const r = e.getBoundingClientRect(); return r.top < t.bottom && r.bottom > t.top && r.left < t.right && r.right > t.left; }).length; }), `${w}x${h}`).toBe(0); }
});

test('locked tracks: all on one page, each says what opens it; on the smallest phones one line says it', async ({ page }) => {
  for (const [w, h, own] of [[390, 844, true], [844, 390, true], [1180, 820, true], [820, 1180, true], [1366, 768, true], [360, 640, false], [568, 320, false]] as [number, number, boolean][]) {
    await boot(page, w, h, { ...NEW, beaten: [], levelsBeaten: {} }); await open(page, ['#titleKart', '#kRace', '[data-ptab="2"]', '#partyShut']); await page.waitForTimeout(300);
    const r = await page.evaluate(() => { const v = document.querySelector('.scrv')!.getBoundingClientRect(), B = [...document.querySelectorAll<HTMLElement>('.arenabtn:disabled')].filter((e) => e.getClientRects().length), line = document.querySelector<HTMLElement>('.pgnew.trk .phead');
      return { n: B.length, out: B.filter((e) => e.getBoundingClientRect().bottom > v.bottom + 2).length, cut: B.filter((e) => e.scrollHeight > e.clientHeight + 2).length, said: B.filter((e) => /Finish \w+/.test(e.innerText)).length, line: !!line && line.getClientRects().length > 0 }; });
    expect(r.n).toBeGreaterThan(6); expect(r.cut, `${w}x${h}`).toBe(0); expect(r.said, `${w}x${h}`).toBe(own ? r.n : 0); expect(r.line).toBe(!own); if (own) expect(r.out, `${w}x${h}`).toBe(0);
  }
});

for (const [name, sizes] of [['on tablets and computers', [[1180, 820], [1366, 768], [1920, 1080], [1024, 768], [820, 1180]]], ['on phones', [[844, 390], [667, 375], [568, 320], [390, 844], [320, 568]]]] as [string, number[][]][]) test(`the map's name sign stands between the buttons, on nothing else, and leaves the road free, ${name}`, async ({ page }) => {
  test.setTimeout(180_000);
  for (const [w, h] of sizes) {
    await boot(page, w!, h!, { ...OLD, s2JapanSeen: true, beltSeen: 12, wmap: { w: 1, at: 1 }, escapes: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [i + 1, 1])) }); await page.evaluate(() => (window as Any).__k11.worldMap()); await page.locator('#owPlay').waitFor(); await page.waitForTimeout(900);
    for (let i = 0; i < 4; i++) { if (i) { await page.locator('#owNext').click(); await page.waitForTimeout(1300); await page.waitForFunction(() => !(window as Any).__k11.mapState().walking); await page.evaluate(() => new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(q))))); }
      const r = await page.evaluate(() => { const s = (window as Any).__k11.mapState().sign as number[], a = document.querySelector('#owPrev')!.getBoundingClientRect(), box = { left: s[0]!, top: s[1]!, right: s[0]! + s[2]!, bottom: s[1]! + s[3]! };
        const hit = [...document.querySelectorAll<HTMLElement>('#owHost .km-btn, #owHost .km-cap.on, #storyLineMap:not([hidden])')].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 2 && q.left < box.right - 1 && q.right > box.left + 1 && q.top < box.bottom - 1 && q.bottom > box.top + 1; }).map((e) => e.id || e.className);
        return { hit, row: Math.abs((box.top + box.bottom) / 2 - (a.top + a.bottom) / 2) < 18, in: box.left >= 0 && box.right <= innerWidth && box.bottom <= innerHeight }; });
      expect(r.hit, `${w}x${h} stop ${i}`).toEqual([]); expect(r.in, `${w}x${h}`).toBe(true); if (w! > h!) expect(r.row, `${w}x${h} stop ${i}`).toBe(true); }
  }
});

test('the menu of a pause wears the colours of its game', async ({ page }) => {
  const seen = new Set<string>();
  for (const g of ['Kart', 'Brawl']) { await boot(page, 844, 390, NEW); await open(page, ['#title' + g, g === 'Kart' ? '#kRace' : '#smCpu']); await page.locator('button:visible', { hasText: /^(race|fight)!$/i }).first().click(); await page.waitForTimeout(2500); await page.locator('#menuBtn').click();
    await expect(page.locator('#menuMain')).toBeVisible(); seen.add(await page.evaluate(() => getComputedStyle(document.querySelector('.menubox')!).getPropertyValue('--card').trim())); }
  expect([...seen].sort()).toEqual(['#2273cc', '#b03480']);
});
