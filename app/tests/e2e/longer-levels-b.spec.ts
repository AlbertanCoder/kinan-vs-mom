import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/* 2-5 to 2-8 and 3-1 to 3-8 are long enough to be a place, too (2026-12-25; a blind reviewer: "too short and too easy, a simple robot runs through most of them
   in 14 to 31 s"). Each got a new place with something to play with and, behind a flag in its last third, one little test of its own idea. Here a robot that thinks a
   second ahead plays each from the start to the goal with real keys, an explorer tries every jump in the new parts, and both looks are drawn from end to end. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&cuts=0`;
/* parts: the new columns (docs/LEVEL-AUTHORING.md §4.4b); test: the flag in front of the test of skill, the last column of it; was: how long the robot needed before */
type Level = { id: string; cols: number; parts: [number, number][]; flag: number; was: number; via?: number[][]; left?: string };
const LEVELS: Level[] = [
  { id: '2-5', cols: 291, parts: [[57, 118], [224, 263]], flag: 225, was: 15.9 },
  { id: '2-6', cols: 297, parts: [[52, 101], [239, 269]], flag: 240, was: 18.1 },
  { id: '2-7', cols: 304, parts: [[54, 113], [249, 276]], flag: 250, was: 19.4 },
  { id: '3-1', cols: 297, parts: [[79, 131], [242, 269]], flag: 243, was: 18.9 },
  { id: '3-2', cols: 297, parts: [[70, 122], [242, 269]], flag: 243, was: 19.0, via: [[51, 8], [56, 6, 60]] },
  { id: '3-5', cols: 297, parts: [[79, 131], [246, 273]], flag: 247, was: 20.4 }
];

type Run = { sec: number; cleared: boolean; falls: number; deaths: number; hurt: number; passed: Record<string, number>; log: unknown[] };
type Found = { spots: number; movers: number; onMovers: number; candles: number; missedCandles: number[][]; missedGifts: unknown[][]; boards: number[][]; slabs: number[][] };
type Zone = { at: number[][]; say: unknown; end: string; seen: Set<number>; lit: number[]; won: number };
type P0 = { x: number; y: number; w: number; h: number; vx: number; vy: number; hp: number; inv: number };
type Dev = {
  playLevel: (id: string) => unknown; storyStop: () => void; clearFoes: () => void; freeze: (on: boolean) => unknown; place: (x: number, y: number) => unknown; lookNow: () => unknown; drawOnce: () => void;
  step: (n: number, h?: Record<string, unknown>) => unknown; levelInfo: () => { cleared: boolean; checkpointHit: boolean };
  petWorld: () => { P: P0; L: { falls?: number; fun: { flags: { tx: number }[]; play: Zone[] | null } | null } };
};
type Win = { __k11: Dev; __pilot: (id: string, o: unknown) => Run; __explore: (id: string, a: number, b: number) => Found; KinanLevels: { ready: boolean; get: (id: string) => { cols: number; secrets: unknown[]; heights: (number | null)[]; flags?: number[][]; checkpoint?: { col: number } }; lint: (d: unknown) => string[]; problems: () => string[] } };

async function boot(page: Page, look: number): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (m: ConsoleMessage) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
    localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 60, beaten: [1, 2, 3], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true, levelsBeaten: { '1-1': 1 }, bTour: 1 }));
  });
  await page.goto(`${BASE}&look=${look}`);
  await page.waitForFunction(() => { const w = window as unknown as Win; return typeof w.__k11 === 'object' && !!w.KinanLevels && w.KinanLevels.ready; });
  await page.addScriptTag({ path: 'tests/e2e/longer-levels.robot.js' });
  return errors;
}

