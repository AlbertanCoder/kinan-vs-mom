import { test, expect, type Page } from '@playwright/test';

/* 2026-12-23: two boss fights that are not a stomp. xmas-8: a hockey shootout (kick his pucks back, LOW or HIGH, past what he guards).
   xmas-9: a runaway engine (jump, touch a cord, a load of snow cools it down) */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = Record<string, boolean>;
type Puck = { st: string; x: number; high?: boolean; past?: number; snow?: boolean };
type Cord = { x: number; st: string };
type XF = { goals: number; saves: number; row: number; nap: number; stance: string; next: string; trick: string | null; sw: number; pucks: Puck[]; hot: number; cooled: number; pulls: number; heaps: unknown[]; wag: { x: number } | null; cords: Cord[]; runs: number };
type Arena = { state: string; tries: number; gateL: number; gateR: number; floorY: number; xf: XF; boss: { state: string; t: number; phase: number; hp: number; x: number; w: number; face: number } };
type Hero = { x: number; y: number; h: number; vx: number; vy: number; hp: number; inv: number; face: number; dead: number; onGround: boolean; power: string | null };
type K = { tough: (k: string) => unknown; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, hold: Hold) => void; arenaBot: (n: number) => void; petWorld: () => { P: Hero; L: { arena: Arena } } };
type W = Window & { __k11: K; KinanLevels: { ready: boolean }; enter: (id: string, t: string) => Promise<Arena>; OFF: Hold };

const open = async (page: Page) => {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
  await page.evaluate(() => {
    const w = window as unknown as W; w.OFF = { left: false, right: false, jump: false, fire: false };
    w.enter = async (id, t) => {   /* walks into the ring of that level */
      const k = w.__k11; k.tough(t); k.playLevel(id); await new Promise((s) => setTimeout(s, 300)); k.storyStop();
      const A = k.petWorld().L.arena; k.teleport((A.gateL - 2) * 16);
      for (let i = 0; i < 300 && A.state === 'wait'; i++) k.step(1, { ...w.OFF, right: true });
      k.step(28, { ...w.OFF, right: true }); k.step(1, w.OFF); return A;
    };
  });
};

test('THE ALL-NIGHT GOALIE: a kick on the ice is LOW, a kick in the air is HIGH, what he guards is a save; five saves in a row and the net is empty', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-8', 'medium'), X = A.xf, hero = () => k.petWorld().P, out: Record<string, unknown> = {};
    /* one puck, one kick, low or high, with the goalie held in one stance */
    const shot = (stance: string, high: boolean) => {
      const g = X.goals, s = X.saves; let kind = '';
      for (let n = 0; n < 1500 && X.goals === g && X.saves === s; n++) {
        const P = hero(), p = X.pucks.find((q) => !q.snow && (q.st === 'in' || q.st === 'rest')), o = { ...w.OFF } as Hold; P.inv = 99;
        X.stance = X.next = stance; X.trick = null; X.sw = 0;
        const d = p ? p.x - P.x : 999;
        if (P.face < 0) o.right = true;
        if (high && P.onGround && d < 46) o.tapJump = true;
        if (high) o.jump = !P.onGround || !!o.tapJump;
        if ((high ? !P.onGround : P.onGround) && d < 38) o.tapFire = true;
        k.step(1, o); const f = X.pucks.find((q) => q.st === 'shot'); if (f) kind = f.high ? 'high' : 'low';
      }
      return [kind, X.goals - g, X.saves - s, A.boss.hp].join(' ');
    };
    out.lowIntoPads = shot('low', false); out.highIntoGlove = shot('high', true);
    out.low = shot('high', false); out.high = shot('low', true);
    /* the last round: he only looks on; nobody is hurt by it on this side of the ring, and the goalie does NOT take a break for it; five real shots tire him out */
    const hp = hero().hp; for (let n = 0; n < 2400 && A.boss.state !== 'nap'; n++) { const P = hero(); P.x = (A.gateL + 1) * 16 + 2; P.y = 90; P.vy = 0; k.step(1, w.OFF); }
    out.look = [A.boss.state === 'nap', hero().hp - hp].join(' '); for (let n = 0; n < 5; n++) shot('low', false); for (let n = 0; n < 400 && (A.boss.state as string) !== 'nap'; n++) { hero().inv = 99; k.step(1, w.OFF); }
    out.nap = A.boss.state;
    out.empty = shot('low', false).replace(/ \d$/, ''); out.won = [A.state, X.goals].join(' ');
    return out;
  });
  expect(r).toEqual({ lowIntoPads: 'low 0 1 3', highIntoGlove: 'high 0 1 3', low: 'low 1 0 2', high: 'high 1 0 1', look: 'false 0', nap: 'nap', empty: 'low 1 0', won: 'friend 3' });
  expect(errors).toEqual([]);
});

