import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-castle THE BLUE HOLE: the robot goes down to 202 metres with real keys, frees five arms, rides home, in both looks, and gets to all three secrets */
test.setTimeout(300_000);
type Hole = { depth: number; arms: number; jellies: number; oct: string; doors: string[]; night: string; dark: number; stars: number; tip: number[]; five: number; show: boolean };

for (const look of [1, 0]) test(`12-castle from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-castle', look), r = await playRoute(page, 'bahamas-castle.route.js');
  clean(r, errors); const hole = r.sea.toys['hole-world'] as unknown as Hole; expect(hole.arms, 'five arms are free').toBe(5); expect(hole.oct, 'she brought him home').toBe('home'); expect(hole.five, 'a high five from every free arm').toBe(5); expect(r.secs, 'seconds, the robot').toBeLessThan(200);
});

for (const tough of ['easy', 'hard']) test(`12-castle on ${tough}`, async ({ page }) => {
  const errors = await openSea(page, '12-castle', 1, tough), r = await playRoute(page, 'bahamas-castle.route.js'); clean(r, errors); expect((r.sea.toys['hole-world'] as unknown as Hole).arms).toBe(5); expect(r.secs).toBeLessThan(200);
});

test('12-castle: every secret can be reached: behind the fans, over the second sleeper, up the chimney', async ({ page }) => {
  const errors = await openSea(page, '12-castle', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-castle.route.js' });
  const r = await playRoute(page, 'bahamas-castle.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-castle: without a light the first sleeper lets nobody through; the hole is 202 metres deep and not one more', async ({ page }) => {
  const errors = await openSea(page, '12-castle', 0);
  const x = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, toy = () => k.sea().toys['hole-world'] as unknown as { depth: number; doors: string[]; jellies: number }; k.freeze(false);
    k.seaPut(38, 2); k.step(400, { down: true }); for (let i = 0; i < 6; i++) { k.step(1, { down: true, tapFire: true, fire: true }); k.step(40, { down: true, fire: false }); } const shut = toy().depth, doors = toy().doors.length;
    k.seaPut(168 + 30, 3); k.step(300, { down: true }); const deep = toy().depth; k.freeze(true); return { shut, doors, deep };
  });
  expect(x.doors).toBe(0); expect(x.shut).toBeLessThan(64); expect(x.deep).toBeGreaterThan(200); expect(x.deep).toBeLessThanOrEqual(202.5); expect(errors).toEqual([]);
});

test('12-castle: the light goes out, the dark lights up, and the arm does what he does until all are awake', async ({ page }) => {
  const errors = await openSea(page, '12-castle', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-castle.route.js' });
  const x = await page.evaluate(() => {
    const w = window as unknown as { __k11: Win['__k11']; seaBot: () => { until: (f: () => boolean, n: number, k?: object) => void }; holeBot: (r: unknown, k: unknown) => { go: (u: number, m: number) => unknown; copy: () => unknown } }, k = w.__k11, toy = () => k.sea().toys['hole-world'] as unknown as Hole2, o: Record<string, unknown> = {};
    type Hole2 = { night: string; dark: number; stars: number; tip: number[]; doors: string[]; depth: number };
    k.freeze(false); const R = w.seaBot(), H = w.holeBot(R, k); k.seaPut(84 + 58, 99 - 126); H.go(58, 102.6); R.until(() => toy().night === 'dark', 400); H.go(58, 112); o.dark = toy().dark; H.go(66, 118); H.go(69, 124); H.go(52, 124); H.go(39, 121); o.after = toy().night;
    R.until(() => toy().night === 'copy', 400, { left: true }); H.go(24, 121); k.step(150, {}); const a = toy().tip.slice(); H.go(24, 126); k.step(40, {}); const b = toy().tip.slice(); o.moved = [Math.round(b[0] - a[0]), Math.round((b[1] - a[1]) / 16)]; o.stars = toy().stars; H.copy(); o.stars2 = toy().stars; R.until(() => toy().night === 'gone', 600); k.step(200, {}); o.open = toy().doors.includes('D3'); o.depth = toy().depth; k.freeze(true); return o;
  });
  expect(x.dark as number, 'it is dark').toBeGreaterThan(0.8); expect(x.after, 'the little ones light up').toBe('glow'); expect((x.moved as number[])[1], 'he goes down five metres, the arm too').toBeGreaterThanOrEqual(4); expect(x.stars2).toBe(3); expect(x.open, 'the way down is open').toBe(true); expect(x.depth as number, 'her first breath takes him along').toBeGreaterThan(130); expect(errors).toEqual([]);
});

test('12-castle: who does not know where to go is shown the way, soon on Easy; behind the cliff nobody gets lost', async ({ page }) => {
  const errors = await openSea(page, '12-castle', 1);
  const x = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, toy = () => k.sea().toys['hole-world'] as unknown as { show: boolean }; k.freeze(false); k.seaPut(38, 30 - 58); k.step(1300, {}); const shown = toy().show;
    k.seaPut(70, -10 - 58); k.step(400, { right: true }); const x1 = k.probe().x / 16; k.step(500, {}); const back = toy().show; k.freeze(true); return { shown, x1, back };
  });
  expect(x.shown, 'arrows').toBe(true); expect(x.x1).toBeLessThan(75.5); expect(x.back, 'arrows back to the water').toBe(true); expect(errors).toEqual([]);
});
