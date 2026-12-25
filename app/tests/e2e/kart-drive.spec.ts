import { expect, test, type Page } from '@playwright/test';

/* The rules of driving in Family Kart (2026-12-25): the steering help is a safety net and not a driver, all five specials and all five rides are worth
   about the same, the stars for speed are true, a drift goes through real bends, nobody waits behind the snowplow and nobody stays stuck.
   Everything is measured inside the page, one step at a time and with Math.random seeded, so every computer gives the same answer. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = { unlocked: 165, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20 };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(240_000);
test.beforeEach(({ page }) => { errors = []; page.on('pageerror', (e) => errors.push(e.message)); });
test.afterEach(() => { expect(errors).toEqual([]); });

const open = async (page: Page, more: Any = {}) => {
  await page.addInitScript((s) => { localStorage.setItem('kinan-remaster-v1', s); localStorage.setItem('kinan-fx', JSON.stringify({ pick: 'low' })); }, JSON.stringify({ ...SAVE, ...more })); await page.goto(BASE);
  await page.waitForFunction(() => { const w = window as Any; return !!w.__k11 && w.KinanLevels?.ready; });
  await page.evaluate(() => {
    const w = window as Any, X = w.__k11, K = X.kart, ang = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), WIDTH = [124, 116, 112, 110, 104, 100];
    const seed = (n: number) => { let a = n >>> 0; Math.random = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
    const me = () => K.state().karts[0], gas = (n: number, hold: Any = {}) => { w.__kartGas = true; X.step(n, { left: false, right: false, jump: false, ...hold }); w.__kartGas = false; };
    /* a race on a track, the lights over; and the shape of its road, felt with his own ride */
    const alone = (track: number, players: Any[]) => { K.start({ track, players }); X.step(240, {}); players.forEach((p, i) => { if (!p.cpu) K.tweak(i, { cpu: false }); }); };
    const road = (t: number) => { alone(t, [{ who: 'kinan' }]); const len = K.state().len, P: Any[] = []; for (let s = 0; s < len; s += 10) { K.put(0, s, 0); const k = me(); P.push([k.x, k.y, k.a]); } const at = (s: number, l = 0) => { const p = P[Math.floor((((s % len) + len) % len) / 10) % P.length]; return { x: p[0] - Math.sin(p[2]) * l, y: p[1] + Math.cos(p[2]) * l, a: p[2] }; };
      return { len, half: WIDTH[t] / 2, at }; };
    /* a player of flesh and blood, roughly: sees everything 14 steps late, only presses left and right, uses what it gets, never drifts */
    const player = (G: Any) => { const seen: number[] = [], did: number[] = []; let wi = 0; return (s: Any) => { const k = s.karts[0], h: Any = { left: false, right: false }; const q = G.at(k.prog + 60 + k.v * 24, Math.max(-1, Math.min(1, ang(G.at(k.prog + 170).a - G.at(k.prog + 10).a) * 1.1)) * 0.25 * G.half);
      seen.push(ang(Math.atan2(q.y - k.y, q.x - k.x) - k.a)); while (did.length > 14) did.shift(); let d = seen.length > 14 ? seen.shift()! : 0; d -= did.reduce((a, x) => a + x, 0) * 0.6; did.push(0); if (Math.abs(d) > 0.1) { h[d > 0 ? 'right' : 'left'] = true; did[did.length - 1] = Math.sign(d) * 0.046; }
      if (k.item && !k.roulette) { if (++wi > 45) { wi = 0; h.tapFire = true; } } if (k.meter >= 100) h.special = true; return h; }; };
    const special = () => { for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { code: 'KeyC', key: 'c', bubbles: true })); };
    /* a whole race against the computer; look(state) after every step */
    const race = (who: string, t: number, how: string, look?: (s: Any) => void) => { const G = how === 'gas' ? null : road(t), f = G && player(G); K.cpuRace(who, t); let s = K.state(); for (let n = 0; n < 14000 && !s.karts[0].done; n++) { const h = f && s.state !== 'countdown' ? f(s) : {}; w.__kartGas = true; if (h.special) special(); X.step(1, { left: false, right: false, jump: false, ...h }); s = K.state(); if (look) look(s); } w.__kartGas = false; return s; };
    w.__kd = { K, X, ang, seed, me, gas, alone, road, race, special, WIDTH };
  });
};
const WHO = ['kinan', 'shad', 'chenoa', 'mom', 'dad'];

