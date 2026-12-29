import { expect, test, type Page } from '@playwright/test';

/* THE ONE REAL TEST OF EVERY LEVEL, WORLDS 4 TO 7 (2026-12-25). A blind reviewer: a robot that holds right, jumps and kicks goes through these
   levels, then World 12 is a wall. Now every numbered level has one place that asks for a look, for the right moment or for a choice
   (`trial` in the level files, index.html "THE ONE REAL TEST OF EVERY LEVEL"). For every level here:
   - the level passes the gate, and a checkpoint flag stands at most eight columns before the test,
   - the robot that knows the place goes from the start to the goal with real keys, and through the test without a scratch,
   - the plain robot (right, jump, kick) does not simply walk through it: from the flag it is sent back at least once in five tries,
   - a clumsy child (a few frames early or late, the button held too short or too long) gets through,
   - on Easy the test is slower and its footholds are wider. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html`;
/* level: [the picture, the first and the last column of the test] */
const LEVELS: Record<string, [string, number, number]> = {
  '4-1': ['underpass', 209, 244],
  '4-2': ['snowhill', 214, 249],
  '4-3': ['lrt', 215, 250],
  '4-4': ['jets', 217, 239],
  '4-5': ['zamboni', 181, 214],
  '4-6': ['cranes', 212, 247],
  '4-7': ['funicular', 212, 247],
  '4-8': ['streetcar', 207, 229],
  '5-4': ['wagons', 226, 246],
  '5-8': ['lifts', 255, 276],
  '6-5': ['lamps', 234, 262],
  '6-7': ['scales', 221, 245],
  '7-5': ['planks', 238, 260],
  '7-7': ['light', 228, 247]
};
type R = { cleared: boolean; lost: number; hurts: string; noplan: number; best: number; cols: number; sec: number; none?: boolean; at: string; lostAt: string; asked: number; askedAfter: number };
type W = Window & { __k11: any; KinanLevels: any; __trialRun: (id: string, o: object) => R };

async function open(page: Page, tough: string, look = 0): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setViewportSize({ width: 640, height: 360 });
  await page.addInitScript((t) => { HTMLMediaElement.prototype.play = () => Promise.resolve();
    localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: [1, 2, 3], introSeen: true, portraitOk: true, tough: t, toughSet: true, levelsBeaten: { '1-1': 1 }, bTour: 1 })); }, tough);
  await page.goto(`${BASE}?devtools=1&look=${look}`);
  await page.waitForFunction(() => { const w = window as unknown as W; return !!(w.__k11 && w.KinanLevels && w.KinanLevels.ready); });
  await page.addScriptTag({ path: 'tests/e2e/trials.robot.js' });
  return errors;
}
const run = (page: Page, id: string, o: object) => page.evaluate(([id, o]) => (window as unknown as W).__trialRun(id as string, o as object), [id, o] as const);

for (const [id, [art, c0, c1]] of Object.entries(LEVELS)) {
  test(`${id}: the test (${art}) can be done with real keys, bites the plain robot, and a clumsy child gets through`, async ({ page }) => {
    test.setTimeout(600_000);   /* (the pilot thinks slowly in Safari's engine: 5 to 8 minutes on a small machine) */
    const errors = await open(page, 'medium');
    const info = await page.evaluate((id) => {
      const w = window as unknown as W; w.__k11.playLevel(id); const L = w.__k11.petWorld().L, t = w.__k11.trial(), d = w.__k11.levels().levels.find((x: { id: string }) => x.id === id);
      const flags = (L.fun ? L.fun.flags.map((f: { tx: number }) => f.tx) : []).concat(L.checkpoint.tx).filter((c: number) => c <= t.c0 + 4);
      return { art: t.art, c0: t.c0, c1: t.c1, flag: Math.max(...flags), problems: d.problems.concat(d.lint) };
    }, id);
    expect(info).toMatchObject({ art, c0, c1, problems: [] }); expect(info.c0 - info.flag, 'the flag stands shortly before it').toBeLessThanOrEqual(8);
    const all = await run(page, id, { seed: 0 });
    console.log(`${id} start to goal: ${all.sec} s, sent back ${all.lost}, plans that failed ${all.noplan}`);
    expect(all.cleared, 'the robot that knows it gets to the goal').toBe(true);
    const only = await run(page, id, { seed: 0, at: true }); expect({ lost: only.lost, hurts: only.hurts, past: only.best > c1 }, 'the test itself, done right').toEqual({ lost: 0, hurts: '', past: true });
    const blind = []; for (let seed = 1; seed <= 5; seed++) blind.push(await run(page, id, { seed, at: true, blind: true, max: 25, lives: 2 }));
    expect(blind.some((r) => r.lost > 0 || r.hurts !== '' || r.best <= c1), 'right, jump and kick alone is not enough').toBe(true);
    const child = []; for (let seed = 1; seed <= 4; seed++) child.push(await run(page, id, { seed, at: true, max: 90 }));
    console.log(`${id} a clumsy child is sent back: ${child.map((r) => r.lost).join(' ')} · the plain robot: ${blind.map((r) => r.lost + (r.best > c1 ? '' : ' (stuck)')).join(', ')}`);
    expect(child.filter((r) => r.best > c1).length, 'a clumsy child gets through').toBeGreaterThanOrEqual(3);
    expect(errors).toEqual([]);
  });
}

