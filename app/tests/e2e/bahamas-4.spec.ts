import { expect, test, type Page } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-4 THE FLAMINGO MARCH: the robot dances it from start to finish with real keys, in both looks, and gets to all three secrets */
test.setTimeout(240_000);
type Dance = { di: number; on: string | null; ph: string; flock: number; rise: number; chick: string; good: number; wrong: number; tries: number };
const dance = (page: Page): Promise<Dance> => page.evaluate(() => ((window as unknown as Win).__k11.sea() as unknown as { toys: Record<string, Dance> }).toys['inagua-dance']);

for (const look of [1, 0]) test(`12-4 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-4', look), r = await playRoute(page, 'bahamas-4.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ flock: 400, wrong: 0, chick: 'chair' }); expect(r.secs, 'seconds, the robot').toBeLessThan(200);
});

test('12-4: every secret can be reached: the roof of the bird hide, the cave of the shrimps, the salt slide', async ({ page }) => {
  const errors = await openSea(page, '12-4', 1), r = await playRoute(page, 'bahamas-4.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

/* nobody can lose: somebody who presses nothing, and somebody who always presses the wrong thing, sees the sun come up too */
for (const who of ['nobody presses anything', 'always the wrong button']) test(`12-4: the dances go on when ${who}`, async ({ page }) => {
  const errors = await openSea(page, '12-4', 0); let d = await dance(page);
  for (const [n, col] of [[1, 44], [2, 156], [3, 263], [4, 0]]) {
    if (col) await page.evaluate((c) => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(c); k.step(60); }, col);
    d = await page.evaluate(([to, bad]) => { const k = (window as unknown as Win).__k11, T = () => (k.sea() as unknown as { toys: Record<string, { di: number; want: string | null; inn: number }> }).toys['inagua-dance'];
      for (let i = 0; i < 9000 && T().di < Number(to); i++) { const s = T(); k.step(1, bad && s.want && s.inn === 0 ? (s.want === 'D' ? { jump: true, tapJump: true } : { down: true }) : {}); } return T() as unknown as Dance; }, [n, who !== 'nobody presses anything'] as [number, boolean]);
    expect(d.di, `dance ${n} ended`).toBeGreaterThanOrEqual(n); if (d.rise > 0) break;
  }
  expect(d.rise, 'the birds are up').toBeGreaterThan(0); expect(errors).toEqual([]);
});
