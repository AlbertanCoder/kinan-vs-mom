import { expect, test, type Page } from '@playwright/test';

/* What the Christmas levels TELL him (2026-12-24, a play-through): the shy skeleton is the way over the wall, the light bulb hint always
   works, a puzzle room says its rule again when he comes back, and the star room's hint fits every picture. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type Toy = { k: string; x: number; y: number; w: number; o: { bank: number[]; rails?: unknown[] }; pads: object[]; who: { x: number; w: number; woke?: boolean; seen: boolean }[] };
type Room = { kind: string; x0: number; fy: number; state: string; ruleId?: string; s: { on: boolean[]; n: number; at: number; round: number; pics: number[][][] }; by: Record<string, { c: number }> };
type Kinan = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; inv: number; face: number; onGround: boolean; rideM: object | null };
type Dev = { playLevel: (id: string) => void; storyStop: () => void; storyNext: () => void; tough: (t: string) => void; godMode: (on: boolean) => void; teleport: (x: number) => void; step: (n: number, h?: Hold) => void;
  storyInfo: () => { cur: string | null; queue: string[]; levelSub: string }; petWorld: () => { P: Kinan; L: { levelId: string; pzAt?: unknown; arena?: { state: string; gateR: number } | null; g: number[]; w: number; up?: number; tw: { t4: Toy[] }; s2: { pz: Room[] } } } };
type W = Window & { __k11: Dev; KinanLevels: { ready: boolean }; T: Tools };
type Tools = { sub: () => string; ids: Set<string>; run: (n: number, h?: Hold) => void; count: (s: string) => number; walk: (to: number) => void; bonk: (k: string | number) => void; gate: () => void };
test.setTimeout(150_000);

async function open(page: Page) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels?.ready);
  await page.evaluate(() => {   /* small hands for these tests: every frame is stepped here, and every line that comes up is written down once */
    const w = window as unknown as W, k = w.__k11, said: Record<string, string> = {};
    const note = () => { const s = k.storyInfo(); if (s.cur) said[s.cur] = s.levelSub; };
    w.T = {
      ids: new Set(), sub: () => k.storyInfo().levelSub, count: (s) => Object.values(said).filter((t) => t.includes(s)).length,
      run: (n, h) => { for (let i = 0; i < n; i++) { k.step(1, h || { left: false, right: false, jump: false }); note(); } },
      walk: (to) => {   /* (up a step with a jump) */
        const P = k.petWorld().P, right = to > P.x; let was = P.x, still = 0;
        for (let i = 0; i < 900 && (right ? P.x < to : P.x > to); i++) { still = Math.abs(P.x - was) < 0.05 ? still + 1 : 0; was = P.x; const up = still > 5 && P.onGround; k.step(1, { left: !right, right, jump: still > 5 || !P.onGround, tapJump: up }); note(); }
        k.step(12, { left: false, right: false, jump: false }); note();
      },
      gate: () => { const L = k.petWorld().L, R = L.s2.pz[0]; if (!L.arena) return; L.arena.state = 'open'; if (R.kind === 'case') for (let r = 0; r < R.fy / 16 + (L.up || 0); r++) L.g[r * L.w + L.arena.gateR] = 0; },   /* the last fight is won, and its gate is open */
      bonk: (key) => { const { P, L } = k.petWorld(), R = L.s2.pz[0], x = R.x0 + (R.by[key].c + 1) * 16; P.x = x - P.w / 2; P.vx = 0; k.step(6, { left: false, right: false, jump: false }); k.step(1, { jump: true, tapJump: true }); k.step(24, { jump: true }); k.step(50, { jump: false }); note(); }
    };
  });
  return errors;
}
/* into a level (one evaluate runs in one go: only the steps of the test move it) */
async function level(page: Page, id: string, tough: string) {
  await page.evaluate(([id, tough]) => { const k = (window as unknown as W).__k11; k.tough(tough); k.playLevel(id); }, [id, tough]);
  await page.waitForFunction((id) => (window as unknown as W).__k11.petWorld().L?.levelId === id, id); await page.waitForTimeout(150);
  await page.evaluate(() => { const k = (window as unknown as W).__k11; k.step(3, {}); k.storyStop(); });
}

