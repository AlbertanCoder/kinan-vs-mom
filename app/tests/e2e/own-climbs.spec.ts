import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25, every world its own climb: Worlds 12 to 15 used one climb (a rising tide) seven times. Now a robot climbs each new one from the
   floor to the top with real keys, in both looks; a fall costs a few seconds, never a heart and never the way back up. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Tier = { y: number; x0: number; x1: number; sx: number };
type Disc = { u: number; seg: number; push: number; b: number[]; run: number[]; m: { x: number; y: number }; jets: { y: number; on: boolean }[] };
type Lamp = { x: number; w: number; hw: number; st: string; t: number };
type Own = { lamps?: Lamp[]; k: string; tiers: Tier[]; top: number; x0: number; lift: unknown; flag?: { n: number; t: number }; discs: Disc[]; g: { st: string } };
type Boss = { x0: number; state: string; own?: boolean };
type Who = { x: number; y: number; h: number; hp: number; onGround: boolean };
type World = { P: Who; L: { tw?: { own?: Own }; s2: { bosses: Boss[] } } };
type K11 = { playLevel(id: string): void; freeze(on: boolean): void; step(n: number, h?: object): void; place(x: number, y: number): void; petWorld(): World };
type Robot = { t: number; lifts: number; log: string[]; bends?: number; flown?: number };
type Win = Window & { __k11: K11; KinanLevels?: { ready: boolean }; __climber: () => Robot; __climbs: Record<string, (r: Robot, castle: boolean) => boolean> };
const CLIMBS: [string, string, string][] = [
  ['13-castle', 'drums', 'crab'], ['14-8', 'geysers', 'friend'],
  ['14-castle', 'geysers', 'crab'], ['15-8', 'lifts', 'friend'], ['15-castle', 'lifts', 'crab']
];
const HIGH = ['14-8', '15-8'];   /* (2026-12-25: these two are twice as high, in two halves) */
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
    expect(r.idea).toBe(idea); expect(r.ok, JSON.stringify(r)).toBe(true); expect(r.row).toBe(HIGH.includes(id) ? -60 : -24); expect(r.state).toBe(after);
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

test('nothing rises any more in the five, and 15-6 keeps its own climb', async ({ page }) => {
  for (const id of [...CLIMBS.map((c) => c[0]), '15-6']) {
    await open(page, id, 1);
    const own = await page.evaluate(() => { const { L } = (window as unknown as Win).__k11.petWorld(); return { own: !!L.tw?.own, boss: !!L.s2.bosses[0].own }; });
    expect(own, id).toEqual(id === '15-6' ? { own: false, boss: false } : { own: true, boss: true });
  }
});

/* 2026-12-25, a blind review: "the last climbs of 14-8 (14 s) and 15-8 (the great tower!, 10 s) have only three ledges" */
for (const id of HIGH) test(`${id}: the second half is climbed in a way of its own, after a rest at a flag`, async ({ page }) => {
  const errors = await open(page, id, 1); await page.addScriptTag({ path: 'tests/e2e/own-climbs.robot.js' });
  const r = await page.evaluate(() => {
    const w = window as unknown as Win, k = w.__k11; k.freeze(false); const { P, L } = k.petWorld(), B = L.s2.bosses[0], O = L.tw!.own!, n = O.flag!.n, q = O.tiers[n], before = O.flag!.t;
    k.place(q.sx, q.y - P.h); for (let i = 0; i < 60 && O.top < n; i++) k.step(1, {}); const hp = P.hp; let calm = true; for (let i = 0; i < 1200; i++) { k.step(1, {}); if (O.g && O.g.st !== 'sit' && O.g.st !== 'fly') calm = false; }   /* twenty seconds of rest */
    const rest = { up: before < 0 && O.flag!.t > 60, hearts: P.hp === hp, calm, still: Math.abs(P.y + P.h - q.y) < 3 }, R = w.__climber(), ok = w.__climbs[O.k](R, false); k.freeze(true);
    return { rest, ok, bends: R.bends || 0, flown: R.flown || 0, secs: Math.round(R.t / 60), state: B.state, log: R.log };
  });
  expect(r.rest).toEqual({ up: true, hearts: true, calm: true, still: true }); expect(r.ok, JSON.stringify(r)).toBe(true); expect(r.state).toBe('friend'); expect(r.secs, 'the second half alone').toBeGreaterThan(9);
  if (id === '14-8') expect(r.bends, 'times he turned round on a stone').toBeGreaterThanOrEqual(4); else expect(r.flown, 'frames in the wind').toBeGreaterThan(200); expect(errors).toEqual([]);
});