for (const lv of LEVELS) {
  test.describe(lv.id, () => {
    test(`${lv.id}: a robot with real keys gets from the start to the goal on Medium, and is on his way for longer than before`, async ({ page }) => {
      test.setTimeout(120000);
      const errors = await boot(page, 1), r = await page.evaluate(([id, via]) => (window as unknown as Win).__pilot(id as string, { via: via || [] }), [lv.id, lv.via] as const);
      expect(r.cleared, `he reaches the goal: ${JSON.stringify(r.log)}`).toBe(true);
      expect(r.deaths, 'he never has to start over').toBe(0);
      expect(r.sec).toBeGreaterThanOrEqual(24); expect(r.sec).toBeGreaterThan(lv.was + 4); expect(r.sec).toBeLessThanOrEqual(50);
      expect(r.passed[lv.flag], 'the flag before the test of skill').toBeGreaterThan(0);
      expect(errors).toEqual([]);
    });

    test(`${lv.id}: the level check is happy, and every candle, gift and box of the new parts can be had`, async ({ page }) => {
      test.setTimeout(180000);
      const errors = await boot(page, 1);
      const lint = await page.evaluate((id) => { const K = (window as unknown as Win).KinanLevels, d = K.get(id); return { lint: K.lint(d), cols: d.cols, secrets: d.secrets.length, problems: K.problems(), flags: [d.checkpoint!.col, ...(d.flags || []).map((f) => f[0])] }; }, lv.id);
      expect(lint).toMatchObject({ lint: [], cols: lv.cols, secrets: 3, problems: [] }); expect(lint.flags).toContain(lv.flag); expect(lv.cols).toBeGreaterThanOrEqual(280);
      let candles = 0;
      for (const [a, b] of lv.parts) {
        const r = await page.evaluate(([id, x, y]) => (window as unknown as Win).__explore(id as string, x as number, y as number), [lv.id, a, b] as const); candles += r.candles;
        expect({ candles: r.missedCandles, gifts: r.missedGifts, boards: r.boards, slabs: r.slabs, movers: r.movers === 0 || r.onMovers >= 0 }, `columns ${a} to ${b}`).toEqual({ candles: [], gifts: [], boards: [], slabs: [], movers: true });
      }
      expect(candles).toBeGreaterThan(25); expect(errors).toEqual([]);
    });

    test(`${lv.id}: a fall in the test of skill brings him back to the flag right before it`, async ({ page }) => {
      const errors = await boot(page, 1);
      const r = await page.evaluate(([id, flag, end]) => {
        const w = window as unknown as Win, k = w.__k11; k.playLevel(id as string); k.storyStop(); k.clearFoes(); k.freeze(false); const N = { right: false, left: false, jump: false }, { P, L } = k.petWorld(), H = w.KinanLevels.get(id as string).heights;
        k.place((flag as number) * 16 - 20, 150); k.step(12, N); for (let i = 0; i < 40 && P.x < (flag as number) * 16 + 4; i++) k.step(1, { ...N, right: true });
        let pit = flag as number; while (pit < (end as number) && H[pit] !== null) pit++; const hp = P.hp; P.inv = 0; k.place(pit * 16 + 10, 200); for (let i = 0; i < 90 && !L.falls; i++) k.step(1, N); k.step(2, N);
        return { pit, falls: L.falls, at: Math.round(P.x / 16), hp: hp - P.hp };
      }, [lv.id, lv.flag, lv.parts[lv.parts.length - 1][1]] as const);
      expect(r.falls, `the hole at ${r.pit}`).toBe(1); expect(r.at).toBe(lv.flag); expect(errors).toEqual([]);
    });

    test(`${lv.id}: what there is to touch answers, and all of it is a cheer`, async ({ page }) => {
      const errors = await boot(page, 1);
      const r = await page.evaluate((id) => {
        const k = (window as unknown as Win).__k11; k.playLevel(id); k.storyStop(); k.clearFoes(); k.freeze(false); const { P, L } = k.petWorld(), N = { right: false, left: false, jump: false }, out: { boxes: number; heard: number; cheer: boolean; hp: number }[] = [], hp = P.hp;
        for (const Q of L.fun!.play || []) { let heard = 0; for (let i = 0; i < Q.at.length; i++) { k.place(3 * 16, 160); k.step(2, N); const [a, b, c, d] = Q.at[i]; let hit = false; for (const y of [b - 17, b - 4, d - 17, d - 40]) { if (hit) break; k.place((a + c) / 2 - 5, y); P.vy = 1; for (let n = 0; n < 40 && !hit; n++) { k.step(1, N); if (Q.lit[i] > 0) hit = true; } } if (hit) heard++; } out.push({ boxes: Q.at.length, heard, cheer: Q.won > 0, hp: hp - P.hp }); }
        return out;
      }, lv.id);
      expect(r.length, 'something to play with').toBeGreaterThan(0); for (const q of r) expect(q).toEqual({ boxes: q.boxes, heard: q.boxes, cheer: true, hp: 0 });
      expect(errors).toEqual([]);
    });

    for (const look of [1, 0]) test(`${lv.id}: drawn from end to end without a slip, ${look ? 'new' : 'original'} look`, async ({ page }) => {
      const errors = await boot(page, look);
      await page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); k.storyStop(); }, lv.id);
      if (look) await page.waitForFunction(() => !!(window as unknown as Win).__k11.lookNow());
      await page.evaluate((cols) => { const k = (window as unknown as Win).__k11; k.freeze(true); for (let c = 4; c < cols - 4; c += 9) { k.place(c * 16, 150); k.petWorld().P.inv = 9e9; k.drawOnce(); } }, lv.cols);
      if (look) expect(await page.evaluate(() => !!(window as unknown as Win).__k11.lookNow()), 'the painting did not break').toBe(true);
      expect(errors).toEqual([]);
    });
  });
}