const LADDER = 'Hello, bony ladder!';
for (const [id, tough] of [['xmas-22', 'medium'], ['xmas-24', 'hard'], ['xmas-24', 'easy']]) test(`${id} (${tough}): Kinan says what the skeleton does when it wakes up, once more after 30 seconds, and then never again`, async ({ page }) => {
  const errors = await open(page); await level(page, id, tough);
  const r = await page.evaluate((LADDER) => {
    const k = (window as unknown as W).__k11, { T } = window as unknown as W, { P, L } = k.petWorld(), t = L.tw.t4.find((q) => q.k === 'bones')!, q = t.who[0], out: Record<string, unknown> = {};
    k.teleport(t.x - 20); k.step(20, {}); k.storyStop(); out.before = [q.woke || false, T.count(LADDER)];
    for (let i = 0; i < 400 && !q.woke; i++) T.run(1, { right: true }); out.woke = q.woke; out.first = T.count(LADDER); out.sub = T.sub();
    /* what he says is true: he looks away, it comes; he looks, it stands still */
    const x0 = q.x; T.run(20, { right: false }); out.away = q.x > x0; T.run(3, { left: true }); T.run(4, { left: false }); const x1 = q.x; T.run(60); out.look = [q.x === x1, P.face]; k.storyStop();
    T.run(1500); out.at27 = T.count(LADDER); T.run(400); out.at33 = T.count(LADDER); k.storyStop(); T.run(6000); out.later = T.count(LADDER); return out;
  }, LADDER);
  expect(r).toMatchObject({ before: [false, 0], woke: true, first: 1, away: true, look: [true, -1], at27: 1, at33: 2, later: 2 }); expect(r.sub).toContain('I look away, it sneaks up. I look, it freezes.'); expect(errors).toEqual([]);
});

test('xmas-22: the skeleton really is the ladder over that wall, and whoever is over it is not told again', async ({ page }) => {
  const errors = await open(page); await level(page, 'xmas-22', 'medium');
  const r = await page.evaluate((LADDER) => {
    const k = (window as unknown as W).__k11, { T } = window as unknown as W, { P, L } = k.petWorld(), t = L.tw.t4.find((q) => q.k === 'bones')!, q = t.who[0], wall = t.x + t.o.bank[1] * 16, hp = P.hp;
    k.teleport(t.x + 20); k.step(20, {}); k.storyStop(); T.walk(wall - P.w - 3);
    for (let i = 0; i < 900 && P.x - (q.x + q.w) > 20; i++) T.run(1, {});   /* he looks at the wall: it comes */
    T.run(3, { left: true }); T.run(4, { left: false });   /* and he turns round */
    for (let n = 0; n < 4 && P.rideM !== t.pads[0]; n++) { T.run(1, { left: true, jump: true, tapJump: true }); for (let i = 0; i < 60 && !(P.onGround && i > 5); i++) T.run(1, { left: P.x > q.x + q.w - 14, right: false, jump: true }); T.run(4, { left: false, jump: false }); }
    const back = P.rideM === t.pads[0]; for (let i = 0; i < 60 && P.x < q.x + q.w - 16; i++) T.run(1, { right: true, jump: false }); T.run(1, { right: true, jump: true, tapJump: true }); for (let i = 0; i < 90 && !(P.onGround && i > 5); i++) T.run(1, { right: true, jump: true }); T.run(3, { right: false, jump: false });
    const over = P.x > wall; k.storyStop(); T.run(2400, {}); return { back, over, hurt: hp - P.hp, said: T.count(LADDER) };
  }, LADDER);
  expect(r).toEqual({ back: true, over: true, hurt: 0, said: 1 }); expect(errors).toEqual([]);
});

