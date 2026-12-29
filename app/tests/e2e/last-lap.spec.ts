import { test, expect, type Page } from '@playwright/test';
/* The Last Lap, chapters 1 to 4 (kart/lap.js, lap2.js to lap4.js): Robin's garage, twelve races, coins, parts, paint, cars, and what is kept.
   The flat look (no 3D in the test browsers), so every engine can run it. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&lastlap=1`, KEY = 'kinan-remaster-v1';
test.setTimeout(150000);
async function garage(page: Page, save: Record<string, unknown> = {}) {
  await page.addInitScript(([k]) => { /* the races are run fast forward here, and a minute of sound in one second chokes WebKit */ (window as any).AudioContext = (window as any).webkitAudioContext = undefined; /* and its Linux build can lock up for good inside its own mp3 player when clips are started that fast (0% busy, every thread waiting) */ HTMLMediaElement.prototype.play = () => Promise.resolve(); HTMLMediaElement.prototype.load = () => {}; Object.defineProperty(HTMLMediaElement.prototype, 'src', { configurable: true, get() { return ''; }, set() { /* giving it an address already starts that player */ } }); if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 30, introSeen: true, portraitOk: true })); }, [KEY]);
  await page.goto(BASE); await page.waitForFunction(() => (window as any).__k11?.kart?.lap);
  await page.evaluate(async (sv) => { const M = await (window as any).__k11.kart.lap(); (window as any).M = M; const s = M.S(); Object.assign(s, sv); s.seen = Object.assign({}, s.seen, (sv as any).seen || {}); M.enter(); }, save);
  await expect(page.locator('#lapBody')).toBeVisible();
}
const hush = async (page: Page) => { for (let k = 0; k < 16; k++) { const b = page.locator('#lapSay:not([hidden]) .lapbub'); if (!(await b.count())) return; await b.click({ timeout: 4000 }).catch(() => {}); } };
const drive = (page: Page) => page.evaluate(async () => { const K = (window as any).__k11.kart; (window as any).__kartAuto = true; for (const j of [1, 2, 3]) K.tweak(j, { skill: 0.3, top: 0.5 }); /* fast forward: only the driving, not a minute of pictures (they took WebKit over two minutes) */
  const C = CanvasRenderingContext2D.prototype as any, kept: any = {}; for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) { kept[k] = C[k]; C[k] = () => {}; }
  try { let g = 0; while (g++ < 140 && K.state()) { K.frameMs(120); await new Promise((r) => setTimeout(r)); } } finally { Object.assign(C, kept); } });
const SEEN = { film: 1, hello: 1, r1: 1, r2: 1, r3: 1 };

test('without 3D the garage tells the opening itself, and the first race, the free paint and the first part work', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message));
  await garage(page); await expect(page.locator('.lapbub')).toContainText('NOT hay'); await hush(page);
  await expect(page.locator('[data-n="2"]')).toBeDisabled();
  await page.locator('#lapGo').click(); await page.locator('#lapGo').click();   /* the second tap skips the talk */
  await page.waitForFunction(() => (window as any).__k11.kart.state()); await drive(page);
  await expect(page.locator('#lapPay')).toContainText('First time'); await page.locator('#lapHome').click(); await hush(page);
  await expect(page.locator('#lapBody')).toContainText('FREE'); const before = +(await page.locator('#lapPurse b').innerText());
  for (const c of ['red', 'blue', 'green']) await page.locator(`[data-c="${c}"]`).click(); await page.locator('#lapPaint').click(); await expect(page.locator('[data-c="green"]')).toHaveClass(/on/); expect(+(await page.locator('#lapPurse b').innerText())).toBe(before);
  await page.locator('[data-lap="parts"]').click(); await page.locator('[data-buy="engine"]').click(); expect(+(await page.locator('#lapPurse b').innerText())).toBe(before); await page.locator('[data-buy="engine"]').click(); expect(+(await page.locator('#lapPurse b').innerText())).toBe(before - 80);
  await page.locator('[data-lap="race"]').click(); await expect(page.locator('[data-n="2"]')).toBeEnabled();
  /* kept: the same after a reload */
  await page.reload(); await page.waitForFunction(() => (window as any).__k11?.kart?.lap); const s = await page.evaluate(async () => (await (window as any).__k11.kart.lap()).S());
  expect([s.parts.engine, s.paint, s.coins, s.race[1].ok]).toEqual([1, 'green', before - 80, 1]); expect(errs).toEqual([]);
});

test('no coins, no part; the big parts wait for race 3; a car is bought once', async ({ page }) => {
  await garage(page, { seen: SEEN, coins: 130, race: { 1: { place: 1, t: 4000, ok: 1 }, 2: { place: 1, t: 4000, ok: 1 } }, parts: { engine: 2, tires: 0, boost: 0, body: 0 } });
  await page.locator('[data-lap="parts"]').click(); await expect(page.locator('[data-buy="engine"]')).toBeDisabled();
  for (const k of ['tires', 'tires', 'boost', 'boost']) await page.locator(`[data-buy="${k}"]`).click(); await hush(page);
  expect(await page.evaluate(() => { const s = (window as any).M.S(); return [s.coins, s.parts.tires, s.parts.boost]; })).toEqual([50, 1, 0]);
  await page.evaluate(() => { (window as any).M.S().coins = 125; }); await page.locator('[data-lap="cars"]').click(); await page.locator('[data-car="lapmower"]').click(); await page.locator('[data-car="lapmower"]').click(); await hush(page); await page.locator('[data-car="lapcar"]').click(); await page.locator('[data-car="lapmower"]').click();
  expect(await page.evaluate(() => { const s = (window as any).M.S(); return [s.coins, s.car, s.cars.length]; })).toEqual([5, 'lapmower', 1]);
});

