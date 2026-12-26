import { expect, test } from '@playwright/test';
import { clean, openSea, playRoute, type Win } from './bahamas';

/* 12-3 THE SWIMMING PIGS: the robot plays it from start to finish with real keys, in both looks, and gets to all three secrets.
   The level's own idea: a pig goes where the carrot goes. The tide cut and the gates must stay closed for a boy alone, a pig must always come back to him, and nothing here takes a heart */
test.setTimeout(240_000);

for (const look of [1, 0]) test(`12-3 from start to finish (look ${look})`, async ({ page }) => {
  const errors = await openSea(page, '12-3', look), r = await playRoute(page, 'bahamas-3.route.js');
  clean(r, errors); expect(r.ret).toMatchObject({ tank: true, up: 1, gull: [1, false], gates: [true, true, true], boat: 'moor', lost: 0 }); expect((r.ret as { met: number }).met, 'he has said good morning to all nine').toBe(9); expect(r.secs, 'seconds, the robot').toBeLessThan(300);
});

test('12-3: every secret can be reached: Desmond’s lunch place, what Pancake smells, the basket', async ({ page }) => {
  const errors = await openSea(page, '12-3', 1); await page.addScriptTag({ path: 'tests/e2e/bahamas-3.route.js' }); const r = await playRoute(page, 'bahamas-3.secrets.js');
  expect(r.err, r.log.slice(-8).join('\n')).toBeNull(); expect(r.secrets).toEqual([true, true, true]); expect(errors).toEqual([]);
});

test('12-3: ask first; nobody swims through the tide cut alone; a gate stays shut; a pig comes back for him', async ({ page }) => {
  await openSea(page, '12-3', 0);
  const x = await page.evaluate(() => {
    type Pigs = { bag: boolean; throws: number; pigs: [string, number, number, number, number][] }; const k = (window as unknown as Win).__k11, pigs = () => (k.sea().toys as unknown as Record<string, Pigs>)['exuma-pigs'], hearts = () => k.petWorld().P.hp; k.freeze(false);
    k.seaPut(10, 6); k.step(40, {}); k.step(30, { fire: true, tapFire: true }); const early = pigs().throws, bag0 = pigs().bag;   /* he has not said good morning yet */
    k.seaPut(17, 6); k.step(60, {}); k.step(30, { fire: true, tapFire: true }); const thrown = pigs().throws, h0 = hearts();
    k.seaPut(76, 8); k.step(500, { right: true }); const cut = k.probe().x / 16, dumpling = pigs().pigs[1]![1]; k.step(400, {}); const near = Math.abs(pigs().pigs[1]![1] - k.probe().x / 16);
    k.seaPut(203, 6); k.step(240, { right: true, jump: true }); const gate = k.probe().x / 16, h1 = hearts(); k.freeze(true); return { early, bag0, thrown, cut, dumpling, near, gate, h0, h1 };
  });
  expect(x.bag0).toBe(false); expect(x.early, 'no carrots before the good morning').toBe(0); expect(x.thrown).toBeGreaterThan(0);
  expect(x.cut, 'nobody swims through the tide cut').toBeLessThan(78); expect(x.near, 'she comes back for him').toBeLessThan(6);
  expect(x.gate, 'a gate is a gate').toBeLessThan(206); expect(x.h1).toBe(x.h0);
});

type Hand = { toss(d: number, up?: number): void; board(i: number): void; chase(l: number[], c: number, ok?: () => boolean): void; wall(i: number, c: number, d: number): void; big(c: number, to: number): void; X(): number };
type Robot = { walk(c: number, o?: object): void; wait(n: number): void; until(f: () => boolean, n: number): void; hold(k: object, n: number): void; frame(k: object): void; P(): { onGround: boolean }; S(): { in: boolean } };

