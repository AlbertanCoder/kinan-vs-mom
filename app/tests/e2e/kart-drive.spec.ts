import { expect, test, type Page } from '@playwright/test';

/* The rules of driving in Family Kart (2026-12-25): the steering help is a safety net and not a driver, all five specials and all five rides are worth
   about the same, the stars for speed are true, a drift goes through real bends, nobody waits behind the snowplow and nobody stays stuck.
   Everything is measured inside the page, one step at a time and with Math.random seeded, so every computer gives the same answer. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const SAVE = { unlocked: 165, beaten: Array.from({ length: 60 }, (_, i) => i + 1), introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20 };
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
let errors: string[] = [];
test.setTimeout(400_000);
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
    const alone = (track: number, players: Any[], mirror = false) => { K.start({ track, players, mirror }); X.step(240, {}); players.forEach((p, i) => { if (!p.cpu) K.tweak(i, { cpu: false }); }); };
    const roads: Any = {}, road = (t: number, mirror = false) => { const key = t + (mirror ? 'm' : ''); if (roads[key]) return roads[key]; alone(t, [{ who: 'kinan' }], mirror); const len = K.state().len, P: Any[] = []; for (let s = 0; s < len; s += 10) { K.put(0, s, 0); const k = me(); P.push([k.x, k.y, k.a]); } const at = (s: number, l = 0) => { const p = P[Math.floor((((s % len) + len) % len) / 10) % P.length]; return { x: p[0] - Math.sin(p[2]) * l, y: p[1] + Math.cos(p[2]) * l, a: p[2] }; };
      return (roads[key] = { len, half: WIDTH[t] / 2, at }); };
    /* a player of flesh and blood, roughly: sees everything 14 steps late, only presses left and right, uses what it gets, never drifts */
    const player = (G: Any) => { const seen: number[] = [], did: number[] = []; let wi = 0; return (s: Any) => { const k = s.karts[0], h: Any = { left: false, right: false }; const q = G.at(k.prog + 60 + k.v * 24, Math.max(-1, Math.min(1, ang(G.at(k.prog + 170).a - G.at(k.prog + 10).a) * 1.1)) * 0.25 * G.half);
      seen.push(ang(Math.atan2(q.y - k.y, q.x - k.x) - k.a)); while (did.length > 14) did.shift(); let d = seen.length > 14 ? seen.shift()! : 0; d -= did.reduce((a, x) => a + x, 0) * 0.6; did.push(0); if (Math.abs(d) > 0.1) { h[d > 0 ? 'right' : 'left'] = true; did[did.length - 1] = Math.sign(d) * 0.046; }
      if (k.item && !k.roulette) { if (++wi > 45) { wi = 0; h.tapFire = true; } } if (k.meter >= 100) h.special = true; return h; }; };
    const special = () => { for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { code: 'KeyC', key: 'c', bubbles: true })); };
    /* a whole race against the computer; look(state) after every step */
    const race = (who: string, t: number, how: string, look?: (s: Any) => void) => { const G = how === 'gas' ? null : road(t), f = G && player(G); K.cpuRace(who, t); let s = K.state(); for (let n = 0; n < 14000 && !s.karts[0].done; n++) { const h = f && s.state !== 'countdown' ? f(s) : {}; w.__kartGas = true; if (h.special) special(); X.step(1, { left: false, right: false, jump: false, ...h }); s = K.state(); if (look) look(s); } w.__kartGas = false; return s; };
    /* a robot of flesh and blood with a skill: lag = steps until it sees something, dead = how far off before it steers, noise = how much it wobbles, drift, trick, line = how far it cuts the bends */
    const robot = (G: Any, S: Any) => { const q: number[] = []; let wi = 0, ws = 0, aim = 0, aimT = 0, last = -999, n = 0, wob = 0; return (s: Any) => { n++; const k = s.karts[0], h: Any = { left: false, right: false, jump: false }; if (n % 30 === 0) wob = (Math.random() - 0.5) * 2 * (S.noise || 0);
      const bend = (a: number, b: number) => ang(G.at(k.prog + b).a - G.at(k.prog + a).a), tg = G.at(k.prog + 60 + k.v * 22, (Math.max(-1, Math.min(1, bend(10, 170) * 1.1)) * 0.3 + wob) * G.half); q.push(ang(Math.atan2(tg.y - k.y, tg.x - k.x) - k.a)); const d = q.length > S.lag ? q.shift()! : 0;
      if (aim) { aimT++; h.jump = true; if (!k.drift) { h[aim > 0 ? 'right' : 'left'] = true; if (aimT > 40) aim = 0; } else { if (d * aim > 0.16) h[aim > 0 ? 'right' : 'left'] = true; else if (d * aim < -0.02) h[aim > 0 ? 'left' : 'right'] = true; if (k.driftT > 156 || bend(0, 130) * aim < 0.12 || Math.abs(k.lat) > G.half + 5) { aim = 0; h.jump = false; } } }
      else { if (Math.abs(d) > S.dead) h[d > 0 ? 'right' : 'left'] = true; const B = bend(30, 290), D = Math.sign(B); if (S.drift && Math.abs(B) > 0.7 && bend(0, 110) * D > 0.12 && k.v > 2.4 && k.z <= 0 && !k.spin && k.prog - last > 150 && Math.abs(k.lat) < G.half) { last = k.prog; if (Math.random() < S.drift) { aim = D; aimT = 0; h.tapJump = h.jump = true; h.left = D < 0; h.right = D > 0; } } if (S.trick && k.air && !k.trick && Math.random() < 0.2) h.tapJump = true; }
      if (k.item && !k.roulette) { if (++wi > S.items) { wi = 0; h.tapFire = true; } } else wi = 0; if (k.meter >= 100 && ++ws > S.items) { ws = 0; h.special = true; } return h; }; };
    /* he drives a whole race; begin: how it starts. His time in seconds and his place */
    const drive = (t: number, S: Any, begin: () => void, mirror = false) => { const G = S && road(t, mirror); begin(); const f = S && robot(G, S); let s = K.state(); for (let n = 0; n < 16000 && !s.karts[0].done; n++) { const go = s.state !== 'countdown', h = f && go ? f(s) : {}; w.__kartGas = S ? go || (S.quick && s.count < 40) : true; if (h.special) special(); X.step(1, { left: false, right: false, jump: false, ...h }); s = K.state(); } w.__kartGas = false; return { place: s.karts[0].place, time: s.karts[0].finishT / 60, done: s.karts[0].done }; };
    const NOVICE = { lag: 16, dead: 0.15, noise: 0.3, items: 70 }, MID = { lag: 12, dead: 0.1, noise: 0.2, items: 40, drift: 0.4, trick: 0.3 }, GOOD = { lag: 8, dead: 0.05, noise: 0.05, items: 18, drift: 1, trick: 1, quick: 1 };
    w.__kd = { K, X, ang, seed, me, gas, alone, road, race, special, WIDTH, drive, NOVICE, MID, GOOD };
  });
};
const WHO = ['kinan', 'shad', 'chenoa', 'mom', 'dad'];

