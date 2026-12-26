import type { ConsoleMessage, Page } from '@playwright/test';

/* What the tests of the longer levels share (2026-12-25): a robot that runs a level from start to flag with real keys, and an explorer that tries every
   jump from every spot. The same two as in first-levels.spec.ts, with one thing more: the robot can stop at an edge and wait for a foothold that moves. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;

export type P0 = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; max: number; inv: number; dead: number; onGround: boolean; springy: boolean; slam: unknown };
export type Flag = { tx: number };
export type Lv = { w: number; g: Uint8Array; gifts: Record<string, string>; boards: Set<number>; slabs: Map<number, string>; checkpoint: Flag; goal: Flag; secretsFound: boolean[]; levelId: string; fun: { flags: Flag[]; toys: Toy[] } | null; tw: { t: number; movers: Mover[] } };
export type Mover = { x: number; y: number; w: number; off?: boolean; look: string; kind: string };
/* a toy of the level (index.html, TOY): each kind keeps its own numbers */
export type Toy = { kind: string; col: number; x: number; y: number; w: number; won: number; seen: Set<number>; [k: string]: unknown };
type Foe = { alive: boolean; x: number; y: number };
type Candle = { x: number; y: number; got: boolean; gold?: boolean };
export type Dev = {
  playLevel: (id: string) => unknown; storyStop: () => void; clearFoes: () => void; freeze: (on: boolean) => unknown; place: (x: number, y: number) => unknown; lookNow: () => unknown; drawOnce: () => void;
  step: (n: number, h?: Record<string, unknown>) => unknown; petWorld: () => { P: P0; L: Lv; foes: Foe[]; candles: Candle[]; deaths: number; solid: (x: number, y: number) => boolean };
  levelInfo: () => { cleared: boolean; checkpointHit: boolean };
};
export type Win = { __k11: Dev; KinanLevels: { ready: boolean; get: (id: string) => { cols: number; name: string; secrets: unknown[]; heights: (number | null)[] }; lint: (d: unknown) => string[]; problems: () => string[] } };

export async function boot(page: Page, look: number): Promise<string[]> {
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

/* the runner: → is held down the whole time, SPACE goes down before a gap, a wall or a foe and stays down while he rises, X kicks who is right in front of him. Real key events, the
   game's own steps one by one (so a slow test computer changes nothing). Times are game time, 60 steps a second */
export async function run(page: Page, id: string): Promise<{ sec: number; cleared: boolean; deaths: number; falls: number; passed: Record<string, number>; hurt: number }> {
  return page.evaluate((lvl) => {
    const k = (window as unknown as Win).__k11, key = (type: string, code: string): void => { window.dispatchEvent(new KeyboardEvent(type, { code: code, key: code, bubbles: true })); };
    k.playLevel(lvl); k.storyStop(); k.freeze(false);
    const { P, L } = k.petWorld(), T = 16, passed: Record<string, number> = {}, marks = [L.checkpoint, ...(L.fun ? L.fun.flags : [])].map((f) => f.tx);
    let n = 0, down = false, falls = 0, hurt = 0, hp = P.hp, wasDead = false, kicked = -99;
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
      if (n - kicked > 24 && w.foes.some((f) => f.alive && f.x > P.x - 4 && f.x - P.x < 26 && Math.abs(f.y - P.y) < 20)) { key('keydown', 'KeyX'); kicked = n; }   /* a kick, on the ground or flying, for who is right in front of him */
      k.step(1); n++; if (n === kicked + 2) key('keyup', 'KeyX');
      if (P.dead && !wasDead) falls++; wasDead = !!P.dead; if (P.hp < hp) hurt++; hp = P.hp;
      for (const m of marks) if (passed[m] == null && P.x > m * T) passed[m] = n / 60;
      for (let c = 0; c < L.w; c += 1) if (passed['c' + c] == null && P.x > c * T) passed['c' + c] = n / 60; else if (P.x <= c * T) break;
    }
    if (down) key('keyup', 'Space'); key('keyup', 'ArrowRight');
    return { sec: Math.round(n / 6) / 10, cleared: k.levelInfo().cleared, deaths: k.petWorld().deaths, falls, passed, hurt };
  }, id);
}