test('trying colours costs nothing, and only looking never reaches the race', async ({ page }) => {
  await garage(page, { seen: SEEN, coins: 200, race: { 1: { place: 1, t: 4000, ok: 1 } }, paint: 'red', own: ['red'] }); await page.locator('[data-lap="paint"]').click();
  for (const c of ['blue', 'green', 'pink', 'black']) await page.locator(`[data-c="${c}"]`).click(); await page.locator('[data-s="g"]').click();
  expect(await page.evaluate(() => { const s = (window as any).M.S(); return [s.coins, s.paint, s.stripe, (window as any).M.cfgOf().stripe !== '']; })).toEqual([200, 'red', '', true]);
  await page.locator('[data-lap="race"]').click(); expect(await page.evaluate(() => (window as any).M.cfgOf().stripe)).toBe('');
});

test('the end of the chapter cannot be lost: closing, reloading or shopping in the middle of the talk', async ({ page }) => {
  await garage(page, { seen: SEEN, coins: 5, next: 'after3', race: { 1: { place: 1, t: 4000, ok: 1 }, 2: { place: 1, t: 4000, ok: 1 }, 3: { place: 1, t: 4000, ok: 1 } } });
  await page.locator('[data-lap="parts"]').click(); for (let k = 0; k < 2; k++) await page.locator('[data-buy="engine"]').click(); await expect(page.locator('.lapbub')).toContainText('running');   /* too poor: the story goes on */
  await page.locator('#lapBack').click(); await page.evaluate(() => (window as any).M.garage()); await expect(page.locator('.lapbub')).toContainText('running'); await hush(page);
  await expect(page.locator('.lapmap')).toBeVisible(); await page.locator('.lapmap .btn').click(); expect(await page.evaluate(() => (window as any).M.S().next)).toBe('');
  await page.locator('[data-lap="race"]').click(); await page.locator('#lapMap').click(); await expect(page.locator('.lapmap')).toBeVisible();   /* and again whenever he likes */
});

test('race 3 waits for the bell: GAS held down all along starts a little later', async ({ page }) => {
  await garage(page, { seen: SEEN, race: { 1: { place: 1, t: 4000, ok: 1 }, 2: { place: 1, t: 4000, ok: 1 } } });
  const run = (hold: boolean) => page.evaluate(async (h) => { const w = window as any, K = w.__k11.kart; w.__kartGas = h; w.M.go(3); K.frameMs(120); const said = K.goSay(); while (K.state().state === 'countdown') K.frameMs(1); w.__kartGas = true; K.frameMs(30); const v = K.state().karts[0].v ?? K.state().karts[0].prog; w.__kartGas = false; return [said, v]; }, hold);
  const early = await run(true), good = await run(false); expect(early[0]).toContain('bell'); expect(good[1]).toBeGreaterThan(early[1] as number);
});

/* what a person cannot read: text cut by its box, lying under something else, or shortened with dots (three times an eye missed one of these) */
const unreadable = () => {
  const B = document.querySelector('#lapBody')!, out: string[] = [], items: { e: Element, r: DOMRect, t: string }[] = [], hits = (a: DOMRect, b: DOMRect, m = 2) => a.left < b.right - m && b.left < a.right - m && a.top < b.bottom - m && b.top < a.bottom - m;
  const W = document.createTreeWalker(B, NodeFilter.SHOW_TEXT); let n: Node | null; while ((n = W.nextNode())) { if (!n.textContent!.trim()) continue; const e = n.parentElement!; if (e.matches('.lapnum i')) continue; const g = document.createRange(); g.selectNodeContents(n); const fs = parseFloat(getComputedStyle(e).fontSize); /* the letters themselves: engines give the line round them different heights */ for (const q of Array.from(g.getClientRects())) if (q.width > 1) items.push({ e, r: new DOMRect(q.left, (q.top + q.bottom) / 2 - fs * 0.45, q.width, fs * 0.9), t: n.textContent!.trim() }); }
  for (const q of Array.from(B.querySelectorAll('img'))) { const r = q.getBoundingClientRect(); if (r.width > 1) items.push({ e: q, r, t: 'picture' }); }
  for (const { e, r, t } of items) { for (let p: Element | null = e; p; p = p.parentElement) { const c = getComputedStyle(p), b = p.getBoundingClientRect(); if (p === B || c.overflow !== 'visible') if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 2 || r.bottom > b.bottom + 2) { out.push('cut: ' + t); break; } if (p === B) break; }
    for (const b of Array.from(B.querySelectorAll('button'))) if (!b.contains(e) && b.getBoundingClientRect().width && hits(r, b.getBoundingClientRect())) out.push('under a button: ' + t); }
  for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) if (items[a].t !== items[b].t && hits(items[a].r, items[b].r, 3)) out.push('on each other: ' + items[a].t + ' / ' + items[b].t);
  for (const q of Array.from(B.querySelectorAll('button'))) { const r = q.getBoundingClientRect(), w = B.getBoundingClientRect(); if (r.width && (r.bottom > w.bottom || r.right > w.right)) out.push('button cut: ' + q.textContent); }
  return Array.from(new Set(out));
};
test('every page of the garage can be read: every size, at the start and at the end', async ({ page }) => {
  await garage(page, { seen: SEEN }); const bad: string[] = [], won = { place: 1, t: 4021, ok: 1 };
  const saves: Record<string, any> = { start: { coins: 0, race: {}, parts: { engine: 0, tires: 0, boost: 0, body: 0 }, cars: [], paint: '', own: [], free: 0 }, painting: { coins: 175, race: { 1: won }, free: 1 }, second: { coins: 999, race: { 1: won, 2: won }, free: 0, paint: 'red', own: ['red'], parts: { engine: 1, tires: 1, boost: 1, body: 1 } }, late: { coins: 999, race: { 1: won, 2: won, 3: won }, free: 0, parts: { engine: 2, tires: 2, boost: 2, body: 2 }, cars: ['lapmower'] }, chapter2: { coins: 560, race: { 1: won, 2: won, 3: won, 4: won }, parts: { engine: 2, tires: 1, boost: 1, body: 0 }, cars: [] }, all: { coins: 9999, race: { 1: won, 2: won, 3: won, 4: won, 5: won, 6: won }, parts: { engine: 3, tires: 3, boost: 3, body: 3 }, cars: ['lapmower', 'lapzam', 'lapsteam', 'lapcoast'] } };
  for (const [w, h] of [[375, 667], [390, 844], [667, 375], [844, 390], [768, 1024], [1024, 768], [1280, 720]]) { await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(250);
    for (const k of Object.keys(saves)) { await page.evaluate((s) => { const M = (window as any).M; Object.assign(M.S(), JSON.parse(JSON.stringify(s))); M.garage(); }, saves[k]); await page.waitForTimeout(60);
      const look = async (what: string) => { await page.evaluate(() => { const f = document.querySelector('#lapFilm') as HTMLElement; if (f) f.hidden = false; }); for (const b of await page.evaluate(unreadable)) bad.push(`${w}x${h} ${k} ${what}: ${b}`); };
      await page.locator('[data-lap="race"]').evaluate((q: HTMLElement) => q.click());
      for (const r of [1, 2, 3, 4, 5, 6]) { const b = page.locator(`[data-n="${r}"]`); if (!(await b.count())) { const a = page.locator(`[data-ch="${r > 3 ? 2 : 1}"]`); if (!(await a.count())) continue; await a.evaluate((q: HTMLElement) => q.click()); } if (await b.isEnabled()) { await b.evaluate((q: HTMLElement) => q.click()); await look('race ' + r); } }
      for (const t of ['parts', 'paint', 'cars']) { await page.locator(`[data-lap="${t}"]`).evaluate((q: HTMLElement) => q.click()); await look(t);
        const n = await page.locator('#lapBody [data-buy]:not([disabled]), #lapBody [data-c]:not(.on), #lapBody [data-car]:not([disabled])').count(); for (let q = 0; q < n && q < 9; q++) { await page.evaluate((i) => { const M = (window as any).M; const el = document.querySelectorAll('#lapBody [data-buy]:not([disabled]), #lapBody [data-c]:not(.on), #lapBody [data-car]:not([disabled])')[i] as HTMLElement; if (el && el.textContent !== 'Drive it' && el.textContent !== '?' && !(el.dataset.c && M.S().own.indexOf(el.dataset.c) >= 0)) el.click(); }, q); await look(t + ' trying ' + q); } } } }
  expect(Array.from(new Set(bad))).toEqual([]);
});

