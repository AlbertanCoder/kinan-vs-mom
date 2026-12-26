import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-castle THE BLUE HOLE: the robot goes down to 202 metres with real keys, frees five arms, rides home, in both looks, and gets to all three secrets */
test.setTimeout(300_000);
type Hole = { depth: number; arms: number; jellies: number; oct: string; doors: string[] };

for (const look of [1, 0]) test(`12-castle from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-castle', look), r = await playRoute(page, 'bahamas-castle.route.js');
  clean(r, errors); const hole = r.sea.toys['hole-world'] as unknown as Hole; expect(hole.arms, 'five arms are free').toBe(5); expect(hole.oct, 'she brought him home').toBe('home'); expect(r.secs, 'seconds, the robot').toBeLessThan(200);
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