/* every jump from every spot he can stand on, beginning on the floor at column c0: what is left lying there between c0 and c1? stuck: the spots from which no
   way leads on past column c1 (a dead end: he got in there and cannot get out again) */
export async function explore(page: Page, id: string, c0: number, c1: number): Promise<{ spots: number; candles: number; missedCandles: number[][]; missedGifts: unknown[][]; boards: number[][]; slabs: number[][]; stuck: string[]; secrets: number }> {
  return page.evaluate(([lvl, from, to]) => {
    const k = (window as unknown as Win).__k11, a0 = from as number, a1 = to as number; k.playLevel(lvl as string); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), W = L.w, at = (g: number): number[] => [g % W, Math.floor(g / W)], inside = ([x]: number[]): boolean => x >= a0 && x <= a1;
    const seen = new Set<string>(), q: number[][] = [], into = new Map<string, Set<string>>(); let here = '', first = '';
    type H = Record<string, boolean>;
    const note = (): void => { const x = Math.floor((P.x + P.w / 2) / 16), y = Math.floor((P.y + P.h - 1) / 16), id2 = x > a1 ? 'on' : x < a0 ? 'back' : `${x},${y}`; if (here && here !== id2) { if (!into.has(id2)) into.set(id2, new Set()); into.get(id2)!.add(here); } if (inside([x]) && !seen.has(id2)) { seen.add(id2); q.push([P.x, P.y]); } };
    const S = (n: number, h: H): boolean => { for (let i = 0; i < n; i++) { P.inv = 9e9; P.hp = P.max; k.step(1, i ? { ...h, tapJump: false, tapFire: false } : h); if (P.dead || P.y > 222) return false; if (P.onGround) note(); } return true; };
    const N: H = { right: false, left: false, jump: false, down: false }, R: H = { ...N, right: true }, Lf: H = { ...N, left: true }, up = { jump: true, tapJump: true }, hold = { jump: true };
    k.place(a0 * 16 + 3, 160); S(20, N); first = [...seen][0];
    const boards = [...L.boards].map(at), slabs = [...L.slabs.keys()].map(at), springs: number[][] = []; L.g.forEach((t, g) => { if (t === 6) springs.push(at(g)); }); for (const m of L.tw.movers) if (m.look === 'brolly') springs.push([Math.floor(m.x / 16) + 1, Math.floor(m.y / 16)]);
    const near = (list: number[][], x: number, y: number, d: number): boolean => list.some(([a, b]) => Math.abs(a - x) <= d && Math.abs(b - y) <= 3), gifts = Object.keys(L.gifts).map(Number);
    while (q.length) {
      const [x, y] = q.shift() as number[], tx = Math.floor((x + 5) / 16), ty = Math.floor((y + P.h - 1) / 16), go: (() => boolean)[] = []; here = `${tx},${ty}`;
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
    /* backwards from the far end; who can go back to the part before stands at the beginning again */
    if (!into.has(first)) into.set(first, new Set()); into.get(first)!.add('back'); const good = new Set(['on']), todo = ['on']; while (todo.length) for (const v of into.get(todo.pop()!) || []) if (!good.has(v)) { good.add(v); todo.push(v); }
    const all = k.petWorld().candles.map((c) => ({ c, at: [Math.floor(c.x / 16), Math.floor(c.y / 16)] })).filter((o) => inside(o.at));
    return { spots: seen.size, candles: all.length, missedCandles: all.filter((o) => !o.c.got && !o.c.gold).map((o) => o.at), missedGifts: gifts.filter((g) => L.g[g] === 3 && inside(at(g))).map((g) => [...at(g), L.gifts[g]]), boards: [...L.boards].map(at).filter(inside), slabs: [...L.slabs.keys()].map(at).filter(inside), stuck: [...seen].filter((v) => !good.has(v)), secrets: L.secretsFound.filter(Boolean).length };
  }, [id, c0, c1] as const);
}