test('every part makes the car better, and never worse at something else', async ({ page }) => {
  await garage(page, { seen: SEEN }); const r = await page.evaluate(() => { const M = (window as any).M, z = { engine: 0, tires: 0, boost: 0, body: 0 }, a = M.statsOf(z); return ['engine', 'tires', 'boost', 'body'].map((k) => [1, 2, 3].map((n) => { const b = M.statsOf({ ...z, [k]: n }); return b.top >= a.top && b.accel >= a.accel && b.grip >= a.grip && b.weight >= a.weight && b.burn <= a.burn && JSON.stringify(a) !== JSON.stringify(b); })); });
  expect(r.flat().every(Boolean)).toBe(true);
});

test('leaving a race from the pause menu goes back to the garage', async ({ page }) => {
  await garage(page, { seen: SEEN }); await page.locator('#lapGo').click(); await page.waitForFunction(() => (window as any).__k11.kart.state()); await page.evaluate(() => (window as any).__k11.kart.frameMs(300));
  await page.locator('#menuBtn').click(); await expect(page.locator('#mapBtnP')).toContainText('Back to the garage'); await page.locator('#mapBtnP').click(); await page.waitForTimeout(500); await page.locator('#mapBtnP').click();   /* the menu asks: sure? */ await expect(page.locator('#lapBody')).toBeVisible(); expect(await page.evaluate(() => (window as any).__k11.kart.state())).toBeNull();
});

for (const [w, h] of [[667, 375], [375, 667], [844, 390], [390, 844], [1024, 768], [1280, 720]]) test(`nothing runs off the garage at ${w}x${h}`, async ({ page }) => {
  await page.setViewportSize({ width: w, height: h }); await garage(page, { seen: SEEN, coins: 999, race: { 1: { place: 1, t: 4000, ok: 1 }, 2: { place: 1, t: 4000, ok: 1 } } });
  for (const t of ['race', 'parts', 'paint', 'cars']) { await page.locator(`[data-lap="${t}"]`).click(); const bad = await page.evaluate(() => { const B = document.querySelector('#lapBody')!.getBoundingClientRect(), out: string[] = []; if (B.right > innerWidth + 1 || B.bottom > innerHeight + 1) out.push('panel ' + JSON.stringify(B)); document.querySelectorAll('#lapBody button, .laptab').forEach((b) => { const r = b.getBoundingClientRect(); if ((b as HTMLElement).hidden) return; if (r.width < 28 || r.height < 24 || r.right > innerWidth || r.bottom > B.bottom + 1) out.push((b.textContent || '') + JSON.stringify([r.width, r.height, r.right, r.bottom])); }); return out; }); expect(bad, t).toEqual([]); }
});

