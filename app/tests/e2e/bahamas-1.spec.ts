import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-1 GOOD MORNING, NASSAU: the robot plays it from start to finish with real keys, in both looks, and gets to all three secrets */
test.setTimeout(180_000);

for (const look of [1, 0]) test(`12-1 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-1', look), r = await playRoute(page, 'bahamas-1.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ finds: 3, bells: 3 }); expect(r.secs, 'seconds, the robot').toBeLessThan(110);
});

test('12-1: every secret can be reached: the washing line, the deck of the mail boat, the cave', async ({ page }) => {
  const errors = await openSea(page, '12-1', 1), r = await playRoute(page, 'bahamas-1.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-1: the gate stays shut until the third bell, and nobody gets over it', async ({ page }) => {
  await openSea(page, '12-1', 0);
  const x = await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(310); const a = k.step(300, { right: true, up: true, jump: true, tapJump: true }); for (let i = 0; i < 12; i++) k.step(25, { right: true, up: true, tapFire: true, fire: true }); k.freeze(true); return [a[299].x / 16, k.probe().x / 16]; });
  expect(Math.max(...x)).toBeLessThan(315);
});
