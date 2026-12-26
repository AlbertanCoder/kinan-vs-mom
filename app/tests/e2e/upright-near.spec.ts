import { test, expect, type Page } from '@playwright/test';

/* HELD UPRIGHT, CLOSER (2026-12-25, a blind review: Kinan was 17 dots high on a phone screen of 844): the picture of Worlds 1 to 15 is shown a third bigger there. He sees as far ahead
   as before, a fight still shows its whole arena, and nothing about the level, the camera or the other ways to hold a device changes. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
test.use({ hasTouch: true, isMobile: true, deviceScaleFactor: 1, viewport: { width: 390, height: 844 } });
test.setTimeout(180_000);
async function open(page: Page) {
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })));
  await page.goto(BASE); await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready);
}
/* n steps with these keys, every one drawn; then: how much bigger the picture is, where he stands on the screen, and how many of the level's dots he sees ahead of him */
const go = (page: Page, n: number, keys: object) => page.evaluate(([n, keys]) => {
  const k = (window as Any).__k11, cv = document.querySelector('#cv') as HTMLCanvasElement; let miny = 1, maxy = 0;
  const now = () => { const W = k.petWorld(), q = cv.getBoundingClientRect(), s = q.width / cv.width, vt = cv.height - 240 > 160 ? Math.round((cv.height - 240 - 160) * 0.55) : 0, x = q.left + (W.P.x + 5 - W.camX) * s, y = q.top + (vt + W.P.y + W.P.h - W.camY) * s; return { big: q.width / innerWidth, x: x / innerWidth, y: y / innerHeight, right: (innerWidth - x) / s, left: x / s, covers: q.left <= 0.5 && q.top <= 0.5 && q.right >= innerWidth - 0.5 && q.bottom >= innerHeight - 0.5, wx: W.P.x }; };
  for (let i = 0; i < (n as number); i++) { k.storyStop(); k.clearFoes(); k.step(1, keys); k.drawOnce(); const q = now(); miny = Math.min(miny, q.y); maxy = Math.max(maxy, q.y); }
  return { ...now(), miny, maxy };
}, [n, keys] as const);
const K = { left: false, right: false, up: false, down: false, jump: false };

test('upright in a level: a third bigger, he sees as far ahead as before, whichever way he runs; the picture always covers the screen', async ({ page }) => {
  await open(page); await page.evaluate(async () => { const k = (window as Any).__k11; await k.playLevel('1-2'); k.freeze(false); k.place(60 * 16, 11 * 16 - 20); });
  const r = await go(page, 70, { ...K, right: true }); expect(r.big).toBeGreaterThan(1.3); expect(r.covers).toBe(true); expect(r.x).toBeGreaterThan(0.3); expect(r.x).toBeLessThan(0.42); expect(r.right, 'as far ahead as with the whole picture').toBeGreaterThan(190);
  const l = await go(page, 110, { ...K, left: true }); expect(l.covers).toBe(true); expect(l.x).toBeGreaterThan(0.58); expect(l.left).toBeGreaterThan(190);
  const j = await go(page, 40, { ...K, jump: true }); expect(j.miny, 'a jump stays under the bar at the top').toBeGreaterThan(0.1); expect(j.maxy, 'and above the buttons').toBeLessThan(0.75);
});

test('a fight shows the whole arena; sideways and in the Christmas levels the picture is what it was', async ({ page }) => {
  await open(page); await page.evaluate(async () => { const k = (window as Any).__k11; await k.playLevel('1-fort'); k.freeze(false); const A = k.petWorld().L.arena; k.place((A.gateL - 6) * 16, A.floorY - 20); });
  expect((await go(page, 2, K)).big).toBeGreaterThan(1.3);
  await page.evaluate(() => { const k = (window as Any).__k11, A = k.petWorld().L.arena; k.place((A.gateL + 2) * 16, A.floorY - 20); for (let i = 0; i < 200 && A.state !== 'fight'; i++) k.step(1, { right: true }); });
  const f = await go(page, 120, K); expect(f.big, 'the whole arena').toBeCloseTo(1, 2);
  await page.evaluate(async () => { await (window as Any).__k11.playLevel('xmas-1'); }); expect((await go(page, 4, K)).big).toBeCloseTo(1, 2);
  await page.setViewportSize({ width: 844, height: 390 }); await page.evaluate(async () => { await (window as Any).__k11.playLevel('1-2'); }); expect((await go(page, 4, K)).big).toBeCloseTo(1, 2);
});

/* 2026-12-26: in a narrow window on a computer (no touch) the story line was 26 px wide, one word under the other */
test('a narrow window on a computer: the talk is a box one can read', async ({ browser }) => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: false, isMobile: false, serviceWorkers: 'block' }), page = await c.newPage();
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [1, 2, 3], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })));
  await page.goto(BASE); await page.waitForFunction(() => { const w = window as unknown as { __k11?: object; KinanLevels?: { ready?: boolean } }; return !!w.__k11 && !!w.KinanLevels?.ready; });
  await page.evaluate(() => (window as unknown as { __k11: { playLevel: (id: string) => void } }).__k11.playLevel('3-1'));
  await expect(page.locator('#storyLine')).toBeVisible(); expect((await page.locator('#storyLine').boundingBox())!.width).toBeGreaterThan(200); await c.close();
});
