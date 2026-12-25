import { expect, test } from '@playwright/test';

/* 2026-12-25: on a phone held upright what a boss says stood in a box one word wide (its width was worked out for the buttons of a phone held sideways). */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Win = Window & { __k11: any; KinanLevels: any }; // eslint-disable-line @typescript-eslint/no-explicit-any
test.use({ hasTouch: true, viewport: { width: 430, height: 932 } });

test('what a boss says is a normal line on an upright phone, inside the screen and clear of the buttons', async ({ page }) => {
  test.setTimeout(120_000);
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  for (const id of ['1-castle', '4-castle', '9-fort']) {
    await page.evaluate((i) => { const w = window as unknown as Win; w.__k11.playLevel(i); w.__k11.storyStop(); w.__k11.godMode(true); const A = w.__k11.petWorld().L.arena; w.__k11.teleport((A.gateL + 4) * 16); }, id);
    await expect.poll(() => page.evaluate(() => !(document.querySelector('#bossLine') as HTMLElement).hidden && document.querySelector('#bossLine')!.textContent!.length > 12), { timeout: 20_000 }).toBe(true);
    const r = await page.evaluate(() => { const b = document.querySelector('#bossLine')!.getBoundingClientRect(), p = document.querySelector('#pad')!.getBoundingClientRect(); return { w: b.width, x: b.x, right: b.right, bottom: b.bottom, pad: p.height ? p.top : innerHeight, wide: innerWidth }; });
    expect(r.w, id).toBeGreaterThan(200); expect(r.x, id).toBeGreaterThanOrEqual(0); expect(r.right, id).toBeLessThanOrEqual(r.wide); expect(r.bottom, id).toBeLessThanOrEqual(r.pad + 1);
  }
});
