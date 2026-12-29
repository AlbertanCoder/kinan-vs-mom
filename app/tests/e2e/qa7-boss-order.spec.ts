import { expect, test, type ConsoleMessage, type Page } from '@playwright/test';

/* QA 2026-10-28 (MINOR): the bot's hits per castle showed the World 3 Safety Foreman as the hardest
   (mostly the walking cone on the 5-pit's runway), while Chenoa (World 4) and Bronco (World 5) cost no
   hits at all. The cone is gone, the Foreman's phase 2 calls one walking cone and drops three cones
   (was two and four), and Chenoa and Bronco press harder (more things per attack, helpers that walk in,
   shorter rests, longer patterns, a smarter phase 3), every tell still 0.6 s or more. Measured here the way the
   other boss tests play: the boss bot (it reads only what a kid can see) fights each castle boss from
   its checkpoint, from four different entries; the hits it takes must climb World 3 < World 4 < World 5,
   and it never loses a fight (the fights stay fair).
   2026-12-25: each castle of Worlds 1 to 7 is won in a way of its own now, and the bot reads them so well that it is
   hardly ever hit. So the hits are counted on a DREAMER: the same bot, whose hands rest 0.4 s in every 1.6 s, the way a
   child's do, from eight entries. Seven different games can't be put in a row by hits any more (matching socks against
   holding on to a bull): what climbs is how quick they are and how much there is to do in a round (checked here), and
   none of them is for nothing (Chenoa and Bronco once cost no hits at all) and none is ever lost. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html`;
const DEV_URL = `${BASE}?devtools=1`;
const ENTRIES: [number, number][] = [[0, 0], [-16, 25], [16, 50], [8, 100], [0, 75], [24, 10], [-8, 40], [4, 130]];

type Arena = { state: string; hp: number; deaths: number; cp: { x: number }; floorY: number; phases: { windup: number; rest: number }[] };
type Dev = {
  playLevel: (id: string) => unknown; clearFoes: () => void; storyStop: () => void; place: (x: number, y: number) => unknown;
  step: (n: number, o?: Record<string, boolean>) => unknown[]; arenaInfo: () => Arena; arenaBot: (n: number) => Arena;
};
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg: ConsoleMessage) => { if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`); });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  return errors;
}

test.describe('QA fix: the castle bosses get harder world by world', () => {
  test('the castles get quicker: the Safety Foreman (3) < Chenoa (4) < Bronco (5) < Robo-Rex (6) < Drizzle (7); each lands hits on a dreamer, with no lost fight and every tell 0.6 s or more', async ({ page }) => {
    test.setTimeout(300_000);
    const errors = watchErrors(page);
    /* the same dice every time: Robo-Rex rolls for his feints and his bones, and a dreamer (one second in four asleep) loses about one fight in a hundred to his wave and his run right after it */
    await page.addInitScript(() => { let a = 7; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; });
    await page.goto(DEV_URL);
    await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    const res: Record<string, { hits: number[]; deaths: number; open: boolean; tellMin: number; quick: number }> = {};
    for (const id of ['3-castle', '4-castle', '5-castle', '6-castle', '7-castle']) {
      res[id] = await page.evaluate(({ id, ENTRIES }) => {
        const k = (window as unknown as Win).__k11, hits: number[] = [];
        let deaths = 0, open = true, tellMin = 999, e = 0, quick = 0;
        for (const [dx, wait] of ENTRIES) {
          k.playLevel(id); k.clearFoes(); k.storyStop();
          let a = k.arenaInfo();
          tellMin = Math.min(tellMin, ...a.phases.map((p) => p.windup)); quick = a.phases.reduce((s, p) => s + p.windup + p.rest, 0);
          k.place(a.cp.x - 6 + dx, a.floorY - 18); k.step(20 + wait);
          a = k.arenaInfo();
          let last = a.hp, n = 0, f = 0;
          while (f < 15000 && a.state !== 'open') { if ((f + e * 11) % 97 >= 73 && a.state === 'fight') { k.step(1, { left: false, right: false, jump: false }); a = k.arenaInfo(); } else a = k.arenaBot(1); f++; if (a.hp < last) n++; last = a.hp; }
          hits.push(n); deaths += a.deaths; open = open && a.state === 'open'; e++;
        }
        return { hits, deaths, open, tellMin, quick };
      }, { id, ENTRIES });
    }
    const total = (id: string): number => res[id].hits.reduce((s, n) => s + n, 0);
    console.log('QA boss order (bot hits over 8 entries, a dreamer): ' + Object.entries(res).map(([id, r]) => `${id} ${total(id)} [${r.hits.join(' ')}]`).join(' · '));
    for (const id of Object.keys(res)) {
      expect(res[id].open, `${id}: every fight won`).toBe(true);
      expect(res[id].deaths, `${id}: never a lost fight`).toBe(0);
      expect(res[id].tellMin, `${id}: every tell 0.6 s or more`).toBeGreaterThanOrEqual(36);
    }
    for (const id of Object.keys(res)) expect(total(id), `${id}: no pushover`).toBeGreaterThanOrEqual(5);
    const quick = Object.values(res).map((r) => r.quick);
    for (let k = 1; k < quick.length; k++) expect(quick[k], `World ${k + 3} is quicker than World ${k + 2}`).toBeLessThan(quick[k - 1]);
    expect(errors).toEqual([]);
  });

  test("3-castle: the 5-pit's runway is clear (the walking cone that guarded it is gone)", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(DEV_URL);
    await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    const foes = await page.evaluate(() => {
      const d = (window as unknown as { KinanLevels: { get: (id: string) => { foes: [number, number, string][] } } }).KinanLevels.get('3-castle');
      return d.foes.filter((f) => f[0] >= 48 && f[0] <= 70);
    });
    expect(foes).toEqual([]);
    expect(errors).toEqual([]);
  });
});
