import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/* THE FINALE AFTER WORLD 15 (2026-12-25: a reviewer found it smaller than World 11's ending: two short scenes, then TO BE CONTINUED again and credits that
   ended with World 11). Now: one big table in Paris with every friend of three countries, the way home, home, a photograph that stays with the name on it, credits
   with everybody of Worlds 1 to 15 in them, good night. These run the drawn version (?cuts=0): the browser that tests has no 3D. */
const DEV_URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&cuts=0`;
type Credit = [string, string?];
type EndInfo = { finalBeats: [string, number][]; finalCredits: Credit[]; credits: string[]; next: string; finalCard: string; faces: (n: string) => [number, number][] };
type CutS = { on: boolean; mode: string; ending: { beats: string[]; beat: number; lines: string[]; replay: boolean } | null };
type Dev = {
  ending: () => EndInfo; cut: () => CutS; cutSkip: () => unknown; cutSpeed: (n: number) => number;
  endingPlay: (final: boolean) => boolean; endingGo: (name: string, ms: number) => boolean; beatLevel: (id: string) => Record<string, unknown>; worldMap: (o: Record<string, unknown>) => boolean;
};
type Win = { __k11: Dev; KinanLevels: { ready: boolean } };

async function boot(page: Page, extra: Record<string, unknown> = {}): Promise<string[]> {
  const errors: string[] = [];
  page.on('console', (m: ConsoleMessage) => { if (m.type() === 'error') errors.push(`console.error: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  await page.addInitScript((x) => {
    if (sessionStorage.getItem('kv-seeded')) return;
    const beaten: Record<string, number> = {}, escapes: Record<string, number> = {};
    for (let w = 1; w <= 15; w++) { for (const s of ['1', '2', '3', '4', '5', '6', '7', '8', 'fort', 'castle']) beaten[`${w}-${s}`] = 1; if (w <= 10) escapes[w] = 1; }
    delete beaten['15-castle'];
    localStorage.setItem('kinan-remaster-v1', JSON.stringify(Object.assign({ introSeen: true, bonus3dMoved: true, bah12: true, levelsBeaten: beaten, escapes, beltSeen: 11, blackBelt: true, endingSeen: true, worldsName: true, glitchyTeam: true, wmap: { w: 15, at: 0 } }, x)));
    sessionStorage.setItem('kv-seeded', '1');
  }, extra);
  await page.goto(DEV_URL);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  return errors;
}

/* everybody he made friends with, world by world */
const FRIENDS: Record<string, string[]> = {
  'THE BAHAMAS': ['Zoe', 'Captain Ruth', 'Desmond', 'Mr. Sam', 'Warden Grace', 'Dr. Nia', 'the Old Octopus'],
  JAPAN: ['the Snow Monkey', 'the Samurai Armour', 'the Kitsune', 'the Sushi Robot'],
  MEXICO: ['the Giant Axolotl', 'the Lava Iguana', 'the Road Runner', 'the Boat Band'],
  FRANCE: ['the Pigeon King', 'the Stone Gargoyle', 'the Mountain Goat', 'the Bookseller']
};

