import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/* The first four levels are long enough to be a place (2026-12-25; an outside look at the game found 1-1 to 1-4 over in a quarter of a
   minute). Each got a new middle: a second verse of its own idea. Here a robot with real keys runs them from the start to the flag, and
   an explorer tries, with the game's own physics, every jump from every spot he can stand on: whatever lies in the new part can be had. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* the new part of each level: its first and its last column (docs/LEVEL-AUTHORING.md, "The first four levels") */
const NEW: { id: string; from: number; to: number; cols: number }[] = [
  { id: '1-1', from: 87, to: 286, cols: 335 },
  { id: '1-2', from: 107, to: 282, cols: 338 },
  { id: '1-3', from: 109, to: 243, cols: 297 },
  { id: '1-4', from: 107, to: 282, cols: 338 }
];

type P0 = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; max: number; inv: number; dead: number; onGround: boolean; springy: boolean; slam: unknown };
type Flag = { tx: number };
type Lv = { w: number; g: Uint8Array; gifts: Record<string, string>; boards: Set<number>; slabs: Map<number, string>; checkpoint: Flag; goal: Flag; secretsFound: boolean[]; levelId: string; fun: { flags: Flag[]; notes: { x: number; tune: string; seen: Set<number>; lit: number[] } | null; hot: { won: number; cool: number } | null } | null };
type Foe = { alive: boolean; x: number; y: number };
type Candle = { x: number; y: number; got: boolean; gold?: boolean };
type Dev = {
  playLevel: (id: string) => unknown; storyStop: () => void; clearFoes: () => void; freeze: (on: boolean) => unknown; place: (x: number, y: number) => unknown; lookNow: () => unknown; drawOnce: () => void;
  step: (n: number, h?: Record<string, unknown>) => unknown; petWorld: () => { P: P0; L: Lv; foes: Foe[]; candles: Candle[]; deaths: number; solid: (x: number, y: number) => boolean };
  levelInfo: () => { cleared: boolean; checkpointHit: boolean };
};
type Win = { __k11: Dev; KinanLevels: { ready: boolean; get: (id: string) => { cols: number; name: string; secrets: unknown[]; heights: (number | null)[] }; lint: (d: unknown) => string[]; problems: () => string[] } };

async function boot(page: Page, look: number): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (m: ConsoleMessage) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
    localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: [1, 2, 3], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true, levelsBeaten: { '1-1': 1 }, bTour: 1 }));
  });
  await page.goto(`${BASE}&look=${look}`);
  await page.waitForFunction(() => { const w = window as unknown as Win; return typeof w.__k11 === 'object' && !!w.KinanLevels && w.KinanLevels.ready; });
  return errors;
}

/* the runner: → is held down the whole time, SPACE goes down before a gap, a wall or a foe and stays down while he rises. Real key events, the
   game's own steps one by one (so a slow test computer changes nothing). Times are game time, 60 steps a second */
async function run(page: Page, id: string): Promise<{ sec: number; cleared: boolean; deaths: number; falls: number; passed: Record<string, number>; hurt: number }> {
  return page.evaluate((lvl) => {
    const k = (window as unknown as Win).__k11, key = (type: string, code: string): void => { window.dispatchEvent(new KeyboardEvent(type, { code: code, key: code, bubbles: true })); };
    k.playLevel(lvl); k.storyStop(); k.freeze(false);
    const { P, L } = k.petWorld(), T = 16, passed: Record<string, number> = {}, marks = [L.checkpoint, ...(L.fun ? L.fun.flags : [])].map((f) => f.tx);
    let n = 0, down = false, falls = 0, hurt = 0, hp = P.hp, wasDead = false;
    key('keydown', 'ArrowRight');
    while (!k.levelInfo().cleared && n < 60 * 90) {
      const w = k.petWorld(); let want = false;
      if (P.onGround) {
        const fx = Math.floor((P.x + P.w + 5) / T), fy = Math.floor((P.y + P.h + 4) / T);
        const gap = !w.solid(fx, fy) && !w.solid(fx, fy + 1) && !w.solid(fx, fy + 2), wall = w.solid(Math.floor((P.x + P.w + 2) / T), Math.floor((P.y + P.h - 4) / T));
        want = gap || wall || w.foes.some((f) => f.alive && f.x > P.x && f.x - P.x < 30 && Math.abs(f.y - P.y) < 22);
        if (want && down) { key('keyup', 'Space'); down = false; }
      } else want = P.vy < 0;
      if (want !== down) { key(want ? 'keydown' : 'keyup', 'Space'); down = want; }
      k.step(1); n++;
      if (P.dead && !wasDead) falls++; wasDead = !!P.dead; if (P.hp < hp) hurt++; hp = P.hp;
      for (const m of marks) if (passed[m] == null && P.x > m * T) passed[m] = n / 60;
      for (let c = 0; c < L.w; c += 1) if (passed['c' + c] == null && P.x > c * T) passed['c' + c] = n / 60; else if (P.x <= c * T) break;
    }
    if (down) key('keyup', 'Space'); key('keyup', 'ArrowRight');
    return { sec: Math.round(n / 6) / 10, cleared: k.levelInfo().cleared, deaths: k.petWorld().deaths, falls, passed, hurt };
  }, id);
}