/* ---- chapter 2 ---- */
const WON = { place: 1, t: 4000, ok: 1 }, CH1 = { seen: { ...SEEN, after3: 1 }, coins: 300, race: { 1: WON, 2: WON, 3: WON }, parts: { engine: 2, tires: 2, boost: 1, body: 1 } };
test('chapter 2 opens after race 3, the arrows go there and back, and chapter 1 stays as it was', async ({ page }) => {
  await garage(page, { seen: SEEN, race: { 1: WON, 2: WON } }); expect(await page.locator('[data-n="4"]').count()).toBe(0); expect(await page.locator('.lapto[data-ch]').count()).toBe(0);
  await page.evaluate((s) => { const M = (window as any).M; Object.assign(M.S(), s); M.garage('race'); }, CH1); await expect(page.locator('[data-n="4"]')).toBeEnabled(); await expect(page.locator('[data-n="5"]')).toBeDisabled();
  await page.locator('[data-ch="1"]').click(); await expect(page.locator('[data-n="3"]')).toBeEnabled(); await page.locator('[data-ch="2"]').click(); await expect(page.locator('[data-n="4"]')).toBeVisible();
});

for (const n of [4, 5, 6]) test(`race ${n} can be driven from start to finish, and what makes it special happens`, async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message));
  await garage(page, { ...CH1, race: { 1: WON, 2: WON, 3: WON, 4: WON, 5: WON } });
  const saw = await page.evaluate(async (n) => { const w = window as any, K = w.__k11.kart, saw: Record<string, number> = {}; w.M.go(n); w.__kartAuto = true; for (const j of [1, 2, 3]) K.tweak(j, { skill: 0.3, top: 0.5 });
    const C = CanvasRenderingContext2D.prototype as any, kept: any = {}; for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) { kept[k] = C[k]; C[k] = () => {}; }
    try { let g = 0; while (g++ < 700 && K.state()) { const R = K.raw(); if (R) { if (R.dark > 0.9) saw.dark = 1; if (R.thief && R.thief.st !== 'wait') saw.thief = 1; if (R.devil) saw.devil = 1; if (R.itemNote && R.itemNote.t > 0) saw['said ' + R.itemNote.id] = 1; for (const m of R.movers || []) saw[m.kind] = 1; saw.lap = R.karts[0].lap; } K.frameMs(24); if (g % 6 === 0) await new Promise((r) => setTimeout(r)); } } finally { Object.assign(C, kept); } return saw; }, n);
  for (const k of ({ 4: ['lapgush', 'lapcone'], 5: ['dark', 'lapcart', 'lapwalk', 'said dark', 'said light', 'said last'], 6: ['thief', 'devil', 'laptumble', 'said steal', 'said devil'] } as Record<number, string[]>)[n]) expect(saw[k], k).toBe(1);
  await expect(page.locator('#lapPay')).toContainText('Winning'); await page.locator('#lapHome').click(); await expect(page.locator('#lapBody')).toBeVisible(); expect(await page.evaluate((n) => (window as any).M.S().race[n].ok, n)).toBe(1); expect(errs).toEqual([]);
});

test('the magpie with the hubcap: speed catches her, a crawl does not', async ({ page }) => {
  await garage(page, { ...CH1, race: { 1: WON, 2: WON, 3: WON, 4: WON, 5: WON } });
  const run = (mode: string) => page.evaluate((mode) => { const w = window as any, K = w.__k11.kart; w.M.garage(); w.M.go(6); w.__kartAuto = true; const R = K.raw(), me = R.karts[R.me]; let t0 = 0, b0 = 0;
    for (let g = 0; g < 9000; g++) { const T = R.thief; if (T && T.st === 'run') { if (!t0) { t0 = R.raceT; b0 = R.bonks || 0; } if (mode === 'fast') me.boostT = 20; else me.v = Math.min(me.v, 1.4); } else if (t0) return { secs: (R.raceT - t0) / 60, got: (R.bonks || 0) > b0 }; K.frameMs(1); } return null; }, mode);
  const fast = await run('fast'), slow = await run('crawl'); expect(fast!.got).toBe(true); expect(fast!.secs).toBeLessThan(12); /* (flat out, the autopilot sometimes spins out first) */ expect(slow!.got).toBe(false); expect(slow!.secs).toBeGreaterThan(12);
});

test('after race 6 the story goes on without 3D too, ends on the map, and only once', async ({ page }) => {
  await garage(page, { ...CH1, race: { 1: WON, 2: WON, 3: WON, 4: WON, 5: WON, 6: WON }, next: 'after6' }); await expect(page.locator('.lapbub')).toBeVisible(); await hush(page); await expect(page.locator('.lapmap')).toBeVisible(); await expect(page.locator('.lapmap')).toContainText('Halfway there'); await page.locator('.lapmap .btn').click();
  expect(await page.evaluate(() => [(window as any).M.S().next, (window as any).M.S().seen.lap2])).toEqual(['', 1]); await page.evaluate(() => (window as any).M.garage()); expect(await page.locator('.lapmap').count()).toBe(0);
});

test('the steamroller and the coaster car wait for their races, then cost what the sign says, and drive', async ({ page }) => {
  await garage(page, { ...CH1, coins: 900 }); await page.locator('[data-lap="cars"]').click(); await expect(page.locator('[data-car="lapsteam"]')).toBeDisabled();
  await page.evaluate((w) => { const M = (window as any).M; Object.assign(M.S().race, { 4: w, 5: w }); M.garage('cars'); }, WON);
  for (const c of ['lapsteam', 'lapcoast']) { await page.locator(`button[data-car="${c}"]`).click(); await page.locator(`button[data-car="${c}"]`).click(); await hush(page); } expect(await page.evaluate(() => (window as any).M.S().coins)).toBe(300);
  await page.locator('[data-lap="race"]').click(); await page.evaluate(() => (window as any).M.go(4)); await page.waitForFunction(() => (window as any).__k11.kart.state()); expect(await page.evaluate(() => (window as any).__k11.kart.state().karts[0].who)).toBe('lapcoast');
});

