import { test, expect } from '@playwright/test';

/* 2026-12-24: a laptop with a touchscreen, or a tablet with a trackpad, says it has a mouse. The first finger in a level brings the touch buttons:
   at the bottom, under his thumbs, never over the top bar. A key puts them away again. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Dev = { playLevel: (id: string) => Promise<void>; petWorld: () => { P: unknown }; storyStop: () => void; step: (n: number) => void };
type Win = { __k11: Dev; KinanLevels?: { ready: boolean } };

test('a finger in a level on a device with a mouse: the buttons come at the bottom, a key puts them away', async ({ browser }) => {
  test.setTimeout(120_000);
  for (const [w, h] of [[1366, 768], [1180, 820], [820, 1180]]) {
    const c = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: false, isMobile: false, serviceWorkers: 'block' }), page = await c.newPage(), errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.addInitScript(() => localStorage.setItem('kinan-xmas-open-v1', '1'));
    await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
    for (const id of ['xmas-1', '1-1']) {
      await page.evaluate(async (l) => { const k = (window as unknown as Win).__k11; await k.playLevel(l); for (let q = 0; q < 80 && !k.petWorld().P; q++) await new Promise((r) => setTimeout(r, 50)); k.step(5); k.storyStop(); }, id);
      await expect(page.locator('#pad'), 'a mouse and keys: no buttons').toBeHidden();
      await page.evaluate(() => document.querySelector('#cv')!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch', pointerId: 9 })));
      await expect(page.locator('#pad')).toBeVisible();
      const r = await page.evaluate(() => {
        const bar = document.querySelector('.hud')!.getBoundingClientRect().bottom, cv = document.querySelector('#cv')!.getBoundingClientRect();
        const b = [...document.querySelectorAll<HTMLElement>('#pad button')].filter((q) => q.offsetWidth).map((q) => q.getBoundingClientRect());
        return { n: b.length, bad: b.filter((q) => q.top < Math.max(bar, innerHeight * 0.55) || q.bottom > innerHeight || q.left < 0 || q.right > innerWidth).length, full: cv.width >= innerWidth - 1 && cv.height >= innerHeight - 1 };
      });
      expect(r, `${id} ${w} x ${h}`).toMatchObject({ bad: 0, full: true }); expect(r.n).toBeGreaterThan(3);
      await page.keyboard.press('ArrowRight'); await expect(page.locator('#pad')).toBeHidden();
      expect(await page.evaluate(() => /sideways|uprightplay|fingers/.test(document.documentElement.className)), 'and the page is as it was').toBe(false);
    }
    expect(errors).toEqual([]); await c.close();
  }
});
