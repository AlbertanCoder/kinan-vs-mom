import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, Shad on his phone: "It should fit the entire phone screen." and "Fix it where the entire screen, the entire game fits every screen it's on."
   A level's picture goes from edge to edge on every shape of screen: more of the level on a wide phone, more ground (and sky) on a tall screen; nothing is
   stretched and nothing is cut off, and the game itself (the camera's 432 by 240 window, the monsters, the bosses) is the same everywhere. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Win = Window & { __k11: any; KinanLevels?: { ready: boolean } }; // eslint-disable-line @typescript-eslint/no-explicit-any
const SCREENS: [string, number, number][] = [['iPhone 15 Pro Max', 932, 430], ['a phone in an app\'s viewer', 932, 352], ['iPhone 13', 844, 390], ['iPhone SE', 667, 375], ['iPad', 1080, 810], ['iPad Air', 1180, 820],
  ['laptop', 1440, 820], ['HD', 1920, 1080], ['ultra wide', 1920, 800], ['phone upright', 390, 844], ['tablet upright', 810, 1080]];
test.setTimeout(150_000);

async function open(page: Page, id: string) {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 200, beaten: [], introSeen: true, portraitOk: true, tough: 'medium', toughSet: true })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  await play(page, id);
}
const play = (page: Page, id: string) => page.evaluate(async (i) => { const k = (window as unknown as Win).__k11; await k.playLevel(i); for (let q = 0; q < 80 && !k.petWorld().P; q++) await new Promise((r) => setTimeout(r, 50)); k.step(3); k.storyStop(); k.godMode(true); }, id);

test('the level fills every screen from edge to edge, nothing stretched, nothing cut off', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await open(page, 'xmas-1');
  for (const [name, w, h] of SCREENS) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(250);
    const r = await page.evaluate(async () => {
      const k = (window as unknown as Win).__k11, c = document.querySelector('#cv') as HTMLCanvasElement, s = document.querySelector('#stage')!.getBoundingClientRect(), b = c.getBoundingClientRect(), hud = document.querySelector('.hud')!.getBoundingClientRect();
      k.step(2); k.storyStop(); await new Promise((q) => requestAnimationFrame(() => requestAnimationFrame(q)));
      const sx = b.width / c.width, sy = b.height / c.height, fit = getComputedStyle(c).objectFit, m = fit === 'cover' ? Math.max(sx, sy) : Math.min(sx, sy), x = c.getContext('2d')!;
      const lit = (px: number, py: number) => { const d = x.getImageData(Math.min(c.width - 1, Math.max(0, px)), Math.min(c.height - 1, Math.max(0, py)), 1, 1).data; return d[3] === 255 && d[0] + d[1] + d[2] > 12; };
      return { stage: [s.x, s.y, s.width, s.height].map(Math.round), box: [b.x, b.y, b.width, b.height].map(Math.round), gapX: b.width - c.width * m, gapY: b.height - c.height * m, wide: c.width, tall: c.height,
        corners: [lit(2, 60), lit(c.width - 3, 60), lit(2, c.height - 3), lit(c.width - 3, c.height - 3), lit(c.width >> 1, c.height >> 1)], menu: hud.width > 0 && hud.right <= innerWidth + 1 && hud.left >= -1,
        page: [document.documentElement.scrollWidth <= innerWidth + 1, document.documentElement.scrollHeight <= innerHeight + 1] };
    });
    expect(r.stage, name).toEqual([0, 0, w, h]); expect(r.box, name).toEqual([0, 0, w, h]);
    expect(Math.abs(r.gapX), name + ': dark at the sides').toBeLessThan(w * 0.015); expect(Math.abs(r.gapY), name + ': dark above or below').toBeLessThan(h * 0.015);
    expect(r.wide, name).toBeGreaterThanOrEqual(432); expect(r.tall, name).toBeGreaterThanOrEqual(240);   /* never less of the level than before */
    expect(r.corners, name + ': painted in every corner').toEqual([true, true, true, true, true]); expect(r.menu, name + ': the top bar is on the screen').toBe(true); expect(r.page, name + ': nothing to scroll').toEqual([true, true]);
  }
  expect(errors).toEqual([]);
});

test('the game itself is the same on every screen: the same run gives the same places, the same monsters, the same camera', async ({ page }) => {
  await open(page, 'xmas-5'); const seen: number[][][] = [];
  for (const [w, h] of [[960, 533], [932, 352], [1080, 810], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(200); await play(page, 'xmas-5');
    seen.push(await page.evaluate(() => {
      const k = (window as unknown as Win).__k11, W = () => k.petWorld(), out: number[][] = [];
      for (let i = 0; i < 900; i++) { k.storyStop(); k.step(1, { right: true, left: false, jump: i % 70 > 40 && i % 70 < 62, tapJump: i % 70 === 41, down: false, up: false, fire: false, tapFire: false }); if (i % 90 === 0) out.push([Math.round(W().P.x), Math.round(W().P.y), Math.round(W().camX), W().foes ? W().foes.filter((f: { alive: boolean }) => f.alive).length : 0]); }
      return out;
    }));
  }
  /* (a frame or two may pass before the run starts: a few pixels) */
  for (const s of seen) s.forEach((row, i) => { row.forEach((v, j) => expect(Math.abs(v - seen[0][i][j]), JSON.stringify([s, seen[0]])).toBeLessThanOrEqual(j === 3 ? 0 : 4)); });
});

test('turning the device, the menu and the puzzle rooms keep the picture whole', async ({ page }) => {
  await open(page, 'xmas-6');
  const lit = () => page.evaluate(() => { const c = document.querySelector('#cv') as HTMLCanvasElement, d = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data; let n = 0, all = 0; for (let i = 0; i < d.length; i += 404) { all++; if (d[i] + d[i + 1] + d[i + 2] > 12) n++; } return n / all; });
  await page.setViewportSize({ width: 932, height: 430 }); await page.waitForTimeout(250); expect(await lit()).toBeGreaterThan(0.6);
  await page.evaluate(() => (document.querySelector('.menubtn') as HTMLElement).click()); await page.waitForTimeout(250);
  await page.setViewportSize({ width: 1080, height: 810 }); await page.waitForTimeout(350); expect(await lit(), 'turned while the menu is open: the picture is painted again').toBeGreaterThan(0.6);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; const b = [...document.querySelectorAll('button')].find((q) => /Resume/.test(q.textContent || '') && (q as HTMLElement).offsetParent) as HTMLElement | undefined; b?.click(); const L = k.petWorld().L, pz = L.s2.pz[0]; k.teleport(pz.x0 + 90); k.step(60); k.storyStop(); });
  await page.waitForTimeout(250); expect(await lit()).toBeGreaterThan(0.6);
});
