import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25, a reader: "Worlds 1 to 11 ask for nothing (a robot that holds right and jumps gets through), World 12 asks for everything at once". Now each numbered
   level of Worlds 8 and 9, and two each of Worlds 10 and 11, has one real test (`trial` in its file). Here somebody who knows it plays it with the real keys on Medium, foes and all; and somebody who
   only holds right and jumps does not always get through, or it would be no test. (That every level still has one: tests/unit/levels-registry.test.ts) */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Trial = { from: number; to: number };
type Out = { id: string; got: boolean; tries: number; falls: number; naive: number; flag: boolean; back: number };
type Win = Window & { __k11: { playLevel(id: string): void; tough(k: string): void }; KinanLevels?: { ready: boolean; list(): string[]; get(id: string): { trial?: Trial } }; __trialTest: (id: string, tough?: string, quick?: boolean) => Out };

async function open(page: Page, look = 1): Promise<string[]> {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript({ path: 'tests/e2e/late-trials.robot.js' });
  await page.goto(`${BASE}&look=${look}`);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  return errors;
}

for (const w of [8, 9, 10, 11]) {
  test(`World ${w}: the real test of every level can be done with the keys, and not by holding right`, async ({ page }) => {
    test.setTimeout(300_000);
    const errors = await open(page);
    const ids = await page.evaluate((n) => { const K = (window as unknown as Win).KinanLevels!; return K.list().filter((id) => id.startsWith(n + '-') && K.get(id).trial); }, w);
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      const o = await page.evaluate((lv) => (window as unknown as Win).__trialTest(lv), id);
      console.log(`${id}: known ${o.got ? 'over it' : 'NOT over it'} in ${o.tries} goes (${o.falls} falls) · holding right and jumping, 12 starts: ${o.naive} got through`);
      expect(o.flag, `${id}: the flag before it is a checkpoint he runs through`).toBe(true);
      expect(o.got, `${id}: somebody who knows it gets over it`).toBe(true);
      expect(o.falls, `${id}: and falls at most twice`).toBeLessThanOrEqual(2);
      expect(o.naive, `${id}: holding right and jumping is not enough every time`).toBeLessThan(id === '9-2' ? 7 : 10);   /* (9-2: its rope hung so near the far quay that 9 or 10 of 12 got over without swinging) */
      expect(o.back, `${id}: a miss puts him back at most 16 columns before it`).toBeLessThanOrEqual(16);
    }
    expect(errors).toEqual([]);
  });

  test(`World ${w}: the same tests on Easy, Medium and Hard, in the new look and the old one`, async ({ page }) => {
    test.setTimeout(400_000);
    for (const look of [1, 0]) {
      const errors = await open(page, look);
      const ids = await page.evaluate((n) => { const K = (window as unknown as Win).KinanLevels!; return K.list().filter((id) => id.startsWith(n + '-') && K.get(id).trial); }, w);
      for (const id of ids) {
        const said: string[] = [];
        for (const tough of ['easy', 'medium', 'hard']) {
          const o = await page.evaluate(([lv, t]) => (window as unknown as Win).__trialTest(lv, t, true), [id, tough]);
          said.push(`${tough} ${o.got ? 'over it' : 'NOT over it'} in ${o.tries} goes, ${o.falls} falls`);
          expect(o.flag, `${id} ${tough} look ${look}: the flag before it works`).toBe(true);
          expect(o.got, `${id} ${tough} look ${look}: somebody who knows it gets over it`).toBe(true);
          expect(o.falls, `${id} ${tough} look ${look}: and falls at most twice`).toBeLessThanOrEqual(2);
        }
        console.log(`${id} look ${look}: ${said.join(' · ')}`);
      }
      expect(errors).toEqual([]);
    }
  });
}

test('World 12 begins gently: at the first goo of 12-1 and 12-2 a miss puts him back on the bank, no heart lost; the later goo costs one as before', async ({ page }) => {
  test.setTimeout(120_000);
  const errors = await open(page);
  const r = await page.evaluate(`(() => {
    const K = window.__k11, W = () => K.petWorld(), out = {};
    const miss = (id, i) => { K.playLevel(id); K.freeze(false); K.clearFoes(); K.storyStop(); const Z = W().L.s2.hazards[i]; K.place(Z.x0 - 40, 176); K.step(20, {}); const h = W().P.hp;
      let least = h, back = false; for (let f = 0; f < 150; f++) { K.step(1, { right: f < 40 }); least = Math.min(least, W().P.hp); } back = W().P.x < Z.x0 && W().P.onGround; return { soft: !!Z.soft, lost: h - least, back }; };
    out.a = miss('12-1', 0); out.b = miss('12-1', 1); out.c = miss('12-1', 2); out.d = miss('12-2', 0); out.e = miss('12-1', 3); return out;
  })()`) as Record<string, { soft: boolean; lost: number; back: boolean }>;
  for (const k of ['a', 'b', 'c', 'd']) expect(r[k], k).toEqual({ soft: true, lost: 0, back: true });
  expect(r.e.soft).toBe(false); expect(r.e.lost, 'the later goo costs a heart').toBe(1);
  expect(errors).toEqual([]);
});
