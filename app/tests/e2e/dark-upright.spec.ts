import { expect, test } from '@playwright/test';

/* 2026-12-25: on a phone held upright a dark level (the stepwell, the cenotes, a mine) was dark only up to the level's top edge; the sky above it stayed bright, with a hard line across the screen.
   The dark reaches the top of the picture now, in every dark level there is. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Win = Window & { __k11: any; KinanLevels: any }; // eslint-disable-line @typescript-eslint/no-explicit-any
test.setTimeout(240_000);

test('a dark level is dark up to the top of an upright phone', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 200, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); });
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  const seen = await page.evaluate(async () => {
    const w = window as unknown as Win, k = w.__k11, ids: string[] = [], out: { id: string; brightest: number; step: number }[] = [];
    for (let n = 1; n <= 15; n++) for (const s of ['1', '2', '3', '4', '5', '6', '7', '8', 'fort', 'castle', 'secret']) ids.push(n + '-' + s);
    for (let n = 1; n <= 29; n++) ids.push('xmas-' + n);
    for (const id of ids) {
      await k.playLevel(id); k.storyStop(); const L = k.petWorld().L, D: [number, number][] = L.s2?.dark || []; if (!D.length) continue;
      const [d0, d1] = D.slice().sort((a, b) => b[1] - b[0] - a[1] + a[0])[0]; k.godMode(true); k.teleport((Math.max(0, d0) + Math.min(d1, L.w * 16)) / 2);
      for (let n = 0; n < 40; n++) { k.storyStop(); k.step(1, {}); } k.petWorld().draw();
      const c = k.petWorld().cv as HTMLCanvasElement, g = c.getContext('2d')!, wide = Math.round(c.width * 0.12), top = Math.round(c.height * 0.1), tall = Math.round(c.height * 0.28), d = g.getImageData(0, top, wide, tall).data;
      const rows: number[] = []; for (let y = 0; y < tall; y++) { let s = 0; for (let x = 0; x < wide; x++) { const i = (y * wide + x) * 4; s += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; } rows.push(s / wide); }
      let step = 0; for (let y = 6; y < tall; y++) step = Math.max(step, Math.abs(rows[y] - rows[y - 6])); out.push({ id, brightest: Math.round(Math.max(...rows)), step: Math.round(step) });
    }
    return out;
  });
  console.log(JSON.stringify(seen));
  expect(seen.length).toBeGreaterThan(1); expect(seen.map((s) => s.id)).toEqual(expect.arrayContaining(['12-5', '14-5']));
  for (const s of seen) { expect(s.brightest, s.id + ': the top of the screen is dark').toBeLessThan(48); expect(s.step, s.id + ': no hard line').toBeLessThan(20); }
  expect(errors).toEqual([]);
});
