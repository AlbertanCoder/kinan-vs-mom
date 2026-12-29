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
