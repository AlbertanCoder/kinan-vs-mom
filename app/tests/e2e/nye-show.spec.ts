import { expect, test, type Page } from '@playwright/test';

/* The New Year's Eve films and the fireworks: every line is said, nothing throws, never more than three flashes a second, the sparks stay under each device's
   limit, Laggy's boom is exactly four seconds late, and the show ends by itself for whoever only watches. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type FW = { lv: number; peak: number; flashes: number[]; booms: { at: number; p: number }[]; clock: number; cap: () => number };
type Nye = { film: (n: string) => Promise<void>; filmState: () => { i: number; n: number; log: string[]; said: { id: string; at: number; len: number }[]; err: string | null } | null; filmStep: (s: number) => void; lite: (v: boolean) => void; fw: () => FW; lines: () => Record<string, unknown> };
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
/* 2026-12-26: three lines of the opening were cut off by the next speaker */
for (const name of ['opening', 'ending']) test(`the ${name} film: nobody starts talking before the last one is done`, async ({ page }) => {
  await open(page);
  const said = await page.evaluate(async (n) => {
    const N = (window as unknown as Win).__nye; let over = false; void N.film(n).then(() => { over = true; }); let all: { id: string; at: number; len: number }[] = [];
    for (let k = 0; k < 6000 && !over; k++) { N.filmStep(0.05); const s = N.filmState(); if (s) all = s.said; await Promise.resolve(); }
    return all;
  }, name);
  expect(said.length).toBeGreaterThan(9);
  expect(said.slice(1).map((q, i) => ({ id: q.id, gap: q.at - said[i].at - said[i].len })).filter((q) => q.gap < -0.15)).toEqual([]);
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
test('the fireworks obey gravity, air and wind: thrown out, braked, sinking, and what falls never rises again', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    type Fl = { kind: string; n: number; t: number; T: number; R: number; el: number; g: number; c: number; k: number; K: { fall: number }; px: Float32Array; py: Float32Array; vx: Float32Array; vy: Float32Array };
    type E = { reset: () => void; tick: () => void; clock: number; breeze: number; wind: number; fl: Fl[]; smoke: { y: number; x: number }[]; n: number; stars: number; cap: () => number; glow: (...a: unknown[]) => void; fly: (...a: unknown[]) => Fl | null; air: (f: object, u: number, vx: number, vy: number, k: number) => number[]; hang: (f: Fl, x: number, y: number, vx: number, vy: number, a: number, fall: number) => number[] };
    const F = (window as unknown as { __nye: { fw: () => E } }).__nye.fw(); let again = 0, trailUp = 0, bad = 0, smoke = false; const reach: Record<string, number> = {}, sunk: Record<string, number> = {}, braked: [string, number, number][] = [];
    for (const kind of ['ball', 'ring', 'palm', 'willow', 'rays', 'splash']) for (const R of [24, 60, 110]) for (const breeze of [-0.058, 0, 0.058]) {
      F.reset(); F.breeze = F.wind = breeze; const f = F.fly(kind, 216, 80, R, 'gold', {})!, fell = new Uint8Array(f.n), first = Math.max(...f.vx); let far = 0, sum = 0, later = 0, top = 0;
      for (let i = 0; i < f.T; i++) {
        F.tick(); for (let j = 0; j < f.n; j++) { if (!Number.isFinite(f.px[j] + f.py[j])) bad++; if (f.vy[j] > 1e-3) fell[j] = 1; else if (fell[j] && f.vy[j] < -1e-3) again++; } if (i === 20) later = Math.max(...f.vx); top = Math.min(top, f.py.reduce((a, q) => a + q, 0) / f.n);
        if (i % 40 === 5) for (let j = 0; j < f.n; j += 3) { let y0 = 1e9, down = false; for (let a = 0; a < 170; a += 5) { const y = F.hang(f, 0, 0, f.vx[j], f.vy[j], a, f.K.fall / 60)[1]; if (y0 < 1e8) { if (y > y0 + 1e-4) down = true; else if (down && y < y0 - 1e-4) trailUp++; } y0 = y; } }
      }
      for (let j = 0; j < f.n; j++) { far = Math.max(far, Math.abs(f.px[j])); sum += f.py[j]; } braked.push([kind, R, +(later / first).toFixed(2)]);   /* a big one is thrown hard, so the air stops it hard */
      if (!breeze && R === 60) { reach[kind] = far / R; sunk[kind] = sum / f.n - top; }
    }
    const mean = (b: number) => { F.reset(); F.breeze = F.wind = b; const f = F.fly('ball', 216, 80, 60, 'gold', {})!; for (let i = 0; i < f.T; i++) F.tick(); return f.px.reduce((a, q) => a + q, 0) / f.n; };
    F.reset(); F.breeze = 0; const g = F.fly('ball', 0, 0, 60, 'gold', {})!; let y = 0, v = 0; const free = { c: 0, g: g.g }; F.wind = 0; for (let i = 0; i < 60; i++) { v = F.air(free, 0, 0, v, 1)[1]; y += v; }
    F.reset(); F.glow(200, 90, 50, 'gold', 0.6); const y0 = F.smoke.map((s) => s.y); for (let i = 0; i < 100; i++) F.tick(); smoke = JSON.stringify(F.smoke.map((s) => s.y)) === JSON.stringify(y0) && y0.length > 0;
    return { smoke, again, trailUp, bad, reach, sunk, braked: braked.filter((q) => q[2] > (q[1] < 30 ? 0.9 : 0.62)), metres: y * 1.4, wind: mean(0.05) - mean(-0.05) };
  });
  expect(r.again).toBe(0); expect(r.trailUp).toBe(0); expect(r.bad).toBe(0); expect(r.smoke).toBe(true); expect(r.braked).toEqual([]); expect(r.wind).toBeGreaterThan(5);
  expect(r.metres).toBeGreaterThan(4.7); expect(r.metres).toBeLessThan(5.1);   /* the real gravity: 4.9 metres in the first second, with no air */
  for (const k of ['ball', 'ring', 'palm', 'willow', 'rays']) { expect(r.reach[k], `${k}: as wide as it should be`).toBeGreaterThan(0.75); expect(r.reach[k], k).toBeLessThan(1.35); expect(r.sunk[k], `${k}: the whole burst sinks`).toBeGreaterThan(3); }
});
