import { expect, test, type Page } from '@playwright/test';

/* OOPS, IT'S JULY (levels/xmas/l29.js, index.html "OOPS, IT'S JULY"): the secret level behind MIDNIGHT (4-6). Nobody hears
   of it before 4-6 is beaten; then its stop is on map 4. It can be finished, and the save keeps it. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Room = { at: string; k: number; x: number };
type Dev = { teleport: (x: number) => void; storyStop: () => void; step: (n: number, hold?: Record<string, boolean>) => void; levelInfo: () => { id: string | null };
  progress: () => { xmas: Record<string, number> };
  puz: () => { busy: boolean; ctl: Room[]; see: { plate: number; tables: (number | null)[] } } | null;
  petWorld: () => { P: { x: number; vx: number; hp: number }; L: { s2: { pz: { x0: number; state: string }[]; jul: { m: string; turns: { x: number; done?: boolean }[]; tap: { x: number; n: number }; end: { x: number; t: number } } } } } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean }; KINAN?: { state: () => { mounted: boolean; busy: boolean; world: number | null; at: number; walking: boolean } } };

test.setTimeout(180_000);
async function open(page: Page, beaten: number) {
  const errors: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(e.message));
  const xmas: Record<string, number> = { gift: 1, gift2: 1, gift3: 1 }; for (let i = 1; i <= beaten; i++) xmas['xmas-' + i] = 1; if (beaten === 24) xmas.gift4 = 1;
  const save = JSON.stringify({ unlocked: 3, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] }, xmas, goldenCandles: {} });
  await page.addInitScript((s) => { if (!localStorage.getItem('julySeed')) { localStorage.setItem('julySeed', '1'); localStorage.setItem('kinan-remaster-v1', s); localStorage.setItem('kinan-remaster-v1-backup', s); } }, save);
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  return errors;
}
const still = (page: Page) => expect.poll(() => page.evaluate(() => { const s = (window as unknown as Win).KINAN?.state(); return !!s && s.mounted && !s.busy && !s.walking; }), { timeout: 45_000 }).toBe(true);
async function jumpList(page: Page) {
  await still(page); await page.locator('#owJump').click(); await page.locator('#jumpBody button[data-w="4"]').click();
  await expect(page.locator('#jumpBody button[data-at="0"]')).toBeVisible();
  return page.locator('#jumpBody button[data-at]').count();
}

test('nobody hears of July before MIDNIGHT is beaten', async ({ page }) => {
  const errors = await open(page, 23);
  expect(await jumpList(page)).toBe(7);
  await expect(page.locator('#jumpBody')).not.toContainText(/july/i);
  await page.locator('#jumpBody button[data-at="0"]').click(); await still(page);
  await expect(page.locator('body')).not.toContainText(/oops, it's july/i);
  expect(errors).toEqual([]);
});

test('after MIDNIGHT its stop is on map 4; the dinner rush, the year clock and the last beat; the save keeps it', async ({ page }) => {
  const errors = await open(page, 24);
  expect(await jumpList(page)).toBe(8);
  await page.locator('#jumpBody button[data-at="7"]').click(); await still(page);
  await expect(page.locator('#owHost')).toContainText(/OOPS, IT'S JULY/i);
  await page.locator('#owPlay').click();
  await page.waitForFunction(() => (window as unknown as Win).__k11.levelInfo().id === 'xmas-29' && !!(window as unknown as Win).__k11.petWorld()?.L?.s2?.pz?.[0]?.x0);
  /* the dinner rush: twelve plates (or nine), each to the table that ordered it, by bonking the bells */
  const served = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, w = k.petWorld(), R = w.L.s2.pz[0]; k.storyStop(); k.teleport(R.x0 + 90); k.step(60, {});
    let n = 0; for (; n < 20 && R.state !== 'open'; n++) {
      for (let q = 0; q < 300 && R.state !== 'open' && k.puz()?.busy; q++) k.step(4, {});
      const z = k.puz(); if (!z || R.state === 'open') break; const i = z.see.tables.indexOf(z.see.plate), b = z.ctl.find((c) => c.k === i); if (!b) break;
      w.P.x = b.x - 5; w.P.vx = 0; k.step(2, {}); k.step(24, { jump: true, tapJump: true }); k.step(20, {});
    }
    return { n, open: R.state === 'open', state: R.state, x: Math.round(w.P.x - R.x0), see: k.puz()?.see };
  });
  expect(served, JSON.stringify(served)).toMatchObject({ open: true }); expect(served.n).toBeGreaterThanOrEqual(9);
  /* the clock hands: walk into each and hold right; then three bumps */
  const turned = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, w = k.petWorld(), J = w.L.s2.jul; const seen: string[] = [];
    for (const H of J.turns) { k.teleport(H.x - 40); for (let i = 0; i < 200 && !H.done; i++) { w.P.hp = 3; k.step(6, { right: true }); } seen.push(J.m); }
    k.teleport(J.tap.x - 40); for (let i = 0; i < 400 && J.tap.n < 3; i++) { w.P.hp = 3; k.step(6, { right: true, jump: i % 9 < 3, tapJump: i % 9 === 0 }); }
    k.storyStop(); k.teleport(J.end.x - 50); return { seen, done: J.turns.every((h) => h.done), bumps: J.tap.n };
  });
  expect(turned).toEqual({ seen: ['may', 'apr', 'feb', 'oct'], done: true, bumps: 3 });
  /* the last beat plays to its end even for a player who only runs */
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(() => (window as unknown as Win).__k11.petWorld()?.L?.s2?.jul?.end?.t >= 300, undefined, { timeout: 60_000 });
  await expect(page.locator('#owHost .km-canvas')).toBeVisible({ timeout: 60_000 });
  await page.keyboard.up('ArrowRight');
  expect(await page.evaluate(() => (window as unknown as Win).__k11.progress().xmas['xmas-29'])).toBeTruthy();
  await page.reload(); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.progress().xmas['xmas-29'])).toBeTruthy();
  expect(await jumpList(page)).toBe(8);
  expect(errors).toEqual([]);
});
