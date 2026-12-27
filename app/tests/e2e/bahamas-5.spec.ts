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
    k.freeze(false); k.seaPut(56); k.step(90, { right: true }); k.step(1, { right: false });   /* (step holds a key until it is told to let go) */
    for (let i = 0; i < 24000 && (T().st !== 'done' || T().wipe > 0); i++) k.step(1); return T();
  });
  expect(s.st).toBe('done'); expect(s.stat.slam, 'the boom took him along, and he got back on deck').toBe(4); expect(s.place).toBeGreaterThan(1); expect(s.place).toBeLessThanOrEqual(5); expect(errors).toEqual([]);
  if (tough === 'easy') expect(s.stat.tip, 'on Easy she never tips over').toBe(0); else expect(s.stat.tip, 'she tipped over and came up again').toBeGreaterThan(0);
});

/* the calm brings everybody together, but the four stretches before it count: a good sailor comes out of it ahead, a sleeper has somebody to catch */
test('12-5: how he sailed before the calm still counts after it', async ({ page }) => {
  const errors = await openSea(page, '12-5', 0, 'medium'), run = (sleeps: boolean) => page.evaluate(async (sleeps) => {
    type S = Race & { dist: number; want: number; p: number; win: number; duck: boolean; r: number[] };
    const k = (window as unknown as Win).__k11, T = () => (k.sea() as unknown as { toys: Record<string, S> }).toys['sloop-race']; let after: number[] | null = null;
    k.freeze(false); k.playLevel('12-5'); await new Promise((ok) => setTimeout(ok, 700)); k.seaPut(56); k.step(90, { right: true });
    for (let i = 0; i < 24000 && (T().st !== 'done' || T().wipe > 0); i++) {
      const s = T(), d = (s.want - s.p) * s.win; if (!after && s.dist > 5660) after = s.r;
      const nap = sleeps && s.st === 'go' && s.dist < 5280, pull = s.st === 'anchor' || s.st === 'hoist' || s.tip || s.hang;
      k.step(1, nap ? { right: false, left: false, down: false, jump: false } : { jump: pull && i % 12 < 4, tapJump: pull && i % 12 === 0, down: !pull && s.duck, right: !pull && !s.duck && d > 0.06, left: !pull && !s.duck && d < -0.06 });
    } return { after: after as number[] | null, place: T().place };
  }, sleeps);
  const good = await run(false), sleeper = await run(true);
  expect(Math.max(...(good.after || [])), 'the good sailor leaves the calm visibly ahead of everybody').toBeLessThan(-40); expect(good.place).toBe(1);
  expect((sleeper.after || []).filter((g) => g > 60).length, 'the sleeper has a real chase').toBeGreaterThanOrEqual(3); expect(Math.min(...(sleeper.after || [])), 'but one boat is near').toBeLessThan(80); expect(sleeper.place).toBeGreaterThan(1);
  expect(errors).toEqual([]);
});
