import { expect, test, type Page } from '@playwright/test';

/* The toys of Christmas World 3 (index.html "TOYS OF CHRISTMAS WORLD 3"): one short test for each. The page's own `step` plays the
   frames; the helpers walk, jump and drop him the way a player does. No toy may throw an error or lock him in. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
test.setTimeout(120_000);
const LAB = `const k = window.__k11, w = () => k.petWorld(), P = () => w().P, all = (kind) => w().L.s2.w3.filter((o) => o.k === kind), cx = () => P().x + P().w / 2;
  const step = (n, h) => { for (let i = 0; i < n; i++) { P().hp = Math.max(P().hp, 3); k.step(1, Object.assign({ left: false, right: false, jump: false }, h, h && h.jump && P().onGround ? { tapJump: true } : null)); } };
  const until = (f, n, h) => { for (let i = 0; i < n; i++) { if (f()) return true; step(1, typeof h === 'function' ? h() : h); } return f(); };
  const at = (x) => { k.teleport(x); step(20); };
  const walk = (x) => until(() => Math.abs(cx() - x) < 4 && Math.abs(P().vx) < 0.6, 500, () => { const d = x - cx() - P().vx * 5; return Math.abs(d) < 3 ? {} : d > 0 ? { right: true } : { left: true }; });
  const drop = (x, y) => { const p = P(); p.x = x - p.w / 2; p.y = y; p.vx = 0; p.vy = 0.5; p.onGround = false; until(() => P().onGround, 200); };
  const hop = (n) => { step(n || 18, { jump: true }); until(() => P().onGround, 120); };`;
async function play(page: Page, id: string, code: string): Promise<unknown> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message)); await page.goto(URL);
  await page.waitForFunction(() => { const q = window as unknown as { __k11?: unknown; KinanLevels?: { ready: boolean } }; return !!q.__k11 && !!q.KinanLevels?.ready; });
  await page.evaluate(async (id) => { const k = (window as unknown as { __k11: { tough: (t: string) => void; playLevel: (id: string) => void; storyStop: () => void } }).__k11; k.tough('medium'); k.playLevel(id); await new Promise((s) => setTimeout(s, 250)); k.storyStop(); }, id);
  const out = await page.evaluate((src) => (0, eval)(src) as unknown, `(() => { ${LAB} ${code} })()`); expect(errors).toEqual([]); return out;
}

test('level 13, the strongman bell: a jump rings it, it starts the carousel, only a fall from high up opens the prize case', async ({ page }) => {
  expect(await play(page, 'xmas-13', `const [a, b, c] = all('strong'), H = all('horses')[0], G = all('glass')[0], r = {};
    at(a.x - 30); walk(a.x); hop(); step(60); r.first = a.rung; at(b.x - 30); r.still = H.w; walk(b.x); hop(); step(90); r.turns = H.w > 0.005;
    const x0 = H.m[0].x; step(60); r.moves = Math.abs(H.m[0].x - x0) > 10; at(c.x - 30); walk(c.x); hop(); step(90); r.floor = G.open || 0; drop(c.x, c.y - 9 * 16 - 20); step(90); r.high = G.open > 0; return r;`))
    .toEqual({ first: 1, still: 0, turns: true, moves: true, floor: 0, high: true });
});

test('level 14, the marshmallows: one flings him, one floats and carries him over, two stick together', async ({ page }) => {
  expect(await play(page, 'xmas-14', `const [a, b, c, d] = all('mallow'), r = {}; at(a.x - 60); drop(a.x + 18, a.y - 70); let top = 1e9; until(() => { top = Math.min(top, P().y); return false; }, 60); r.fling = a.y - top > 90;
    at(b.x - 40); r.sea = until(() => !!b.sea, 900, { right: true }); step(90); drop(b.x + 18, b.y - 60); const x0 = P().x; step(160); r.carried = P().x - x0 > 30 && P().rideM === b.m;
    at(c.x - 40); r.stuck = until(() => !!c.on && !!d.two, 900, { right: true }); return r;`)).toEqual({ fling: true, sea: true, carried: true, stuck: true });
});

test('level 15, the freeze pedal: a step freezes, another one thaws', async ({ page }) => {
  expect(await play(page, 'xmas-15', `const p = all('pedal'), f = all('fall')[0], r = {}; at(p[0].x - 40); r.before = !!p[0].s; walk(p[0].x + 8); r.on = !!p[0].s; walk(p[0].x - 40); walk(p[0].x + 8); r.off = !!p[0].s;
    at(p[1].x - 40); walk(p[1].x + 8); r.ice = !!p[1].s; const fish = all('fish'); at(p[2].x - 40); walk(p[2].x + 8); const y = fish.map((q) => q.h); step(80); r.held = fish.every((q, i) => Math.abs(q.h - y[i]) < 0.3); r.fall = !!f; return r;`))
    .toEqual({ before: false, on: true, off: false, ice: true, held: true, fall: true });
});

test('level 16, SHHH: bells fill the meter, a sock keeps one quiet, and noise gets the big one out of the way', async ({ page }) => {
  expect(await play(page, 'xmas-16', `const [soft, , loud] = all('hush'), bells = all('bell'), r = {}, hp = P().hp; const b = bells.find((q) => q.x > soft.x && q.len === 4); at(b.x - 40); walk(b.x); hop(20); r.noise = soft.n > 0.2; for (let i = 0; i < 5 && !soft.up; i++) hop(20); r.woke = soft.up > 0; step(200);
    const s = all('sock')[0]; at(s.x - 40); walk(s.x); hop(20); step(60); r.sock = bells.some((q) => q.off); const big = all('snore').find((q) => q.size > 1), l = bells.find((q) => q.x > loud.x); at(l.x - 40); walk(l.x); for (let i = 0; i < 9 && !loud.done; i++) hop(20); r.up = !!big.gone; step(120);
    r.through = until(() => cx() > big.home + 6 * 16, 400, { right: true }); return r;`)).toEqual({ noise: true, woke: true, sock: true, up: true, through: true });
});

test('level 17, the scarf: hold jump in the wind and it carries him up, let go and he comes down', async ({ page }) => {
  expect(await play(page, 'xmas-17', `const o = all('kite')[0], v = o.v[0], r = {}, x = (v.x + v.x1) / 2; at(o.x + 10); walk(x); const y = P().y; step(150, { jump: true }); r.up = y - P().y > 5 * 16; r.open = o.open > 0; step(1); r.shut = o.open === 0; r.down = until(() => P().onGround, 200) && Math.abs(P().y - y) < 20;
    const g = all('kite')[1]; at(g.x + 4); step(26, { right: true }); r.over = until(() => P().x > g.x1 - 40 && P().onGround, 420, () => ({ right: true, jump: cx() < g.x1 - 70 && cx() > g.x + 44 })); return r;`)).toEqual({ up: true, open: true, shut: true, down: true, over: true });
});

test('level 18, the stray spells: the mirror sends one up, the balloon duck lifts him over the wall, a spell makes him a duck', async ({ page }) => {
  expect(await play(page, 'xmas-18', `const [a, m] = all('mirror'), W = all('wand'), r = {}; at(a.x - 60); r.sock = until(() => !!all('cube')[0].open, 900); at(W[0].x - 50); r.quack = until(() => W[0].quack > 0, 400); at(W[0].x + 60); step(130);
    const D = all('cube').find((q) => q.must); at(m.x - 40); until(() => m.at === D, 900, { right: true }); r.duck = until(() => !!D.open, 900); until(() => D.by >= D.fy - 1, 300); drop(D.bx, D.by - 60); step(20); r.on = P().rideM === D.m; until(() => D.bx > D.x + D.dx - 2, 400); r.up = D.fy - D.by > 90 && P().rideM === D.m; return r;`))
    .toEqual({ sock: true, quack: true, duck: true, on: true, up: true });
});