test('the help is a safety net: holding GAS alone gets round, but it does not win; somebody who steers does', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = { gas: [], steer: [], near: 0, n: 0, all: true };
    /* somebody who steers but never drifts wins about one race in six (9 of 48 and 7 of 48 when it was counted), so six races are too few to see it: he drives three rounds */
    for (const n of [0, 1, 2]) for (let t = 0; t < 6; t++) for (const how of n ? ['steer'] : ['gas', 'steer']) { D.seed(100 + n * 100 + t); const s = D.race(WHO[(t + n) % 5], t, how, (q: Any) => { if (how === 'steer' && q.state === 'race') { out.n++; if (q.karts.some((k: Any, i: number) => i && Math.abs(k.prog - q.karts[0].prog) < 290)) out.near++; } }); out.all = out.all && s.karts[0].done; out[how].push(s.karts[0].place); }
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
  expect(r.line, 'on the road it does nothing').toBeLessThan(0.011); expect(r.thumbs, 'his thumbs win (the angle is rounded; the go-kart steers 4 % sharper since the rides were made different: 0.03 where it was 0.02)').toBeLessThan(0.035); expect(r.off[0], 'caught at the edge').toBeLessThan(r.half + 14); expect(r.off[1]).toBeGreaterThan(r.off[0] + 8);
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

test('on Easy a beginner who wobbles and steers does better than GAS alone: mostly second to fourth, and now and then he wins', async ({ page }) => {
  await open(page, { kartLevel: 'easy' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = { steer: [], gas: [], ts: 0, tg: 0 }; for (let t = 0; t < 6; t++) for (const n of [0, 1]) { const who = WHO[(t + n * 2) % 5], go = () => D.K.cpuRace(who, t, false); D.seed(300 + t * 11 + n); const a = D.drive(t, D.NOVICE, go); D.seed(300 + t * 11 + n); const b = D.drive(t, null, go); out.steer.push(a.place); out.gas.push(b.place); out.ts += a.time; out.tg += b.time; } return out; }, WHO);
  const av = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length, say = `steering ${r.steer} in ${Math.round(r.ts / 12)} s, only GAS ${r.gas} in ${Math.round(r.tg / 12)} s`;
  expect(r.ts, say).toBeLessThan(r.tg); expect(av(r.steer), say).toBeLessThan(av(r.gas)); expect(av(r.steer), say).toBeLessThan(3.4); expect(r.steer, say).toContain(1); expect(r.steer.filter((p: number) => p === 5).length, say).toBeLessThan(4);
});

/* measured with 48 races each the five were within 1.8 % of each other for a middling driver; one race on every track has more luck in it than that (about 1.5 %), so a test this
   short can only say that nobody is far off */
test('the rides are different, 4 to 5 % between the slowest and the fastest, and over the six tracks none is far better than the others', async ({ page }) => {
  await open(page);
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, top = WHO.map((w) => D.K.drivers()[w].top), time = WHO.map((who) => { let sum = 0; for (const S of [D.GOOD, D.MID]) for (let t = 0; t < 6; t++) { D.seed(5 + t); sum += D.drive(t, S, () => D.K.start({ track: t, players: [{ who }], alone: true, mirror: false })).time; } return sum / 12; }); return { top, time }; }, WHO);
  const wide = Math.max(...r.top) / Math.min(...r.top); expect(wide).toBeGreaterThan(1.04); expect(wide).toBeLessThan(1.05);
  expect(Math.max(...r.time) / Math.min(...r.time), `seconds for three laps: ${WHO.map((w, i) => w + ' ' + r.time[i].toFixed(1))}`).toBeLessThan(1.05);
});