/* every jump from every spot he can stand on, beginning on the floor at column c0: what is left lying there between c0 and c1? */
async function explore(page: Page, id: string, c0: number, c1: number): Promise<{ spots: number; candles: number; missedCandles: number[][]; missedGifts: unknown[][]; boards: number[][]; slabs: number[][] }> {
  return page.evaluate(([lvl, from, to]) => {
    const k = (window as unknown as Win).__k11, a0 = from as number, a1 = to as number; k.playLevel(lvl as string); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), W = L.w, at = (g: number): number[] => [g % W, Math.floor(g / W)], inside = ([x]: number[]): boolean => x >= a0 && x <= a1;
    const seen = new Set<string>(), q: number[][] = [];
    type H = Record<string, boolean>;
    const note = (): void => { const x = Math.floor((P.x + P.w / 2) / 16), y = Math.floor((P.y + P.h - 1) / 16), id2 = `${x},${y}`; if (inside([x]) && !seen.has(id2)) { seen.add(id2); q.push([P.x, P.y]); } };
    const S = (n: number, h: H): boolean => { for (let i = 0; i < n; i++) { P.inv = 9e9; P.hp = P.max; k.step(1, i ? { ...h, tapJump: false, tapFire: false } : h); if (P.dead || P.y > 222) return false; if (P.onGround) note(); } return true; };
    const N: H = { right: false, left: false, jump: false, down: false }, R: H = { ...N, right: true }, Lf: H = { ...N, left: true }, up = { jump: true, tapJump: true }, hold = { jump: true };
    k.place(a0 * 16 + 3, 160); S(20, N);
    const boards = [...L.boards].map(at), slabs = [...L.slabs.keys()].map(at), springs: number[][] = []; L.g.forEach((t, g) => { if (t === 6) springs.push(at(g)); });
    const near = (list: number[][], x: number, y: number, d: number): boolean => list.some(([a, b]) => Math.abs(a - x) <= d && Math.abs(b - y) <= 3), gifts = Object.keys(L.gifts).map(Number);
    while (q.length) {
      const [x, y] = q.shift() as number[], tx = Math.floor((x + 5) / 16), ty = Math.floor((y + P.h - 1) / 16), go: (() => boolean)[] = [];
      for (const D of [R, Lf]) {
        go.push(() => S(26, D)); for (const r of [0, 14]) for (const h of [5, 26]) go.push(() => S(r, D) && S(1, { ...D, ...up }) && S(h, { ...D, ...hold }) && S(56 - h, D));
        go.push(() => S(1, { ...N, ...up }) && S(10, { ...N, ...hold }) && S(12, { ...D, ...hold }) && S(30, D));
        if (near(boards, tx, ty, 2)) go.push(() => S(1, D) && S(1, { ...N, tapFire: true }) && S(16, N));
        if (near(springs, tx, ty, 3)) for (const a of [8, 14, 20, 26, 32, 38, 46]) for (const E of [R, Lf, N]) go.push(() => S(1, { ...D, ...up }) && S(a, { ...D, ...hold }) && S(46 - a, N) && S(a % 4 ? 60 : 84, E));
      }
      go.push(() => S(1, { ...N, ...up }) && S(20, { ...N, ...hold }) && S(24, N));
      if (near(slabs, tx, ty, 1)) go.push(() => S(1, { ...N, ...up }) && S(14, { ...N, ...hold }) && S(50, { ...N, down: true }) && S(4, N));
      for (const f of go) { k.place(x, y); P.vx = 0; P.springy = false; P.slam = null; f(); }
    }
    const all = k.petWorld().candles.map((c) => ({ c, at: [Math.floor(c.x / 16), Math.floor(c.y / 16)] })).filter((o) => inside(o.at));
    return { spots: seen.size, candles: all.length, missedCandles: all.filter((o) => !o.c.got && !o.c.gold).map((o) => o.at), missedGifts: gifts.filter((g) => L.g[g] === 3 && inside(at(g))).map((g) => [...at(g), L.gifts[g]]), boards: [...L.boards].map(at).filter(inside), slabs: [...L.slabs.keys()].map(at).filter(inside) };
  }, [id, c0, c1] as const);
}

