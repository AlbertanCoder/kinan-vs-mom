import { expect, test, type Page } from '@playwright/test';

/* The two fights nobody wins by stomping (index.html "THREE ELVES, FIVE BOXES" and "PLEASE BE QUIET"): land on the lid while an elf looks
   out of a box; turn off four noisy things so the Humbug can sleep. Nobody is ever hurt. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Box = { k: number; x: number; tied: number; jack: boolean; inn: boolean; peek: { who: string; t: number; eyes: number; len: number } | null };
type Thing = { k: string; x: number; on: boolean };
type Xf = { boxes: Box[]; things: Thing[]; found: number; need: number; jacks: number; empties: number; elves: { st: string }[]; coat: string; hushed: number; woken: number; nap: number };
type Arena = { state: string; gateL: number; gateR: number; floorY: number; tries: number; shots: unknown[]; boss: { hp: number; phase: number; state: string; t: number; x: number; w: number; cur: string }; xf: Xf };
type Kinan = Record<string, number | boolean>;
type Dev = { playLevel: (id: string) => void; storyStop: () => void; tough: (t: string) => void; teleport: (x: number) => void; step: (n: number, h?: object) => void; arenaBot: (n: number) => void; arenaInfo: () => { state: string; tries: number; gateL: number }; petWorld: () => { P: Kinan; L: { arena: Arena } } };
type W = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
test.setTimeout(120_000);
function watch(page: Page) { const e: string[] = []; page.on('pageerror', (x) => e.push(x.message)); return e; }
async function enter(page: Page, id: string, tough = 'medium') {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels?.ready);
  await page.evaluate(async ([id, tough]) => {
    const k = (window as unknown as W).__k11; k.tough(tough); k.playLevel(id); await new Promise((s) => setTimeout(s, 200)); k.storyStop();
    const A = k.petWorld().L.arena; k.teleport((A.gateL + 2) * 16); for (let i = 0; i < 90 && A.state !== 'fight'; i++) k.step(1, { right: true }); k.step(1, { right: false });
  }, [id, tough]);
}
/* helpers that live in the page: hold Kinan safe, let him fall on a spot */
const IN = `(() => { const k = window.__k11, w = () => k.petWorld(), A = () => w().L.arena; return {
  wait: (f, n) => { for (let i = 0; i < (n || 4000); i++) { if (f(A(), A().xf, A().boss)) return true; const P = w().P; P.inv = 60; P.x = (A().gateL + 1) * 16 + 2; k.step(1, {}); } return false; },
  drop: (x) => { const P = w().P; P.x = x - P.w / 2; P.y = A().floorY - 84; P.vx = 0; P.vy = 0.5; P.onGround = false; const h = P.hp; for (let i = 0; i < 26 && !(P.vy < 0); i++) { P.inv = 60; k.step(1, {}); } return { vy: P.vy, hurt: P.hp < h }; } }; })()`;

test('the elves: land on the lid while one looks out; he stays caught after a lost heart, and all is new after the last one', async ({ page }) => {
  const errors = watch(page); await enter(page, 'xmas-14');
  const r = await page.evaluate(async (IN) => {
    const q = eval(IN) as { wait: (f: (A: Arena, X: Xf, b: Arena['boss']) => boolean, n?: number) => boolean; drop: (x: number) => { vy: number; hurt: boolean } }, k = (window as unknown as W).__k11, A = () => k.petWorld().L.arena, X = () => A().xf, out: Record<string, unknown> = {};
    out.apart = q.wait((_A, _X, b) => b.state === 'hide'); out.inBoxes = X().boxes.filter((B) => B.inn).length;
    const empty = X().boxes.find((B) => !B.inn)!; const e = q.drop(empty.x); out.empty = e.vy < -3 && !e.hurt && X().found === 0;
    q.wait((_A, Y) => Y.boxes.some((B) => !!B.peek && B.peek.t > 20 && B.peek.len - B.peek.t > 40)); q.drop(X().boxes.find((B) => B.peek)!.x); out.caught = X().found; out.ribbon = X().boxes.filter((B) => B.tied >= 0).length;
    const P = k.petWorld().P; P.inv = 0; P.hp = (P.hp as number) - 1; k.step(30, {}); out.stays = X().found;
    P.inv = 0; P.hp = 1; let n = 0; for (; n < 4000 && A().state === 'fight'; n++) { if (!P.dead) { P.inv = 0; const S = A().shots as { x: number; y: number }[]; if (S.length) { P.x = S[0].x; P.y = S[0].y; } } k.step(1, {}); }
    out.back = A().state; out.fresh = X().found === 0 && X().coat === 'on' && X().boxes.every((B) => B.tied < 0) && X().elves.every((E) => E.st === 'coat') && A().boss.hp === 3; return out;
  }, IN);
  expect(r).toEqual({ apart: true, inBoxes: 3, empty: true, caught: 1, ribbon: 1, stays: 1, back: 'wait', fresh: true }); expect(errors).toEqual([]);
});

