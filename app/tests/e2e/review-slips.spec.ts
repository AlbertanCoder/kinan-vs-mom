import { test, expect } from '@playwright/test';
/* 2026-12-26, a fresh blind play-test of Worlds 1 to 15: the sign "you can buy it!" opened the wrong shop, NEXT turned into PLAY after a visit to the shop,
   PLAY pressed on the way was lost, hats asked for stars nobody could earn, and the picture sank after a castle was won. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&look=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = Window & { __k11: any; KinanLevels: any; KINAN: any };
const SAVE = { unlocked: 1, beaten: [], wmap: { w: 1, at: 0 }, wallet: 60, introSeen: true, portraitOk: true, tough: 'medium', toughSet: true };
async function open(page: any, more: object) {
  await page.addInitScript((s: object) => { if (!localStorage.getItem('kinan-remaster-v1')) localStorage.setItem('kinan-remaster-v1', JSON.stringify(s)); }, { ...SAVE, ...more });
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as unknown as Any; return w.__k11 && w.KinanLevels && w.KinanLevels.ready; });
}
test('after a win: the sign opens the page with the thing it names, NEXT is still NEXT after the shop, and PLAY pressed on the way is kept', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 }); await open(page, {});
  await page.evaluate(() => { const k = (window as unknown as Any).__k11; k.playLevel('1-1'); const w = k.petWorld(); w.P.x = w.L.goal.x - 40; for (let i = 0; i < 12 && !document.querySelector('#stage[hidden]'); i++) k.step(60, { right: true }); });
  const play = page.locator('#owPlay'); await expect(play).toHaveText('NEXT', { timeout: 30000 });
  await expect(page.locator('#nextUp')).toHaveText('Hard hat: you can buy it!'); await page.locator('#nextUp').click();
  await expect(page.locator('#screen h1.title')).toHaveText(/Party Shop/); const hat = page.locator('.shopcard[data-item="hat:hardhat"]');
  const seen = () => hat.evaluate((c: Element) => { const r = c.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !!t && c.contains(t); });
  await expect.poll(seen).toBe(true); await hat.click(); await hat.click(); await expect(hat).toHaveClass(/own/); expect(await seen(), 'he still sees what he has bought').toBe(true);
  await page.locator('#petsBack').click(); await expect(play).toHaveText('NEXT', { timeout: 30000 });
  await page.waitForFunction(() => { const s = (window as unknown as Any).KINAN.state(); return s.mounted && !s.busy && !s.walking; });
  await page.locator('#owNext').click(); await page.waitForFunction(() => (window as unknown as Any).KINAN.state().walking); await play.click();
  await expect(page.locator('#stage')).toBeVisible({ timeout: 30000 }); expect(await page.evaluate(() => (window as unknown as Any).__k11.petWorld().L.levelId)).toBe('1-2');
  await page.evaluate(() => (document.querySelector('#menuBtn') as HTMLElement).click()); await expect(page.locator('#mapBtnP')).toHaveAttribute('data-sub', /No flag yet/);
});
test('hats: so many levels beaten unlock them, an old save keeps its stars; no friends nobody can get', async ({ page }) => {
  const ids = Array.from({ length: 9 }, (_, i) => (i < 8 ? `1-${i + 1}` : '1-castle'));
  await open(page, { levelsBeaten: Object.fromEntries(ids.map((i) => [i, 1])) });
  await page.locator('#menuBtn').click(); await page.locator('#shopBtn').click();
  await expect(page.locator('[data-hat="ninja"]')).toBeEnabled(); await expect(page.locator('[data-hat="crown"]')).toBeDisabled(); await expect(page.locator('[data-hat="crown"]')).toContainText('18'); await expect(page.locator('.friendrow')).toHaveCount(0);
});
for (const [id, who] of [['13-castle', 'samurai'], ['15-castle', 'gargoyle']] as const) test(`${id}: the picture stays as it was in the fight until LEVEL CLEAR`, async ({ page }) => {
  test.setTimeout(240000); await page.setViewportSize({ width: 844, height: 390 }); await open(page, { unlocked: 165 }); await page.addScriptTag({ path: '../tools/late-bots.js' });
  const state = await page.evaluate(([id, who]) => { const { X, BOTS, __k11: k } = window as unknown as Any & { X: any; BOTS: any }; k.freeze(true); X.level(id, 'medium'); X.lost = 0; X.top(); k.freeze(false); const q = X.run(BOTS[who](), 60 * 240); k.freeze(true); return q.state; }, [id, who]);
  const r = { state, clear: 0, low: 999 };   /* (the gate opens when the family has said its words, and they run on the clock) */
  for (let i = 0; i < 90 && r.clear < 3; i++) {
    const s = await page.evaluate((i: number) => { const { __k11: k } = window as unknown as Any; k.freeze(false); k.step(i % 8 === 7 ? 12 : 20, i % 8 === 7 ? { right: true, tapJump: true } : { right: true, jump: false }); k.freeze(true); const w = k.petWorld(); return { clear: !!w.L.cleared, y: w.P.onGround ? w.P.y + w.P.h - w.camY : 999 }; }, i);
    if (s.clear) r.clear++; r.low = Math.min(r.low, s.y); await page.waitForTimeout(60);
  }
  expect(r.state).toBe('friend'); expect(r.clear).toBeGreaterThan(0); expect(r.low, 'how low he stands in the picture (240 high), at the highest').toBeGreaterThan(190);
});
