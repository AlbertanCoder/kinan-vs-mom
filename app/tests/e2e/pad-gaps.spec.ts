import { expect, test } from '@playwright/test';

/* 2026-12-27, the Inspector on build 122: "KICK and JUMP lie over the next gap on a phone, for example at the start of 7-3, 8-2 and 10-5". A phone held sideways: while the
   ground has a hole behind the buttons they are clear glass (rim and word stay); over solid ground they look as always; never smaller, never moved */
type K = { playLevel: (id: string) => void; godMode: (on: boolean) => void; clearFoes: () => void; storyStop: () => void; place: (x: number, y: number) => void;
  petWorld: () => { P: { x: number }; L: { w: number }; ROWS: number; tileAt: (c: number, r: number) => number; solid: (c: number, r: number) => boolean } };
type Win = Window & { __k11: K; KinanLevels: { ready: boolean } };
test.use({ viewport: { width: 844, height: 390 } });

for (const [id, near] of [['7-3', 47], ['8-2', 22], ['1-3', 34]] as [string, number][]) test(`${id}: the next gap shows through KICK and JUMP`, async ({ page }, info) => {
  test.skip(!/touch|phone|mobile|tablet/.test(info.project.name), 'touch buttons'); const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('kinan-remaster-v1', JSON.stringify({ unlocked: 165, beaten: [], introSeen: true, portraitOk: true, toughSet: true, tough: 'medium', muted: true, endingSeen: true, beltSeen: 12, bah12: true, bonus3dMoved: true, levelsBeaten: { '1-1': 1 } })));
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&look=1`); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); k.godMode(true); k.clearFoes(); k.storyStop(); }, id);
  const stand = (c: number) => page.evaluate((c) => { const k = (window as unknown as Win).__k11, w = k.petWorld(); let r = 4; while (r < 15 && !w.solid(c, r)) r++; k.place(c * 16, r * 16 - 24); }, c);
  const look = () => page.evaluate(() => { const see = (q: string) => { const e = document.querySelector(q)!, s = getComputedStyle(e), r = e.getBoundingClientRect(), a = /rgba\(.*,\s*([\d.]+)\)/.exec(s.backgroundColor); return { glass: a ? +a[1] : 1, rim: s.borderTopColor, at: [r.x, r.y, r.width, r.height].map(Math.round) }; };
    return { pit: document.querySelector('#pad')!.classList.contains('pitr'), jump: see('#pad .acts .jump'), kick: see('#pad .acts .pow') }; });
  expect(await page.evaluate((c) => { const w = (window as unknown as Win).__k11.petWorld(); return [11, 12, 13, 14].some((r) => w.tileAt(c, r)); }, near), 'there is a gap').toBe(false);
  await stand(near - 15); await expect.poll(async () => (await look()).pit).toBe(true); await page.waitForTimeout(400); const over = await look(); expect(over.jump.glass).toBeLessThan(0.15); expect(over.kick.glass).toBeLessThan(0.1);
  /* no gap anywhere on the screen, nor just beside it: as always */
  const flat = await page.evaluate(() => { const w = (window as unknown as Win).__k11.petWorld(), ok = (c: number) => [11, 12, 13, 14].some((r) => w.tileAt(c, r)); for (let c = 20; c < w.L.w - 40; c++) if ([...Array(48).keys()].every((d) => ok(c - 18 + d))) return c; return -1; });
  if (flat > 0) { await stand(flat); await expect.poll(async () => (await look()).pit).toBe(false); await page.waitForTimeout(400); const plain = await look(); expect(plain.jump.glass).toBeGreaterThan(0.4); expect(plain.jump.at).toEqual(over.jump.at); expect(plain.kick.at).toEqual(over.kick.at); expect(plain.jump.rim).toBe(over.jump.rim); }
  expect(errors).toEqual([]);
});