test('12-3: the gull borrows the whole bag and gives it back; who goes back gets it at once; a boy who never jumps gets over all the same, and on Hard it costs him something', async ({ page }) => {
  for (const tough of ['easy', 'medium', 'hard']) {
    await openSea(page, '12-3', 1, tough); await page.addScriptTag({ path: 'tests/e2e/bahamas-3.route.js' });
    const x = await page.evaluate(() => {
      type Toys = { bag: boolean; st: string; leg: number; hits: number; pigs: [string, number, number, number, number][] }; const w = window as unknown as Win & { pigHands(r: unknown): Hand }, k = w.__k11, R = w.seaBot() as unknown as Robot, toy = (n: string) => (k.sea().toys as unknown as Record<string, Toys>)['exuma-' + n]!; k.freeze(false); const H = w.pigHands(R);
      k.seaPut(20, 6); R.wait(40); k.seaPut(243, 6); R.wait(40); const had = toy('pigs').bag; H.board(9); R.until(() => toy('thief').bag, 200); const gone = toy('pigs').bag;
      for (let i = 0; i < 900 && H.X() > 240 * 16; i++) R.frame({ left: true, jump: i % 50 < 30 }); const back = toy('pigs').bag;   /* he wants to go back for the basket: only borrowed */
      R.walk(243); H.board(9); const hp = k.petWorld().P.hp; let low = hp, t = 0, pier = false;
      for (; t < 14000 && H.X() < 301 * 16; t++) {   /* he only climbs back on; he never jumps over anything */
        const D = toy('pigs').pigs[9]![1] * 16, C = toy('pigs').pigs[10]![1] * 16, X = H.X(), d = (Math.abs(D - X) < Math.abs(C - X) ? D : C) - X, P = k.petWorld().P as unknown as { hp: number; y: number }, wall = X > 268.4 * 16 && X < 272.4 * 16 && P.y > 30, on = R.P().onGround, wet = R.S().in, top = X > 271.6 * 16 && X < 276 * 16 && P.y < 80; pier = pier || top; low = Math.min(low, P.hp);
        const low2 = on && !wet && !wall && !top && P.y > 104; R.frame({ right: wall || top || d > 8, left: !wall && !top && d < -10, up: wet, jump: wall ? t % 80 < 46 : wet ? Math.abs(d) < 40 && t % 60 > 34 : low2 && Math.abs(d) < 50 && t % 60 < 24 });
      }
      const over = H.X() / 16, hits = toy('pigs').hits; R.walk(305, { wet: 1 }); R.until(() => toy('pigs').bag, 900); const given = toy('pigs').bag; k.freeze(true); return { had, gone, back, hp, low, pier, over, hits, given, secs: Math.round(t / 60) };
    });
    expect(x, tough).toMatchObject({ had: true, gone: false, back: true, pier: true, given: true }); expect(x.over, tough + ': he is over').toBeGreaterThan(300); expect(x.hits, 'and the posts have met him').toBeGreaterThan(0); if (tough !== 'hard') expect(x.low, 'no hearts').toBe(x.hp); else expect(x.low).toBeLessThan(x.hp); expect(x.secs, tough + ': and he is not kept there for ever').toBeLessThan(tough === 'hard' ? 90 : 30);
  }
});

