import { expect, test, type Page } from '@playwright/test';

/* How Family Kart and Family Brawl move (2026-12-25): hills, tyres, knocks, the wind shadow, the quick start; being hurled, pulling up on an edge,
   dropping fast. Everything is measured inside the page, one step of the game at a time, so a slow computer gives the same answer. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = JSON.stringify({ unlocked: 12, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, kartGas: false });   /* kartGas false: Auto GAS is off (on a tablet it is on from the start), so "nobody on the gas" is just that */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(150_000);
test.beforeEach(async ({ page }) => {
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => localStorage.setItem('kinan-remaster-v1', s), SAVE); await page.goto(BASE);
  await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
});
test.afterEach(() => { expect(errors).toEqual([]); });
/* a race with the lights out of the way and nobody driving by themselves */
const race = (page: Page, track: number, who: string[]) => page.evaluate(([t, w]) => { const k = (window as Any).__k11; k.kart.start({ track: t, players: (w as string[]).map((x) => ({ who: x, cpu: false })) }); k.step(240, {}); (w as string[]).forEach((_, i) => k.kart.tweak(i, { cpu: false, assist: false })); }, [track, who] as const);

test('kart: every track has hills, the start is flat, and a race still finishes on all of them', async ({ page }) => {
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (let t = 0; t < 6; t++) { k.kart.start({ track: t, players: ['kinan', 'dad', 'mom'].map((who, i) => ({ who, cpu: i > 0 })) }); const len = k.kart.state().len, h = Array.from({ length: 80 }, (_, i) => k.kart.hill(i / 80 * len)); k.kart.autopilot(true); let n = 0; while (n < 12000 && !k.kart.state().karts[0].done) { k.step(30, {}); n += 30; } const s = k.kart.state();
      out.push({ t, top: Math.max(...h.map((q: Any) => q.h)), steep: Math.max(...h.map((q: Any) => Math.abs(q.up))), start: k.kart.hill(0).h, done: s && s.karts[0].done, time: s && s.karts[0].finishT }); k.kart.autopilot(false); } return out; });
  for (const q of r) { expect(q.top, `track ${q.t}: a hill to see`).toBeGreaterThan(14); expect(q.steep, `track ${q.t}: never a cliff`).toBeLessThan(0.55); expect(q.start, 'the start is flat').toBe(0); expect(q.done, `track ${q.t}: the race ends`).toBe(true); }
});

test('kart: slower up a hill, faster down, and it rolls with nobody on the gas', async ({ page }) => {
  await race(page, 3, ['kinan']);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, len = k.kart.state().len; let up = 0, down = 0; for (let s = 0; s < len; s += 5) { if (k.kart.hill(s).up > k.kart.hill(up).up) up = s; if (k.kart.hill(s).up < k.kart.hill(down).up) down = s; }
    const go = (s: number, gas: boolean) => { k.kart.put(0, s - 40, 0, { v: gas ? 3 : 0 }); let v = 0; for (let i = 0; i < 24; i++) { w.__kartGas = gas; k.step(1, {}); v = k.kart.state().karts[0].v; } return v; };
    return { up: go(up, true), down: go(down, true), roll: go(down + 40, false), flat: go(20, false) }; });
  expect(r.down).toBeGreaterThan(r.up + 0.05); expect(r.roll, 'it rolls down by itself').toBeGreaterThan(0.3); expect(r.flat, 'on flat ground it stays').toBe(0);
});

test('kart: a heavy ride shoves a light one, scraping a wall costs less than hitting it', async ({ page }) => {
  await race(page, 0, ['kinan', 'dad']);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, gas = (n: number) => { w.__kartGas = true; k.step(n, {}); w.__kartGas = false; }, at = (i: number) => k.kart.state().karts[i];
    k.kart.put(0, 700, 0, {}); k.kart.put(1, 660, 0, { v: 3 }); k.step(16, {}); const light = at(0).v, hit = at(0).prog; k.step(14, {}); const moved = at(0).prog - hit;
    k.step(20, {}); k.kart.put(1, 100, 0, {}); k.kart.put(0, 640, 119, { v: 3 }); const a0 = at(0).a; k.kart.tweak(0, { a: a0 + 0.12 }); gas(3); const scrape = at(0).v; k.kart.put(0, 300, 0, {}); k.step(20, {}); k.kart.put(0, 640, 119, { v: 3 }); k.kart.tweak(0, { a: a0 + 1.2 }); gas(3); return { light, moved, scrape, slam: at(0).v }; });
  expect(r.scrape).toBeGreaterThan(r.slam + 0.4); expect(Math.abs(r.moved), 'the parked go-kart is pushed on').toBeGreaterThan(0.5);
});

