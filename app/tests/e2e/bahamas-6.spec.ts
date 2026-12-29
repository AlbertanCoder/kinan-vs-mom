import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-6 THE TURNING WRECK (levels/w12/l06.js, Hands on the Tide). The robot plays it like a player who waits for the bell: down to her, through the tear, two rolls
   that the swell makes, two wheels he turns himself, the big swell, the trunk that knocks the rusted door open, the red pin, the swing (four pushes at the great wheel)
   and up on the bubbles to the cliff. The route is the story of the level */
type Wreck = { k: number; corner: string; turning: boolean; room: string; rolls: number; hatch: boolean; geyser: number; at: Record<string, number[]> };

for (const look of [0, 1] as const) {
  test(`12-6 can be played from start to flag (${look ? 'the new look' : 'the original look'})`, async ({ page }) => {
    test.setTimeout(150_000);
    const errors = await openSea(page, '12-6', look);
    const r = await playRoute(page, 'bahamas-6.route.js');
    clean(r, errors); expect(r.secs).toBeLessThan(200); expect(r.ret).toEqual({ rolls: 17, done: true, freed: true });
  });
}

test('12-6 its three secrets can be found', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = await openSea(page, '12-6', 0);
  await page.addScriptTag({ path: 'tests/e2e/bahamas-6.route.js' });
  const r = await playRoute(page, 'bahamas-6.secrets.js');
  expect(r.err, String(r.err)).toBeFalsy(); expect(errors).toEqual([]); expect(r.secrets).toEqual([true, true, true]);
});

test('12-6 nobody is ever in a wall: wherever he is when she rolls, he is free afterwards, with a full breath', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = await openSea(page, '12-6', 0);
  const bad = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, ship = () => (k.sea() as unknown as { toys: Record<string, Wreck> }).toys['wreck-ship']!, out: string[] = []; k.freeze(false);
    /* in the salon the wheel turns her: he kicks it from the left, from the right, from everywhere, and in between he sits in all the corners and doorways */
    for (let i = 0; i < 26; i++) {
      const e = ship().at.e!; k.seaPut(Math.round(e[0]!) + (i % 2 ? 1 : 0), Math.round(e[1]!) + 1); k.step(34, {});
      const dir = ship().k >= 3 ? -1 : ship().k <= 1 ? 1 : i % 4 < 2 ? 1 : -1, was = ship().rolls, hold = dir > 0 ? { right: true } : { left: true };
      k.step(1, { ...hold, tapFire: true, fire: true }); k.step(8, { ...hold, fire: false }); k.step(3, { left: false, right: false });
      if (!ship().turning && ship().rolls === was) { out.push('no roll at ' + i); continue; }
      for (let n = 0; n < 260 && ship().turning; n++) k.step(1, {}); k.step(2, {});
      const s = k.sea() as unknown as { breath: number }, x0 = k.probe().x; if (s.breath < 0.95) out.push('breath ' + s.breath + ' at ' + i);
      k.step(40, { right: true }); k.step(1, { right: false }); const x1 = k.probe().x; k.step(60, { left: true }); k.step(1, { left: false }); if (Math.abs(x1 - x0) < 8 && Math.abs(k.probe().x - x1) < 8) out.push('he cannot move at ' + i);
    }
    k.freeze(true); return out;
  });
  expect(bad).toEqual([]); expect(errors).toEqual([]);
});

test('12-6 the swing never keeps anybody: who does not push gets over the top as well, with air all the way', async ({ page }) => {
  test.setTimeout(150_000);
  const errors = await openSea(page, '12-6', 0);
  await page.addScriptTag({ path: 'tests/e2e/bahamas-6.route.js' });
  const r = await page.evaluate(() => { const w = window as unknown as Win & { wreckIdle: (r: unknown, k: unknown) => { secs: number; air: number } }; w.__k11.freeze(false); return w.wreckIdle(w.seaBot(), w.__k11); });
  expect(r.secs).toBeLessThan(75); expect(r.air).toBeGreaterThan(0.5); expect(errors).toEqual([]);
});