for (const tough of ['easy', 'medium']) test(`xmas-13 (${tough}): Annie's whole hint, both sentences, lights every bulb from every start picture`, async ({ page }) => {
  const errors = await open(page); await level(page, 'xmas-13', tough); const from: [number, boolean][] = [];
  await page.evaluate(() => { const k = (window as unknown as W).__k11, R = k.petWorld().L.s2.pz[0]; k.teleport(R.x0 - 30); k.step(10, {}); (window as unknown as W).T.walk(R.x0 + 40); k.storyStop(); (window as unknown as W).T.bonk('?'); });
  expect(await page.evaluate(() => (window as unknown as W).T.sub())).toContain('If a bulb is still dark, bonk the one right AFTER it.');
  await page.evaluate(() => (window as unknown as W).__k11.storyNext()); expect(await page.evaluate(() => (window as unknown as W).T.sub())).toContain('If the last one stays dark, bonk the FIRST bulb and go again.');
  for (let b = 0; b < 15; b++) from.push(await page.evaluate((b) => {   /* each picture is set up, then the hint is done word for word, with real bonks */
    const { T } = window as unknown as W, R = (window as unknown as W).__k11.petWorld().L.s2.pz[0], n = R.s.n, dark = (i: number) => !R.s.on[i]; if (n !== 4) return [-1, false];
    R.s.on = [0, 1, 2, 3].map((i) => !!(b >> i & 1)); delete (R.s as { done?: boolean }).done; R.state = 'live'; let again = 0;
    const go = () => { for (let i = 0; i < n - 1; i++) if (dark(i)) T.bonk(i + 1); }; go(); if (dark(n - 1)) { again = 1; T.bonk(0); go(); }
    const ok = R.s.on.every(Boolean); R.state = 'new'; return [again, ok];
  }, b) as [number, boolean]);
  expect(from.map((q) => q[1])).toEqual(from.map(() => true)); expect(from.filter((q) => q[0] === 1).length, 'pictures that need the second sentence').toBeGreaterThan(5); expect(errors).toEqual([]);
});

/* all seventeen rooms. How often a rule was said: how many different lines of the room's rule came up or wait their turn (a bark goes first) */
const ROOMS: [number, string][] = [[3, 'song'], [4, 'scale'], [6, 'socks'], [8, 'puck'], [9, 'train'], [10, 'bake'], [11, 'stars'], [13, 'lights'], [14, 'elves'], [15, 'beam'], [16, 'jugs'], [17, 'ferry'], [20, 'clocks'], [21, 'crane'], [22, 'art'], [24, 'case'], [29, 'rush']];
test('every puzzle room says its rule again when he comes back to it, not after a step in and out, not twice in a row, and not when it is solved', async ({ page }) => {
  const errors = await open(page);
  for (const [n, kind] of ROOMS) {
    await level(page, 'xmas-' + n, 'medium');
    const r = await page.evaluate(() => {
      const k = (window as unknown as W).__k11, { T } = window as unknown as W, { L } = k.petWorld(), R = L.s2.pz[0], out: Record<string, unknown> = { kind: R.kind }, ids = new Set<string>(); k.godMode(true); T.gate();
      const said = () => { const s = k.storyInfo(); if (R.ruleId && (s.cur === R.ruleId || s.queue.includes(R.ruleId))) ids.add(R.ruleId); k.storyStop(); T.run(1); return ids.size; };
      const go = (x: number) => { k.teleport(R.x0 + x); T.run(3); }, come = () => { go(-20); T.walk(R.x0 + 30); return said(); }, stay = (s: number) => T.run(60 * s);
      out.first = come(); stay(14); out.step = come();   /* only a step outside, long after */
      go(-80); out.back = come();                        /* really out, and back: now */
      go(-80); out.soon = come();                        /* the same again right after it: no */
      go(-80); stay(13); out.later = come();
      go(-80); stay(13); R.state = 'open'; out.solved = come(); return out;
    });
    expect(r, `Christmas ${n}`).toEqual({ kind, first: 1, step: 1, back: 2, soon: 2, later: 3, solved: 3 });
  }
  expect(errors).toEqual([]);
});