/* ---- chapter 3 ---- */
const WON6 = { 1: WON, 2: WON, 3: WON, 4: WON, 5: WON, 6: WON }, CH2 = { seen: { ...CH1.seen, two: 1, lap2: 1, map: 1 }, coins: 900, race: WON6, parts: { engine: 2, tires: 2, boost: 2, body: 2 } };
test('chapter 3 opens after race 6, with its own races', async ({ page }) => {
  await garage(page, CH2); await hush(page); await expect(page.locator('[data-n="7"]')).toBeEnabled(); await expect(page.locator('[data-n="8"]')).toBeDisabled(); await expect(page.locator('#lapBody')).toContainText('The Big Rally');
  await page.locator('[data-ch="2"]').click(); await expect(page.locator('[data-n="6"]')).toBeVisible(); await page.locator('[data-ch="3"]').click(); await expect(page.locator('[data-n="7"]')).toBeVisible();
});

const WANT: Record<number, string[]> = { 7: ['laplagm', 'said last'], 8: ['sun', 'said sunny', 'said last'], 9: ['laplagm', 'said last'], 10: ['devil', 'said wizd', 'said aval'] };
for (const n of [7, 8, 9, 10]) test(`race ${n} can be driven from start to finish, and what makes it special happens`, async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message));
  await garage(page, { ...CH2, seen: { ...CH2.seen, three: 1 }, race: { ...WON6, 7: WON, 8: WON, 9: WON } });
  const saw = await page.evaluate(async (n) => { const w = window as any, K = w.__k11.kart, saw: Record<string, number> = {}; w.M.go(n); w.__kartAuto = true; for (const j of [1, 2, 3]) K.tweak(j, { skill: 0.3, top: 0.5 });
    const C = CanvasRenderingContext2D.prototype as any, kept: any = {}; for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) { kept[k] = C[k]; C[k] = () => {}; }
    try { let g = 0; while (g++ < 900 && K.state()) { const R = K.raw(); if (R) { if (R.devil) saw.devil = 1; if (R.itemNote && R.itemNote.t > 0) saw['said ' + R.itemNote.id] = 1; for (const m of R.movers || []) saw[m.kind] = 1; saw.sun = R.sunT ? 1 : saw.sun || 0; saw.snow = R.snow > 0 ? 1 : saw.snow || 0; } K.frameMs(24); if (g % 6 === 0) await new Promise((r) => setTimeout(r)); } } finally { Object.assign(C, kept); } return saw; }, n);
  for (const k of WANT[n]) expect(saw[k], k + ' in ' + JSON.stringify(saw)).toBe(1);
  await expect(page.locator('#lapPay')).toContainText('Winning'); await page.locator('#lapHome').click(); await expect(page.locator('#lapBody')).toBeVisible(); expect(await page.evaluate((n) => (window as any).M.S().race[n].ok, n)).toBe(1); expect(errs).toEqual([]);
});

test('hopping for the newspaper camera takes a picture and the race goes on', async ({ page }) => {   /* (its counter had the name of the list of things thrown: the first photo stopped the race. The robot never hops there) */
  await garage(page, { ...CH2, seen: { ...CH2.seen, three: 1 }, race: { ...WON6, 7: WON, 8: WON } });
  const got = await page.evaluate(() => { const w = window as any, K = w.__k11; K.freeze(true); w.M.go(9); w.__kartAuto = true; const R = K.kart.raw(), me = R.karts[0]; for (let g = 0; g < 6000 && !me.done && !((R.photos || 0) > 3); g++) { if (me.z <= 0 && R.movers.some((m: any) => m.kind === 'lapcam' && Math.hypot(m.x - me.x, m.y - me.y) < 74)) me.vz = 3; K.step(1, {}); } K.step(200, {}); return [R.photos, Array.isArray(R.shots)]; });
  expect(got).toEqual([4, true]);
});

test('after race 10 Grandpa gets in, without 3D too, and only once', async ({ page }) => {
  await garage(page, { ...CH2, seen: { ...CH2.seen, three: 1 }, race: { ...WON6, 7: WON, 8: WON, 9: WON, 10: WON }, next: 'after10' }); await expect(page.locator('.lapbub')).toBeVisible(); const said: string[] = [];
  for (let k = 0; k < 24; k++) { const b = page.locator('#lapSay:not([hidden]) .lapbub'); if (!(await b.count())) break; said.push(await b.innerText()); await b.click({ timeout: 4000 }).catch(() => {}); } expect(said.join(' ')).toContain('Hold my sandwich');
  await expect(page.locator('.lapmap')).toContainText('THE LAST LAP'); await page.locator('.lapmap .btn').click(); expect(await page.evaluate(() => [(window as any).M.S().next, (window as any).M.S().seen.lap3])).toEqual(['', 1]);
});

test('seven cars: on a phone four at a time, and the new ones can be bought and driven', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await garage(page, { ...CH2, seen: { ...CH2.seen, three: 1 }, race: { ...WON6, 7: WON, 8: WON, 9: WON } }); await hush(page); await page.locator('[data-lap="cars"]').click(); await expect(page.locator('.lapcar')).toHaveCount(4);
  await page.locator('[data-pg="1"]').click(); await expect(page.locator('.lapcar')).toHaveCount(3); await page.locator('[data-car="laphover"]').click(); await expect(page.locator('[data-car="laphover"]')).toContainText('Buy'); await page.locator('[data-car="laphover"]').click();
  expect(await page.evaluate(() => { const s = (window as any).M.S(); return [s.car, s.coins]; })).toEqual(['laphover', 340]); await page.evaluate(() => (window as any).M.go(7)); await page.waitForFunction(() => (window as any).__k11.kart.state()); expect(await page.evaluate(() => (window as any).__k11.kart.raw().karts[0].who)).toBe('laphover');
});

