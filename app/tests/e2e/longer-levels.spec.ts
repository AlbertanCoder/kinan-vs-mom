import { expect, test } from '@playwright/test';
import { boot, explore, run, type Win } from './long-level-robot';

/* 1-5 to 2-4 are places to look around in too (2026-12-25; an outside look at the game: a robot runs through them in 14 to 22 seconds). Each got a new part
   between its second flag and its old ending: a robot with real keys runs the whole level, an explorer finds everything there is in the new part, and
   every toy of it is played with. Their scenery: index.html, block "THE PLACES OF THE LONGER LEVELS". */
const NEW: { id: string; from: number; to: number; cols: number }[] = [
  { id: '1-5', from: 135, to: 288, cols: 316 },
  { id: '1-6', from: 162, to: 269, cols: 297 },
  { id: '1-7', from: 162, to: 269, cols: 297 },
  { id: '1-8', from: 189, to: 296, cols: 324 },
  { id: '2-1', from: 162, to: 269, cols: 297 }
];

for (const look of [1, 0]) {
  test.describe(look ? 'the longer levels, new look' : 'the longer levels, original look', () => {
    for (const lv of NEW) {
      test(`${lv.id}: a runner with real keys is on his way for at least 24 seconds, and never falls`, async ({ page }) => {
        test.setTimeout(90000);
        const errors = await boot(page, look);
        const r = await run(page, lv.id);
        expect(r.cleared, 'he reaches the goal').toBe(true);
        expect([r.falls, r.deaths], 'he never falls and never starts over').toEqual([0, 0]);
        expect(r.sec).toBeGreaterThanOrEqual(24); expect(r.sec).toBeLessThanOrEqual(45);
        /* a fall never costs a runner more than 12 seconds: from every hole back to the flag before it (or the start) */
        const [flags, pits] = await page.evaluate((id) => { const w = window as unknown as Win, L = w.__k11.petWorld().L, H = w.KinanLevels.get(id).heights; return [[L.checkpoint, ...(L.fun ? L.fun.flags : [])].map((f) => f.tx).sort((a, b) => a - b), H.map((h, c) => (h === null && H[c - 1] !== null ? c : -1)).filter((c) => c >= 0)]; }, lv.id);
        for (const c of pits.filter((q) => q >= lv.from)) { const f = flags.filter((x) => x <= c).pop() as number; expect(r.passed['c' + c] - r.passed[f], `the hole at ${c}, the flag at ${f}`).toBeLessThanOrEqual(12); }
        expect(errors).toEqual([]);
      });

      test(`${lv.id}: every candle, gift, door and box of the new part can be had`, async ({ page }) => {
        test.setTimeout(150000);
        const errors = await boot(page, look);
        const lint = await page.evaluate((id) => { const K = (window as unknown as Win).KinanLevels, d = K.get(id); return { lint: K.lint(d), cols: d.cols, secrets: d.secrets.length, problems: K.problems() }; }, lv.id);
        expect(lint).toEqual({ lint: [], cols: lv.cols, secrets: 3, problems: [] });
        const r = await explore(page, lv.id, lv.from, lv.to);
        expect(r.spots).toBeGreaterThan(130); expect(r.candles).toBeGreaterThan(25);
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

test('1-5: the hopscotch lights up square by square and cheers after the eighth; the sprinkler wets him; a rubber duck carries him over the pool', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-5'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, toy = (n: string) => L.fun!.play.find((q) => q.kind === n)!;
    const hop = toy('hop'), spray = toy('spray'), pool = toy('pool'); let most = 0, won = 0, wet = 0;
    k.place(136 * 16, 170); k.step(10, N);
    for (let i = 0; i < 260 && P.x < 155 * 16 - 12; i++) { k.step(1, { right: true }); most = Math.max(most, hop.seen.size); won = Math.max(won, hop.won); }
    k.place(178 * 16, 120); for (let i = 0; i < 400; i++) { k.step(1, N); wet = Math.max(wet, spray.wet as number); }
    const duck = L.tw.movers.find((m) => m.look === 'duck')!; k.place(duck.x + 8, 150); k.step(40, N); const on = [Math.round(P.y + P.h), pool.in], x0 = P.x; k.step(60, N); const rode = Math.abs(P.x - x0) > 2;
    k.place(241.4 * 16, 200); k.step(20, N); return { most, won, wet, on, rode, swims: pool.in, hp: P.hp === P.max, dead: P.dead };
  });
  expect(r.most).toBeGreaterThanOrEqual(7); expect(r.won).toBeGreaterThan(0); expect(r.wet).toBeGreaterThan(0);
  expect(r).toMatchObject({ on: [192, false], rode: true, swims: true, hp: true });
  expect(errors).toEqual([]);
});

test('1-6: 3, 2, 1, CHEESE on the X: the picture on the wall is of him; the boards with a hole make him a star; the lamps go out and come back', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-6'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, toy = (n: string) => L.fun!.play.find((q) => q.kind === n)!;
    const snap = toy('snap'), face = toy('face'), run = snap.x - 40; k.place(run, 170); k.step(10, N); while (P.x < run + 90) k.step(1, { right: true }); k.drawOnce(); const byTheWay = !!snap.pic && !snap.good;
    k.place(snap.x + 3, 170); k.step(200, N); k.drawOnce(); const pic = snap.pic as HTMLCanvasElement, D = pic.getContext('2d')!.getImageData(0, 0, pic.width, pic.height).data, seen = new Set<number>(); for (let i = 0; i < D.length; i += 4) seen.add((D[i] >> 3) * 1024 + (D[i + 1] >> 3) * 32 + (D[i + 2] >> 3));
    const said: number[] = []; let star = 0; for (let i = 0; i < 3; i++) { k.place(face.x + i * 48 + 12, 150); for (let n = 0; n < 60; n++) { k.step(1, N); star = Math.max(star, face.won); } said.push(face.seen.size); }
    const rigs = L.tw.movers.filter((m) => m.look === 'rig'), off = new Set<number>(), on = new Set<number>(); for (let i = 0; i < 260; i++) { k.step(1, N); rigs.forEach((m, j) => (m.off ? off : on).add(j)); }
    return { byTheWay, good: snap.good, colours: seen.size, said, star, rigs: rigs.length, off: off.size, on: on.size };
  });
  expect(r).toMatchObject({ byTheWay: true, good: true, said: [1, 2, 0], rigs: 3, off: 3, on: 3 }); expect(r.colours).toBeGreaterThan(12); expect(r.star).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('1-7: the big white canvas fills with colour where he walks, and only there; walked along to its end it is a masterpiece', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-7'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, q = L.fun!.play.find((t) => t.kind === 'mural')!, done = (): number => (q.c as number[]).filter((v) => v > 0).length;
    k.place(q.x - 30, 170); k.step(20, N); const none = done(); while (P.x < q.x + 190) k.step(1, { right: true }); const half = done(), wonHalf = q.won; let won = 0; while (P.x < q.x + q.w * 16) { k.step(1, { right: true }); won = Math.max(won, q.won); }
    k.step(1, N); k.drawOnce(); return { none, half, wonHalf, won: won > 0, all: done() === q.w * 2 };
  });
  expect(r).toMatchObject({ none: 0, wonHalf: 0, won: true, all: true }); expect(r.half).toBeGreaterThan(20); expect(r.half).toBeLessThan(30);
  expect(errors).toEqual([]);
});

