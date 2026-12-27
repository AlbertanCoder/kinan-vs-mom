import { expect, test, type Page } from '@playwright/test';

/* The new look of Worlds 1 to 15 (looks/, 2026-12-25): the switch in Settings, kept on the device, on from the start; it changes the painting and nothing
   of the play. Christmas and the puzzle rooms keep their own look. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type K11 = { lookNow: () => string | null; playLevel: (id: string) => void; storyStop: () => void; petWorld: () => { P: { x: number; y: number; hp: number }; L: { g: ArrayLike<number>; w: number }; foes: { x: number; y: number }[] }; step: (n: number, i?: object) => void; godMode: (on: boolean) => void };
type Win = Window & { __k11: K11; KinanLevels?: { ready: boolean } };
test.setTimeout(180_000);
async function open(page: Page, q = ''): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', xmasOpen: true })); });
  await page.goto(URL + q); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready, null, { polling: 100 }); return errors;
}
const play = (page: Page, id: string): Promise<void> => page.evaluate((i) => { const k = (window as unknown as Win).__k11; k.playLevel(i); k.storyStop(); }, id);
const now = (page: Page): Promise<string | null> => page.evaluate(() => (window as unknown as Win).__k11.lookNow());

test('the new look from the start; the button in Settings brings the original back, also in the middle of a level, and it is kept', async ({ page }) => {
  const asked: string[] = []; page.on('request', (r) => { if (/\/looks\//.test(r.url())) asked.push(r.url()); });
  const errors = await open(page); await play(page, '1-1'); await expect.poll(() => now(page)).toBe('1-1');
  const press = () => page.evaluate(() => (document.querySelector('#lookSet [aria-checked="false"]') as HTMLButtonElement).click()), chosen = page.locator('#lookSet [aria-checked="true"]');
  await expect(chosen).toHaveText('NEW LOOK'); await press(); await expect(chosen).toHaveText('ORIGINAL'); expect(await now(page)).toBeNull();
  await press(); expect(await now(page)).toBe('1-1'); await press(); expect(await now(page)).toBeNull();
  asked.length = 0; await page.reload(); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await play(page, '2-1'); await page.waitForTimeout(700); expect(await now(page)).toBeNull(); await expect(chosen).toHaveText('ORIGINAL'); expect(asked, 'the original fetches no paintings').toEqual([]);
  await press(); await expect.poll(() => now(page)).toBe('2-1'); expect(asked.length).toBe(3); expect(errors).toEqual([]);
});

/* a fair comparison: every run on a fresh page, the clocks stopped and chance always the same, so the original repeats itself exactly */
test('it is only paint: the same steps lead to the same place, with the same blocks and the same foes', async ({ browser }) => {
  test.setTimeout(300_000);
  const run = async (id: string, look: boolean): Promise<{ on: string | null; out: string[] }> => {
    const c = await browser.newContext({ serviceWorkers: 'block' }), page = await c.newPage();
    await page.addInitScript(() => { window.requestAnimationFrame = () => 1; Math.random = () => 0.37; Date.now = () => 1.8e12; performance.now = () => 5000; });
    await open(page, `&look=${look ? 1 : 0}`); await play(page, id); if (look) await expect.poll(() => now(page)).toBe(id);
    const r = await page.evaluate((i) => {
      const k = (window as unknown as Win & { __k11: K11 & { drawOnce: () => number } }).__k11, out: string[] = []; k.playLevel(i); k.storyStop(); k.godMode(true);
      for (let n = 0; n < 1200; n++) { k.storyStop(); k.step(1, { left: false, right: true, jump: n % 50 < 22, down: false, up: false, fire: false, tapJump: n % 50 === 0 }); if (n % 5 === 0) k.drawOnce(); if (n % 60 === 0) { const w = k.petWorld(); out.push([n, w.P.x.toFixed(2), w.P.y.toFixed(2), w.foes.map((f) => f.x.toFixed(1)).join()].join(' ')); } }
      let sum = 0; const g = k.petWorld().L.g; for (let n = 0; n < g.length; n++) sum = (sum * 31 + g[n]) % 1000000007; out.push(`blocks ${sum}`); return { on: k.lookNow(), out };
    }, id);
    await c.close(); return r;
  };
  for (const id of ['1-1', '2-3', '4-2', '6-1', '8-4', '10-3', '13-2', '14-1', '15-3']) { const old = await run(id, false), neu = await run(id, true); expect(old.on).toBeNull(); expect(neu.on).toBe(id); expect(neu.out, id).toEqual(old.out); }
});