test('everybody who says something has a face, and a tap on RACE! does not swallow the talk of the race', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message)); await garage(page, { ...CH2, seen: { ...CH2.seen, three: 1 }, race: { ...WON6, 7: WON, 8: WON, 9: WON }, next: 'after9' });
  expect(await page.evaluate(() => { const M = (window as any).M; return [...new Set(Object.values(M.LINES).map((d: any) => d[0]))].filter((w) => !M.face(w)); })).toEqual([]);
  await expect(page.locator('.lapbub')).toContainText('Annie'); await page.locator('#lapGo').click(); await expect(page.locator('.lapbub')).toContainText('Santa Claws'); expect(await page.evaluate(() => (window as any).__k11.kart.state())).toBeNull(); expect(errs).toEqual([]);
});

/* ---- chapter 4 ---- */
const WON10 = { ...WON6, 7: WON, 8: WON, 9: WON, 10: WON }, CH3 = { ...CH2, seen: { ...CH2.seen, three: 1, lap3: 1 }, race: WON10 };
test('chapter 4 opens after race 10', async ({ page }) => {
  await garage(page, CH3); await hush(page); await expect(page.locator('[data-n="11"]')).toBeEnabled(); await expect(page.locator('[data-n="12"]')).toBeDisabled();
});

/* as fast as it goes, one step at a time */
const run = (page: Page, n: number, how: string) => page.evaluate(async ([n, how]) => {
  const w = window as any, K = w.__k11, saw: Record<string, number> = {}; K.freeze(true); w.M.go(n); w.__kartAuto = true; for (const j of [1, 2, 3, 4]) K.kart.tweak(j, how === 'last' ? { skill: 1, top: 6 } : { skill: 0.3, top: 0.5 });
  for (let g = 0; g < 26000 && K.kart.state(); g++) { const R = K.kart.raw(); if (R) { if (R.quit) { saw['quit ' + R.quit.ph] = 1; saw.help = Math.max(saw.help || 0, R.quit.H); if (how === 'nobody taps') w.__kartAuto = false; } if (R.itemNote && R.itemNote.t > 0) saw['said ' + R.itemNote.id] = 1; if (R.pass && R.pass.every((q: number) => q)) saw.pass = 1; saw.stamps = Math.max(saw.stamps || 0, (R.pass || []).reduce((a: number, b: number) => a + b, 0)); for (const m of R.movers || []) saw[m.kind] = 1; } K.step(1, {}); if (g % 400 === 0) await new Promise((r) => setTimeout(r)); } K.freeze(false); return saw; }, [n, how] as [number, string]);

test('race 11 goes round the world, and the passport gets its stamps', async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message)); await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1 } }); const saw = await run(page, 11, ''); for (const k of ['laprick', 'lapmango', 'lapblow', 'lapdaru', 'lappinat', 'lapcact', 'lapbag', 'lapcoo']) expect(saw[k], k).toBe(1); expect(saw.stamps).toBeGreaterThan(1);
  await expect(page.locator('#lapPay')).toBeVisible(); expect(await page.evaluate(() => (window as any).M.S().race[11].ok)).toBe(1); expect(errs).toEqual([]);
});

/* the engine quits a stone's throw before the line. Whatever happened in the race, everybody gets there: the fast one, the last one, and one who never taps */
for (const how of ['first', 'last', 'nobody taps']) test(`the Last Lap ends together (${how})`, async ({ page }) => {
  const errs: string[] = []; page.on('pageerror', (e) => errs.push(e.message)); await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1 }, race: { ...WON10, 11: WON } }); const saw = await run(page, 12, how);
  for (const k of ['roll', 'quiet', 'dust', 'helm', 'push', 'over']) expect(saw['quit ' + k], k + ' in ' + JSON.stringify(saw)).toBe(1); for (const k of ['x1', 'x3', 'x4', 'h_dad']) expect(saw['said ' + k], k).toBe(1); expect(saw.help).toBeGreaterThan(11);
  expect(await page.evaluate(() => { const s = (window as any).M.S(); return [s.race[12].ok, document.documentElement.classList.contains('lapscene')]; })).toEqual([1, false]);
  await expect(page.locator('.lapbub')).toBeVisible(); const said: string[] = []; for (let k = 0; k < 24; k++) { const b = page.locator('#lapSay:not([hidden]) .lapbub'); if (!(await b.count())) break; said.push(await b.innerText()); await b.click({ timeout: 4000 }).catch(() => {}); }
  expect(said.join(' ')).toContain('I just needed help'); await expect(page.locator('.lapmap')).toContainText('THE END'); await page.locator('.lapmap .btn').click(); expect(await page.evaluate(() => [(window as any).M.S().next, (window as any).M.S().seen.lap4])).toEqual(['', 1]); expect(errs).toEqual([]);
});

test('who the Dust Devil is stays a secret until the last race', async ({ page }) => {
  await garage(page, CH3); const text = await page.evaluate(() => { const M = (window as any).M; return JSON.stringify([6, 7, 8, 9, 10, 11].map((n) => M.RACES[n]).map((r: any) => r && [r.name, r.what, r.place])); }); expect(text).not.toContain('Grandma'); await hush(page); expect(await page.locator('#lapBody').innerText()).not.toContain('Grandma');
});