test('the help is a safety net: holding GAS alone gets round, but it does not win; somebody who steers does', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = { gas: [], steer: [], near: 0, n: 0, all: true };
    for (let t = 0; t < 6; t++) for (const how of ['gas', 'steer']) { D.seed(100 + t); const s = D.race(WHO[t % 5], t, how, (q: Any) => { if (how === 'steer' && q.state === 'race') { out.n++; if (q.karts.some((k: Any, i: number) => i && Math.abs(k.prog - q.karts[0].prog) < 290)) out.near++; } }); out.all = out.all && s.karts[0].done; out[how].push(s.karts[0].place); }
    return out; }, WHO);
  const av = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  expect(r.all, 'every race ends').toBe(true); expect(r.gas.filter((p: number) => p === 1).length, `only GAS: ${r.gas}`).toBe(0); expect(av(r.gas), `only GAS: ${r.gas}`).toBeGreaterThan(3.5);
  expect(av(r.steer), `steering: ${r.steer}`).toBeLessThan(av(r.gas) - 1); expect(r.steer, 'he can win').toContain(1); expect(r.near / r.n, 'somebody is near him most of the time').toBeGreaterThan(0.5);
});

test('the help never touches a good line and never fights his thumbs, and it catches somebody who leaves the road', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate(() => { const D = (window as Any).__kd, G = D.road(0), out: Any = { line: 0, thumbs: 0, off: [0, 0] }; let s0 = 0, flat = 9; for (let s = 200; s < G.len - 400; s += 20) { let b = 0; for (let d = 20; d <= 200; d += 20) b = Math.max(b, Math.abs(D.ang(G.at(s + d).a - G.at(s).a))); if (b < flat) { flat = b; s0 = s; } }
    const go = (help: boolean, lat: number, a: number, n: number, hold: Any) => { D.K.put(0, s0, lat, { v: 3, lat, st: 0, helpT: 0, nose: 0 }); D.K.tweak(0, { a: D.me().a + a, assist: help }); let most = 0; for (let i = 0; i < n; i++) { D.gas(1, hold); most = Math.max(most, Math.abs(D.me().lat)); } return { a: D.me().a, most }; };
    for (const lat of [-25, 0, 25]) for (const a of [-0.06, 0, 0.06]) { out.line = Math.max(out.line, Math.abs(go(true, lat, a, 14, {}).a - go(false, lat, a, 14, {}).a)); for (const hold of [{ left: true }, { right: true }]) out.thumbs = Math.max(out.thumbs, Math.abs(go(true, lat, a, 14, hold).a - go(false, lat, a, 14, hold).a)); }
    out.off = [go(true, 20, 0.3, 80, {}).most, go(false, 20, 0.3, 80, {}).most]; return Object.assign(out, { half: G.half }); });
  expect(r.line, 'on the road it does nothing').toBeLessThan(0.011); expect(r.thumbs, 'his thumbs win (the angle is rounded)').toBeLessThan(0.025); expect(r.off[0], 'caught at the edge').toBeLessThan(r.half + 14); expect(r.off[1]).toBeGreaterThan(r.off[0] + 8);
});

test('all five specials are worth about the same, and laundry and plates hit somebody in front', async ({ page }) => {
  await open(page);
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = {}; for (const who of WHO) { let own = 0, hit = 0, n = 0; for (const t of [0, 1, 4]) for (const s of [0.5, 0.62]) { const far: number[] = []; for (const use of [false, true]) { D.seed(9); D.alone(t, [{ who }, { who: who === 'dad' ? 'mom' : 'dad' }]); const len = D.K.state().len; D.K.put(0, len * s, 0, { v: 3, prog: len * s, lap: 1, item: null, assist: true }); D.K.put(1, len * s + 150, 12, { v: 3, prog: len * s + 150, lap: 1 }); if (use) { D.K.meter(0, 100); D.special(); }
      let spun = false; for (let i = 0; i < 240; i++) { D.K.tweak(0, { item: null, roulette: 0, candles: 0 }); D.K.tweak(1, { v: Math.max(2.8, D.K.state().karts[1].v) }); D.gas(1); if (use && (D.K.state().karts[1].spin > 0 || D.K.state().karts[1].vacT > 0)) spun = true; } far.push(D.me().prog); if (spun) hit++; } own += (far[1] - far[0]) / 190; n++; } out[who] = { own: own / n, hit: hit / n }; } return out; }, WHO);
  const own = WHO.map((w) => r[w].own), say = JSON.stringify(r);   /* seconds of driving won in the next four */
  expect(Math.min(...own), say).toBeGreaterThan(0.3); expect(Math.max(...own), say).toBeLessThan(3 * Math.min(...own)); for (const w of ['chenoa', 'mom']) expect(r[w].hit, `${w} hits: ${say}`).toBeGreaterThan(0.8);
});

