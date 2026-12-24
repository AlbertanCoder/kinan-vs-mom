import { test, expect, type Page } from '@playwright/test';

/* 2026-12-23: three Christmas bosses that used to be "dodge, then stomp" (block FIGHTS 2 in index.html).
   xmas-2, the magpies: put the gold ball on the seesaw, wait for the flock, jump on the other end.
   xmas-5, the Grumpy Snowman: the wind took his nose, his scarf and his hat; catch each with a jump, bring it to him.
   xmas-21, the Night Shift Foreman: three stamps on his form. Grab the right tool (jump), fix what is broken, in the order one thing breaks the next. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = Record<string, boolean>;
type Tool = { k: string; x: number };
type XF = { phase: number; have: string | null; ok: Record<string, boolean>; tools: Tool[]; stamps: number; fixed: number; wrong: number; again: number; rt: number;
  ball: { st: string; x: number; y: number }; mid: number; want: number; flew: number; birds: { st: string }[];
  items: { k: string; u: number; gone: boolean }[]; silly: { k: string } | null; blown: boolean; gust: number; push: number };
type Arena = { state: string; tries: number; shots: unknown[]; marks: unknown[]; gateL: number; gateR: number; floorY: number; calm: number; xf: XF; log: { ev: string; k?: string; why?: string; again?: boolean; hp?: number }[]; boss: { state: string; t: number; phase: number; hp: number; x: number; y: number; w: number } };
type Hero = { x: number; y: number; h: number; vx: number; vy: number; hp: number; inv: number; dead: number; onGround: boolean };
type K = { tough: (k: string) => unknown; playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, hold: Hold) => void; arenaBot: (n: number) => void; petWorld: () => { P: Hero; L: { arena: Arena } } };
type W = Window & { __k11: K; KinanLevels: { ready: boolean }; enter: (id: string, t: string) => Promise<Arena>; walk: (x: number) => void; grab: (k: string) => void; job: (k: string, n?: number) => void; OFF: Hold };

const open = async (page: Page) => {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
  await page.evaluate(() => {
    const w = window as unknown as W; w.OFF = { left: false, right: false, jump: false, fire: false };
    w.enter = async (id, t) => {   /* walks into the ring of that level */
      const k = w.__k11; k.tough(t); k.playLevel(id); await new Promise((s) => setTimeout(s, 300)); k.storyStop();
      const A = k.petWorld().L.arena; k.teleport((A.gateL - 2) * 16);
      for (let i = 0; i < 300 && A.state === 'wait'; i++) k.step(1, { ...w.OFF, right: true });
      k.step(1, w.OFF); return A;
    };
    w.walk = (x) => { const P = () => w.__k11.petWorld().P; for (let i = 0; i < 600; i++) { P().hp = 3; const d = x - (P().x + 5); if (Math.abs(d) < 4) break; w.__k11.step(1, { ...w.OFF, left: d < 0, right: d > 0 }); } w.__k11.step(8, w.OFF); };
    w.grab = (kind) => { const A = w.__k11.petWorld().L.arena, t = A.xf.tools.find((q) => q.k === kind)!; for (let n = 0; n < 4 && A.xf.have !== kind; n++) { w.walk(t.x); w.__k11.step(1, { ...w.OFF, jump: true, tapJump: true }); w.__k11.step(26, { ...w.OFF, jump: true }); w.__k11.step(30, w.OFF); } };
    w.job = (kind, n) => { const A = w.__k11.petWorld().L.arena, at = { sign: 168, pipe: 252, load: 316 }[kind]!; w.walk((A.gateL + 1) * 16 + at); for (let i = 0; i < (n || 60); i++) { w.__k11.petWorld().P.hp = 3; w.__k11.step(1, w.OFF); } };
  });
};

test('THE NIGHT SHIFT FOREMAN: a jump takes the tool, the right one fixes the sign, the wrong one does not, and nobody is stomped', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-21', 'medium'), out: Record<string, unknown> = {}, P = () => k.petWorld().P;
    k.step(60, w.OFF); out.loose = !A.xf.ok.sign;
    /* landing on his hard hat is only a hop */
    const hp0 = A.boss.hp, h0 = P().hp; P().x = A.boss.x; P().y = A.boss.y - 40; P().vy = 0; P().inv = 0; k.step(20, w.OFF); out.hat = A.boss.hp === hp0 && P().hp === h0;
    w.grab('wrench'); out.have = A.xf.have; w.job('sign', 40); out.wrong = [A.xf.ok.sign, A.xf.wrong > 0, A.xf.have];
    w.grab('hammer'); w.job('sign', 60); out.stamp = [A.boss.phase, A.boss.hp, A.xf.stamps]; return out;
  });
  expect(r).toEqual({ loose: true, hat: true, have: 'wrench', wrong: [false, true, 'wrench'], stamp: [2, 2, 1] });
  expect(errors).toEqual([]);
});