test('THE HOT ENGINE: a jump into the red ball drops snow; under it the engine cools, beside it is a heap to stand on; behind the buffers nothing gets him', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-9', 'medium'), hero = () => k.petWorld().P, out: Record<string, unknown> = {}, b = A.boss;
    const grab = (c: Cord) => { const P = hero(); P.x = c.x - 5; P.vx = 0; P.inv = 200; k.step(1, { ...w.OFF, tapJump: true, jump: true }); for (let n = 0; n < 60 && c.st === 'ready'; n++) k.step(1, { ...w.OFF, jump: true }); };
    /* beside the engine: a soft heap */
    b.state = 'pace'; b.t = 9999; b.x = (A.gateR - 7) * 16; const c = A.xf.cords[1]; grab(c); k.step(50, w.OFF);
    out.heap = [A.xf.pulls, A.xf.heaps.length, A.xf.hot, hero().onGround, A.floorY - (hero().y + hero().h) > 8, c.st].join(' ');
    /* one load for all three: wait for it; then right on the glowing boiler (the middle of the engine is the cab, and only his hat gets white) */
    const d = A.xf.cords[0]; for (let n = 0; n < 1500 && d.st !== 'ready'; n++) { b.x = (A.gateR - 7) * 16; b.t = 9999; hero().inv = 200; k.step(1, w.OFF); }
    b.x = d.x - (b.face > 0 ? 33 : b.w - 33); b.t = 9999; grab(d); for (let n = 0; n < 60 && !A.xf.cooled; n++) k.step(1, w.OFF);
    out.cool = [A.xf.cooled, A.xf.hot, b.hp, b.phase, b.state].join(' ');
    /* behind the buffers, engine and wagon going by, left and right */
    const hp = hero().hp; for (const x of [(A.gateL + 1) * 16 + 4, A.gateR * 16 - 14]) { const P = hero(); P.x = x; P.y = A.floorY - P.h; P.inv = 0; k.step(1300, w.OFF); }
    out.safe = [hp - hero().hp, A.xf.runs > 6, !!A.xf.wag].join(' ');
    /* lost in the middle: a ball is ready again (from round two on MEDIUM one at a time), and the points he had stay (one cool-down done: round two, with the wagon) */
    const t0 = A.tries; for (let n = 0; n < 2500 && A.tries === t0; n++) { const P = hero(); if (A.state === 'fight' && !P.dead) { P.inv = 0; P.hp = 1; P.y = 300; } k.step(1, { ...w.OFF, right: A.state === 'wait' && !P.dead }); }
    out.again = [A.tries - t0, A.boss.phase, A.boss.hp, A.xf.hot, !!A.xf.wag, A.xf.cords.filter((q) => q.st === 'ready').length].join(' ');
    return out;
  });
  expect(r).toEqual({ heap: '1 1 3 true true fill', cool: '1 2 2 2 hurt', safe: '0 true true', again: '1 2 2 2 true 1' });
  expect(errors).toEqual([]);
});

test('both fights can be won on easy, medium and hard', async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);
  for (const id of ['xmas-8', 'xmas-9']) for (const t of ['easy', 'medium', 'hard']) {
    const r = await page.evaluate(async ([i, d]) => { const w = window as unknown as W, A = await w.enter(i, d); for (let n = 0; n < 9000 && A.state !== 'friend'; n++) { if (A.state === 'wait') w.__k11.step(1, { ...w.OFF, right: true }); else w.__k11.arenaBot(1); } return A.state; }, [id, t]);
    expect(r, id + ' ' + t).toBe('friend');
  }
});
