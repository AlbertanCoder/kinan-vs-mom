import { expect, test } from '@playwright/test';

/* Kinan's present (present/): on a phone held sideways the Back button lay over the start of "Layer 1 of 5" (2026-12-25). Nothing in the top bar may
   touch the paper bar or its words, on any screen, with a notch or without; the test puts the notch's numbers in the place of env(safe-area-inset-*). */
const HOME = `http://127.0.0.1:${process.env.KVM_PORT || 4174}`;
const SIZES: [number, number, number][] = [   /* width, height, notch */
  [480, 320, 0], [533, 320, 0], [568, 320, 0], [568, 268, 0], [640, 360, 0], [640, 300, 44], [667, 375, 0], [667, 331, 0], [740, 360, 0], [780, 360, 47], [812, 375, 44],
  [844, 390, 47], [852, 393, 59], [932, 430, 59], [915, 412, 0], [375, 667, 0], [390, 844, 47], [600, 960, 0], [744, 1133, 0], [768, 1024, 0], [960, 600, 0], [1024, 768, 0], [1280, 720, 0], [1920, 1080, 0]];
type P = { stage: unknown; ui: { layer: string; meter: (kind: string | null, n?: number, of?: number) => void } };
type Win = Window & { __present?: P; css0?: [HTMLStyleElement, string][] };
test.setTimeout(150_000);

for (const file of ['index.html', 'kinan.html']) test(`the Back button never covers the words beside it (${file})`, async ({ page }) => {
  await page.goto(HOME + '/present/' + file); await page.locator('#start').click();
  await page.waitForFunction(() => { const w = window as unknown as Win; return !!w.__present?.stage && document.getElementById('flash')!.hidden; }, null, { timeout: 60_000 });
  const bad: string[] = [];
  for (const [w, h, notch] of SIZES) {
    await page.setViewportSize({ width: w, height: h });
    bad.push(...await page.evaluate((n) => {
      const win = window as unknown as Win, land = innerWidth > innerHeight, out: string[] = [];
      win.css0 = win.css0 || [...document.querySelectorAll('style')].map((s) => [s, s.textContent || '']);
      for (const [s, t] of win.css0) s.textContent = t.replace(/env\(safe-area-inset-(\w+)\)/g, (_m, k: string) => !n ? '0px' : k === 'bottom' ? '21px' : land ? (k === 'top' ? '0px' : n + 'px') : k === 'top' ? n + 'px' : '0px');
      const ui = win.__present!.ui, m = document.getElementById('meter')!, words = m.querySelector('span')!, hit = (a: DOMRect, b: DOMRect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      for (const [kind, layer, v, of] of [['paper', 'Layer 5 of 5: ', .99, 1], ['tape', '', 4, 5], ['frost', '', 1, 1], ['pull', '', .5, 1]] as [string, string, number, number][]) {
        ui.layer = layer; ui.meter(kind, v, of); const r = document.createRange(); r.selectNodeContents(words); const text = r.getBoundingClientRect(), bar = m.querySelector('i')!.getBoundingClientRect();
        if (text.width < 20 || bar.width < 100) out.push(`${innerWidth}x${innerHeight}: "${words.textContent}" is not to be seen`);
        for (const id of ['back', 'again', 'snd']) { const b = document.getElementById(id)!.getBoundingClientRect(); if (b.width < 44 || b.height < 44) out.push(`${id} is too small for a finger`); if (hit(text, b) || hit(bar, b)) out.push(`${innerWidth}x${innerHeight}, notch ${n}: ${id} covers "${words.textContent}"`); }
      }
      return out;
    }, notch));
  }
  expect(bad).toEqual([]);
  await expect(page.getByRole('button', { name: 'Back', exact: true })).toBeVisible();   /* (the arrow alone still says what it is to a screen reader) */
});
