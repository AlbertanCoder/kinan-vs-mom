import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-2 THE CORAL GARDEN: the robot plays it from start to finish with real keys, in both looks, and gets to all three secrets.
   The school of fish is the level's own idea: it must open every gate, it must never be too small for one for good, and coral must never hurt */
test.setTimeout(240_000);

for (const look of [1, 0]) test(`12-2 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-2', look), r = await playRoute(page, 'bahamas-2.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ harold: 'gone', doors: [true, true, true], ball: 'done', garden: { st: 'up', rings: [true, true, true] } }); expect((r.ret as { best: number }).best).toBeGreaterThan(30); expect(r.secs, 'seconds, the robot').toBeLessThan(200);
});

test('12-2: every secret can be reached: behind the shy eel, inside the rock that pretends, the clam between the corals', async ({ page }) => {
  const errors = await openSea(page, '12-2', 1), r = await playRoute(page, 'bahamas-2.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-2: Harold and the tide stay shut for a boy alone, the slow fish always come, and a coral takes no heart', async ({ page }) => {
  await openSea(page, '12-2', 0);
  const x = await page.evaluate(() => {
    type Toys = Record<string, { n: number; st: string; flinches: number }>; const k = (window as unknown as Win).__k11, toys = () => k.sea().toys as unknown as Toys, hearts = () => k.petWorld().P.hp; k.freeze(false);
    k.seaPut(181, 7); const alone = k.step(120, { right: true }); const before = Math.max(...alone.map((q) => q.x / 16));
    k.seaPut(285, -1); const few = toys()['andros-school'].n; for (let i = 0; i < 8; i++) k.step(20, { right: true, tapFire: true, fire: true }); const tide = k.probe().x / 16;   /* (dolphin kicks, and hardly a fish) */
    k.seaPut(176, 6); k.step(1500, {}); const enough = toys()['andros-school'].n; const h0 = hearts(), n0 = enough;
    k.seaPut(172, 8.4); k.step(200, { right: true, down: true }); const touched = toys()['andros-coral'].flinches, h1 = hearts(); k.freeze(true);
    return { before, few, tide, enough, n0, touched, h0, h1 };
  });
  expect(x.before, 'nobody pushes Harold').toBeLessThan(187); expect(x.few).toBeLessThan(30); expect(x.tide, 'nobody swims up the tide cut alone').toBeLessThan(310);
  expect(x.enough, 'twenty fish, if he only waits').toBeGreaterThanOrEqual(20); expect(x.touched).toBeGreaterThan(0); expect(x.h0).toBeGreaterThan(0); expect(x.h1).toBe(x.h0);
});

test('12-2: the long garden sleeps: silver fish wake nobody, a coloured school does, a touch washes the colour off (Easy never, Medium the second, Hard the first), and the grandmother stays shut without it', async ({ page }) => {
  for (const tough of ['easy', 'medium', 'hard']) {
    await openSea(page, '12-2', 1, tough);
    const x = await page.evaluate(() => {
      type Toy = { hue: number; flinches: number; st: string; rings: boolean[]; woke: number; wash: number }; const k = (window as unknown as Win).__k11, toy = (n: string) => (k.sea().toys as unknown as Record<string, Toy>)['andros-' + n], hue = () => toy('school').hue, touch = () => toy('coral').flinches; k.freeze(false);
      k.seaPut(336, 5); k.step(160, { right: true }); const silver = { hue: hue(), woke: toy('paint').woke };
      k.seaPut(429, 3); k.step(260, { right: true }); const shut = { col: k.probe().x / 16, rings: toy('paint').rings, st: toy('paint').st };
      k.seaPut(320, 4); for (let i = 0; i < 200 && !hue(); i++) k.step(1, {}); const pink = hue(); k.step(62, { right: true }); const from = touch(), kept = hue(); let lost = -1;   /* (a new colour holds for a second) */
      for (let i = 0; i < 900 && lost < 0; i++) { k.step(1, { right: true, down: i % 120 < 70, up: i % 120 >= 70 }); if (!hue()) lost = touch() - from; }
      const end = { pink, kept, lost, touched: touch() - from, woke: toy('paint').woke, wash: toy('paint').wash }; k.freeze(true); return { silver, shut, end };
    });
    expect(x.silver, tough).toEqual({ hue: 0, woke: 0 }); expect(x.shut.rings, tough).toEqual([false, false, false]); expect(x.shut.st).toBe('sleep'); expect(x.shut.col, 'the way through her is closed').toBeLessThan(436);
    expect(x.end.pink, 'the first coral gives its colour').toBe(1); expect(x.end.kept, 'and does not take it back in the first second').toBe(1); expect(x.end.woke, 'and the colour wakes the next ones').toBeGreaterThan(0); expect(x.end.touched).toBeGreaterThanOrEqual(1);
    expect(x.end.lost, tough + ': the touch that takes the colour').toBe({ easy: -1, medium: 2, hard: 1 }[tough]); if (tough === 'easy') expect(x.end.touched).toBeGreaterThan(2);
  }
});
