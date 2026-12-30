import { test, expect, type Page } from '@playwright/test';

/* 2026-12-23: HOW TOUGH? (easy, medium, hard: on the title and in the Settings) and one tap on SKIP that is only one tap */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type K = { tough: (k?: string) => { id: string; hearts: number; ease: number }; playLevel: (id: string) => void; storyStop: () => void; levelInfo: () => { id: string; foes: number };
  petWorld: () => { P: { hp: number; max: number; inv: number; y: number } }; step: (n: number, hold: Record<string, boolean>) => void };
type W = Window & { __k11: K; KinanLevels: { ready: boolean } };

const open = async (page: Page) => {
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
};
const press = async (page: Page, sel: string, touch: boolean) => {   /* a real finger (or mouse) in the middle of it, wherever it is */
  const [x, y] = await page.evaluate((s) => { const r = document.querySelector(s)!.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
  if (touch) await page.touchscreen.tap(x, y); else await page.mouse.click(x, y);
};
const saved = (page: Page) => page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kinan-remaster-v1') || '{}'); return [s.tough, s.toughSet]; });

test('one tap on SKIP skips the story and does not press the Menu button under it', async ({ page }, info) => {
  const touch = !!info.project.use.hasTouch;
  await open(page);
  await page.waitForTimeout(600);
  await press(page, '#startBtn', touch);
  await expect(page.locator('#cut')).toBeVisible({ timeout: 10_000 });
  await page.waitForTimeout(700);
  await press(page, '#cutSkip', touch);
  await expect(page.locator('#cut')).toBeHidden({ timeout: 10_000 });
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 20_000 });
  await page.waitForTimeout(900);
  await expect(page.locator('button', { hasText: 'Resume' }).locator('visible=true')).toHaveCount(0);
  await press(page, '#menuBtn', touch);   /* the very next tap on Menu works */
  await expect(page.locator('button', { hasText: 'Resume' }).locator('visible=true').first()).toBeVisible();
});

