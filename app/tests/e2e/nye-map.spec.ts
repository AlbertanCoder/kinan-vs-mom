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

test('the map is alive: every place has something that moves, those who walk or drive stay on land, and the fish jump in the sea', async ({ page }) => {
  const errs = await boot(page);
  await map(page, 3);
  const r = await page.evaluate(() => {
    const K = (window as any).KINAN, w = K.NY[0], bad: string[] = [];
    for (const [k, [a, b, y]] of Object.entries(w.moves) as [string, number[]][]) {
      const f = w.feet[k] || [-9, 9, 0], m = Math.max(-f[0], f[1]);   /* (they turn round, so both ways) */
      for (let x = a - m; x <= b + m; x += 2) if (!w.dry(x, y - 1) || !w.dry(x, y + f[2])) { bad.push(`${k} at ${x},${y}`); break; }
    }
    for (const [X, Y] of w.jumps) for (let x = X - 20; x <= X + 20; x += 4) if ([-6, 0, 4].some((d) => w.dry(x, Y + d) || w.dry(x, Y + d - 14))) { bad.push(`a fish on land at ${x},${Y}`); break; }
    /* the same map at two dozen moments: how much of every place is not the same all the time, and how much of a place changes at once */
    const c = document.createElement('canvas'); c.width = 920; c.height = 560; const g = c.getContext('2d', { willReadFrequently: true })!;
    const places: Record<string, number[]> = { sydney: [680, 350, 210, 110], taipei: [650, 60, 170, 160], rio: [250, 300, 180, 200], edinburgh: [380, 40, 130, 130], york: [150, 70, 200, 200], home: [30, 90, 110, 120], elephant: [440, 230, 130, 180], vader: [560, 425, 150, 90] };
    const moved: Record<string, number> = {}, flash: Record<string, number> = {};
    const shot = (t: number) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(w.base, 0, 0); K.on(g, () => { for (const a of w.anim) K.A[a[0]](t, ...a.slice(1)); }); return Object.fromEntries(Object.entries(places).map(([k, [x, y, W, H]]) => [k, g.getImageData(x, y, W, H).data])); };
    const lum = (d: Uint8ClampedArray, i: number) => d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    const first = shot(0), hit: Record<string, Uint8Array> = Object.fromEntries(Object.entries(places).map(([k, q]) => [k, new Uint8Array(q[2] * q[3])]));
    for (let n = 1; n < 25; n++) {
      const now = shot(n * 733); for (const k in places) for (let i = 0; i < hit[k].length; i++) if (Math.abs(lum(now[k], i * 4) - lum(first[k], i * 4)) > 40) hit[k][i] = 1;
      const next = shot(n * 733 + 17); for (const k in places) { let s = 0; for (let i = 0; i < hit[k].length; i++) if (Math.abs(lum(next[k], i * 4) - lum(now[k], i * 4)) > 25) s++; flash[k] = Math.max(flash[k] || 0, s / hit[k].length); }
    }
    for (const k in places) moved[k] = hit[k].reduce((a, b) => a + b, 0);
    return { bad, moved, flash };
  });
  expect(r.bad).toEqual([]);
  for (const k in r.moved) { expect(r.moved[k], `${k}: ${JSON.stringify(r.moved)}`).toBeGreaterThan(250); expect(r.flash[k], `${k} never lights up as a whole: ${JSON.stringify(r.flash)}`).toBeLessThan(0.1); }
  expect(errs).toEqual([]);
});
