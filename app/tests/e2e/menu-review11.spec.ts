import { test, expect, type Page } from '@playwright/test';
/* THE NINTH BLIND REVIEW of the menus (2026-12-28, 8.3): the rival he taps went dark on dark, the first lesson of the Builder stood still when he tapped instead of dragging,
   a locked track said nothing, and help opened from Settings lit up Games */
const URL = `http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`;
const SEED = { unlocked: 165, beaten: [0, 1, 2], stars: {}, introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', wallet: 482, muted: true, bonus3dMoved: true, levelsBeaten: { '1-1': 1, '1-2': 1, '1-3': 1 }, wmap: { w: 1, at: 2 } };
const boot = async (page: Page) => {
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', s); }, JSON.stringify(SEED));
  await page.goto(URL); await page.waitForFunction(() => !!(window as any).__k11 && (window as any).KinanLevels.ready && !!(window as any).KV_BUILDER);
};
const lum = (c: string) => { const [r, g, b] = c.match(/[\d.]+/g)!.map(Number).map((v) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

test('the fighter he is choosing now is the clearest one: light card, dark words, rival or not', async ({ page }) => {
  await boot(page); await page.evaluate(() => (window as any).__k11.smash.menu()); await page.evaluate(() => (document.querySelector('#smCpu') as HTMLElement).click());
  for (const at of ['1', '2', '0']) {
    await page.locator(`[data-place="${at}"]`).click(); await page.waitForTimeout(250);
    const s = await page.evaluate((a) => { const b = document.querySelector(`[data-place="${a}"]`)!; return { on: b.classList.contains('on'), bg: getComputedStyle(b).backgroundColor, words: [...b.querySelectorAll('small,b')].map((x) => getComputedStyle(x).color) }; }, at);
    expect(s.on, at).toBe(true);
    for (const w of s.words) { const a = lum(s.bg), b = lum(w); expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), `${at}: ${w} on ${s.bg}`).toBeGreaterThan(4.5); }
  }
});

test('the first lesson of the Builder: tapping counts as well as dragging, and what he did early is not asked again', async ({ page }) => {
  await boot(page); await page.evaluate(() => (window as any).__k11.builder.make('short'));
  const at = () => page.evaluate(() => (window as any).__k11.builder.state().tour), says = page.locator('#stage');
  expect(await at()).toBe(0); await page.locator('[data-tool="brick"]').first().click(); expect(await at()).toBe(1);
  await expect(says).toContainText('Tapping works too'); await expect(says).not.toContainText('finger');
  const box = (await page.locator('#cv').boundingBox())!, tap = (x: number, y: number) => page.mouse.click(box.x + box.width * x, box.y + box.height * y);
  await tap(0.4, 0.45); expect(await at(), 'one brick').toBe(1); await tap(0.55, 0.45); expect(await at(), 'two bricks').toBe(2);
  await page.locator('[data-tool="foe"]').first().click(); await tap(0.5, 0.6); expect(await at(), 'an enemy first').toBe(2);
  await page.locator('[data-tool="candle"]').first().click(); await tap(0.4, 0.35); expect(await at(), 'the candle; the enemy is there already').toBe(4);
});

test('a locked track and a locked stage say what opens them', async ({ page }) => {
  await boot(page); await page.evaluate(() => (window as any).__k11.kart.menu()); await page.evaluate(() => (document.querySelector('#kRace') as HTMLElement).click()); await page.waitForTimeout(500); await page.locator('[data-ptab="2"]').click(); await page.waitForTimeout(300);
  const tapLocked = async () => { const r = await page.evaluate(() => { const b = [...document.querySelectorAll('.arenabtn:disabled')].find((q) => { const c = q.getBoundingClientRect(); return c.width > 0 && c.right <= innerWidth && c.left >= 0; })!.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }); await page.mouse.click(r[0], r[1]); };
  await page.locator('#partyShut').click(); await expect(page.locator('.toast.menutoast')).toHaveCount(0); await tapLocked(); await expect(page.locator('.toast.menutoast')).toContainText('opens when you finish');
  await page.evaluate(() => { (window as any).__k11.goHome(); (window as any).__k11.smash.menu(); (document.querySelector('#smCpu') as HTMLElement).click(); }); await page.waitForTimeout(400); await page.locator('[data-ptab="2"]').click(); await page.waitForTimeout(300);
  await page.locator('#partyShut').click(); await tapLocked(); await expect(page.locator('.toast.menutoast')).toContainText('levels of Kinan vs. Mom');
});

test('help opened from Settings keeps Settings lit; from the front page it is Games', async ({ page }) => {
  await boot(page); await page.locator('#navSet').click(); await page.locator('#setHowBtn').click(); await expect(page.locator('.howtabs')).toBeVisible();
  await expect(page.locator('#navSet')).toHaveClass(/on/); await page.locator('.scrhead .mback').click(); await expect(page.locator('#setHowBtn')).toBeVisible();
  await page.locator('#navGames').click(); await page.evaluate(() => (document.querySelector('#howBtn') as HTMLElement).click()); await expect(page.locator('.howtabs')).toBeVisible(); await expect(page.locator('#navGames')).toHaveClass(/on/);
});