test('the world maps change with the look, and the original maps come back without one pixel changed', async ({ page }) => {
  test.setTimeout(240_000);
  type Map1 = { full: () => string[]; looked: () => boolean; W: { n: number; base: unknown; lights: unknown; bonus?: boolean }[]; warp: (n: number, k: number) => unknown; state: () => { world: number } };
  const errors = await open(page, '&look=0'), warned: string[] = []; page.on('console', (m) => { if (/look map/.test(m.text())) warned.push(m.text()); });
  await page.evaluate(() => (document.querySelector('#startBtn') as HTMLButtonElement).click()); await page.waitForFunction(() => (window as unknown as { KINAN?: Map1 }).KINAN?.state().world === 1);
  await page.waitForFunction(() => { (window as unknown as Win).__k11.storyStop(); return !!(window as unknown as { KINAN: { W: { stops: { state?: string }[] }[] } }).KINAN.W[0].stops[0].state; }, null, { polling: 200 });   /* past the opening film: until then the map does not know which stops are open */
  const all = () => page.evaluate(() => (window as unknown as { KINAN: Map1 }).KINAN.full()), looked = () => page.evaluate(() => (window as unknown as { KINAN: Map1 }).KINAN.looked());
  const press = () => page.evaluate(() => (document.querySelector('#lookSet [aria-checked="false"]') as HTMLButtonElement).click());
  let was = ''; await expect.poll(async () => { const now = await page.evaluate(() => JSON.stringify((window as unknown as { KINAN: { worlds: () => { stops: { st: string }[] }[] } }).KINAN.worlds().map((w) => w.stops.map((q) => q.st)))), same = now === was; was = now; return same; }, { intervals: [600] }).toBe(true);   /* his progress is on the map (its stops change colour a moment after it opens) */
  expect(await looked()).toBe(false); const old = await all(); await press(); await expect.poll(looked).toBe(true); const neu = await all();
  const names = await page.evaluate(() => (window as unknown as { KINAN: Map1 }).KINAN.W.map((w) => (w.bonus ? 'bonus' : String(w.n))));
  neu.forEach((p, i) => { if (names[i] !== 'bonus') expect(p === old[i], `map ${names[i]}`).toBe(false); });
  expect(await page.evaluate(() => (window as unknown as { KINAN: Map1 }).KINAN.W.filter((w) => w.lights).length)).toBeLessThanOrEqual(3);   /* only the last three stay in memory */
  await press(); await expect.poll(looked).toBe(false); const back = await all(); back.forEach((p, i) => expect(p === old[i], `map ${names[i]} back`).toBe(true));
  expect(errors).toEqual([]); expect(warned).toEqual([]);
});

test('Christmas keeps its own look, and a look that does not arrive leaves the original', async ({ page }) => {
  await page.route(/\/looks\/w03\.js/, (r) => r.abort());
  const errors = await open(page, '&look=1'); await play(page, 'xmas-2'); expect(await now(page)).toBeNull();
  await play(page, '1-5'); await expect.poll(() => now(page)).toBe('1-5'); await play(page, '3-1'); await page.waitForTimeout(700); expect(await now(page)).toBeNull();
  await play(page, '1-2'); expect(await now(page)).toBe('1-2'); expect(errors).toEqual([]);
});

test('a painting that fails in the middle of a level gives the original look back, and the game goes on', async ({ page }) => {
  await page.route(/\/looks\/w01\.js/, async (r) => { const a = await r.fetch(); await r.fulfill({ response: a, body: (await a.text()) + "\n(() => { const f = window.KV_LOOKS.w01; window.KV_LOOKS.w01 = (K) => { const q = f(K); q['1-1'].layers[0].live = (P) => { P.g.save(); P.g.translate(50, 50); if (window.boom) throw new Error('boom'); P.g.restore(); }; return q; }; })();" }); });
  await page.setViewportSize({ width: 430, height: 932 });
  const errors = await open(page, '&look=1'); await play(page, '1-1'); await expect.poll(() => now(page)).toBe('1-1');
  await page.evaluate(() => { (window as unknown as { boom: boolean }).boom = true; });
  await expect.poll(() => now(page)).toBeNull();
  const x = () => page.evaluate(() => (window as unknown as Win).__k11.petWorld().P.x), a = await x();
  const lit = await page.evaluate(() => { const k = (window as unknown as Win & { __k11: K11 & { drawOnce: () => number } }).__k11; k.storyStop(); k.step(40, { right: true }); k.drawOnce(); const c = document.querySelector('#cv') as HTMLCanvasElement, g = c.getContext('2d')!, t = g.getTransform(); return { plain: [t.a, t.b, t.c, t.d, t.e, t.f], corner: g.getImageData(c.width - 3, c.height - 3, 1, 1).data[3] }; });
  expect(lit).toEqual({ plain: [1, 0, 0, 1, 0, 0], corner: 255 }); expect(await x()).toBeGreaterThan(a);
  await play(page, '1-2'); await expect.poll(() => now(page)).toBe('1-2'); expect(errors).toEqual([]);
});

test('every level of the 15 worlds is drawn in the new look, along its whole length', async ({ page }) => {
  test.setTimeout(600_000); const errors = await open(page, '&look=1');
  const ids = await page.evaluate(() => ((window as unknown as { KinanLevels: { list: () => (string | { id: string })[] } }).KinanLevels.list()).map((q) => (typeof q === 'string' ? q : q.id)).filter((i) => /^\d+-/.test(i)));
  expect(ids.length).toBe(165); const none: string[] = [];
  for (const id of ids) { await play(page, id); try { await expect.poll(() => now(page), { timeout: 3000 }).toBe(id); } catch { none.push(id); continue; }
    await page.evaluate(() => { const k = (window as unknown as Win & { __k11: K11 & { teleport: (x: number) => void; drawOnce: () => number } }).__k11, w = k.petWorld().L.w * 16; k.godMode(true); for (let i = 0; i < 5; i++) { k.teleport(40 + (w - 120) * i / 4); k.storyStop(); k.step(2); k.drawOnce(); } }); if ((await now(page)) !== id) none.push(id + ' failed while drawing'); }
  expect(none).toEqual([]); expect(errors).toEqual([]);
});