test('every track can be driven mirrored: everything on it changes sides, the computer drivers get round it, and in a cup every second race is', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate(() => { const D = (window as Any).__kd, K = D.K, SIZE = [1536, 1536, 1536, 1536, 2048, 2048], out: Any = { off: 0, signs: 0, movers: 0, hill: 0, len: true, ramps: true, slow: 0 };
    for (let t = 0; t < 6; t++) { const look = (mirror: boolean) => { D.seed(8); D.alone(t, [{ who: 'kinan' }], mirror); const s = K.state(), road: Any[] = [], up: number[] = []; for (let q = 0; q < s.len; q += 90) { K.put(0, q, mirror ? -20 : 20); const k = D.me(); road.push([k.x, k.y]); up.push(K.hill(q).h); } return { s, road, up, signs: K.signs() }; }, a = look(false), b = look(true), S = SIZE[t];
      a.road.forEach((p: Any, i: number) => { out.off = Math.max(out.off, Math.abs(S - p[0] - b.road[i][0]), Math.abs(p[1] - b.road[i][1])); out.hill = Math.max(out.hill, Math.abs(a.up[i] - b.up[i])); }); a.signs.forEach((q: Any, i: number) => { if (b.signs[i]?.way !== -q.way || Math.abs(S - q.x - b.signs[i].x) > 2) out.signs++; });
      a.s.movers.forEach((m: Any, i: number) => { if (Math.abs(S - m[1] - b.s.movers[i][1]) > 2 || Math.abs(m[2] - b.s.movers[i][2]) > 2) out.movers++; }); out.len = out.len && a.s.len === b.s.len && b.s.mirror && !a.s.mirror; out.ramps = out.ramps && a.s.ramps.join() === b.s.ramps.join();
      D.seed(60 + t); K.cpuRace('kinan', t, true); D.gas(2700); out.slow = Math.max(out.slow, ...K.state().karts.slice(1).map((k: Any) => 2520 * 2.2 / k.prog)); } return out; });
  expect(r).toMatchObject({ signs: 0, movers: 0, len: true, ramps: true }); expect(r.off).toBeLessThan(2); expect(r.hill).toBeLessThan(0.5); expect(r.slow, 'every computer driver keeps a good pace on the mirrored road').toBeLessThan(1);
  /* the switch: off at first, remembered, and then every race against the computer is */
  const s = await page.evaluate(() => { const K = (window as Any).__kd.K, on = () => { K.cpuRace('kinan', 1); return K.state().mirror; }, was = [K.mirror(), on()]; K.mirror(true); return was.concat([K.mirror(), on(), JSON.parse(localStorage.getItem('kinan-kart-mirror') || '0') === 1]); });
  expect(s).toEqual([false, false, true, true, true]);
});