for (const look of [1, 0]) {
  test.describe(look ? 'the first four levels, new look' : 'the first four levels, original look', () => {
    for (const lv of NEW) {
      test(`${lv.id}: a runner with real keys is on his way for at least 24 seconds, and never falls`, async ({ page }) => {
        test.setTimeout(90000);
        const errors = await boot(page, look);
        const r = await run(page, lv.id);
        expect(r.cleared, 'he reaches the flag').toBe(true);
        expect([r.falls, r.deaths], 'he never falls and never starts over').toEqual([0, 0]);
        expect(r.sec).toBeGreaterThanOrEqual(24); expect(r.sec).toBeLessThanOrEqual(40);
        /* a fall never costs a runner more than 12 seconds: from every hole back to the flag before it (or the start) */
        const flags = await page.evaluate((id) => { const w = window as unknown as Win, L = w.__k11.petWorld().L; void id; return [L.checkpoint, ...(L.fun ? L.fun.flags : [])].map((f) => f.tx).sort((a, b) => a - b); }, lv.id);
        const pits = await page.evaluate((id) => { const H = (window as unknown as Win).KinanLevels.get(id).heights; return H.map((h, c) => (h === null && H[c - 1] !== null ? c : -1)).filter((c) => c >= 0); }, lv.id);
        for (const c of pits) { const f = flags.filter((x) => x <= c).pop(); expect(r.passed['c' + c] - (f == null ? 0 : r.passed[f]), `the hole at ${c}, the flag at ${f}`).toBeLessThanOrEqual(12); }
        expect(errors).toEqual([]);
      });

      test(`${lv.id}: every candle, gift, door and box of the new part can be had`, async ({ page }) => {
        test.setTimeout(120000);
        const errors = await boot(page, look);
        const lint = await page.evaluate((id) => { const K = (window as unknown as Win).KinanLevels, d = K.get(id); return { lint: K.lint(d), cols: d.cols, secrets: d.secrets.length, problems: K.problems() }; }, lv.id);
        expect(lint).toEqual({ lint: [], cols: lv.cols, secrets: 3, problems: [] });
        const r = await explore(page, lv.id, lv.from, lv.to);
        expect(r.spots).toBeGreaterThan(150); expect(r.candles).toBeGreaterThan(25);
        expect({ candles: r.missedCandles, gifts: r.missedGifts, boards: r.boards, slabs: r.slabs }).toEqual({ candles: [], gifts: [], boards: [], slabs: [] });
        expect(errors).toEqual([]);
      });

      test(`${lv.id}: the new part is drawn from end to end without a slip`, async ({ page }) => {
        const errors = await boot(page, look);
        await page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); k.storyStop(); }, lv.id);
        if (look) await page.waitForFunction(() => !!(window as unknown as Win).__k11.lookNow());
        await page.evaluate(([a, b]) => { const k = (window as unknown as Win).__k11; k.freeze(true); for (let c = a - 10; c <= b + 10; c += 9) { k.place(c * 16, 150); k.petWorld().P.inv = 9e9; k.drawOnce(); } }, [lv.from, lv.to]);
        if (look) expect(await page.evaluate(() => !!(window as unknown as Win).__k11.lookNow()), 'the painting did not break').toBe(true);
        expect(errors).toEqual([]);
      });
    }
  });
}

