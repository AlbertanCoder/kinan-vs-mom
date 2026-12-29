/* Going on (2026-12-25, the Inspector's list for Worlds 1 to 15): PLAY after a win goes on to the next level; leaving a level in the middle keeps the last flag;
   a talk holds him for a few seconds at most. */
import { expect, test, type Page } from '@playwright/test';

/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const all = Array.from({ length: 165 }, (_, i) => i + 1);
async function open(page: Page, extra: object) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(String(e)));
  await page.addInitScript((x) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', JSON.stringify(x)); }, { unlocked: 60, beaten: [1], introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, ...extra });
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; }); return errors;
}
const map = (page: Page) => page.waitForFunction(() => { const K = (window as any).KINAN, s = K && K.state(); return s && s.mounted && !s.fly && !s.busy && !s.banner; }, undefined, { timeout: 60_000 });

test('every level of Worlds 1 to 15 with a flag: left in the middle, opened again, he stands at his flag, alive, and can go on', async ({ page }) => {
  test.setTimeout(400_000); const errors = await open(page, { beaten: all });
  const r = await page.evaluate(() => {
    const k = (window as any).__k11, K = (window as any).KinanLevels, bad: string[] = [], none: string[] = []; let n = 0, extra = 0;
    const ids: string[] = []; for (let w = 1; w <= 15; w++) for (const s of ['1', '2', '3', '4', '5', 'fort', '6', 'secret', '7', '8', 'castle']) if (K.get(`${w}-${s}`)) ids.push(`${w}-${s}`);
    const still = { left: false, right: false, up: false, down: false, jump: false };
    for (const id of ids) {
      k.playLevel(id); k.storyStop && k.storyStop(); k.freeze(true); const fun = k.petWorld().L.fun, more = fun ? fun.flags.map((q: any) => [q.x, (q.ty - 1) * 16, 1]) : [], last = k.flagSpots().slice(-1), at = last.concat(more); if (!at.length) { none.push(id); continue; }
      for (const q of at) { k.playLevel(id); k.storyStop && k.storyStop(); k.freeze(true); k.place(q[0] + 2, q[1] - 2); k.freeze(false); k.step(3, still); const f = k.wflag(); if (!f || f.id !== id) { bad.push(id + ' not kept'); continue; }
      k.playLevel(id); const back = k.xflagBack(id); k.storyStop && k.storyStop(); if (!back) { bad.push(id + ' not given back'); continue; }
      const p0 = k.petWorld().P, x0 = p0.x, hp = p0.hp; k.step(75, still); const p = k.petWorld().P; n++;
      if (p.dead) bad.push(id + ' dead'); else if (p.hp < hp) bad.push(id + ' hurt'); else if (Math.abs(p.x - x0) > 40 || Math.abs(x0 - f.x) > 40) bad.push(id + ' moved ' + Math.round(p.x - x0));
      let far = x0; for (let i = 0; i < 40; i++) { k.step(1, { right: true }); far = Math.max(far, k.petWorld().P.x); } if (!(far > x0 + 14)) bad.push(id + ' stuck at ' + Math.round(far - x0)); k.step(1, still);
      if (q[2]) extra++; }
    }
    return { bad, none, n, extra };
  });
  console.log(`flags given back: ${r.n} (${r.extra} of them the extra ones); levels without a flag: ${r.none.join(' ') || 'none'}`);
  expect(r.bad).toEqual([]); expect(r.n).toBeGreaterThan(140); expect(errors).toEqual([]);
});

test('after a win PLAY says NEXT and starts the next level; a step on the map makes it PLAY again', async ({ page }) => {
  test.setTimeout(150_000); const errors = await open(page, { wmap: { w: 1, at: 1 }, levelsBeaten: { '1-1': 1, '1-2': 1 }, beaten: [1, 2] });
  await page.evaluate(() => document.getElementById('startBtn')!.click()); await map(page); await expect(page.locator('#owPlay')).toHaveText('Play');
  await page.evaluate(() => (window as any).KINAN.play()); await page.waitForFunction(() => document.getElementById('screen')!.hidden, undefined, { timeout: 30_000 });
  await page.evaluate(() => { const k = (window as any).__k11; k.storyStop(); k.freeze(false); k.winLevel(); }); await page.waitForFunction(() => { const K = (window as any).KINAN; return !!K && K.state().mounted; }, undefined, { timeout: 60_000 }); await map(page);
  expect(await page.evaluate(() => (window as any).KINAN.state().at)).toBe(1); await expect(page.locator('#owPlay')).toHaveText('Next');
  await page.evaluate(() => { (window as any).KINAN.speed(4); document.getElementById('owPlay')!.click(); });
  await page.waitForFunction(() => document.getElementById('screen')!.hidden, undefined, { timeout: 40_000 }); expect(await page.evaluate(() => (window as any).__k11.levelId())).toBe('1-3');
  expect(errors).toEqual([]);
});

test('Worlds 13 to 15: a talk never holds him longer than 5 seconds', async ({ page }) => {
  test.setTimeout(200_000); const errors = await open(page, { beaten: all });
  const r = await page.evaluate(() => {
    const k = (window as any).__k11, out: Record<string, number> = {};
    for (const [id, col] of [['13-1', 61], ['13-3', 2], ['14-1', 63], ['14-4', 2], ['15-1', 64], ['15-2', 2]] as [string, number][]) {
      k.playLevel(id); k.freeze(false); k.step(30, { left: false, right: false }); const fy = k.petWorld().P.y; if (col > 4) k.place(col * 16, fy); let still = 0, worst = 0, last = k.petWorld().P.x;
      for (let i = 0; i < 700; i++) { k.step(1, { right: true }); const x = k.petWorld().P.x; still = x > last + 0.01 ? 0 : still + 1; worst = Math.max(worst, still); last = x; if (k.petWorld().P.dead) break; } out[id] = worst; k.step(1, { right: false });
    } return out;
  });
  console.log('longest stand in frames: ' + JSON.stringify(r)); expect(Math.max(...Object.values(r))).toBeLessThan(300); expect(errors).toEqual([]);
});

test('1-1 to 1-4: each of their new flags is kept when he leaves in the middle, and gives him back there', async ({ page }) => {
  test.setTimeout(150_000); const errors = await open(page, { beaten: all });
  const r = await page.evaluate(() => {
    const k = (window as any).__k11, bad: string[] = []; let n = 0; const still = { left: false, right: false, up: false, down: false, jump: false };
    for (const id of ['1-1', '1-2', '1-3', '1-4']) for (let i = 0; ; i++) {
      k.playLevel(id); k.storyStop(); k.freeze(false); k.step(5, still); const q = k.petWorld().L.fun.flags[i]; if (!q) break; n++;
      k.place(q.x + 3, (q.ty - 1) * 16); k.step(3, still); const F = k.wflag(); if (!F || F.id !== id || Math.abs(F.x - q.x) > 1) { bad.push(`${id} flag ${i} not kept`); continue; }
      k.playLevel(id); k.step(2, still); if (!k.xflagBack(id) || Math.abs(k.petWorld().P.x - q.x) > 2) bad.push(`${id} flag ${i} not given back`);
      k.step(60, still); const P = k.petWorld().P; if (P.dead || Math.abs(P.x - q.x) > 20) bad.push(`${id} flag ${i}: he does not stand there`);
    }
    return { bad, n };
  });
  expect(r.bad).toEqual([]); expect(r.n).toBe(10); expect(errors).toEqual([]);
});
