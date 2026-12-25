import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25, every world its own climb: Worlds 12 to 15 used one climb (a rising tide) seven times. Now a robot climbs each new one from the
   floor to the top with real keys, in both looks; a fall costs a few seconds, never a heart and never the way back up. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Tier = { y: number; x0: number; x1: number; sx: number };
type Own = { k: string; tiers: Tier[]; top: number; x0: number; lift: unknown };
type Boss = { x0: number; state: string; own?: boolean };
type Who = { x: number; y: number; h: number; hp: number; onGround: boolean };
type World = { P: Who; L: { tw?: { own?: Own }; s2: { bosses: Boss[] } } };
type K11 = { playLevel(id: string): void; freeze(on: boolean): void; step(n: number, h?: object): void; place(x: number, y: number): void; petWorld(): World };
type Robot = { t: number; lifts: number; log: string[] };
type Win = Window & { __k11: K11; KinanLevels?: { ready: boolean }; __climber: () => Robot; __climbs: Record<string, (r: Robot, castle: boolean) => boolean> };
const CLIMBS: [string, string, string][] = [
  ['12-8', 'wheels', 'friend'], ['12-castle', 'wheels', 'crab'], ['13-castle', 'drums', 'crab'], ['14-8', 'geysers', 'friend'],
  ['14-castle', 'geysers', 'crab'], ['15-8', 'lifts', 'friend'], ['15-castle', 'lifts', 'crab']
];
test.setTimeout(180_000);

async function open(page: Page, id: string, look: number): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`${BASE}&look=${look}`);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await page.evaluate((lv) => { const k = (window as unknown as Win).__k11; k.playLevel(lv); k.freeze(true); }, id);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11.petWorld().L?.s2?.bosses?.length);
  return errors;
}

for (const look of [1, 0]) for (const [id, idea, after] of CLIMBS) {
  test(`${id}: the robot climbs from the floor to the top (look ${look})`, async ({ page }) => {
    const errors = await open(page, id, look); await page.addScriptTag({ path: 'tests/e2e/own-climbs.robot.js' });
    const r = await page.evaluate((lv) => {
      const w = window as unknown as Win, k = w.__k11; k.freeze(false); const { P, L } = k.petWorld(), B = L.s2.bosses[0], O = L.tw!.own!;
      k.place(B.x0 + 40, 12 * 16 - P.h); k.step(3, {}); const R = w.__climber(), ok = w.__climbs[O.k](R, /castle/.test(lv)); k.freeze(true);
      return { idea: O.k, ok, state: B.state, secs: Math.round(R.t / 60), row: Math.round((P.y + P.h) / 16), hp: P.hp, log: R.log };
    }, id);
    expect(r.idea).toBe(idea); expect(r.ok, JSON.stringify(r)).toBe(true); expect(r.row).toBe(-24); expect(r.state).toBe(after);
    expect(r.secs, 'seconds, the robot').toBeLessThan(150); expect(r.hp).toBeGreaterThan(0); expect(errors).toEqual([]);
  });
}

test('a fall in every climb ends in the bubble, on the last ledge he reached, in under ten seconds and with every heart', async ({ page }) => {
  for (const [id] of CLIMBS) {
    const errors = await open(page, id, 1);
    const out = await page.evaluate(() => {
      const k = (window as unknown as Win).__k11; k.freeze(false); const { P, L } = k.petWorld(), B = L.s2.bosses[0], O = L.tw!.own!, res: { n: number; frames: number; back: boolean; hearts: boolean }[] = [];
      k.place(B.x0 + 40, 12 * 16 - P.h); k.step(5, {});
      for (let n = 0; n < O.tiers.length; n++) {
        const q = O.tiers[n]; k.place(q.sx, q.y - P.h); for (let i = 0; i < 60 && O.top < n; i++) k.step(1, {});
        const hp = P.hp; k.place(B.x0 + 40, 12 * 16 - P.h - 30); let f = 0, there = false; while (f < 900 && !there) { k.step(1, {}); f++; there = f > 5 && !O.lift && P.onGround && Math.abs(P.y + P.h - q.y) < 3; }
        res.push({ n: O.top - n, frames: f, back: there, hearts: P.hp === hp });
      }
      k.freeze(true); return res;
    });
    for (const [i, r] of out.entries()) { expect(r, `${id}, ledge ${i + 1}`).toMatchObject({ n: 0, back: true, hearts: true }); expect(r.frames, `${id}, ledge ${i + 1}`).toBeLessThan(600); }
    expect(errors).toEqual([]);
  }
});

test('nothing rises any more in the seven, and 15-6 keeps its own climb', async ({ page }) => {
  for (const id of [...CLIMBS.map((c) => c[0]), '15-6']) {
    await open(page, id, 1);
    const own = await page.evaluate(() => { const { L } = (window as unknown as Win).__k11.petWorld(); return { own: !!L.tw?.own, boss: !!L.s2.bosses[0].own }; });
    expect(own, id).toEqual(id === '15-6' ? { own: false, boss: false } : { own: true, boss: true });
  }
});
