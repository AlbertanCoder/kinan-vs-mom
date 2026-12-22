import { expect, test } from '@playwright/test';

/* THE CHRISTMAS LEVELS (levels/xmas/, index.html "THE CHRISTMAS LEVELS"): open from ?xmas=1 on a fresh save, each finished
   level is saved apart from the main story, and the third one done shows Shad's Christmas message. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Dev = { teleport: (x: number) => void; godMode: () => void; levelInfo: () => { id: string | null; goal: { tx: number } };
  progress: () => { xmas: Record<string, number>; levelsBeaten: Record<string, number>; wmap: unknown } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

test.setTimeout(100_000);
test('a fresh save plays all three; they are saved, the main story is untouched, and the message shows', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  for (const id of ['xmas-1', 'xmas-2', 'xmas-3']) {
    await page.locator(`[data-xmas="${id}"]`).click();
    await page.waitForFunction((want) => (window as unknown as Win).__k11.levelInfo().id === want, id);
    await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.godMode(); k.teleport((k.levelInfo().goal.tx - 2) * 16); });
    await page.keyboard.down('ArrowRight');
    await expect(page.locator('[data-xmas="xmas-1"]')).toBeVisible({ timeout: 45_000 });   /* (level 3 holds Kinan still for Shad's last line) */
    await page.keyboard.up('ArrowRight');
  }
  await expect(page.locator('#screen')).toContainText('Merry Christmas, Kinan!');
  await page.reload();
  await page.waitForFunction(() => !!(window as unknown as Win).__k11);
  const p = await page.evaluate(() => (window as unknown as Win).__k11.progress());
  expect(p.xmas).toEqual({ 'xmas-1': 1, 'xmas-2': 1, 'xmas-3': 1 });
  expect(p.levelsBeaten).toEqual({});
  expect(p.wmap).toBeNull();
  expect(errors).toEqual([]);
});