test('the foreman, round two and three: what is fixed too early breaks again, the order that works is toilet, pipe, sign', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-21', 'medium'), out: Record<string, unknown> = {}, fresh = () => { for (let i = 0; i < 400 && (A.boss.state === 'hurt' || A.xf.ok.sign); i++) { k.petWorld().P.hp = 3; k.step(1, w.OFF); } };
    k.step(60, w.OFF); w.grab('hammer'); w.job('sign'); fresh(); out.two = [A.boss.phase, { ...A.xf.ok }];
    w.grab('hammer'); w.job('sign', 45); const fixed = A.xf.ok.sign || A.xf.again > 0; for (let i = 0; i < 90; i++) { k.petWorld().P.hp = 3; k.step(1, w.OFF); } out.wet = [fixed, A.xf.ok.sign, A.xf.again];
    w.grab('wrench'); w.job('pipe'); w.grab('hammer'); w.job('sign'); fresh(); out.three = [A.boss.phase, { ...A.xf.ok }];
    w.grab('wrench'); w.job('pipe', 45); for (let i = 0; i < 160; i++) { k.petWorld().P.hp = 3; k.step(1, w.OFF); } out.bonk = [A.xf.ok.pipe, A.xf.again];
    w.grab('rope'); w.job('load', 30); w.grab('wrench'); w.job('pipe'); w.grab('hammer'); w.job('sign', 90);
    out.end = A.state; out.hits = A.log.filter((q) => q.ev === 'hit').length; return out;
  });
  expect(r).toEqual({ two: [2, { sign: false, pipe: false, load: true }], wet: [true, false, 1], three: [3, { sign: false, pipe: false, load: false }], bonk: [false, 2], end: 'friend', hits: 3 });
});

test('the foreman: a stamp stays a stamp after a lost try on EASY and MEDIUM', async ({ page }) => {
  await open(page);
  for (const [t, phase] of [['easy', 2], ['medium', 2], ['hard', 1]] as const) {
    const r = await page.evaluate(async (d) => {
      const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-21', d); k.step(60, w.OFF); w.grab('hammer'); w.job('sign'); for (let i = 0; i < 400 && A.calm > 0; i++) k.step(1, w.OFF);
      const P = k.petWorld().P; P.hp = 1; P.inv = 0; for (let i = 0; i < 3000 && !k.petWorld().P.dead; i++) { k.petWorld().P.hp = 1; k.step(1, w.OFF); }
      for (let i = 0; i < 400 && (k.petWorld().P.dead || A.state !== 'fight'); i++) k.step(1, { ...w.OFF, right: !k.petWorld().P.dead }); return [A.state, A.tries, A.boss.phase];
    }, t);
    expect(r, t).toEqual(['fight', 2, phase]);
  }
});

test('THE MAGPIE FLOCK: the gold ball on the seesaw, everybody piles on, a jump on the other end, up they go; too early is only a hop', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-2', 'medium'), X = A.xf, out: Record<string, unknown> = {}, sitting = () => X.birds.filter((q) => q.st === 'sit').length;
    const hop = () => { w.walk(X.mid - X.want * 56); w.__k11.step(1, { ...w.OFF, jump: true, tapJump: true }); w.__k11.step(6, { ...w.OFF, jump: true }); w.__k11.step(64, w.OFF); };
    hop(); out.early = [A.boss.phase, X.flew, k.petWorld().P.hp];
    w.walk(X.ball.x); out.have = X.ball.st; w.walk(X.mid + X.want * 56); out.plate = X.ball.st;
    k.step(70, w.OFF); out.sit = sitting(); hop(); out.up = [A.boss.phase, A.boss.hp, X.flew];
    for (let i = 0; i < 300 && X.ball.st !== 'lie'; i++) k.step(1, w.OFF);   /* round two: up on the lamp */
    out.lamp = X.ball.y > 40; w.walk(X.ball.x); out.under = X.ball.st; w.__k11.step(1, { ...w.OFF, jump: true, tapJump: true }); w.__k11.step(30, { ...w.OFF, jump: true }); w.__k11.step(30, w.OFF); out.took = X.ball.st;
    w.walk(X.mid + X.want * 56); k.step(80, w.OFF); hop(); out.three = [A.boss.phase, X.flew]; return out;
  });
  expect(r).toEqual({ early: [1, 0, 3], have: 'carry', plate: 'plate', sit: 4, up: [2, 2, 1], lamp: true, under: 'lie', took: 'carry', three: [3, 2] });
  expect(errors).toEqual([]);
});

