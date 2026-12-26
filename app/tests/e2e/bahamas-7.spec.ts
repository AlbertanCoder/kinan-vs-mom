import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute } from './bahamas';

/* 12-7 THE GLASS WINDOW: one level with two sides. The robot plays it from start to finish with real keys, in both looks, and gets to all three secrets */
test.setTimeout(180_000);

for (const look of [1, 0]) test(`12-7 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-7', look), r = await playRoute(page, 'bahamas-7.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ cork: 0, shutter: true, gate0: 0, gate: 1, shutter2: true, cork2: true }); expect(r.secs, 'seconds, the robot').toBeLessThan(110);
});

test('12-7: every secret can be reached: behind the weeds, on the arch, on the pillar', async ({ page }) => {
  const errors = await openSea(page, '12-7', 1), r = await playRoute(page, 'bahamas-7.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

/* the corks go both ways, a dry pool has a doorway on its floor, a wheel shuts what it has opened */
for (const tough of ['easy', 'hard']) test(`12-7: nothing can be left in a state that cannot be solved (${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-7', 0, tough), r = await playRoute(page, 'bahamas-7.back.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.ret).toEqual({ over: 0, back: 1, wild: 1, a: true, b: false, c: true, water: 0, calm: 0 }); expect(r.sea.rides, 'never out of breath').toBe(0); expect(errors).toEqual([]);
});