test('the elves, round 2 and 3: a Santa on a spring sends him up and hurts nobody; the smallest elf gives up and points', async ({ page }) => {
  const errors = watch(page); await enter(page, 'xmas-14');
  const r = await page.evaluate((IN) => {
    const q = eval(IN) as { wait: (f: (A: Arena, X: Xf & { point: number }, b: Arena['boss']) => boolean, n?: number) => boolean; drop: (x: number) => { vy: number; hurt: boolean } }, k = (window as unknown as W).__k11, A = () => k.petWorld().L.arena, X = () => A().xf as Xf & { point: number }, out: Record<string, unknown> = {};
    const round = () => { for (let i = 0; i < 12 && A().boss.state !== 'rattle' && A().state === 'fight'; i++) { q.wait((_A, Y, b) => b.state === 'hide' && Y.boxes.some((B) => !!B.peek && B.peek.who !== 'jack' && B.peek.t > 20 && B.peek.len - B.peek.t > 40)); q.drop(X().boxes.find((B) => B.peek && B.peek.who !== 'jack')!.x); } };
    round(); out.one = q.wait((_A, _X, b) => b.phase === 2 && b.state === 'hide'); q.wait((_A, Y) => Y.boxes.some((B) => !!B.peek && B.peek.who === 'jack' && B.peek.t > 50)); const j = q.drop(X().boxes.find((B) => B.peek && B.peek.who === 'jack')!.x); out.spring = j.vy < -8 && !j.hurt && X().jacks === 1 && X().found === 0;
    round(); out.two = q.wait((_A, _X, b) => b.phase === 3 && b.state === 'hide'); out.quit = X().elves.filter((E) => E.st === 'out').length; out.points = q.wait((_A, Y) => Y.point >= 0 && !!Y.boxes[Y.point].peek && Y.boxes[Y.point].peek!.who !== 'jack');
    round(); out.won = q.wait((B) => B.state === 'friend', 400); return out;
  }, IN);
  expect(r).toEqual({ one: true, spring: true, two: true, quit: 1, points: true, won: true }); expect(errors).toEqual([]);
});

test('the Humbug: all four quiet and he nods off; his stomp wakes only what is near him; a new try starts loud', async ({ page }) => {
  const errors = watch(page); await enter(page, 'xmas-16');
  const r = await page.evaluate((IN) => {
    const q = eval(IN) as { wait: (f: (A: Arena, X: Xf, b: Arena['boss']) => boolean, n?: number) => boolean; drop: (x: number) => { vy: number; hurt: boolean } }, k = (window as unknown as W).__k11, A = () => k.petWorld().L.arena, X = () => A().xf, on = () => X().things.filter((T) => T.on).map((T) => T.k), out: Record<string, unknown> = {};
    out.loud = on().length; q.drop(X().things[0].x); q.drop(X().things[1].x); out.two = on().join();
    for (const T of X().things) T.on = T.k === 'bells' ? true : false;   /* only the bells still ring; he stands at the other end and stomps */
    A().boss.x = X().things[3].x - 30; A().boss.state = 'windup'; A().boss.cur = 'wave'; A().boss.t = 3; k.step(60, {}); out.near = on().includes('fish') && !on().includes('radio');
    for (const T of X().things) T.on = T.k === 'radio'; q.drop(X().things[1].x); out.yawn = A().boss.state; out.hit = q.wait((_A, _X, b) => b.phase === 2 && b.hp === 2, 300); out.nap = X().nap;
    q.wait((_A, _X, b) => b.state === 'pace' && b.phase === 2); out.again = on().length;
    const x0 = X().things[2].x; k.step(80, {}); out.walks = Math.abs(X().things[2].x - x0) > 20;
    const P = k.petWorld().P; for (let i = 0; i < 2400 && A().state === 'fight'; i++) { if (!P.dead) { P.inv = 0; P.hp = 1; const S = A().shots as { x: number; y: number }[]; if (S.length) { P.x = S[0].x; P.y = S[0].y; } } k.step(1, {}); }
    out.back = A().state; out.fresh = on().length === 4 && A().boss.hp === 3; return out;
  }, IN);
  expect(r).toEqual({ loud: 4, two: 'drum,fish', near: true, yawn: 'yawn', hit: true, nap: 1, again: 4, walks: true, back: 'wait', fresh: true }); expect(errors).toEqual([]);
});

test('a kick turns a noisy thing off, with the X key and with the KICK button on a touch screen', async ({ page, isMobile, hasTouch }) => {
  await enter(page, 'xmas-16'); const touch = !!(isMobile || hasTouch);
  await page.evaluate(() => { const k = (window as unknown as W).__k11, { P, L } = k.petWorld(), T = L.arena.xf.things[1]; P.x = T.x - 34; P.face = 1; P.inv = 9999; });
  if (touch) await page.locator('#powBtn').tap(); else await page.keyboard.press('x');
  await expect.poll(() => page.evaluate(() => (window as unknown as W).__k11.petWorld().L.arena.xf.things[1].on), { timeout: 8000 }).toBe(false);
});

for (const id of ['xmas-14', 'xmas-16']) test(`${id}: the robot wins this fight on easy, medium and hard`, async ({ page }) => {
  const errors = watch(page); const r: string[] = [];
  for (const t of ['easy', 'medium', 'hard']) { await enter(page, id, t); r.push(await page.evaluate(() => { const k = (window as unknown as W).__k11; for (let f = 0; f < 18000; f += 10) { k.arenaBot(10); if (k.arenaInfo().state === 'friend') return 'won'; } return k.arenaInfo().state; })); }
  expect(r).toEqual(['won', 'won', 'won']); expect(errors).toEqual([]);
});