test('two tracks start somewhere else on their loop, and a room with an older game in it still gets the old start', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const K = (window as Any).__kd.K, at = (o: Any) => { K.start({ players: [{ who: 'kinan' }], mirror: false, ...o }); K.put(0, 0, 0); const k = K.state().karts[0]; return [k.x, k.y]; }; return [0, 1, 2, 3, 4, 5].map((track) => [at({ track }), at({ track, was: true })]); });
  const bottom = r.filter(([p], t) => p[0] < 500 && p[1] > (t > 3 ? 1700 : 1100)).length; expect(bottom, 'tracks that begin at the bottom left').toBe(4);
  expect(r[2]).toEqual([[900, 300], [300, 1240]]); expect(r[4]).toEqual([[700, 220], [300, 1800]]); for (const t of [0, 1, 3, 5]) expect(r[t][0]).toEqual(r[t][1]);
  /* the bricks of Bricktown did not move with the line: counted from the new one, the first stood right behind a double bend and got four of five drivers in the first lap */
  const bricks = await page.evaluate(() => { const D = (window as Any).__kd, K = D.K; return [false, true].map((was) => { K.start({ track: 2, players: [{ who: 'kinan' }], mirror: false, was }); D.X.step(3, {}); return K.state().movers.map((m: Any) => m.slice(0, 3)); }); });
  expect(bricks[0]).toHaveLength(3); bricks[0].forEach((m: Any, i: number) => { expect(Math.abs(m[1] - bricks[1][i][1])).toBeLessThan(12); expect(Math.abs(m[2] - bricks[1][i][2])).toBeLessThan(12); });
});

test('the item tip stays as long on a 120 Hz screen, and a rival who is close and out of the picture is shown at its edge', async ({ page }) => {
  await open(page); await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
  const r = await page.evaluate(() => { const D = (window as Any).__kd, K = D.K, tip = (draws: number) => { D.alone(0, [{ who: 'kinan' }, { who: 'dad' }]); K.tweak(0, { roulette: 1, item: null }); D.gas(1); let n = 0; while (K.note() > 0 && n < 900) { D.gas(1); for (let i = 0; i < draws; i++) D.X.drawOnce(); n++; } return n; };
    const near = (s: number) => { D.alone(4, [{ who: 'kinan' }, { who: 'dad' }]); K.put(0, 3000, 0, { v: 3 }); K.put(1, 3000 + s, 0, { v: 3 }); for (let i = 0; i < 8; i++) { D.gas(1); D.X.drawOnce(); } return K.near().map((q: Any) => q[0]); }; return { one: tip(1), two: tip(2), none: tip(0), behind: near(-90), front: near(150), far: near(-600) }; });
  expect(r.two).toBe(r.one); expect(r.none).toBe(r.one); expect(r.one).toBeGreaterThan(100); expect(r).toMatchObject({ behind: ['dad'], front: [], far: [] });
});

test('the place he is shown does not flicker: it waits a third of a second, and the finish counts at once', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => { const D = (window as Any).__kd, K = D.K, at = (a: number, b: number) => { K.tweak(0, { prog: a }); K.tweak(1, { prog: b }); D.X.step(1, {}); return K.state().karts[0]; }, out: Any = {};
    D.alone(0, [{ who: 'kinan' }, { who: 'dad' }]); K.put(0, 800, 0); K.put(1, 760, 40); for (let i = 0; i < 40; i++) at(800, 760); out.start = K.state().karts[0].shown;
    let real = 0, seen = 0, p0 = 1, s0 = 1; for (let i = 0; i < 300; i++) { const k = Math.floor(i / 9) % 2 ? at(760, 800) : at(800, 760); if (k.place !== p0) real++; if (k.shown !== s0) seen++; p0 = k.place; s0 = k.shown; } out.side = [real, seen];
    for (let i = 0; i < 40; i++) at(800, 760); let n = 0; while (at(760, 800).shown !== 2 && n < 100) n++; out.wait = n;
    const len = K.state().len; K.tweak(1, { prog: 100 }); K.put(0, len - 4, 0, { v: 3, prog: len * 3 - 4, lap: 3 }); let k = K.state().karts[0]; for (let i = 0; i < 20 && !k.done; i++) { D.gas(1); k = K.state().karts[0]; } out.end = [k.done, k.place, k.shown]; return out; });
  expect(r.start).toBe(1); expect(r.side[0], 'they really change all the time').toBeGreaterThan(25); expect(r.side[1]).toBeLessThan(6); expect(r.wait).toBeGreaterThan(14); expect(r.wait).toBeLessThan(22); expect(r.end).toEqual([true, 1, 1]);
});