test('14-8, the sun stone: it waits while he stands, goes up while he runs, stops at a bend till he turns round, and steam only pushes it back', async ({ page }) => {
  const errors = await open(page, '14-8', 0);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.freeze(false); const { P, L } = k.petWorld(), O = L.tw!.own!, on = (V: Disc, n: number): void => { const q = O.tiers[n]; k.place(q.sx, q.y - P.h); for (let i = 0; i < 60 && O.top < n; i++) k.step(1, {}); k.place(V.m.x + 8, V.m.y - P.h - 6); k.step(30, {}); };
    const way = (d: number) => ({ right: d > 0, left: d < 0 }), A = O.discs[0], n = O.flag!.n; on(A, n); const stand = A.u; k.step(60, {}); const still = A.u === stand;
    k.step(50, way(A.run[0])); const ran = A.u; k.step(20, way(-A.run[0])); const back = A.u < ran; k.step(300, way(A.run[0])); const bend = [A.seg, A.u === A.b[1]]; k.step(40, way(A.run[1])); const turned = A.seg === 1 && A.u > A.b[1]; k.step(200, way(-A.run[1])); const never = A.u >= A.b[1]; k.step(1, { left: false, right: false });
    const V = O.discs[1]; on(V, n + 1); const hp = P.hp; let pushed = 0; for (let i = 0; i < 1200 && !pushed; i++) { const j = V.jets[0], near = j.y > P.y - 14; k.step(1, near && !j.on ? { left: false, right: false } : way(V.run[V.seg])); pushed = V.push; } const at = V.u; k.step(12, { left: false, right: false });
    k.freeze(true); return { still, ran: ran > 20, back, bend, turned, never, pushed: pushed > 0, down: V.u < at, hearts: P.hp === hp };
  });
  expect(r).toEqual({ still: true, ran: true, back: true, bend: [0, true], turned: true, never: true, pushed: true, down: true, hearts: true }); expect(errors).toEqual([]);
});

/* 2026-12-26, the Inspector could not prove one stage of the 13-castle climb: he had to stand ten dots from the edge of the first lantern to reach the second with a kick,
   and it waited for two seconds. Now a kick from the middle of it lights the second one, both wait longer, and after falls from the same ledge they are wider */
for (const tough of ['easy', 'medium', 'hard']) test(`13-castle: a kick from the middle of the first lantern lights the second, and falls make them wider (${tough})`, async ({ page }) => {
  const errors = await open(page, '13-castle', 1);
  const r = await page.evaluate((how) => {
    const k = (window as unknown as Win).__k11 as K11 & { tough(t: string): void }; k.tough(how); k.playLevel('13-castle'); k.freeze(false); const { P, L } = k.petWorld(), B = L.s2.bosses[0], O = L.tw!.own!;
    k.place(B.x0 + 40, 12 * 16 - P.h); k.step(5, {}); const led = O.tiers[0], [a, b] = O.lamps!, wide = [a.w, b.w];
    const stand = () => { k.place(led.sx, led.y - P.h); for (let i = 0; i < 90 && !(O.top === 0 && P.onGround && !O.lift); i++) k.step(1, {}); };
    stand(); k.place(a.x - 14, led.y - P.h); (P as unknown as { face: number }).face = 1; k.step(1, { tapFire: true }); k.step(20, {}); const first = a.st; let waits = 0; while (a.st === 'wait' && waits < 600) { k.step(1, {}); waits++; }
    k.step(300, {}); k.place(a.x + a.hw - 5, (a as unknown as { y: number }).y - P.h); (P as unknown as { face: number }).face = 1; k.step(3, {}); k.step(1, { tapFire: true }); k.step(10, {}); const second = b.st;
    for (let n = 0; n < 4; n++) { k.place(B.x0 + 40, 12 * 16 - P.h - 30); let f = 0; while (f < 900 && !(f > 5 && !O.lift && P.onGround)) { k.step(1, {}); f++; } }
    const after = [a.w, b.w]; k.freeze(true); return { first, waits, second, wide, after };
  }, tough);
  expect(r.first).toBe('wait'); expect(r.waits, 'frames it waits for him').toBeGreaterThan(200); expect(r.second, JSON.stringify(r)).not.toBe('moor');
  expect(r.wide[0]).toBe(tough === 'easy' ? 56 : 48); expect(r.after[0]).toBeGreaterThan(r.wide[0]); expect(r.after[0]).toBeLessThanOrEqual(60); expect(errors).toEqual([]);
});