/* what the Inspector found on 2026-12-27 */
test('race 12: Grandpa sits beside him, and once it is done she has her name and Kinan is first, whoever was ahead', async ({ page }) => {
  await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1, lap4: 1, map: 1 }, race: { ...WON10, 11: WON, 12: WON } }); await hush(page);
  const pal = await page.evaluate(() => { const g = (window as any).__k11; g.freeze(true); (window as any).M.go(12); g.step(420, {}); const K = g.kart.raw(), me = K.karts[K.me], p = K.movers.find((m: any) => m.kind === 'lapfig' && m.f && m.f.on); const r = [p && p.id, p && Math.hypot(p.x - me.x, p.y - me.y) < 12, K.karts.map((k: any) => k.name).join()]; g.freeze(false); return r; });
  expect(pal.slice(0, 2)).toEqual(['gpaBack', true]); expect(pal[2]).toContain('Grandma'); expect(pal[2]).not.toContain('???');
  const saw = await run(page, 12, 'last'); expect(saw['quit over']).toBe(1); await expect(page.locator('.overwrap')).toContainText('You won!'); await expect(page.locator('.overwrap')).toContainText('Grandma'); await expect(page.locator('.overwrap')).not.toContainText('???');
});
test('the name of a race is never under the faces', async ({ page }) => {
  await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1 }, race: { ...WON10, 11: WON } }); await hush(page);
  for (const [w, h] of [[844, 390], [667, 375], [568, 320], [375, 667], [320, 568]]) { await page.setViewportSize({ width: w, height: h }); for (const n of [11, 12]) { await page.locator('[data-lap="race"]').click(); await page.locator(`[data-n="${n}"]`).click();
    expect(await page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('.laprace h2')!); const a = r.getBoundingClientRect(); return [...document.querySelectorAll('.lapriv img')].filter((i) => { const b = i.getBoundingClientRect(); return b.left < a.right - 1 && b.right > a.left + 1 && b.top < a.bottom - 3 && b.bottom > a.top + 3; }).length; }), `${w}x${h} race ${n}`).toBe(0); } }
});
test('on Easy the rivals of the story wait for somebody who steers', async ({ page }) => {
  await garage(page, { ...CH3, race: { ...WON10 }, seen: { ...CH3.seen, four: 1 } }); await hush(page);
  const soft = await page.evaluate(() => { const g = (window as any).__k11; g.freeze(true); (window as any).__kartGas = true; (window as any).M.go(9); const K = g.kart.raw(); for (let k = 0; k < 90; k++) g.step(10, { left: k % 2 === 0, right: k % 2 === 1 });   /* gas: with a keyboard he stood at the start line all the while (only by touch the car goes by itself), and that passed for the wrong reason */
    const s = [g.kart.soft(), K.karts[K.me].prog]; g.freeze(false); return s; });
  expect(soft[1], 'he drives').toBeGreaterThan(900);
  expect(soft[0]).toBeGreaterThan(0.1);
});

/* what the Inspector found on 2026-12-28 */
for (const level of ['easy', 'normal', 'hard']) test(`the breakdown (${level}): nobody stands on his car, and her helmet stays on her own`, async ({ page }) => {
  await page.addInitScript(([k, lv]) => localStorage.setItem(k, JSON.stringify({ unlocked: 30, beaten: [1, 2, 3], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, bTour: 1, kartLevel: lv })), [KEY, level]);
  await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1 }, race: { ...WON10, 11: WON } }); await hush(page);
  const r = await page.evaluate(() => {
    const g = (window as any).__k11, C = CanvasRenderingContext2D.prototype as any, kept: any = {}; for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) { kept[k] = C[k]; C[k] = () => {}; }
    try { g.freeze(true); (window as any).M.go(12); (window as any).__kartAuto = true; g.step(260, {}); let K = g.kart.raw(); const me = K.karts[K.me], len = K.path.len, skill = K.karts.find((k: any) => k.who === 'lapdust').skill; for (const k of K.karts) { k.lap = 3; k.prog += len * 2; }
      /* the worst there is: all of them right beside him when the engine quits */
      let near = 1e9, off = 0, hood = 0, seen: any = {}; for (let i = 0; i < 9000; i++) { g.step(1, {}); K = g.kart.raw(); if (!K) break; const Q = K.quit; if (!Q) { for (const k of K.karts) if (k !== me && me.prog > len * 3 - 480) { k.x = me.x + 6 * k.slot; k.y = me.y; } continue; } seen[Q.ph] = 1;
        const dv = K.karts.find((k: any) => k.who === 'lapdust'); for (const k of K.karts) if (k !== me) near = Math.min(near, Math.hypot(k.x - me.x, k.y - me.y)); if (Q.ph === 'push' || Q.ph === 'over') { const h = K.movers.find((m: any) => m.id === 'helm' && m.f && m.f.on); if (h) { hood++; off = Math.max(off, Math.hypot(h.x - dv.x, h.y - dv.y)); } } }
      return { near, off, hood, seen, skill }; } finally { Object.assign(C, kept); g.freeze(false); }
  });
  expect(r.skill, 'the level he chose').toBeCloseTo(0.985 * ({ easy: 0.9, normal: 0.96, hard: 0.98 } as any)[level], 3);
  expect(r.seen).toEqual({ roll: 1, quiet: 1, dust: 1, helm: 1, push: 1, over: 1 }); expect(r.near).toBeGreaterThan(30); expect(r.hood).toBeGreaterThan(100); expect(r.off).toBeLessThan(24);
});

/* the Inspector's list, 2026-12-29 */
test('the garage shows how hard it is beside RACE, and a tap changes it for the race too', async ({ page }) => {
  await garage(page, { seen: SEEN, race: { 1: { place: 1, t: 4000, ok: 1 } } }); await page.evaluate(() => { (window as any).M.garage(); });
  const b = page.locator('#lapLvl'), seen = new Set<string>(); for (let k = 0; k < 3; k++) { seen.add((await b.innerText()).split('\n').pop()!.trim()); await b.click(); } expect([...seen].sort()).toEqual(['Easy', 'Hard', 'Normal']);
  while (!/Hard/.test(await b.innerText().then((t) => t.split('\n').pop()!))) await b.click(); expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).kartLevel, KEY)).toBe('hard');
});