test('1-1: the music mat plays the whole tune when he runs over it, and a second flag stands before it', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-1'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = L.fun!.notes!; k.place(208 * 16, 160); const heard: string[] = []; let last = -1, most = 0;
    const flag0 = k.levelInfo().checkpointHit;
    for (let i = 0; i < 60 * 6 && P.x < 241 * 16; i++) { k.step(1, { right: true }); N.lit.forEach((v, j) => { if (v === 26 && j !== last) { heard.push(N.tune[j]); last = j; } }); most = Math.max(most, N.seen.size); }
    k.step(1, { right: false });
    return { heard: heard.join(''), tune: N.tune, most, flag0, flag: k.levelInfo().checkpointHit };
  });
  expect(r.heard).toBe(r.tune); expect(r.tune).toBe('ggagCbggagDC'); expect(r.most).toBeGreaterThanOrEqual(11);
  expect([r.flag0, r.flag]).toEqual([false, true]);
  expect(errors).toEqual([]);
});

test('1-2: a foot on the lava rug says HOT! and hurts nobody; over it on the cushions alone wins the cheer', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, go = (hop: boolean): { hot: number; won: boolean; hp: number; x: number } => {
      k.playLevel('1-2'); k.storyStop(); k.clearFoes(); k.freeze(false); const { P, L } = k.petWorld(), Q = L.fun!.hot!, hp = P.hp; let hot = 0, won = false, up = 0; k.place(163 * 16, 160); k.step(20, { right: false, left: false, jump: false });
      const to = [170.5, 176.5, 182.5, 188.5, 194.5, 201, 207.5, 213]; let aim = 0;   /* the middle of every cushion, then the floor behind the rug */
      for (let i = 0; i < 60 * 20 && P.x < 212 * 16; i++) {
        const w = k.petWorld(), mid = P.x + P.w / 2, wall = w.solid(Math.floor((P.x + P.w + 3) / 16), Math.floor((P.y + P.h - 4) / 16)), edge = mid < 168 * 16 ? mid > 166 * 16 - 8 : !w.solid(Math.floor((P.x + P.w + 4) / 16), Math.floor((P.y + P.h + 4) / 16));
        if (P.onGround && up <= 0 && (hop ? edge : wall)) { up = 30; if (hop) while (aim < to.length - 1 && to[aim] * 16 < mid + 24) aim++; }
        const D = hop && !P.onGround ? Math.sign(Math.round((to[aim] * 16 - mid - P.vx * 7) / 6)) : 1;   /* in the air he steers for the middle of the next cushion */
        k.step(1, { right: D > 0, left: D < 0, jump: up > 0, tapJump: up === 30 }); if (up > 0) up--;
        if (Q.cool === 46) hot++; if (Q.won > 0) won = true;
      }
      k.step(40, { right: false, left: false, jump: false }); if (Q.won > 0) won = true; return { hot, won, hp: P.hp - hp, x: Math.round(P.x / 16) };
    };
    return { floor: go(false), cushions: go(true) };
  });
  expect(r.floor.hot).toBeGreaterThan(1); expect(r.floor).toMatchObject({ won: false, hp: 0 });
  expect(r.cushions).toMatchObject({ hot: 0, won: true, hp: 0 });
  expect(errors).toEqual([]);
});

test('1-2: down through the hatch in the landing into the cubbyhole, and its cushion throws him out again', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-2'); k.storyStop(); k.clearFoes(); k.freeze(false); const { P } = k.petWorld(), N = { right: false, left: false, jump: false, down: false };
    k.place(241 * 16, 80); k.step(8, N); const top = P.y; for (let i = 0; i < 60 && P.x < 244 * 16; i++) k.step(1, { ...N, right: true }); k.step(60, N); const inside = P.y;
    let n = 0; while (P.x < 249 * 16 + 11 && n++ < 200) k.step(1, { ...N, right: true }); let high = 1e9; for (let i = 0; i < 150; i++) { k.step(1, i < 6 ? N : { ...N, right: P.y < 60 }); high = Math.min(high, P.y); if (P.onGround && P.y < 100 && i > 20) break; }
    return { top, inside, high, end: P.y, ground: P.onGround, hp: P.hp };
  });
  expect(r.top).toBeLessThan(96); expect(r.inside).toBeGreaterThan(165); expect(r.high).toBeLessThan(80); expect(r.end).toBeLessThan(96); expect(r.ground).toBe(true);
  expect(errors).toEqual([]);
});
