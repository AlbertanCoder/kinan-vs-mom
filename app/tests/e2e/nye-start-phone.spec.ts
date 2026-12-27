import { expect, test } from '@playwright/test';

/* On a phone held sideways no button lies on Sydney's first gap while Kinan still stands at the start (2026-12-27, the Inspector: KICK covered half of it). */
type Box = { x: number; w: number };
type W = Window & {
  __k11: { playLevel: (id: string) => Promise<void> | void; storyStop: () => void; padView: () => { on: boolean; cam: number; right: Box[] } };
  __nye: { L: () => { levelId: string; s2: { hazards: { x0: number; x1: number }[] } } | null; P: () => { x: number; w: number } };
};
const PHONES = [[568, 320], [667, 375], [740, 360], [844, 390], [932, 430]];
for (const [width, height] of PHONES) test(`Sydney's first gap is in plain sight from the start (${width}x${height})`, async ({ browser, browserName }) => {
  const page = await (await browser.newContext({ viewport: { width, height }, hasTouch: true, ...(browserName === 'firefox' ? {} : { isMobile: true }) })).newPage();
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ v: 1, unlocked: 3, introSeen: true, portraitOk: true, toughSet: true, levelsBeaten: { '1-1': 1 }, nye: { open: 1 } })));
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT ?? '4173'}/index.html?devtools=1`);
  await page.waitForFunction(() => !!(window as unknown as W).__k11 && !!(window as unknown as W).__nye);
  await page.evaluate(async () => { const k = (window as unknown as W).__k11; await k.playLevel('ny-1'); k.storyStop(); });
  await page.waitForFunction(() => { const w = window as unknown as W, v = w.__k11.padView(); return w.__nye.L()?.levelId === 'ny-1' && v.on && v.right.length > 1; });
  await page.waitForTimeout(700);
  const r = await page.evaluate(() => { const w = window as unknown as W, v = w.__k11.padView(), z = w.__nye.L()!.s2.hazards[0], P = w.__nye.P(); return { kick: Math.min(...v.right.map((b) => b.x)) + v.cam, x0: z.x0, x1: z.x1, he: P.x + P.w }; });
  expect(r.x1, 'the gap ends before the first button').toBeLessThan(r.kick); expect(r.x0 - r.he, 'and he has room for a run-up').toBeGreaterThan(64);
  await page.context().close();
});
