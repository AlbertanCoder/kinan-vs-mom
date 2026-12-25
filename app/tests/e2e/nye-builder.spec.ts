import { expect, test } from '@playwright/test';

/* The New Year's Eve special is a surprise: with everything in the Builder open (all of Christmas solved), nothing of it is offered there. */
const NOT_NEW: string[] = [];   /* monsters of older worlds that the special uses too */
test('the Builder never shows the New Year\'s Eve monsters or places', async ({ page }) => {
  test.setTimeout(90_000); const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    const xmas: Record<string, number> = {}; for (let i = 1; i <= 29; i++) xmas['xmas-' + i] = 1;
    for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 200, introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, xmas, bTour: 1 })); (window as any).KV_TRY = 1;
  });
  await page.goto(`http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`);
  await page.waitForFunction(() => (window as any).__k11 && (window as any).KinanLevels?.ready && (window as any).KV_BUILDER);
  const press = (q: string) => page.evaluate((c) => (document.querySelector(c) as HTMLElement).click(), q), list = (q: string, a: string) => page.evaluate(([c, n]) => Array.from(document.querySelectorAll(c)).map((e) => e.getAttribute(n) || e.textContent || ''), [q, a]);
  const ny = await page.evaluate(() => { const K = (window as any).KinanLevels, foes = new Set<string>(), themes: string[] = []; for (const q of K.list()) { const d = typeof q === 'string' ? K.get(q) : q; if (!d || !/^ny-/.test(d.id)) continue; themes.push(String(d.theme)); for (const a of d.areas || [d]) for (const f of a.foes || []) foes.add(f[2]); } return { foes: [...foes], themes }; });
  expect(ny.themes.length, 'the levels of the special are there').toBeGreaterThanOrEqual(8);
  await page.evaluate(() => (window as any).__k11.builder.make('short'));
  await press('#bMore'); await press('[data-tab=foes]'); const foes = [...await list('[data-pick]', 'data-pick'), ...(await list('[data-shut]', 'data-shut')).map((k) => k.replace('foe:', ''))];
  expect(foes, 'the list of monsters is open, with the ones of Christmas').toEqual(expect.arrayContaining(['sock', 'snowman'])); expect(foes.filter((k) => ny.foes.includes(k) && !NOT_NEW.includes(k))).toEqual([]);
  await press('#bLook'); const songs = await list('#blSong option', 'value'); expect(songs.length, 'the list of songs is open').toBeGreaterThan(3); expect(songs.filter((k) => /^ny/.test(k))).toEqual([]);
  await press('#blBg'); const places = await list('[data-place]', 'data-place'); expect(places.length, 'the pictures of places are open').toBeGreaterThan(20); expect(places.filter((k) => /^p?ny-/.test(k) || ny.themes.includes(k))).toEqual([]);
  expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/Past Mom|Motherboard|Sydney|Taipei|Laggy|sparkler/i);
  expect(errors).toEqual([]);
});
