import { test, expect } from '@playwright/test';

/* THE FIRST SECONDS (2026-12-25, a blind review): "Kinan runs by himself" had taught new players to stand and wait. Whoever stands still in 1-1 now reads what to hold, over his head; and the world map says a level's name once. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Win = { __k11: { playLevel: (id: string) => Promise<void>; step: (n: number, k?: Record<string, boolean>) => void; freeze: (b: boolean) => void; worldMap: () => void; goSay: () => string }; KinanLevels?: { ready: boolean } };
const boot = async (page: import('@playwright/test').Page, save: object) => {
  await page.addInitScript((s) => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(s)); }, save);
  await page.goto(BASE); await page.waitForFunction(() => (window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
};
const K = { left: false, right: false, up: false, down: false, jump: false };
const step = (page: import('@playwright/test').Page, n: number, k: object) => page.evaluate(([n, k]) => { const g = (window as unknown as Win).__k11; g.step(n as number, k as Record<string, boolean>); return g.goSay(); }, [n, k] as const);

test('a new player who stands still in 1-1 reads what to hold; gone once he is on his way; nobody else sees it', async ({ page }) => {
  await boot(page, { unlocked: 0, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true });
  await page.evaluate(async () => { const g = (window as unknown as Win).__k11; await g.playLevel('1-1'); });
  expect(await step(page, 20, K)).toBe('');
  expect(await step(page, 160, K)).toMatch(/^Hold [▶→] to run$/);
  await expect(page.locator('#pad [data-k="right"]')).toHaveClass(/goon/);
  expect(await step(page, 60, { ...K, right: true })).toBe('');
  expect(await step(page, 240, K), 'he knows it now').toBe('');
  await expect(page.locator('#pad [data-k="right"]')).not.toHaveClass(/goon/);
});

test('whoever has finished a level is not told how to run', async ({ page }) => {
  await boot(page, { unlocked: 3, beaten: [0, 1], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true, levelsBeaten: { '1-1': 1 } });
  await page.evaluate(async () => { const g = (window as unknown as Win).__k11; await g.playLevel('1-1'); });
  expect(await step(page, 240, K)).toBe('');
});

test('the map: the board in the picture has the name, the line under it only what it is; the blue button says LEVELS', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await boot(page, { unlocked: 3, beaten: [0, 1], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true, levelsBeaten: { '1-1': 1 }, wmap: { w: 1, at: 1 } });
  await page.evaluate(() => (window as unknown as Win).__k11.worldMap());
  await expect(page.locator('#owJump')).toHaveText('LEVELS');
  const cap = page.locator('#owHost .km-cap');
  await expect(cap).toHaveClass(/same/); await expect(cap.locator('span')).toBeVisible();
  expect((await cap.locator('b').boundingBox())?.width || 0).toBeLessThan(2);   /* read aloud, not drawn */
});