test('THE GRUMPY SNOWMAN: a jump catches what the wind took; he stands still and holds it up; the wrong thing is only a sneeze, the right one stays on, the hat goes on top', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const r = await page.evaluate(async () => {
    const w = window as unknown as W, k = w.__k11, A = await w.enter('xmas-5', 'medium'), X = A.xf, b = A.boss, out: Record<string, unknown> = {}, P = k.petWorld().P;
    const quiet = () => { A.shots = []; A.marks = []; if (b.state === 'pace') b.t = 500; }, bc = () => A.boss.x + 15;
    const until = (f: () => boolean) => { for (let i = 0; i < 900 && !f(); i++) { quiet(); k.step(1, w.OFF); } };
    const grab2 = (id: string) => { for (let i = 0; i < 1500 && X.have !== id; i++) { quiet(); const q = X.items.find((s) => s.k === id && !s.gone && s.u > 190 && s.u < 330), x = q ? (A.gateL + 1) * 16 + 400 - q.u - 12 : 0, e = x - P.x - 5; k.step(1, { ...w.OFF, left: !!q && e < -4, right: !!q && e > 4, jump: !P.onGround || (!!q && Math.abs(e) < 12), tapJump: P.onGround && !!q && Math.abs(e) < 12 }); } k.step(50, w.OFF); return X.have; };
    const show = (free: () => boolean) => { quiet(); w.walk(bc() - 20); const h = [X.have]; for (let i = 0; i < 60 && !free(); i++) { quiet(); k.step(1, w.OFF); } return h[0]; };   /* running past gives him nothing: he has to stop in front of him */
    until(() => X.blown && b.state === 'pace' && X.phase === 1);
    out.wrong = grab2('banana'); out.past = show(() => !!X.silly); out.silly = X.silly && X.silly.k; quiet(); out.free = [b.phase, P.hp]; until(() => !X.silly);
    out.nose = grab2('carrot'); show(() => b.phase === 2); out.one = [b.phase, b.hp];
    until(() => X.phase === 2 && b.state === 'pace'); out.scarf = grab2('scarf'); show(() => b.phase === 3); out.two = [b.phase, b.hp];
    until(() => X.phase === 3 && b.state === 'pace'); out.hat = grab2('hat'); quiet(); w.walk(bc() - 20); k.step(5, w.OFF); out.low = [b.phase, b.hp, X.have];
    k.step(1, { ...w.OFF, jump: true, tapJump: true }); k.step(20, { ...w.OFF, jump: true }); out.top = [b.hp, A.state]; return out;
  });
  expect(r).toEqual({ wrong: 'banana', past: 'banana', silly: 'banana', free: [1, 3], nose: 'carrot', one: [2, 2], scarf: 'scarf', two: [3, 1], hat: 'hat', low: [3, 1, 'hat'], top: [0, 'friend'] });
  expect(errors).toEqual([]);
});

test('the magpies and the snowman: a round he has done stays done after a lost try on EASY and MEDIUM', async ({ page }) => {
  await open(page);
  for (const id of ['xmas-2', 'xmas-5']) for (const [t, phase] of [['medium', 2], ['hard', 1]] as const) {
    const r = await page.evaluate(async ([l, d]) => {
      const w = window as unknown as W, k = w.__k11, A = await w.enter(l, d); for (let i = 0; i < 4000 && A.boss.phase < 2; i++) { k.petWorld().P.hp = 3; k.arenaBot(1); }
      for (let i = 0; i < 9000 && !k.petWorld().P.dead; i++) { const P = k.petWorld().P; P.hp = 1; k.step(1, w.OFF); }
      for (let i = 0; i < 400 && (k.petWorld().P.dead || A.state !== 'fight'); i++) k.step(1, { ...w.OFF, right: !k.petWorld().P.dead }); return [A.state, A.tries, A.boss.phase];
    }, [id, t]);
    expect(r, id + ' ' + t).toEqual(['fight', 2, phase]);
  }
});

test('the fights can be won on easy, medium and hard', async ({ page }) => {
  test.setTimeout(180_000);
  await open(page);
  for (const id of ['xmas-2', 'xmas-5', 'xmas-21']) for (const t of ['easy', 'medium', 'hard']) {
    const r = await page.evaluate(async ([i, d]) => { const w = window as unknown as W, A = await w.enter(i, d); for (let n = 0; n < 9000 && A.state !== 'friend'; n++) { if (A.state === 'wait') w.__k11.step(1, { ...w.OFF, right: true }); else w.__k11.arenaBot(1); } return A.state; }, [id, t]);
    expect(r, id + ' ' + t).toBe('friend');
  }
});