test('1-8: the pans in the kitchen ring one by one, the big switch lights BROADWAY, an umbrella throws him to the next one and over to the balcony', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('1-8'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, toy = (n: string) => L.fun!.play.find((q) => q.kind === n)!;
    const pans = toy('pans'), rang: number[] = [], lights = toy('lights'), heads = pans.p as { x: number; y: number }[]; let bravo = 0;
    for (const p of heads) { k.place(pans.x + p.x - 5, pans.y + p.y + 4); k.step(2, N); rang.push(pans.seen.size); bravo = Math.max(bravo, pans.won); k.place(pans.x + p.x - 5, 170); k.step(3, N); }
    k.place(lights.x - 30, 170); k.step(20, N); const dark = lights.n; k.step(20, { right: true }); k.step(150, N); const lit = lights.n as number;
    const U = L.tw.movers.filter((m) => m.look === 'brolly'), tops: number[] = []; k.place(U[0].x - 30, 100); let up = false; P.vx = 3;
    for (let i = 0; i < 200 && P.x < 293 * 16; i++) { k.step(1, { right: true }); if (P.vy < -9 && !up) tops.push(Math.round(P.x / 16)); up = P.vy < -2; }
    k.step(30, N); return { rang, bravo: bravo > 0, dark, lit, umbrellas: U.length, tops, feet: P.y + P.h, dead: P.dead };
  });
  expect(r.rang).toEqual([1, 2, 3, 4, 5, 6, 7, 0]); expect(r).toMatchObject({ bravo: true, dark: 0, lit: 24, umbrellas: 3, feet: 80 }); expect(r.tops.length).toBe(3);
  expect(errors).toEqual([]);
});

test('2-1: every bus honks its own note, the bus wash foams him up and lets him out clean, a soap bubble carries him and pops, the crane\'s bus takes him over the hole', async ({ page }) => {
  const errors = await boot(page, 1);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('2-1'); k.storyStop(); k.clearFoes(); k.freeze(false);
    const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, toy = (n: string) => L.fun!.play.find((q) => q.kind === n)!;
    const horns = toy('horns'), wash = toy('wash'), honked: number[] = [];
    for (const b of horns.b as { x0: number; x1: number; y: number }[]) { k.place((b.x0 + b.x1) / 2 - 5, b.y - 40); k.step(40, N); honked.push(horns.seen.size); } const choir = horns.won > 0;
    k.place(wash.x + 20, 170); k.step(30, N); const foam = wash.n as number; k.step(110, { right: true }); const clean = wash.clean as number > 0;
    const soap = L.tw.movers.find((m) => m.look === 'soap')!; k.place(soap.x + 18, soap.y - 30); k.step(24, N); const on = P.y + P.h === soap.y; k.step(60, N); const popped = !!soap.off;
    const bus = L.tw.movers.find((m) => m.look === 'crane')!; for (let i = 0; i < 400 && bus.x > 233 * 16 + 2; i++) k.step(1, N); k.place(bus.x + 18, bus.y - 28); k.step(20, N); const x0 = P.x; k.step(90, N);
    return { honked, choir, foam, clean, on, popped, over: P.x - x0, riding: P.y + P.h === bus.y, dead: !!P.dead };
  });
  expect(r).toMatchObject({ honked: [1, 2, 3, 0], choir: true, clean: true, on: true, popped: true, riding: true, dead: false }); expect(r.foam).toBeGreaterThan(20); expect(r.over).toBeGreaterThan(40);
  expect(errors).toEqual([]);
});
