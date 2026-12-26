import { test, expect, type Page } from '@playwright/test';
/* The Last Lap, chapter 1 (kart/lap.js): Robin's garage, three races, coins, parts, paint, cars, and what is kept.
   The flat look (no 3D in the test browsers), so every engine can run it. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`, KEY = 'kinan-remaster-v1';
test.setTimeout(150000);
async function garage(page: Page, save: Record<string, unknown> = {}) {
  await page.addInitScript(([k]) => { /* the races are run fast forward here, and a minute of sound in one second chokes WebKit */ (window as any).AudioContext = (window as any).webkitAudioContext = undefined; /* and its Linux build can lock up for good inside its own mp3 player when clips are started that fast (0% busy, every thread waiting) */ HTMLMediaElement.prototype.play = () => Promise.resolve(); HTMLMediaElement.prototype.load = () => {}; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 30, introSeen: true, portraitOk: true })); }, [KEY]);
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
  const saves: Record<string, any> = { start: { coins: 0, race: {}, parts: { engine: 0, tires: 0, boost: 0, body: 0 }, cars: [], paint: '', own: [], free: 0 }, painting: { coins: 175, race: { 1: won }, free: 1 }, second: { coins: 999, race: { 1: won, 2: won }, free: 0, paint: 'red', own: ['red'], parts: { engine: 1, tires: 1, boost: 1, body: 1 } }, late: { coins: 999, race: { 1: won, 2: won, 3: won }, free: 0, parts: { engine: 2, tires: 2, boost: 2, body: 2 }, cars: ['lapmower'] }, all: { coins: 9999, parts: { engine: 3, tires: 3, boost: 3, body: 3 }, cars: ['lapmower', 'lapzam'] } };
  for (const [w, h] of [[375, 667], [390, 844], [667, 375], [844, 390], [768, 1024], [1024, 768], [1280, 720]]) { await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(250);
    for (const k of Object.keys(saves)) { await page.evaluate((s) => { const M = (window as any).M; Object.assign(M.S(), JSON.parse(JSON.stringify(s))); M.garage(); }, saves[k]); await page.waitForTimeout(60);
      const look = async (what: string) => { await page.evaluate(() => { const f = document.querySelector('#lapFilm') as HTMLElement; if (f) f.hidden = false; }); for (const b of await page.evaluate(unreadable)) bad.push(`${w}x${h} ${k} ${what}: ${b}`); };
      await page.locator('[data-lap="race"]').evaluate((q: HTMLElement) => q.click());
      for (const r of [1, 2, 3]) { const b = page.locator(`[data-n="${r}"]`); if (await b.isEnabled()) { await b.evaluate((q: HTMLElement) => q.click()); await look('race ' + r); } }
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