test('he walks out of the present scale and back in: the same words again; and a line that is still being said is not said twice', async ({ page }) => {
  const errors = await open(page); await level(page, 'xmas-4', 'medium'); const RULE = 'The door only opens when both sides weigh the SAME';
  const r = await page.evaluate((RULE) => {
    const k = (window as unknown as W).__k11, { T } = window as unknown as W, R = k.petWorld().L.s2.pz[0], out: unknown[] = []; k.godMode(true); k.teleport(R.x0 - 30); T.run(10); k.storyStop();
    T.walk(R.x0 + 60); out.push(T.count(RULE)); T.run(900); T.walk(R.x0 - 70); T.walk(R.x0 + 60); out.push(T.count(RULE));   /* (the clock of the talk stands still in this test: it is still on) */
    k.storyStop(); T.walk(R.x0 - 70); T.run(800); T.walk(R.x0 + 60); out.push(T.count(RULE), T.sub()); return out;
  }, RULE);
  expect(r.slice(0, 3)).toEqual([1, 1, 2]); expect(r[3]).toContain(RULE); expect(errors).toEqual([]);
});

test('the last case says what is asked NOW: the wet bags in round two, the thief in round three', async ({ page }) => {
  const errors = await open(page); await level(page, 'xmas-24', 'medium');
  const r = await page.evaluate(async () => {
    const k = (window as unknown as W).__k11, { T } = window as unknown as W, { L } = k.petWorld(), R = L.s2.pz[0], out: string[] = []; k.godMode(true); T.gate(); k.teleport(R.x0 - 30); T.run(10); T.walk(R.x0 + 30);
    for (const round of [1, 2]) { R.s.round = round; R.s.at = 3 * round; k.storyStop(); T.walk(R.x0 - 66); T.run(800); T.walk(R.x0 + 30); for (let i = 0; i < 50 && !T.sub(); i++) await new Promise((q) => setTimeout(q, 100)); out.push(T.sub()); }   /* (somebody's shout finishes first) */ return out;
  });
  expect(r[0]).toContain('These three bags got wet.'); expect(r[1]).toContain('So who STOLE midnight?'); expect(errors).toEqual([]);
});

for (const tough of ['easy', 'medium', 'hard']) test(`xmas-11 (${tough}): the star room's hint is true for every picture`, async ({ page }) => {
  const errors = await open(page); await level(page, 'xmas-11', tough);
  const r = await page.evaluate(() => {
    const k = (window as unknown as W).__k11, { T } = window as unknown as W, R = k.petWorld().L.s2.pz[0]; k.teleport(R.x0 - 30); k.step(10, {}); T.walk(R.x0 + 40); k.storyStop(); T.bonk('?');
    const draws = (p: number[][], at: number, on = 0): boolean => on === (1 << p.length) - 1 || p.some((l, i) => !(on >> i & 1) && l.includes(at) && draws(p, l[0] === at ? l[1] : l[0], on | 1 << i));
    return { sub: T.sub(), pics: R.s.pics.map((p) => ({ special: [0, 1, 2, 3, 4].filter((s) => p.filter((l) => l.includes(s)).length % 2), start: [0, 1, 2, 3, 4].filter((s) => draws(p, s)) })) };
  });
  expect(r.sub).toContain('Count the lines at every star, detective. Some pictures have two SPECIAL stars. START there!');
  expect(r.pics.length).toBe(tough === 'hard' ? 3 : 2); expect(r.pics[0]).toEqual({ special: [], start: [0, 1, 2, 3, 4] });
  for (const p of r.pics.slice(1)) { expect(p.special.length).toBe(2); expect(p.start).toEqual(p.special); }
  expect(errors).toEqual([]);
});