test('kart: close behind somebody is a pull and then a slingshot; GAS on the last light is a quick start, too early is nothing', async ({ page }) => {
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, gas = (n: number) => { w.__kartGas = true; k.step(n, {}); w.__kartGas = false; }, me = () => k.kart.state().karts[0], start = (wait: number) => { k.kart.start({ track: 0, players: [{ who: 'kinan', cpu: false }] }); k.step(wait, {}); let best = 0; for (let i = 0; i < 300 - wait; i++) { gas(1); best = Math.max(best, me().boost); } return best; };
    const good = start(195), early = start(40);
    k.kart.start({ track: 0, players: ['kinan', 'dad'].map((who) => ({ who, cpu: false })) }); k.step(240, {}); k.kart.tweak(1, { cpu: false }); let sling = 0;
    for (let i = 0; i < 130 && !sling; i++) { k.kart.put(1, 140 + i * 0.2, 0, { v: 3 }); const tow = i; k.kart.tweak(0, {}); k.kart.put(0, 70 + i * 0.2, 0, { v: 3, tow }); gas(1); if (me().boost > 20) sling = i; } return { good, early, sling }; });
  expect(r.good).toBeGreaterThan(40); expect(r.early).toBe(0); expect(r.sling).toBeGreaterThan(90);
});

test('brawl: hurled hard into the floor bounces, the hurt fighter can bend the flight', async ({ page }) => {
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; k.smash.start({ arena: 0, stocks: 3, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); k.smash.set({ itemsOn: false }); for (let i = 0; i < 600 && k.smash.state().state !== 'fight'; i++) k.step(1, {}); k.smash.cpu(1, false); const f = (i: number) => k.smash.state().fighters[i];
    const y0 = f(1).y; k.smash.tweak(1, { y: y0 - 60, vx: 0, vy: 6, stun: 50, onGround: false }); let floor = false, up = 0, low = 0; for (let i = 0; i < 40; i++) { k.step(1, {}); const q = f(1); if (floor) up = Math.max(up, low - q.y); else if (q.vy < 0) { floor = true; low = q.y; } }
    const fly = (o: Any) => { k.smash.tweak(1, { y: y0 - 70, vx: 0, vy: -3, stun: 40, onGround: false }); const x = f(1).x; k.smash.setInput(1, o); k.step(18, {}); const d = f(1).x - x; k.smash.setInput(1, { left: false, right: false }); k.step(120, {}); return d; };
    return { floor, up, left: fly({ left: true, right: false }), right: fly({ left: false, right: true }) }; });
  expect(r.floor).toBe(true); expect(r.up, 'it bounces').toBeGreaterThan(4); expect(r.left).toBeLessThan(-2); expect(r.right).toBeGreaterThan(2);
});

test('brawl: DOWN drops faster, and holding towards an edge you just missed pulls you up, once', async ({ page }) => {
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11; k.smash.start({ arena: 0, stocks: 3, players: [{ who: 'kinan' }, { who: 'mom', cpu: true }] }); k.smash.set({ itemsOn: false }); for (let i = 0; i < 600 && k.smash.state().state !== 'fight'; i++) k.step(1, {}); k.smash.cpu(1, false); const f = () => k.smash.state().fighters[0], y0 = f().y, x0 = f().x;
    const fall = (down: boolean) => { k.smash.tweak(0, { y: y0 - 90, vy: 1, vx: 0, onGround: false }); let n = 0; while (!f().onGround && n < 200) { k.step(1, { down }); n++; } k.step(20, {}); return n; }; const slow = fall(false), quick = fall(true);
    /* the stage's own left edge: walk along until there is no floor */
    let x = x0; for (; x > -200; x -= 4) { k.smash.tweak(0, { x, y: y0, vx: 0, vy: 0, onGround: true, held: false, inv: 9, stun: 0, act: null, ko: 0 }); k.step(3, {}); if (!f().onGround) break; }
    const edge = x; k.smash.tweak(0, { x: edge - 6, y: y0 + 6, vx: 0, vy: 1, onGround: false, held: false }); let up = false; for (let i = 0; i < 60; i++) { k.step(1, { right: true, down: false }); if (f().onGround && f().y <= y0 + 1) { up = true; break; } } return { slow, quick, up, edge }; });
  expect(r.quick).toBeLessThan(r.slow - 3); expect(r.up, 'back on the stage').toBe(true);
});