/* 2026-12-25: every mode and both looks. The game is drawn too: a level that only breaks when it is painted would pass the test above */
for (const look of [0, 1]) test(`look ${look}: every test is passable with real keys on Easy, Medium and Hard, and it is drawn without an error`, async ({ page }) => {
  test.setTimeout(600_000);
  for (const tough of ['easy', 'medium', 'hard']) {
    const errors = await open(page, tough, look), out: string[] = [];
    for (const [id, [, , c1]] of Object.entries(LEVELS)) {
      const r = await run(page, id, { seed: 0, at: true, draw: 12, max: 60 });
      if (r.lost || r.best <= c1) out.push(`${id}: sent back ${r.lost} at ${r.lostAt}, got to ${r.best} of ${c1}`);
    }
    console.log(`look ${look}, ${tough}: ${Object.keys(LEVELS).length - out.length} of ${Object.keys(LEVELS).length} passed at the first try`);
    expect(out, `look ${look}, ${tough}`).toEqual([]); expect(errors).toEqual([]);
  }
});

test('no dead ends: after 12 seconds of wild keys in a test there is still a way through', async ({ page }) => {
  test.setTimeout(600_000); const errors = await open(page, 'medium'), out: string[] = []; let n = 0;
  for (const [id, [, , c1]] of Object.entries(LEVELS)) for (const seed of [1, 2, 3]) {
    const r = await page.evaluate(([id, seed]) => (window as unknown as W).__trialRun(id as string, { seed: seed as number, exact: true, at: true, monkey: 720, max: 110 }), [id, seed] as const); n++;
    if (r.best <= c1) out.push(`${id} seed ${seed}: got to ${r.at} of ${c1}, plans that failed ${r.noplan}`);
  }
  console.log(`no dead ends: ${n - out.length} of ${n} got through afterwards`); expect(out).toEqual([]); expect(errors).toEqual([]);
});

test('five falls, "Yes, show me!": Glitchy really makes the way easy, the plain robot gets through behind him', async ({ page }) => {
  test.setTimeout(600_000); const errors = await open(page, 'medium'), out: string[] = [];
  for (const [id, [, , c1]] of Object.entries(LEVELS)) {
    const r = await page.evaluate((id) => (window as unknown as W).__trialRun(id, { seed: 3, at: true, spread: true, yes: true, blind: true, max: 60 }), id);
    if (r.asked !== 1 || r.askedAfter !== 5 || r.best <= c1) out.push(`${id}: asked ${r.asked} after ${r.askedAfter} falls, got to ${r.at} of ${c1}, lost ${r.lost} at ${r.lostAt}`);
  }
  console.log(`"Yes, show me!": ${Object.keys(LEVELS).length - out.length} of ${Object.keys(LEVELS).length} got through`); expect(out).toEqual([]); expect(errors).toEqual([]);
});

test('the flag before each test works: he walks through it, falls, and stands at it again with the clock at its start', async ({ page }) => {
  const errors = await open(page, 'medium'), out: Record<string, unknown> = {};
  for (const id of Object.keys(LEVELS)) out[id] = await page.evaluate((id) => {
    const k = (window as unknown as W).__k11, still = { left: false, right: false, jump: false }; k.playLevel(id); k.storyStop(); k.freeze(false); k.clearFoes(); const { P, L, solid } = k.petWorld(), t = k.trial();
    const f = L.fun.flags.map((q: { tx: number }) => q.tx).filter((c: number) => c <= t.c0 + 4).pop(); let y = 0; for (let r = 14; r > 2; r--) if (solid(f, r) && !solid(f, r - 1)) { y = r * 16 - 18; break; }
    k.place(f * 16, y); for (let i = 0; i < 4; i++) k.step(1, { right: true, left: false, jump: false }); k.step(60, still); k.place((t.c0 + 6) * 16, 262); const falls = L.falls | 0; let n = 0; while (n < 400 && ((L.falls | 0) === falls || P.dead || !P.onGround)) { k.step(1, still); n++; }
    return { back: Math.abs(P.x / 16 - f) <= 1.5, ground: P.onGround, fell: (L.falls | 0) > falls, clock: k.trial().t < 60 };
  }, id);
  const want = Object.fromEntries(Object.keys(LEVELS).map((id) => [id, { back: true, ground: true, fell: true, clock: true }]));
  expect(out).toEqual(want); expect(errors).toEqual([]);
});

