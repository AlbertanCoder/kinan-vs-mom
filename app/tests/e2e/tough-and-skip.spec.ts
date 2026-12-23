import { test, expect, type Page } from '@playwright/test';

/* 2026-12-23: HOW TOUGH? (easy, medium, hard: on the title and in the Settings) and one tap on SKIP that is only one tap */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type K = { tough: (k?: string) => { id: string; hearts: number }; playLevel: (id: string) => void; storyStop: () => void; levelInfo: () => { id: string; foes: number };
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
  const on = (box: string) => page.locator(`${box} [aria-checked="true"]`).getAttribute('data-tough');
  expect(await on('#toughTitle')).toBe('medium');
  for (const k of ['easy', 'hard']) {
    await press(page, `#toughTitle [data-tough="${k}"]`, touch);
    await expect.poll(() => on('#toughTitle')).toBe(k);
    expect(await saved(page)).toEqual([k, true]);
  }
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && (window as unknown as W).KinanLevels.ready);
  expect(await on('#toughTitle')).toBe('hard');
  await page.locator('#titleMenuBtn').click({ force: true });
  await page.locator('#settingsBtn').click();
  expect(await on('#toughSet')).toBe('hard');
  await press(page, '#toughSet [data-tough="easy"]', touch);
  await expect.poll(() => on('#toughSet')).toBe('easy');
  expect(await on('#toughTitle')).toBe('easy');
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