test.describe('the finale after World 15', () => {
  test('the party, the way home, the photograph, and only then the credits: 60 to 90 seconds; "Worlds 16-20" is one small line at the very end, not the reward', async ({ page }) => {
    const errors = await boot(page);
    const e = await page.evaluate(() => (window as unknown as Win).__k11.ending());
    const names = e.finalBeats.map((b) => b[0]);
    expect(names).toEqual(['s2feast', 's2fly', 's2fin', 's2photo', 'credits', 's2glow']);
    expect(names).not.toContain('tbc');
    expect(e.finalCard).toContain('KINAN vs. WORLDS');
    expect(e.finalCard).not.toContain('coming');
    expect(e.next).toContain('16 to 18');   /* build 131: Worlds 16 to 18 are in the game */
    expect(await page.evaluate(() => (window as unknown as Win).__k11.endingPlay(true))).toBe(true);
    const ms = await page.evaluate(() => (0, eval)('window.__k11').cut().ending.durs as number[]);
    const before = ms.slice(0, names.indexOf('credits')).reduce((a, b) => a + b, 0);
    expect(before).toBeGreaterThanOrEqual(60_000);
    expect(before).toBeLessThanOrEqual(90_000);
    expect(errors).toEqual([]);
  });

  test('the credits name every friend of Worlds 1 to 15, under their country, each with a picture (and World 11\'s have their pictures too)', async ({ page }) => {
    const errors = await boot(page);
    const r = await page.evaluate(() => { const k = (window as unknown as Win).__k11, e = k.ending(); return { final: e.finalCredits, first: e.credits, faces: Object.fromEntries(e.finalCredits.filter((c) => !c[1]).map((c) => [c[0], e.faces(c[0])])) }; });
    const all = r.final.map((c) => c[0]);
    for (const [land, who] of Object.entries(FRIENDS)) {
      const at = all.indexOf('FRIENDS FROM ' + land);
      expect(at, land).toBeGreaterThan(0);
      expect(all.slice(at + 1, at + 1 + who.length).sort()).toEqual(who.slice().sort());
    }
    expect(all).toContain('FRIENDS FROM CANADA');
    for (const who of ['Kinan', 'Mom', 'Dad', 'Big Sis Chenoa', 'Big Bro Shad', 'Annie', 'Glitchy', 'Bronco', 'the Raccoon King', 'the Alpha T-Rex', 'the Nosy Neighbour']) { expect(all, who).toContain(who); expect(r.first, who).toContain(who); }
    for (const [name, pics] of Object.entries(r.faces)) { expect(pics.length, `${name} has a picture`).toBeGreaterThan(0); for (const p of pics) expect(Math.min(p[0], p[1]), name).toBeGreaterThanOrEqual(8); }
    expect(errors).toEqual([]);
  });

  test('winning the 15-castle starts it, every part can be skipped like the others, and the menu plays it again', async ({ page }) => {
    test.setTimeout(300_000);
    const errors = await boot(page);
    await page.locator('#startBtn').click({ force: true });
    await expect(page.locator('#finaleBtn')).toHaveAttribute('hidden', '');
    await page.waitForFunction(() => { const k = (0, eval)('window.__k11'); const s = k.mapState(); return s.mounted && !s.busy && !k.cut().on; }, null, { timeout: 60_000 });
    await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.worldMap(k.beatLevel('15-castle')); });   /* what LEVEL CLEAR does at the end of the victory lap */
    await expect.poll(async () => (await page.evaluate(() => (window as unknown as Win).__k11.cut())).mode, { timeout: 30_000 }).toBe('ending');
    const skipThrough = async (): Promise<string[]> => {
      const order: string[] = [];
      for (let i = 0; i < 80; i++) {
        const c = await page.evaluate(() => (window as unknown as Win).__k11.cut());
        if (!c.on) break;
        const b = c.ending!.beats[c.ending!.beat];
        if (b && order[order.length - 1] !== b) order.push(b);
        await page.evaluate(() => (window as unknown as Win).__k11.cutSkip());
        await page.waitForTimeout(80);
      }
      expect((await page.evaluate(() => (window as unknown as Win).__k11.cut())).on, 'skipped to the end').toBe(false);
      return order;
    };
    const parts = ['s2feast', 's2fly', 's2fin', 's2photo', 'credits', 's2glow'];
    expect(await skipThrough()).toEqual(parts);
    await page.waitForTimeout(500);
    await page.locator('#menuBtn').click(); await page.locator('#titleBtnP').click();
    await page.locator('#homeMore').click(); await page.locator('#homeFin').click();   /* 2026-12-28: under More on the front page */
    await expect.poll(async () => (await page.evaluate(() => (window as unknown as Win).__k11.cut())).ending?.replay).toBe(true);
    expect(await skipThrough()).toEqual(parts);
    expect(errors).toEqual([]);
  });

  for (const [w, h] of [[844, 390], [932, 430], [390, 844]]) {
    test(`the credits on a phone of ${w} x ${h}: the names are not smeared over the strips round the scene (both endings, the photograph too)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      const errors = await boot(page);
      await page.locator('#startBtn').click({ force: true });
      for (const [final, beat, times] of [[true, 'credits', [9000, 15000, 21000, 27000, 33000]], [true, 's2photo', [8000]], [false, 'credits', [5000, 9000, 13000]]] as [boolean, string, number[]][]) {
        await page.evaluate((f) => { const k = (window as unknown as Win).__k11; for (let i = 0; i < 40 && k.cut().on; i++) k.cutSkip(); k.endingPlay(f); }, final);
        for (const t of times) {
          await page.evaluate(([b, ms]) => (window as unknown as Win).__k11.endingGo(b as string, ms as number), [beat, t] as [string, number]);
          await page.waitForTimeout(150);
          /* the strips outside the scene: one colour, or two where the floor is darker; a smeared name made dozens of them */
          const n = await page.evaluate(() => {
            const back = document.getElementById('cutBack') as HTMLCanvasElement, cv = document.getElementById('cutCv')!.getBoundingClientRect(), B = back.getBoundingClientRect(), k = back.width / B.width, g = back.getContext('2d')!;
            const seen = new Set<string>(), d = g.getImageData(0, 0, back.width, back.height).data;
            for (let y = 0; y < back.height; y += 2) for (let x = 0; x < back.width; x++) { const X = x / k + B.left, Y = y / k + B.top; if (X > cv.left - 1 && X < cv.right + 1 && Y > cv.top - 1 && Y < cv.bottom + 1) continue; const i = (y * back.width + x) * 4; seen.add(`${d[i]},${d[i + 1]},${d[i + 2]}`); }
            return seen.size;
          });
          expect(n, `${final ? 'finale' : 'World 11'} ${beat} at ${t} ms`).toBeGreaterThan(0);
          expect(n, `${final ? 'finale' : 'World 11'} ${beat} at ${t} ms`).toBeLessThanOrEqual(2);
        }
      }
      expect(errors).toEqual([]);
    });
  }
});
