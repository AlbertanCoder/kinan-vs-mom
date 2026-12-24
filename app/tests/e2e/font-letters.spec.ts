import { expect, test } from '@playwright/test';

const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;

/* 2026-12-23: the pixel font joined "f" and "i" into one sign that looks like a capital A ("find" read "And", "first" read "Arst").
   The letters stand apart now, in the page and on the canvas: a word is as wide as it is with the joining turned off */
test('the pixel font never joins f and i, l or f into another sign', async ({ page }) => {
  await page.goto(URL);
  const r = await page.evaluate(async () => {
    const font = "700 64px 'Pixelify Sans'"; await document.fonts.load(font, 'fil');
    const c = document.createElement('canvas').getContext('2d')!; c.font = font;
    const wide = (t: string, off: boolean) => { const e = document.createElement('span'); e.style.cssText = `font:${font};position:absolute;white-space:pre`; if (off) e.style.fontVariantLigatures = 'none'; e.textContent = t; document.body.append(e); const w = e.getBoundingClientRect().width; e.remove(); return w; };
    return ['fi', 'fl', 'ff', 'ffi'].map((t) => [t, Math.abs(wide(t, false) - wide(t, true)) < 1, Math.abs(c.measureText(t).width - wide(t, true)) < 1]);
  });
  expect(r).toEqual([['fi', true, true], ['fl', true, true], ['ff', true, true], ['ffi', true, true]]);
});

/* 2026-12-24: the 3D levels had only the old letters ("WORLD 12-5" read as 12-S, "BRIDGE" as GRIDGE). fonts.css, which they load, now
   carries the main game's clear ones: every letter is drawn the same on both pages, thin and bold */
test('the 3D levels have the same clear letters as the main game', async ({ page }) => {
  const pics = async (): Promise<string[]> => page.evaluate(async () => {
    const out: string[] = [];
    for (const w of [400, 700]) for (const t of '257BCEFGJLSTZeAMKan') {
      const font = `${w} 48px 'Pixelify Sans'`; await document.fonts.load(font, t);
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; g.font = font; g.fillText(t, 8, 48); out.push(w + t + c.toDataURL());
    }
    return out;
  });
  await page.goto(URL); const main = await pics();
  await page.goto(URL.replace(/index\.html.*$/, '404-none.html')); await page.setContent('<link rel="stylesheet" href="' + URL.replace(/index\.html.*$/, 'fonts/fonts.css') + '"><p>x</p>'); await page.waitForLoadState('load');
  const three = await pics();
  expect(main.map((m, i) => (m === three[i] ? '' : m.slice(0, 4))).filter(Boolean)).toEqual([]);
});