test('on Easy the tests are slower and the footholds a tile wider, on Hard they are quicker; what he learned stays true after he was sent back', async ({ page }) => {
  await open(page, 'medium');
  const out = await page.evaluate((id) => {
    const k = (window as unknown as W).__k11, one = (tough: string) => {
      k.tough(tough); k.playLevel(id); k.storyStop(); k.freeze(false); const t0 = k.trial(), still = { left: false, right: false, jump: false }; k.petWorld().P.inv = 9e9; k.place((t0.c0 + 1) * 16, 176); k.step(100, still);
      const a = k.trial(); k.place((t0.c0 + 8) * 16, 260); k.step(2, still); return { t: a.t, w: a.pads.map((p: { w: number }) => p.w), after: k.trial().t };
    };
    const r = { easy: one('easy'), medium: one('medium'), hard: one('hard') }; k.tough('medium'); return r;
  }, '4-1');
  expect(out.easy.t).toBeLessThan(out.medium.t - 15); expect(out.hard.t).toBeGreaterThan(out.medium.t + 8);
  for (const [i, w] of out.easy.w.entries()) expect(w).toBe(out.medium.w[i] + 16);
  expect(out.medium.after, 'the clock starts again').toBeLessThan(6);
});

/* 2026-12-26, the Inspector: "the end of 6-5's light test is too tight" (the two lights passed each other right at the last case: the run over the
   pond worked from 2 of 60 moments). From every hiding place a plain run (hold right, one jump over the pond) must work from at least a quarter of all moments */
test('6-5: from every glass case a plain run to the next one works from at least a quarter of all moments, on Easy, Medium and Hard', async ({ page }) => {
  test.setTimeout(300_000); await open(page, 'medium');
  for (const tough of ['easy', 'medium', 'hard']) {
    const r = await page.evaluate((tough) => {
      const k = (window as unknown as W).__k11, still = { left: false, right: false, up: false, down: false, jump: false }, D = (window as unknown as W).KinanLevels.get('6-5').trial, per = D.things[0].per as number; k.tough(tough);
      const stops: number[] = [232.2, ...D.cover.map((c: number[]) => c[0] + 0.6)], end = D.at[1] + 1.2, out: number[] = [];
      for (let h = 0; h < stops.length; h++) {
        const last = h + 1 === stops.length, to = last ? end : stops[h + 1]; let good = 0, n = 0;
        for (let ph = 0; ph < per; ph += 14) {
          n++; k.playLevel('6-5'); k.storyStop(); k.freeze(false); k.clearFoes(); const { P, L } = k.petWorld(), at = () => Math.round(k.trial().t) % per; k.place(stops[h] * 16, 174);
          for (let g = 0; g < 1400 && Math.abs(at() - ph) > 1; g++) k.step(1, still);
          const falls = L.falls | 0, hits = k.trial().hits, lost = () => (L.falls | 0) > falls || P.dead || k.trial().hits > hits; let ok = false, jf = 0;
          for (let i = 0; i < 260 && !lost(); i++) {
            const c = (P.x + P.w) / 16, tap = last && !jf && c >= 254.3 && c < 255.4; if (tap) jf = 1; const jump = jf > 0 && jf++ < 26;
            k.step(1, { ...still, right: true, jump, tapJump: tap }); if (P.x / 16 >= to) { ok = !lost(); break; }
          }
          for (let q = 0; ok && !last && q < 150; q++) { k.step(1, still); if (lost()) ok = false; }
          if (ok) good++;
        }
        out.push(Math.round(good / n * 100));
      }
      return out;
    }, tough);
    console.log(`6-5 ${tough}: good moments from the door and the three cases: ${r.join(' ')} percent`); expect(Math.min(...r)).toBeGreaterThanOrEqual(25);
  }
});
