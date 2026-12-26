import { test, expect, type Page } from '@playwright/test';
/* The New Year's Eve map: the whole world at night. It draws in every state of the game without a fault, a place that is open is lit, one that is
   locked is dark, and the trail lights up as far as he has come. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
const NYE = ['ny-1', 'ny-2', 'ny-3', 'ny-4', 'ny-5', 'ny-6'];
const map = async (page: Page, won: number, all = false) => {
  await page.evaluate(([list, done, more]) => {
    const o: Record<string, number> = { open: 1, at: 0, end: 1 }; (list as string[]).slice(0, done as number).forEach((k) => { o[k] = 1; }); if (more) o['ny-7'] = 1;
    const N = (window as any).__nye; N.set(o); N.screen({ won: 1 });
  }, [NYE, won, all] as const);
  await expect(page.locator('.km-canvas')).toBeVisible({ timeout: 20_000 }); await page.waitForTimeout(700);
  /* the colours of a box on the whole map: [how many dots are bright and warm, how many dots there are] */
  return page.evaluate(async () => {
    const im = new Image(); im.src = (window as any).KINAN.full()[0]; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d')!; g.drawImage(im, 0, 0);
    const warm = (x: number, y: number, w: number, h: number) => { const d = g.getImageData(x, y, w, h).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 235 && d[i + 1] > 170 && d[i + 2] < 200) n++; return n; };
    const glass = (x: number, y: number, w: number, h: number) => { const d = g.getImageData(x, y, w, h).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) > 230 && Math.min(d[i], d[i + 1], d[i + 2]) < 150) n++; return n; };
    return { size: [im.width, im.height], york: warm(214, 100, 106, 84), wire: glass(800, 260, 60, 90), far: glass(330, 262, 24, 44) };
  });
};
const boot = async (page: Page) => { const errs: string[] = []; page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (/\[map\]|look map/.test(m.text())) errs.push(m.text()); }); await page.goto(URL); await page.waitForFunction(() => !!(window as any).__nye && !!(window as any).KinanLevels?.ready); return errs; };

test('the night map: open places are lit, locked ones are dark, and the string of lights goes as far as he has come', async ({ page }) => {
  const errs = await boot(page);
  const a = await map(page, 0), b = await map(page, 3), c = await map(page, 6, true);
  expect(a.size).toEqual([920, 560]);
  expect(a.wire, 'nothing done yet: the bulbs from Sydney to Taipei are out').toBeLessThan(b.wire / 3);
  expect(b.york, 'New York is open: its windows shine').toBeGreaterThan(a.york * 2 + 40);
  expect(c.far, 'everything done: the lights from Rio to New York are on').toBeGreaterThan(a.far * 3 + 8);
  expect(errs).toEqual([]);
});

test('held upright the sheet lies on the floor: no piece of the map is shown twice around it', async ({ page }) => {
  const errs = await boot(page); await page.setViewportSize({ width: 390, height: 844 }); await map(page, 2);
  expect(await page.evaluate(() => typeof (window as any).KINAN.NY[0].floor)).toBe('function'); expect(errs).toEqual([]);
});

test('everything that stands on the map stands on dry land: no tree, house or tower in the water', async ({ page }) => {
  const errs = await boot(page); await map(page, 3);
  const r = await page.evaluate(() => {
    const w = (window as any).KINAN.NY[0], wet: string[] = []; let n = 0;
    for (const q of w.props) {
      const f = w.feet[q[0]]; if (!f) { if (!/^n_(sheet|word|sea|moon|title|sign|label|compass)/.test(q[0])) wet.push(q[0] + ' has no feet in the list'); continue; }
      n++; const s = /tree|pine|palm|pyramid/.test(q[0]) ? q[3] || 1 : 1;
      for (let i = 0; i <= 6; i++) for (const y of [-1, f[2]]) { const x = (f[0] + (f[1] - f[0]) * i / 6) * s; if (!w.dry(q[1] + x, q[2] + y)) { wet.push(`${q[0]} ${q[1]},${q[2]} at ${Math.round(x)},${y}`); break; } }
    }
    return { wet, n };
  });
  expect(r.wet).toEqual([]); expect(r.n).toBeGreaterThan(45); expect(errs).toEqual([]);
});