test('12-3: the second tank has a hole: shaken water runs out; a carrot brings a bigger pig, and she can do it again', async ({ page }) => {
  await openSea(page, '12-3', 0); await page.addScriptTag({ path: 'tests/e2e/bahamas-3.route.js' });
  const x = await page.evaluate(() => {
    type Tank = { have: number[]; big: string | null; rides: number; my: number }; const w = window as unknown as Win & { pigHands(r: unknown): Hand }, k = w.__k11, R = w.seaBot() as unknown as Robot, tank = () => (k.sea().toys as unknown as Record<string, Tank>)['exuma-tank']!; k.freeze(false); const H = w.pigHands(R);
    k.seaPut(20, 6); R.wait(40); k.seaPut(307, 6); R.wait(40); let n = 0; for (; n < 10 && !tank().big; n++) { H.toss(1, 1); R.wait(80); } let top = 999; for (let i = 0; i < 1200 && tank().big; i++) { R.wait(1); top = Math.min(top, tank().my); }   /* thrown over the wall: the bathtub flies without him, and comes back */
    const alone = { rides: tank().rides, top, big: tank().big, at: H.X() / 16 }; H.big(314, 319.9); const y = k.probe().y, at = H.X() / 16; R.until(() => !tank().big, 600); R.wait(900); k.freeze(true); return { n, alone, at, y, rides: tank().rides, have: tank().have[1] };
  });
  expect(x.n, 'one high throw does it, or a few').toBeLessThan(10); expect(x.alone.top, 'up it went').toBeLessThan(-100); expect(x.alone).toMatchObject({ rides: 0, big: null }); expect(x.alone.at).toBeLessThan(311);
  expect(x.at, 'he is on the cliff').toBeGreaterThan(319); expect(x.y).toBeLessThan(0); expect(x.rides).toBe(1); expect(x.have, 'a hole is a hole').toBe(0);
});

/* 2026-12-26, found in Firefox: the sand goes down under the pigs, so whoever walked on stayed "on the ground" and went in under them, 26 to 38 times out of 40; the robot was
   only lucky in the other browsers. A finished bridge is one steady deck, and it catches him when he walks onto it */
test('12-3: a finished bridge of three pigs holds him, however he walks and from both sides; without it he is in the water', async ({ page }) => {
  await openSea(page, '12-3', 0); await page.addScriptTag({ path: 'tests/e2e/bahamas-3.route.js' });
  const r = await page.evaluate(() => {
    const w = window as unknown as Win & { seaBot(): Robot; pigHands(R: Robot): Hand & { bridge(): void } }, k = w.__k11; k.freeze(false);
    type Pig = { gang: string; slot: number; home: boolean; x: number; k: number; stay: number }; type Toy = { name: string; o: { pigs: Pig[]; slots: number[]; across: boolean } };
    const o = (k.petWorld() as unknown as { L: { s2: { sea: { toys: Toy[] } } } }).L.s2.sea.toys.find((t) => t.name === 'exuma-pigs')!.o, B = o.pigs.filter((p) => p.gang === 'bridge'), small = o.pigs.filter((p) => p.k < 0.7)[0]!;
    const P = () => k.petWorld().P as unknown as { x: number; y: number; h: number }, K = k as unknown as { place(x: number, y: number): void };
    const made = (yes: boolean) => { o.across = false; small.x = 213 * 16; small.stay = 1e6; B.forEach((p, i) => { p.home = yes; p.slot = yes ? o.slots[i]! : 0; if (yes) p.x = p.slot; }); };
    const cross = (dir: number, go: (f: number) => boolean, a: number, yes: boolean) => { made(yes); K.place((dir > 0 ? 213 : 229) * 16 + a * 1.7, 112 - P().h - 1); for (let i = 0; i < 20 + a * 5; i++) k.step(1, {}); let f = 0; for (; f < 1500 && (dir > 0 ? P().x < 227.4 * 16 : P().x > 216 * 16); f++) { made(yes); k.step(1, { right: dir > 0 && go(f), left: dir < 0 && go(f) }); if (P().y + P().h > 127) return 'wet'; } return f < 1500 ? 'over' : 'stuck'; };
    const ways: Record<string, (f: number) => boolean> = { run: () => true, tap: (f) => f % 14 < 7, creep: (f) => f % 5 < 2, stop: (f) => f % 60 < 24 }, out: Record<string, number> = {};
    for (const [n, go] of Object.entries(ways)) for (const dir of [1, -1]) for (let a = 0; a < 12; a++) { const q = cross(dir, go, a, true); out[q] = (out[q] || 0) + 1; if (q !== 'over') out[`${n} ${dir}`] = a; }
    const none = cross(1, () => true, 3, false); k.freeze(true); return { out, none };
  });
  expect(r.out).toEqual({ over: 96 }); expect(r.none, 'no bridge, no way over').toBe('wet');
});
