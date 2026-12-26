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
      for (let i = 0; i < 9000 && T().di < Number(to); i++) { const s = T(); k.step(1, bad && s.want && s.inn === 0 ? (s.want === 'D' ? { jump: true, tapJump: true } : { down: true }) : { jump: false, down: false }); } return T() as unknown as Dance; }, [n, who !== 'nobody presses anything'] as [number, boolean]);
    expect(d.di, `dance ${n} ended`).toBeGreaterThanOrEqual(n); if (d.rise > 0) break;
  }
  expect(d.rise, 'the birds are up').toBeGreaterThan(0); expect(errors).toEqual([]);
});

/* somebody who knows the steps but has another beat: after a few tries the flock takes HIS beat (the clock waits for each step), and he dances every dance to its end */
for (const tough of ['easy', 'medium', 'hard']) test(`12-4: a child without a sense of rhythm gets a beat of their own (${tough})`, async ({ page }) => {
  const errors = await openSea(page, '12-4', 0, tough); let steps = 0;
  type Own = Dance & { own: boolean; ownSteps: number; again: number; seq: string | null; hold: number; want: string | null; inn: number; i: number };
  for (const [n, col] of [[1, 44], [2, 156], [3, 263], [4, 0]]) {
    if (col) await page.evaluate((c) => { const k = (window as unknown as Win).__k11; k.freeze(false); k.seaPut(c); k.step(60); }, col);
    const d = await page.evaluate((to) => {
      const k = (window as unknown as Win).__k11, T = () => (k.sea() as unknown as { toys: Record<string, Own> }).toys['inagua-dance'], KEY: Record<string, object> = { R: { right: true }, U: { up: true }, D: { down: true }, J: { jump: true, tapJump: true } }, UP = { right: false, up: false, down: false, jump: false };   /* (step holds a key until it is told to let go) */
      let at = 0, wait = 40, was = '', beat = 0; for (let i = 0; i < 12000 && T().di < to; i++) {   /* he presses the next picture of the row every 61 to 97 frames, whatever the drum says */
        const s = T(), id = [s.on, s.i, s.ph, s.again].join(); if (id !== was) { was = id; at = 0; wait = 40; } let m = ''; if (--wait < 0) { m = s.ph === 'hush' ? 'J' : s.on === 'lead' ? 'RUDJ'[beat % 4] : s.on === 'wave' ? (s.want && s.inn < 12 ? s.want : '') : s.hold ? s.want || '' : (s.seq || '')[at++] || ''; if (m) { beat++; wait = 61 + (beat * 13) % 37; } }
        k.step(m && m !== 'J' ? 3 : 1, m ? KEY[m] : {}); if (m) k.step(2, UP);
      } return T();
    }, n);
    expect(d.di, `dance ${n} ended`).toBeGreaterThanOrEqual(n); expect(d.own, 'the flock waits for him').toBe(true); expect(d.ownSteps, 'and he does the steps himself').toBeGreaterThan(steps); steps = d.ownSteps; if (d.rise > 0) { expect(d.again).toBeLessThanOrEqual(4); expect(d.rise).toBeGreaterThan(0); break; }
  }
  expect(steps, 'steps in his own time, of 60').toBeGreaterThanOrEqual(56); expect(errors).toEqual([]);
});
