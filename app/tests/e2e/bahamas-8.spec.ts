import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-8 THE TIDE RACE: the chase, the boat house that he floods himself, and the wave he rides home on. The robot runs it from start to finish with real keys, in both looks and on every step of difficulty, and gets to all three secrets */
test.setTimeout(240_000);

for (const [look, tough] of [[1, 'medium'], [0, 'medium'], [1, 'easy'], [0, 'hard']] as const) test(`12-8 from start to finish (look ${look}, ${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-8', look, tough), r = await playRoute(page, 'bahamas-8.route.js'), ret = r.ret as { gaps: number[]; hops: number; ride: number[] };
  clean(r, errors); expect(r.secs, 'seconds, the robot').toBeLessThan(140); expect(r.sea.toys.race).toMatchObject({ act: 6, caught: 0, room: { n: 3, out: 1 } });
  expect(ret.hops, 'from back to back').toBeGreaterThan(6); expect(ret.ride[0], 'jumps on the wave').toBeGreaterThan(4); expect(Math.min(...ret.gaps), 'the tide never has him').toBeGreaterThan(0); expect(Math.min(...ret.gaps), 'and he can see it').toBeLessThan(200);
});

test('12-8: every secret can be reached: the channel marker, the den behind the sea grass, over the ramp', async ({ page }) => {
  const errors = await openSea(page, '12-8', 1), r = await playRoute(page, 'bahamas-8.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(r.ret).toMatchObject({ caught: 0 }); expect((r.ret as { gold: unknown }).gold).toBeTruthy(); expect(errors).toEqual([]);
});

/* who stands still is caught: a ray takes him back to the last bar, dry, with all his hearts, the sluice is shut again, and the tide comes slower */
test('12-8: caught is never a punishment', async ({ page }) => {
  const errors = await openSea(page, '12-8', 0, 'medium'), r = await playRoute(page, 'bahamas-8.caught.js'), back = { row: -2, hearts: 0, caught: 1, gate: 0, slower: true, wet: false };
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.ret).toMatchObject([{ name: 'sand', col: 18, ...back }, { name: 'sand again', col: 18, ...back }, { name: 'half way over the sand', col: 95, ...back }, { name: 'wall', col: 167, ...back }, { name: 'channel', col: 392, ...back }, { guide: 1 }, { name: 'half way through the channel', col: 456, ...back, row: -1 }, { far: true, deep: true }, { name: 'rays', col: 614, ...back }]); expect(errors).toEqual([]);
});

/* on Hard the tide costs a heart each time (Dad brings them back once, as everywhere), and after the last one he stands at the start again, dry, with full hearts */
test('12-8: on Hard the tide costs a heart', async ({ page }) => {
  const errors = await openSea(page, '12-8', 0, 'hard');
  const r = await page.evaluate(() => { const k = (window as unknown as Win).__k11, T = () => k.sea().toys.race as { st: string; caught: number }, hp = () => k.petWorld().P.hp, cost: number[] = []; k.freeze(false); k.step(30); let was = 3, empty = false;
    for (let c = 0; c < 9 && !empty; c++) { const n = T().caught; for (let i = 0; i < 6000 && T().caught === n; i++) { was = hp(); k.step(1, { right: k.probe().x < 36 * 16 }); } cost.push(was - hp()); empty = hp() <= 0; k.step(1, { right: false }); k.step(400); }
    return { cost, empty, hp: hp(), wet: !!k.sea().in, x: k.probe().x / 16, st: T().st }; });
  expect(r.cost.every((n) => n === 1), String(r.cost)).toBe(true); expect(r).toMatchObject({ empty: true, hp: 3, wet: false }); expect(r.x).toBeLessThan(20); expect(errors).toEqual([]);
});

/* no button at all: the boat house opens by itself, and the wave brings him home */
test('12-8: nobody can be left behind in the boat house or on the wave', async ({ page }) => {
  const errors = await openSea(page, '12-8', 1, 'easy'), r = await playRoute(page, 'bahamas-8.hands-off.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.ret).toMatchObject({ opened: 3, roof: 1, act: 4, caught: 0, deck: true, aboard: true, still: 0 }); expect(errors).toEqual([]);
});
