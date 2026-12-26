import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-5 THE SLOOP RACE: the robot sails it from start to finish with real keys, in both looks, and gets to all three secrets */
test.setTimeout(300_000);
type Race = { st: string; wipe: number; place: number; tip: boolean; hang: boolean; stat: { slam: number; duck: number; tip: number; bath: number } };

for (const look of [1, 0]) test(`12-5 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-5', look), r = await playRoute(page, 'bahamas-5.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ place: 1, yard: { ok: true }, stat: { tip: 0, slam: 0, duck: 4 } }); expect(r.secs, 'seconds, the robot').toBeLessThan(240);
});

test('12-5: every secret can be reached: the sail loft, the boat that is finished, the judges’ tower', async ({ page }) => {
  const errors = await openSea(page, '12-5', 1), r = await playRoute(page, 'bahamas-5.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

/* nobody can lose: she tips over and comes up again, he hangs on the boom and gets back on deck, and there is a place for everybody */
for (const tough of ['easy', 'medium']) test(`12-5: somebody who presses nothing at all gets to the finish too (${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-5', 0, tough), s = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, T = (): Race => (k.sea() as unknown as { toys: Record<string, Race> }).toys['sloop-race'];
    k.freeze(false); k.seaPut(56); k.step(90, { right: true }); for (let i = 0; i < 24000 && (T().st !== 'done' || T().wipe > 0); i++) k.step(1); return T();
  });
  expect(s.st).toBe('done'); expect(s.stat.slam, 'the boom took him along, and he got back on deck').toBe(4); expect(s.place).toBeGreaterThan(1); expect(s.place).toBeLessThanOrEqual(5); expect(errors).toEqual([]);
  if (tough === 'easy') expect(s.stat.tip, 'on Easy she never tips over').toBe(0); else expect(s.stat.tip, 'she tipped over and came up again').toBeGreaterThan(0);
});