test('a race survives a reload: Carry on goes on from the same place, Start over and leaving forget it, and a broken note is no trouble', async ({ page }) => {
  await garage(page, { seen: SEEN, race: { 1: { place: 1, t: 4000, ok: 1 }, 2: { place: 1, t: 4000, ok: 1 } } });
  const at = () => page.evaluate(() => { const K = (window as any).__k11.kart.raw(); return K && [K.raceT, ...K.karts.map((k: any) => Math.round(k.prog))]; }), again = async () => { await page.reload(); await page.waitForFunction(() => (window as any).__k11?.kart?.lap); await page.evaluate(async () => { const M = await (window as any).__k11.kart.lap(); (window as any).M = M; M.enter(); }); await expect(page.locator('#lapBody')).toBeVisible(); };
  await page.evaluate(() => { const w = window as any, K = w.__k11; K.freeze(true); w.M.go(2); w.__kartAuto = true; for (let g = 0; g < 200; g++) K.step(10, {}); }); const was = (await at())!; expect(was[0]).toBeGreaterThan(1000);
  await again(); await expect(page.locator('#lapOn')).toContainText('Lap'); await page.evaluate(() => { (window as any).__k11.freeze(true); }); await page.locator('#lapOn').click(); const now = (await at())!; now.forEach((v: number, i: number) => expect(Math.abs(v - was[i])).toBeLessThan(200));
  await page.evaluate(() => { const w = window as any, K = w.__k11; w.__kartAuto = true; for (let g = 0; g < 2000 && K.kart.raw() && !K.kart.raw().karts[0].done; g++) K.step(10, {}); }); expect(await page.evaluate(() => { const K = (window as any).__k11.kart.raw(); return !K || K.karts[0].done; })).toBe(true);
  await page.evaluate(() => { const w = window as any, K = w.__k11; K.kart.leave && K.kart.leave(); w.M.go(2); for (let g = 0; g < 80; g++) K.step(10, {}); }); await again(); await page.locator('#lapNew').click(); await expect(page.locator('#lapGo')).toBeVisible(); expect(await page.evaluate(() => localStorage.getItem('kinan-lap-mid'))).toBeNull();
  for (const bad of ['{', '{"v":1,"n":99}', '{"v":1,"n":2,"at":9e15,"t":5,"laps":[],"fin":[],"k":[{}]}', 'null']) { await page.evaluate((x) => { localStorage.setItem('kinan-lap-mid', x); (window as any).M.garage(); }, bad); await expect(page.locator('#lapGo')).toBeVisible(); }
});

test('in the push nobody walks in past the camera, and a computer is always told SPACE, a tablet always TAP', async ({ page, hasTouch }) => {
  await garage(page, { seen: { ...SEEN, lap4: 1 }, race: Object.fromEntries(Array.from({ length: 11 }, (_, k) => [k + 1, { place: 1, t: 4000, ok: 1 }])) });
  const r = await page.evaluate(() => { const w = window as any, K = w.__k11, said = new Set<string>(); let close = 1e9; const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t: any, ...a: any[]) { if (/(TAP|SPACE) TO PUSH!$/.test(t)) said.add(t); return (f as any).call(this, t, ...a); };
    K.freeze(true); w.M.go(12); w.__kartAuto = true; for (let g = 0; g < 30000 && K.kart.raw(); g += 5) { K.step(5, {}); const R = K.kart.raw(); if (!R || !R.quit) continue; if (R.quit.ph === 'over') break; if (R.quit.ph === 'push' && R.quit.pt > 60) { const me = R.karts[0]; if (g % 50 === 0) K.kart.frameMs(16); if (R.shot) for (const q of R.quit.fig) if (q.on && q.wx != null) close = Math.min(close, Math.hypot(q.wx - R.shot.x, q.wy - R.shot.y)); void me; } }
    return [[...said], close]; });
  for (const t of r[0] as string[]) expect(t).toBe(hasTouch ? 'TAP TO PUSH!' : 'PRESS SPACE TO PUSH!'); expect(r[1] as number).toBeGreaterThan(38);
});

/* a second look at the Inspector's list, 2026-12-29 */
test('a name on the road is whole or not there, and Dad climbs in from behind', async ({ page }) => {
  await garage(page, { ...CH3, seen: { ...CH3.seen, four: 1 }, race: { ...WON10, 11: WON } }); await hush(page);
  const r = await page.evaluate(() => {
    const g = (window as any).__k11, C = CanvasRenderingContext2D.prototype as any, kept: any = {}; for (const k of ['drawImage', 'fill', 'stroke', 'fillRect', 'fillText', 'strokeText']) { kept[k] = C[k]; C[k] = () => {}; }
    try { g.freeze(true); (window as any).M.go(12); (window as any).__kartAuto = true; g.step(260, {}); let K = g.kart.raw(); const len = K.path.len; let names = 0, cut = 0, late = 0;
      for (let i = 0; i < 260; i++) { g.step(5, {}); g.kart.frameMs(1); K = g.kart.raw(); if (!K || K.quit) break; const tags = K.tagAt || []; if (K.raceT > 440) late = Math.max(late, tags.length); for (const q of tags) { names++; if (q[0] < 0 || (K.taken || []).some((t: number[]) => q[0] < t[2] && q[2] > t[0] && q[1] < t[3] && q[3] > t[1])) cut++; } }
      const cards = K.taken?.length || 0; for (const k of K.karts) { k.lap = 3; k.prog += len * 2; }
      let walk = 0, front = -1e9; for (let i = 0; i < 9000; i++) { g.step(1, {}); K = g.kart.raw(); if (!K) break; const d = K.quit?.fig?.find((f: any) => f?.on && f.id === 'dad'); if (d) { walk++; front = Math.max(front, d.al); } }
      return { names, cut, late, cards, walk, front }; } finally { Object.assign(C, kept); g.freeze(false); }
  });
  expect(r.names).toBeGreaterThan(10); expect(r.cards).toBeGreaterThan(2); expect(r.cut).toBe(0); expect(r.late, 'only whoever is right ahead').toBeLessThan(2); expect(r.walk).toBeGreaterThan(30); expect(r.front, 'never between the camera and him').toBeLessThan(-3);
});
