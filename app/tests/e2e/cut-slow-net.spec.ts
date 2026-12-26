import { expect, test, type Page } from '@playwright/test';

/* SCENES ON SLOW INTERNET (Shad, 2026-12-26: people talked over each other in a cutscene, so every scene was checked). A line of a scene used to start loading
   when its moment came: it began late, and the next line cut off its last words. Every voice goes through a media element, so the page writes down each recording
   that is stopped by the next one before it was over. The drawn version (?cuts=0): the browser that tests has no 3D. */
const URL0 = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&cuts=0`;
type Talk = { cut: [string, number][]; said: string[] };
type Win = { __k11: { endingPlay: (f: boolean) => boolean; cut: () => { on: boolean; ending: { beats: string[]; durs: number[] } | null }; worldMap: (o: Record<string, unknown>) => boolean }; KinanLevels: { ready: boolean }; __talk: Talk };

async function boot(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const beaten: Record<string, number> = {}, escapes: Record<string, number> = {};
    for (let w = 1; w <= 15; w++) { for (const s of ['1', '2', '3', '4', '5', '6', '7', '8', 'fort', 'castle']) beaten[`${w}-${s}`] = 1; if (w <= 10) escapes[w] = 1; }
    localStorage.setItem('kinan-remaster-v1', JSON.stringify({ introSeen: true, bonus3dMoved: true, bah12: true, portraitOk: true, toughSet: true, tough: 'medium', levelsBeaten: beaten, escapes, beltSeen: 12, blackBelt: true, endingSeen: true, s2FinalSeen: true, worldsName: true, glitchyTeam: true, wmap: { w: 15, at: 0 } }));
    const talk: Talk = ((window as unknown as Win).__talk = { cut: [], said: [] }), d = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src') as PropertyDescriptor;
    let name = '';   /* what is being said (the kept copy is a blob: its length is its name) */
    Object.defineProperty(HTMLMediaElement.prototype, 'src', { configurable: true, get: d.get, set(this: HTMLMediaElement, v: string) {
      if (name && !this.ended && !this.error && this.duration > 0 && this.duration - this.currentTime > 0.12) talk.cut.push([name, Math.round((this.duration - this.currentTime) * 100) / 100]);
      name = /^data:/.test(v) ? '' : v; if (name) talk.said.push(name);
      (d.set as (x: string) => void).call(this, v);
    } });
  });
  await page.goto(URL0);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.keyboard.press('Shift');   /* a key: from here on the page may make sound */
  await page.mouse.click(4, 4);
}
const over = (page: Page, ms: number) => page.waitForFunction(() => !(window as unknown as Win).__k11.cut().on, null, { timeout: ms, polling: 200 });

test('slow internet: in the ending of World 11 nobody loses a word', async ({ page }) => {
  test.setTimeout(200_000);
  await page.route(/\/audio\/.*\.mp3/, async (r) => { await new Promise((ok) => setTimeout(ok, 1200)); await r.continue().catch(() => undefined); });
  await boot(page);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.endingPlay(false))).toBe(true);
  await over(page, 170_000);
  const t = await page.evaluate(() => (window as unknown as Win).__talk);
  expect(t.said.length, 'the voices of this scene were heard').toBeGreaterThan(8);
  expect(t.cut, 'lines that were cut off: [recording, seconds lost]').toEqual([]);
});

test('no recordings at all (offline): the ending is as long as it was written, nobody waits for a voice that cannot come', async ({ page }) => {
  test.setTimeout(200_000);
  await page.route(/\/audio\/.*\.mp3/, (r) => r.abort());
  await boot(page);
  const want = await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.endingPlay(false); return (k.cut().ending as { durs: number[] }).durs.reduce((a, b) => a + b, 0); });
  const t0 = Date.now();
  await over(page, 170_000);
  expect(Date.now() - t0).toBeLessThan(want + 9000);   /* the pictures of a busy test computer may lag a little: one voice waited for would already be 4 seconds a line */
});