test('on Normal the drivers ahead of him ease off and are themselves again once he is past; on Hard much less, on Easy and in the first seconds not at all', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const soft = (level: string) => page.evaluate((lvl) => { const D = (window as Any).__kd, K = D.K; K.menu(); (document.querySelector('#kRace') as HTMLElement).click(); (document.querySelector(`.kartlvl[data-lvl="${lvl}"]`) as HTMLElement).click(); D.seed(4); K.cpuRace('kinan', 0, false); const none: number[] = [];
    /* he stays behind for ten seconds (without steering nobody waits for him), and then he is far in front */
    D.X.step(240 + 400, { left: true }); const early = K.soft(); D.X.step(700, { left: false, right: false }); none.push(K.soft()); for (let i = 0; i < 700; i++) D.X.step(1, { left: i % 40 < 20, right: i % 40 >= 20 }); const late = K.soft(); for (let i = 0; i < 1000; i++) { K.tweak(0, { prog: 9000, v: 0 }); D.X.step(1, { left: false, right: false }); }   /* (he stands there: on a tablet the kart gives gas by itself, and he was over the finish line, where nobody waits for anybody any more) */ return [early, late, K.soft(), none[0]]; }, level);
  const n = await soft('normal'); expect(n[0]).toBe(0); expect(n[1]).toBeGreaterThan(0.15); expect(n[1]).toBeLessThanOrEqual(0.3); expect(n[2]).toBe(0); expect(n[3], 'he does not steer').toBeLessThan(0.1); const h = await soft('hard'); expect(h[0]).toBe(0); expect(h[1]).toBeGreaterThan(0.08); expect(h[1]).toBeLessThanOrEqual(0.24); expect(h[2]).toBe(0); expect(await soft('easy')).toEqual([0, 0, 0, 0]);
});

test('Normal is a step and not a wall: a middling driver who drifts now and then can win, a good one mostly does', async ({ page }) => {
  await open(page, { kartLevel: 'normal' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = { mid: [], good: [] }; for (const n of [0, 1]) for (let t = 0; t < 6; t++) for (const [k, S] of [['mid', D.MID], ['good', D.GOOD]] as Any[]) { D.road(t); D.seed(500 + n * 40 + t); out[k].push(D.drive(t, S, () => D.K.cpuRace(WHO[(t + n * 2) % 5], t, false)).place); } return out; }, WHO);
  const av = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length, say = `middling ${r.mid}, good ${r.good}`;
  expect(r.mid, say).toContain(1); expect(av(r.mid), say).toBeLessThan(4); expect(av(r.good), say).toBeLessThan(2.2); expect(r.good.filter((p: number) => p === 1).length, say).toBeGreaterThan(5);
});

/* 2026-12-27, the Inspector: "Hard can't be won without drifting". In 60 races each: a clean driver who never drifts won 0 before and 9 now, one who drifts 24 (on Normal 18 and 48) */
test('Hard can be won without a single drift, and drifting still pays', async ({ page }) => {
  await open(page, { kartLevel: 'hard' });
  const r = await page.evaluate((WHO) => { const D = (window as Any).__kd, out: Any = { clean: [], drifts: [] }; for (const n of [0, 1, 2, 3]) for (let t = 0; t < 6; t++) for (const [k, more] of [['clean', { drift: 0 }], ['drifts', {}]] as Any[]) { D.road(t); D.seed(1700 + n * 40 + t); out[k].push(D.drive(t, Object.assign({}, D.GOOD, more), () => D.K.cpuRace(WHO[(t + n * 2) % 5], t, false)).place); } return out; }, WHO);
  const av = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length, say = `clean ${r.clean}, drifts ${r.drifts}`;
  expect(r.clean, say).toContain(1); expect(av(r.drifts), say).toBeLessThan(av(r.clean)); expect(r.drifts.filter((p: number) => p === 1).length, say).toBeLessThan(18);
});
