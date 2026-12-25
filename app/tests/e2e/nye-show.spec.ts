import { expect, test, type Page } from '@playwright/test';

/* The New Year's Eve films and the fireworks: every line is said, nothing throws, never more than three flashes a second, the sparks stay under each device's
   limit, Laggy's boom is exactly four seconds late, and the show ends by itself for whoever only watches. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type FW = { lv: number; peak: number; flashes: number[]; booms: { at: number; p: number }[]; clock: number; cap: () => number };
type Nye = { film: (n: string) => Promise<void>; filmState: () => { i: number; n: number; log: string[]; err: string | null } | null; filmStep: (s: number) => void; lite: (v: boolean) => void; fw: () => FW; lines: () => Record<string, unknown> };
type Toy = { k: string; x: number; y: number; w: number; st: string; i: number; c: number; done: boolean };
type Game = { playLevel: (id: string) => void; storyStop: () => void; clearFoes: () => void; step: (n: number, h: object) => void; place: (x: number, y: number) => void; progress: () => { lite?: boolean }; petWorld: () => { P: { x: number; hp: number }; L: { tw: { t4: Toy[] }; arena: { state: string } } } };
type Win = Window & { __k11: Game; __nye: Nye; KinanLevels: { ready: boolean } };
test.setTimeout(180_000);
async function open(page: Page) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__nye && (window as unknown as Win).KinanLevels?.ready); return errors;
}
for (const [name, pre] of [['opening', 'no_'], ['ending', 'ne_']]) test(`the ${name} film plays to its end and says every line`, async ({ page }) => {
  const errors = await open(page);
  const r = await page.evaluate(async ([n, p]) => {
    const N = (window as unknown as Win).__nye; let over = false; void N.film(n).then(() => { over = true; }); const log = new Set<string>(); let err: string | null = null;
    for (let k = 0; k < 1200 && !over; k++) { N.filmStep(0.25); const s = N.filmState(); if (s) { s.log.forEach((q) => log.add(q)); err = err || s.err; } await Promise.resolve(); }
    return { over, err, missing: Object.keys(N.lines()).filter((q) => q.startsWith(p) && !log.has(q)) };
  }, [name, pre]);
  expect(r).toEqual({ over: true, err: null, missing: [] }); expect(errors).toEqual([]);
});
test('SKIP and a tap work in a film', async ({ page }) => {
  await open(page); await page.evaluate(() => { void (window as unknown as Win).__nye.film('ending'); });
  await page.waitForTimeout(900); await page.locator('#nyCv').click({ position: { x: 60, y: 60 } }); await expect.poll(() => page.evaluate(() => (window as unknown as Win).__nye.filmState()?.i)).toBe(1);
  await page.locator('#nySkip').click(); await expect.poll(() => page.evaluate(() => (window as unknown as Win).__nye.filmState())).toBeNull();
});
test('whoever still hammers JUMP from the game before never skips a scene, and a calm press does', async ({ page }) => {
  await open(page); await page.evaluate(() => { void (window as unknown as Win).__nye.film('ending'); });
  for (let k = 0; k < 16; k++) { await page.keyboard.press('Space'); await page.waitForTimeout(150); }
  expect(await page.evaluate(() => (window as unknown as Win).__nye.filmState()?.i)).toBe(0);
  await page.waitForTimeout(1000); await page.keyboard.press('Space'); await expect.poll(() => page.evaluate(() => (window as unknown as Win).__nye.filmState()?.i)).toBe(1);
});
test('the story starts before the map: the opening plays on the first visit, and not on the next', async ({ page }) => {
  await open(page); const nye = (o: object) => page.evaluate((q) => { const n = (window as unknown as { __nye: { set: (o: object) => void; lite: (v: boolean) => void; screen: (o: object) => void } }).__nye; n.set(q); n.lite(true); n.screen({}); }, o);
  await nye({}); await expect.poll(() => page.evaluate(() => (window as unknown as Win).__nye.filmState()?.i)).toBe(0);
  await page.locator('#nySkip').click(); await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await nye({ open: 1 }); await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 }); expect(await page.evaluate(() => (window as unknown as Win).__nye.filmState())).toBeNull();
});
for (const lite of [false, true]) test(`the fireworks${lite ? ' on a weak device' : ''}: flashes, sparks, Laggy's late boom, and it ends by itself`, async ({ page }) => {
  const errors = await open(page);
  const r = await page.evaluate((low) => {
    const w = window as unknown as Win, k = w.__k11; w.__nye.lite(low); k.playLevel('ny-6'); k.storyStop(); k.step(5, {}); k.clearFoes(); const L = k.petWorld().L, t = L.tw.t4.find((q) => q.k === 'show')!; L.arena.state = 'open'; k.place(t.x + 60, t.y - 30);
    let n = 0, laggy = -1; for (; n < 9000 && !t.done; n++) { k.step(1, {}); if (laggy < 0 && t.i === 3 && t.st === 'sky') laggy = w.__nye.fw().clock; }
    const F = w.__nye.fw(), fl = F.flashes, most = Math.max(...fl.map((a) => fl.filter((b) => b >= a && b < a + 60).length)), boom = F.booms.find((b) => b.at >= laggy)!;
    return { done: t.done, most, cap: F.cap(), peak: F.peak, late: boom.at - laggy - 32, seconds: Math.round(n / 60), hp: k.petWorld().P.hp > 0 };
  }, lite);
  expect(r.done).toBe(true); expect(r.most).toBeLessThanOrEqual(3); expect(r.peak).toBeLessThanOrEqual(r.cap); if (lite) expect(r.cap).toBe(400); expect(r.peak).toBeGreaterThan(200);
  expect(Math.abs(r.late - 240)).toBeLessThanOrEqual(2); expect(r.seconds).toBeLessThan(150); expect(r.hp).toBe(true); expect(errors).toEqual([]);
});