/* Who wins how often needs hundreds of races: 24 of them once gave 1, 9, 1, 8 and 5 wins where 240 of the same gave 14, 24, 18, 22 and 22 %. So this looks at
   something without luck in it: how fast each ride gets round by itself, movers and all (the worth of the specials has a test of its own, above). */
test('all five rides get round about as fast as each other when the computer drives them, the snowplow included', async ({ page }) => {
  await open(page, { kartLevel: 'hard' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = {}; for (const who of WHO) { out[who] = []; for (let t = 0; t < 6; t++) { D.seed(5 + t); D.K.start({ track: t, players: [{ who, cpu: true, skill: 1 }] }); D.X.step(181, {}); let n = 0; const len = D.K.state().len; while (n < 6000 && D.me().prog < len * 1.5) { D.K.tweak(0, { item: null, candles: 0, meter: 0 }); D.X.step(5, {}); n += 5; } out[who].push(n / 60); } } return out; }, WHO);
  for (let t = 0; t < 6; t++) { const T = WHO.map((w) => r[w][t]); expect(Math.max(...T) / Math.min(...T), `track ${t}, seconds for a lap and a half: ${T.map((x) => x.toFixed(1))}`).toBeLessThan(1.1); }
});

test('the stars are true: a computer driver does not get faster because he picked a faster ride', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate(() => { const D = (window as Any).__kd, top = (who: string) => { let sum = 0; for (let n = 0; n < 6; n++) { D.seed(40 + n); D.K.cpuRace(who, 0); D.X.step(240, {}); let v = 0; for (let i = 0; i < 260; i++) { const s = D.K.state(); s.karts.forEach((_: Any, j: number) => { if (j) D.K.tweak(j, { item: null, candles: 0, boostT: 0, tow: 0, prog: s.karts[0].prog }); }); D.X.step(1, {}); if (i > 200) v = Math.max(v, ...D.K.state().karts.slice(1).filter((k: Any) => k.who === 'mom' || k.who === 'shad' || k.who === 'chenoa').map((k: Any) => k.v)); } sum += v; } return sum / 6; }; return { kinan: top('kinan'), dad: top('dad') }; });
  expect(Math.abs(r.dad - r.kinan), `their top speed against the go-kart ${r.kinan}, against the truck ${r.dad}`).toBeLessThan(0.1);
});

test('a drift goes through real bends: pink sparks in two places or more on every track, orange in three', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const D = (window as Any).__kd, out: Any[] = []; for (const who of ['kinan', 'dad']) for (let t = 0; t < 6; t++) { const G = D.road(t); D.alone(t, [{ who }]); const best: number[] = [];
      for (let s = 0; s < G.len; s += 60) { let m = 0; const bend = D.ang(G.at(s + 260).a - G.at(s).a), dir = Math.sign(bend); if (Math.abs(bend) > 0.2) for (const l of [-0.7, 0, 0.7]) { D.K.put(0, s, l * G.half, { v: 3.2, lat: l * G.half, st: 0, drift: dir, driftT: 0, nose: 24, prog: s, lap: 1, item: null, candles: 0, assist: false }); let k = D.me(); for (let i = 0; i < 230; i++) { if (Math.abs(k.lat) > G.half + 3 || !k.drift) break; m = Math.max(m, k.driftT); const q = G.at(s + (k.prog - s) + 100, dir * 0.25 * G.half), e = D.ang(Math.atan2(q.y - k.y, q.x - k.x) - (k.a - k.drift * 0.3)) * dir, need = 2 * k.v * Math.sin(e) / 100; const inn = need > 0.0286, wide = need < 0.0134; D.gas(1, { jump: true, left: dir < 0 ? inn : wide, right: dir < 0 ? wide : inn }); k = D.me(); } } best.push(m); }
      const runs = (x: number) => best.filter((b, i) => b > x && !(best[(i + best.length - 1) % best.length] > x)).length; out.push([who, t, runs(100), runs(156)]); } return out; });
  for (const [who, t, orange, pink] of r) { expect(orange, `${who}, track ${t}: orange`).toBeGreaterThan(2); expect(pink, `${who}, track ${t}: pink`).toBeGreaterThan(1); }
});

