import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute } from './bahamas';

/* 12-8 THE TIDE RACE: the chase. The robot runs it from start to finish with real keys, in both looks and on every step of difficulty, and gets to all three secrets */
test.setTimeout(180_000);

for (const [look, tough] of [[1, 'medium'], [0, 'medium'], [1, 'easy'], [0, 'hard']] as const) test(`12-8 from start to finish (look ${look}, ${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-8', look, tough), r = await playRoute(page, 'bahamas-8.route.js'), ret = r.ret as { gaps: number[]; hops: number };
  clean(r, errors); expect(r.secs, 'seconds, the robot').toBeLessThan(100); expect(r.sea.toys.race).toMatchObject({ act: 4, caught: 0 });
  expect(ret.hops, 'from back to back').toBeGreaterThan(6); expect(Math.min(...ret.gaps), 'the tide never has him').toBeGreaterThan(0); expect(Math.min(...ret.gaps), 'and he can see it').toBeLessThan(200);
});

test('12-8: every secret can be reached: the channel marker, the den behind the sea grass, over the ramp', async ({ page }) => {
  const errors = await openSea(page, '12-8', 1), r = await playRoute(page, 'bahamas-8.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(r.ret).toMatchObject({ caught: 0 }); expect((r.ret as { gold: unknown }).gold).toBeTruthy(); expect(errors).toEqual([]);
});

/* who stands still is caught: a ray takes him back to the last bar, dry, with all his hearts, the sluice is shut again, and the tide comes slower */
test('12-8: caught is never a punishment', async ({ page }) => {
  const errors = await openSea(page, '12-8', 0, 'hard'), r = await playRoute(page, 'bahamas-8.caught.js'), back = { row: -2, hearts: 0, caught: 1, gate: 0, slower: true, wet: false };
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.ret).toMatchObject([{ name: 'sand', col: 18, ...back }, { name: 'sand again', col: 18, ...back }, { name: 'half way over the sand', col: 95, ...back }, { name: 'wall', col: 167, ...back }, { name: 'channel', col: 342, ...back }, { name: 'half way through the channel', col: 406, ...back, row: -1 }]); expect(errors).toEqual([]);
});