test('How tough? starts on medium, is one tap on the title, is kept, and the Settings show the same', async ({ page }, info) => {
  const touch = !!info.project.use.hasTouch, errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await open(page);
  const list = async () => { if (!(await page.locator('#toughTitle').isVisible())) { if (!(await page.locator('#homeTough').isVisible())) await press(page, '#homeMore', touch); await press(page, '#homeTough', touch); } await expect(page.locator('#toughTitle')).toBeVisible(); };   /* (2026-12-28: under More) */
  const says = async (w: string) => { if (await page.locator('.hpop').count()) await press(page, '.hpop .hx', touch); await press(page, '#homeMore', touch); await expect(page.locator('#homeTough')).toContainText(w); };
  await list(); const on = (box: string) => page.locator(`${box} [aria-checked="true"]`).getAttribute('data-tough');
  expect(await on('#toughTitle')).toBe('medium');
  for (const k of ['easy', 'hard']) {
    await list(); await press(page, `#toughTitle [data-tough="${k}"]`, touch);
    await says(k === 'easy' ? 'Easy' : 'Hard'); await list(); await expect.poll(() => on('#toughTitle')).toBe(k);
    expect(await saved(page)).toEqual([k, true]);
  }
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
  await list(); expect(await on('#toughTitle')).toBe('hard');
  await press(page, '.hpop .hx', touch); await press(page, '#navSet', touch);
  expect(await on('#toughSet')).toBe('hard');
  await press(page, '#toughSet [data-tough="easy"]', touch);
  await expect.poll(() => on('#toughSet')).toBe('easy');
  await press(page, '#navGames', touch); await says('Easy'); await list(); expect(await on('#toughTitle')).toBe('easy'); await press(page, '#navSet', touch);
  for (const b of await page.locator('#toughSet .toughb').all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(36);
  expect(errors).toEqual([]);
});

test('easy, medium and hard change the hearts, the monsters and what a fall costs; easier helps in the middle of a level', async ({ page }) => {
  await open(page);
  for (const id of ['1-3', 'xmas-8']) {
    const seen: Record<string, number[]> = {};
    for (const k of ['easy', 'medium', 'hard']) {
      await page.evaluate(([i, t]) => { const q = (window as unknown as W).__k11; q.tough(t); q.playLevel(i); }, [id, k]);
      await page.waitForFunction((i) => (window as unknown as W).__k11.levelInfo().id === i, id);
      seen[k] = await page.evaluate(() => { const q = (window as unknown as W).__k11, foes = q.levelInfo().foes; q.storyStop(); const { P } = q.petWorld(); const hp = P.hp; P.inv = 0; P.y = 400; q.step(2, {}); return [hp, foes, hp - P.hp]; });
    }
    expect(seen.easy[0]).toBe(5); expect(seen.medium[0]).toBe(3); expect(seen.hard[0]).toBe(3);
    expect(seen.easy[1]).toBeLessThan(seen.medium[1]); expect(seen.hard[1]).toBe(seen.medium[1]);
    expect([seen.easy[2], seen.medium[2], seen.hard[2]]).toEqual([0, 1, 1]);
  }
  const mid = await page.evaluate(() => { const q = (window as unknown as W).__k11; q.tough('medium'); q.playLevel('1-3'); const { P } = q.petWorld(); P.hp = 1; q.tough('easy'); return [P.hp, P.max]; });
  expect(mid).toEqual([5, 5]);
});

/* 2026-12-23: the game tells him to stand on the cracked ice, where Yolanda stands herself: her take-off took a heart at once, four times a fight */
test('Yolanda the Yak: taking off right beside him costs nothing, and stepping aside is enough, on every setting', async ({ page }) => {
  await open(page);
  type Yak = { state: string; summitY: number; waves: unknown[]; C: { cx: number; top: number; tiers: { y: number }[]; f: { st: string; t: number; x: number; y: number; aim: number; pan: number[] } } };
  for (const k of ['easy', 'medium', 'hard']) {
    const r = await page.evaluate(async (t) => {
      const q = (window as unknown as W).__k11; q.tough(t); q.playLevel('xmas-27'); await new Promise((s) => setTimeout(s, 300)); q.storyStop();
      const { P, L } = q.petWorld() as unknown as { P: Record<string, number>; L: { s2: { bosses: Yak[] } } }, B = L.s2.bosses.find((b) => b.summitY != null)!, C = B.C;
      B.state = 'climb'; C.top = C.tiers.length - 2; P.x = C.cx - 60; P.y = B.summitY - P.h; P.vy = 0; q.step(4, {});
      const f = C.f; f.st = 'tell'; f.t = 40; f.y = B.summitY; f.x = P.x + P.w / 2; f.pan[Math.floor((f.x - (B as unknown as { x0: number }).x0) / 72)] = 1; P.inv = 0; const hp = P.hp;
      let n = 0; while ((f.st as string) !== 'air' && n++ < 90) q.step(1, {});
      q.step(10, {}); const off = hp - P.hp;   /* he has not moved yet */
      while ((f.st as string) === 'air' && n++ < 300) q.step(1, { right: P.x + P.w / 2 < f.aim + 48 });
      return { off, down: hp - P.hp, then: f.st };
    }, k);
    expect(r, k).toEqual({ off: 0, down: 0, then: 'sunk' });
  }
});

/* 2026-12-23: the summit bosses had no help at all, however often he lost to them */
test('a summit boss gets slower and sleepier from the third lost try, three steps at most, and only that boss', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    type B = { state: string; summitY: number; x0: number; losses?: number; bubbles: { x: number; y: number; vx: number; vy: number; t: number }[] };
    const q = (window as unknown as W).__k11, out: Record<string, number[]> = {};
    for (const t of ['easy', 'medium']) {
      q.tough(t); q.playLevel('xmas-25'); await new Promise((s) => setTimeout(s, 300)); q.storyStop();
      const { P, L } = q.petWorld() as unknown as { P: Record<string, number | boolean>; L: { s2: { bosses: B[] } } }, b = L.s2.bosses.find((x) => x.summitY != null)!;
      out[t] = [];
      for (let k = 0; k < 7; k++) {
        for (let n = 0; b.state !== 'crab' && n < 200; n++) { b.state = 'rise'; P.hp = 5; P.x = b.x0 + 30; P.y = b.summitY - (P.h as number) - 1; P.vy = 0; q.step(3, {}); }
        q.storyStop(); q.step(12, {}); q.step(2, { left: false, right: true }); q.step(1, { left: false, right: false });   /* (after a lost try the game waits, safe, until he moves again) */
        const had = b.losses || 0;
        for (let n = 0; (b.losses || 0) === had && n < 400; n++) {   /* his last heart, and one of the squirrel's own snowballs right on him */
          if (!P.dead) { P.inv = 0; P.hp = 1; b.bubbles.push({ x: (P.x as number) + 5, y: (P.y as number) + 8, vx: 0, vy: 0, t: 0 }); }
          q.step(1, {});
        }
        out[t].push(Math.round(q.tough().ease * 100));
      }
    }
    return out;
  });
  expect(r.medium).toEqual([100, 100, 117, 134, 151, 151, 151]);
  expect(r.easy).toEqual([100, 117, 134, 151, 151, 151, 151]);
});

