import { expect, test } from '@playwright/test';

/* The opening of New Year's Eve in 3D: only the last seconds of the Christmas film (hint: 'only'), then straight on in flat pictures. A device without 3D gets all of it flat. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type State = { name: string; i: number } | null;
type Win = Window & { __nye?: { opening: () => Promise<number>; filmState: () => State; lite: (v: boolean) => void }; __over?: number };
test.setTimeout(150_000);
for (const flat of [false, true]) test(flat ? 'on a weak device: all of it in flat pictures' : 'the 3D part plays, and hands over to the flat one', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__nye);
  await page.evaluate((low) => { const w = window as unknown as Win; w.__nye!.lite(low); void w.__nye!.opening().then(() => { w.__over = 1; }); }, flat);
  if (!flat) await expect(page.locator('.xe canvas').first()).toBeVisible({ timeout: 40_000 });
  const film = () => page.evaluate(() => (window as unknown as Win).__nye!.filmState());
  await expect.poll(async () => (await film())?.name ?? null, { timeout: 100_000 }).toBe('opening');
  const at = (await film())!.i; if (flat) expect(at).toBe(0); else expect([0, 1, 2]).toContain(at);   /* (0: this machine has no 3D, so he sees all of it) */
  await expect(page.locator('.xe')).toHaveCount(0);
  await page.locator('#nySkip').click(); await expect.poll(() => page.evaluate(() => (window as unknown as Win).__over)).toBe(1); expect(errors).toEqual([]);
});
