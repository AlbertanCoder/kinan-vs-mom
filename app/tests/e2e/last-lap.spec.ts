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
  for (const t of ['race', 'parts', 'paint', 'cars']) { await page.locator(`[data-lap="${t}"]`).click(); const bad = await page.evaluate(() => { const B = document.querySelector('#lapBody')!.getBoundingClientRect(), out: string[] = []; if (B.right > innerWidth + 1 || B.bottom > innerHeight + 1) out.push('panel ' + JSON.stringify(B)); document.querySelectorAll('#lapBody button, .laptab').forEach((b) => { const r = b.getBoundingClientRect(); if (r.width < 28 || r.height < 24 || r.right > innerWidth || r.bottom > B.bottom + 1) out.push((b.textContent || '') + JSON.stringify([r.width, r.height, r.right, r.bottom])); }); return out; }); expect(bad, t).toEqual([]); }
});