/* 2026-12-23: after a fall he was put back right at the edge; with the run button still held he fell in three times in a second */
test('a fall into a crack puts him back with room for a run-up, never at the very edge', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(async () => {
    type P = Record<string, number | boolean>;
    const q = (window as unknown as W).__k11, out: string[] = [];
    for (const id of ['xmas-9', 'xmas-14', '13-2']) {
      q.tough('medium'); q.playLevel(id); await new Promise((s) => setTimeout(s, 300)); q.storyStop();
      const { P, L } = q.petWorld() as unknown as { P: P; L: { w: number; g: number[]; up: number; s2: { hazards: { x0: number; x1: number }[] } } };
      const solid = (c: number, r: number) => { const v = L.g[(r + (L.up | 0)) * L.w + c]; return v === 1 || v === 2; };
      let tried = 0;
      for (const Z of L.s2.hazards) {
        const c0 = Math.floor(Z.x0 / 16) - 1; let row = -1;
        for (let k = 4; k < 14; k++) if (solid(c0, k) && !solid(c0, k - 1)) { row = k; break; }
        if (row < 0 || ![1, 2, 3, 4, 5].every((d) => solid(c0 - d, row) && !solid(c0 - d, row - 1) && !solid(c0 - d, row - 2))) continue;   /* flat ground before it */
        P.x = c0 * 16 + 1; P.y = row * 16 - (P.h as number); P.vx = 0; P.vy = 0; P.hp = 3; P.inv = 900; q.step(24, {});
        const edge = P.x as number; if (Math.abs(edge - c0 * 16 - 1) > 3 || !P.onGround) continue;
        P.s2trench = true; P.x = Z.x0 + 6; P.y = 270; q.step(1, {});
        if (Z.x0 - (P.x as number) < 40) out.push(id + ' crack at ' + Z.x0 + ': put back ' + Math.round(Z.x0 - (P.x as number)) + ' px before it');
        if (++tried >= 4) break;
      }
      if (!tried) out.push(id + ': nothing tried');
    }
    return out;
  });
  expect(r).toEqual([]);
});

/* 2026-12-23 (Shad: levels ramp up, with an easy breather after a big boss): on medium the first level of a new world has fewer monsters */
test("medium: the first level after a world's big boss is a breather, the next one is not", async ({ page }) => {
  await open(page);
  const count = (id: string, k: string) => page.evaluate(([i, t]) => { const q = (window as unknown as W).__k11; q.tough(t); q.playLevel(i); return q.levelInfo().foes; }, [id, k] as const);
  for (const [first, next] of [['2-1', '2-2'], ['15-1', '15-2']]) {
    const [m, h, m2, h2] = [await count(first, 'medium'), await count(first, 'hard'), await count(next, 'medium'), await count(next, 'hard')];
    expect(m, first + ' on medium').toBeLessThan(h); expect(m, first + ' is thinned, not emptied').toBeGreaterThan(h * 0.6);
    expect(m2, next + ' is the same on both').toBe(h2);
  }
});
