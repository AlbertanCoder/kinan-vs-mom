/* The family is alive in the Christmas levels (2026-12-23): they blink, whoever says the line moves the mouth, and a walk
   uses both feet, from behind too. The original levels are drawn exactly as before. */
import { test, expect } from '@playwright/test';

const open = async (page: any) => {
  const er: string[] = []; page.on('pageerror', (e: Error) => er.push(e.message));
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`);
  await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels && (window as any).KinanLevels.ready);
  return er;
};

test('everybody blinks, talks and lifts one foot after the other, from the front and from behind', async ({ page }) => {
  const er = await open(page);
  const r = await page.evaluate(() => {
    const k = (window as any).__k11; k.playLevel('xmas-1'); k.freeze(true);
    const c = document.createElement('canvas'); c.width = 900; c.height = 860; return k.alive(c, 4);
  });
  for (const [who, p] of Object.entries(r) as [string, number[]][]) {
    if (who !== 's') expect(p[1], who + ' never blinks').not.toBe(p[0]);
    expect(p[2], who + ' does not move the mouth').not.toBe(p[0]);
    expect(p[4], who + ' lifts the same foot twice').not.toBe(p[6]);
    if (who !== 'k') { expect(p[8], who + ': no back while walking').not.toBe(p[4]); expect(p[8], who + ': the same foot twice from behind').not.toBe(p[10]); }
  }
  expect(er).toEqual([]);
});

test('only the one who says the line moves the mouth, and nobody does when the talk is over', async ({ page }) => {
  const er = await open(page);
  const r = await page.evaluate(() => {
    const k = (window as any).__k11, seen: Record<string, string[]> = {}; k.playLevel('xmas-1');
    for (let i = 0; i < 4200; i++) { if (i % 900 === 899) k.teleport(k.petWorld().P.x + 700); k.step(1, {}); const q = k.storyInfo().cur || 'nobody', t = k.talker(); (seen[q] = seen[q] || []).push(t); }
    return Object.fromEntries(Object.entries(seen).map(([a, b]) => [a, [...new Set(b)]]));
  });
  expect(r['nobody'] || ['']).toEqual(['']);
  expect(Object.values(r).flat().filter((x) => x).length).toBeGreaterThan(0);
  for (const v of Object.values(r)) expect((v as string[]).filter((x) => x).length, 'two people move their mouths in one line').toBeLessThan(2);
  expect(er).toEqual([]);
});
