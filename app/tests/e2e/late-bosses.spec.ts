import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25: THE BOSSES OF THE LATE WORLDS. Until then the castles were one fight with other sprites and the forts another; now each has an idea of its own
   (index.html, "THE BOSSES OF WORLDS 12 TO 15"). For every fight: the way to it can be climbed, a player who does what the screen shows makes a friend of him with nothing but
   the buttons, somebody who does nothing loses a try but is never stuck, and afterwards the way on is open. The players are in tools/late-bots.js; the game is stepped by
   hand there, so nothing here waits for a clock. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const BOTS = fileURLToPath(new globalThis.URL('../../../tools/late-bots.js', import.meta.url));
/* eslint-disable @typescript-eslint/no-explicit-any */
type Win = Window & { __k11: any; KinanLevels: any; X: any; BOTS: any; __climber: any; __climbs: any };
const FIGHTS: [id: string, who: string, need: number][] = [
  ['13-fort', 'snowmonkey', 4], ['14-fort', 'axolotl', 4], ['15-fort', 'pigeon', 4], ['13-castle', 'samurai', 4], ['14-castle', 'iguana', 4], ['15-castle', 'gargoyle', 4],
];
test.setTimeout(150_000);
async function open(page: Page) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 200, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await page.addScriptTag({ path: BOTS }); await page.addScriptTag({ path: 'tests/e2e/own-climbs.robot.js' });
  return errors;
}
for (const [id, who, need] of FIGHTS) test(`${id}: ${who} becomes a friend, and nobody gets stuck`, async ({ page }) => {
  const errors = await open(page);
  const r = await page.evaluate(([id, who]) => {
    const { X, BOTS, __climber, __climbs, __k11: k } = window as unknown as Win, castle = /castle/.test(id), out: any = {};
    X.level(id, 'medium'); out.audit = k.s2audit();
    if (castle) { const B = X.B(); k.freeze(false); k.place(B.x0 + 40, 12 * 16 - k.petWorld().P.h); k.step(3, {}); const R = __climber(); __climbs[R.O().k](R, true); out.climbed = X.B().state; k.freeze(true); }
    /* he only stands there: tries are lost, the fight starts over, he is made slower for him; and from there it can still be won */
    X.level(id, 'medium'); X.lost = 0; if (castle) X.top(); else X.fort();
    const idle = X.run(BOTS.idle(), 60 * 75, { on: true }); out.idle = { lost: X.lost, dead: idle.dead, state: X.B().state };
    if (!castle) { X.level(id, 'medium'); X.fort(); }
    const won = X.run(BOTS[who](), 60 * 240); out.won = { state: won.state, hits: won.hits };
    /* afterwards: he hurts nobody any more, and the way on is open */
    X.run(BOTS.idle(), 200, { on: true }); const { P, solid } = k.petWorld(), B = X.B(); out.hp = P.hp > 0;
    const c = castle ? B.gateCol : B.gateR, row = Math.round((castle ? B.summitY : B.floorY) / 16) - 1; out.open = !solid(c, row) && !solid(c, row - 1);
    return out;
  }, [id, who] as const);
  expect(r.audit.unreach, 'every candle can be reached').toEqual([]); expect(r.audit.issues).toEqual([]);
  if (/castle/.test(id)) expect(r.climbed, 'the way up').toBe('crab');
  expect(r.idle.lost, 'who does nothing is hit').toBeGreaterThan(2); expect(r.idle.dead).toBeGreaterThan(0);
  expect(r.won).toEqual({ state: 'friend', hits: need }); expect(r.hp).toBe(true); expect(r.open, 'the gate').toBe(true);
  expect(errors).toEqual([]);
});

/* 2026-12-26, the Inspector could not prove the fort bosses of Worlds 13 and 15: a player who sees everything a third of a second late (20 frames) wins at the first try, however hard it is set */
for (const [id, who] of [['13-fort', 'snowmonkey'], ['15-fort', 'pigeon']]) test(`${id}: a player who sees everything a third of a second late wins too, on easy, medium and hard`, async ({ page }) => {
  const errors = await open(page);
  for (const tough of ['easy', 'medium', 'hard']) {
    const r = await page.evaluate(([id, who, tough]) => {
      const { X, BOTS } = window as unknown as Win; X.level(id, tough); X.lost = 0; X.fort(); const seen: any[] = [], play = BOTS[who](true);
      const shot = (F: any) => { const o: any = {}; for (const k in F) if (typeof F[k] !== 'function') { try { o[k] = JSON.parse(JSON.stringify(F[k])); } catch { o[k] = F[k]; } } return o; };
      const w = X.run((c: any) => { seen.push(shot(c.F)); return play({ ...c, F: seen.length > 20 ? seen.shift() : seen[0] }); }, 60 * 150);
      return { state: w.state, dead: w.dead, sec: w.sec };
    }, [id, who, tough] as const);
    expect(r.state, `${tough}: ${JSON.stringify(r)}`).toBe('friend'); expect(r.dead, tough).toBe(0); expect(r.sec).toBeLessThan(120);
  }
  expect(errors).toEqual([]);
});