test('Snow Run: no computer driver waits behind the plow', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate(() => { const D = (window as Any).__kd, worst: number[] = []; for (const n of [1, 2]) { D.seed(n); const run = [0, 0, 0, 0, 0]; let w = 0; D.race('kinan', 3, 'gas', (s: Any) => { if (s.state !== 'race') return; const m = s.movers.find((q: Any) => q[0] === 'plow'); s.karts.forEach((k: Any, i: number) => { if (i && !k.done && !k.spin && k.v < 2.4 && Math.hypot(k.x - m[1], k.y - m[2]) < 62) w = Math.max(w, ++run[i]); else run[i] = 0; }); }); worst.push(w / 60); } return worst; });
  expect(Math.max(...r), `the longest wait of each race, in seconds: ${r}`).toBeLessThan(3);
});

test('nobody stays stuck: from the slow ground beside the road, any way round, holding GAS gets him on', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const D = (window as Any).__kd; let n = 0, stuck = 0; for (let t = 1; t < 6; t++) for (const help of [true, false]) { D.seed(3 + t); D.alone(t, [{ who: t % 2 ? 'dad' : 'chenoa' }]);   /* the two wide ones got stuck most */
    const len = D.K.state().len, half = D.WIDTH[t] / 2; for (let s = 80; s < len - 80; s += help ? 400 : 200) for (const side of [-1, 1]) { D.K.put(0, s, side * (half + 55), { v: 0, prog: 100, lap: 1, assist: help }); D.K.tweak(0, { a: D.me().a + Math.random() * 2.4 - 1.2 }); D.gas(420); n++; if (Math.abs(D.me().prog - 100) < 230) stuck++; } } return { n, stuck }; });
  expect(r.n).toBeGreaterThan(300); expect(r.stuck, `of ${r.n} places`).toBeLessThan(4);
});

test('the hum of the ride climbs with the speed, squeals in a drift, is quiet in the pause and after the race; the tune hurries in the last lap', async ({ page }) => {
  await open(page); await page.mouse.click(5, 5); await page.keyboard.press('Shift');
  const r = await page.evaluate(() => { const D = (window as Any).__kd, K = D.K, s = () => K.sound(), out: Any = {}; D.alone(0, [{ who: 'kinan' }]); out.slow = s().hum; D.gas(120); out.fast = s().hum; out.tune = s().tune; out.rate = s().rate; D.gas(9, { jump: true, left: true }); K.tweak(0, { z: 0, vz: 0, drift: -1, driftT: 60 }); D.gas(9, { jump: true, left: true }); out.drift = s().hum;
    D.X.freeze(true); D.X.step(2, {}); out.paused = s().hum; D.X.freeze(false); D.gas(9); out.again = !!s().hum; const len = K.state().len; K.put(0, len - 20, 0, { v: 3, prog: len * 2 - 20, lap: 2 }); D.gas(30); out.last = s().rate; K.put(0, len - 20, 0, { v: 3, prog: len * 3 - 20, lap: 3 }); D.gas(40); out.done = s().hum; K.start({ track: 5, players: [{ who: 'dad' }] }); out.next = [s().tune, s().rate]; return out; });
  test.skip(!r.fast, 'no sound in this browser'); expect(r.fast.f).toBeGreaterThan(r.slow.f * 1.5); expect(r.fast.squeal).toBe(0); expect(r.drift.squeal).toBeGreaterThan(0.1); expect(r.paused).toBeNull(); expect(r.again).toBe(true); expect(r.last).toBeGreaterThan(r.rate * 1.1); expect(r.done).toBeNull(); expect(r.next).toEqual(['w10', 1.3]);
});
