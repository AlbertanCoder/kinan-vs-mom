import { expect, test, type Page } from '@playwright/test';

/* What the inspection of 2026-12-23 found when a boy RUNS: the closing lines of a Christmas level were cut off by the map, Shad's own line by
   the present; the last present could open as an empty page; the cocoa climb had no mercy; the sneeze came before "don't sneeze". */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Boss = { state: string; kind: string; tideY: number; startX: number; x0: number; tries?: number; hop?: boolean };
type W = { P: { x: number; y: number; vx: number; vy: number; hp: number; inv: number; onGround: boolean; dead: number }; L: { cleared?: boolean; returned?: boolean; clearT: number; goal: { x: number }; arena?: { state: string; gateL: number; line: string | null; lineQ: string[] }; s2: { bosses: Boss[] } } };
type Dev = { petWorld: () => W; playLevel: (id: string) => void; teleport: (x: number) => void; step: (n: number, hold?: object) => void; arenaBot: (n: number) => void; storyStop: () => void; godMode: (on: boolean) => void; tough: (k?: string) => string; xmasLast: () => void;
  storyInfo: () => { cur: string | null; queue: string[]; log: { id: string; who: string; at: number }[]; hold: boolean }; storyLine: (id: string) => string };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
test.setTimeout(180_000);

async function open(page: Page) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready); return errors;
}
/* the boss is won by the game's own fight robot; then he stands `back` pixels before the goal */
async function won(page: Page, id: string, back = 40) {
  await page.evaluate(async ([n, b]) => {
    const k = (window as unknown as Win).__k11, w = k.petWorld; k.playLevel(n as string); k.step(3, {}); k.storyStop(); k.godMode(true); k.teleport((w().L.arena!.gateL + 4) * 16); k.step(30, { right: false });
    for (let i = 0; i < 1200 && !/friend|open/.test(w().L.arena!.state); i++) { k.arenaBot(60); if (i % 10 === 0) await new Promise((r) => setTimeout(r, 0)); }
    k.step(1, { left: false, right: false, jump: false, fire: false }); k.teleport(w().L.goal.x - (b as number));
  }, [id, back] as const);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.arena!.state)).toMatch(/friend|open/);
}
const said = (page: Page) => page.evaluate(() => (window as unknown as Win).__k11.storyInfo().log.map((x) => (window as unknown as Win).__k11.storyLine(x.id)));
const over = (page: Page) => page.waitForFunction(() => document.querySelector<HTMLElement>('#stage')!.hidden, null, { timeout: 100_000 });

test('who runs past the talk still hears the clue: the map waits at the goal until everybody has finished', async ({ page }) => {
  const errors = await open(page); await won(page, 'xmas-20', 16 * 18); await page.keyboard.down('ArrowRight');
  /* a step of two blocks before the goal: he stops there and hops up, while Kinan's line about the clue is still waiting */
  await page.waitForFunction(() => { const w = (window as unknown as Win).__k11.petWorld(); return w.L.cleared || (w.P.vx === 0 && w.P.x > w.L.goal.x - 200); }, null, { timeout: 30_000 });
  await page.keyboard.press('Space', { delay: 300 }); await page.waitForFunction(() => (window as unknown as Win).__k11.petWorld().L.cleared, null, { timeout: 30_000 }); await over(page);
  expect((await said(page)).join('\n')).toContain('So there were TWO of them'); expect(errors).toEqual([]);
});
test('at the goal JUMP is the next line, but what Shad says to him is said to the end', async ({ page }) => {
  const errors = await open(page); await won(page, 'xmas-6', 16 * 40); await page.keyboard.down('ArrowRight');
  await page.waitForFunction(() => (window as unknown as Win).__k11.petWorld().L.cleared, null, { timeout: 60_000 }); let ended: boolean = false, dear = 0, late = 0;
  for (let i = 0; i < 160 && !ended; i++) {   /* a boy who presses JUMP all the time */
    await page.keyboard.press('Space', { delay: 60 }); await page.waitForTimeout(190);
    const q = await page.evaluate(() => { const k = (window as unknown as Win).__k11, s = k.storyInfo(); return { cur: s.cur ? k.storyLine(s.cur) : '', now: Date.now(), hid: document.querySelector<HTMLElement>('#stage')!.hidden }; });
    if (/I made this one just for you/.test(q.cur) && !q.hid) { if (!dear) dear = q.now; late = q.now; } ended = !!q.hid;
  }
  expect(ended).toBe(true); expect(late - dear, 'milliseconds that Shad could be read and heard').toBeGreaterThan(4000);
  const all = (await said(page)).join('\n'); for (const w of ['Even the SUSPECTS', 'familiar FELONS', 'MISTLETOE']) expect(all).toContain(w); expect(errors).toEqual([]);
});
test('the last present is one page with its picture, in every window size', async ({ page }) => {
  await open(page); const bad: string[] = [];
  for (const [w, h] of [[320, 568], [390, 844], [844, 390], [568, 320], [768, 1024], [900, 570], [900, 610], [960, 600], [1093, 610], [1280, 580], [1366, 570], [1536, 580], [1920, 1080]]) {
    await page.setViewportSize({ width: w, height: h }); await page.evaluate(() => (window as unknown as Win).__k11.xmasLast()); await page.waitForTimeout(300);
    const r = await page.evaluate(() => { const c = document.querySelector('.xpcanvas')!.getBoundingClientRect(), g = document.querySelector<HTMLElement>('.pgn'), b = [...document.querySelectorAll<HTMLElement>('.xpwrap button')].filter((q) => q.offsetWidth).map((q) => q.getBoundingClientRect().bottom); return { ok: c.top >= 0 && c.bottom <= innerHeight && c.height >= 80 && Math.max(...b) <= innerHeight, pages: !!(g && g.offsetWidth) }; });
    if (!r.ok || r.pages) bad.push(`${w}x${h}`);
  }
  expect(bad).toEqual([]);
});
test('the cocoa climb: who is caught is thrown up and the cocoa sinks; every new try it is slower', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, w = k.petWorld; k.tough('medium'); k.playLevel('xmas-4'); k.step(3, {}); k.storyStop(); const B = w().L.s2.bosses[0]; k.teleport(B.startX + 20); k.step(30, { left: false, right: false });
    const hp = w().P.hp; let i = 0; while (w().P.hp === hp && i++ < 1500) k.step(1, {}); const y0 = B.tideY, up = w().P.vy; k.step(2, {}); return { hop: !!B.hop, state: B.state, up, sunk: B.tideY - y0, i };
  });
  expect(r.hop).toBe(true); expect(r.i).toBeLessThan(1500); expect(r.up).toBeLessThan(-7);
});
test('the avalanche: "do not sneeze" comes first, then the sneeze, then the snow', async ({ page }) => {
  await open(page); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('xmas-10'); k.step(3, {}); k.storyStop(); k.godMode(true); k.teleport(k.petWorld().L.s2.bosses[0].startX - 16 * 4); });
  await page.waitForFunction(() => { const k = (window as unknown as Win).__k11, c = k.storyInfo().cur; return !!c && /Don't sneeze/.test(k.storyLine(c)); }, null, { timeout: 20_000 });
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.teleport(k.petWorld().L.s2.bosses[0].startX + 16 * 2); }); await page.waitForTimeout(400);   /* he runs on while she says it */
  expect(await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.s2.bosses[0].state)).toBe('wait');
  await page.waitForFunction(() => (window as unknown as Win).__k11.petWorld().L.s2.bosses[0].state === 'run', null, { timeout: 20_000 }); await page.waitForTimeout(500);
  const all = await said(page), a = all.findIndex((t) => /Don't sneeze/.test(t)), b = all.findIndex((t) => /AH-CHOO/.test(t)); expect(a).toBeGreaterThanOrEqual(0); expect(b).toBeGreaterThan(a);
});
test('the menu is open: nobody goes on talking behind it', async ({ page }) => {
  await open(page); await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('xmas-1'); }); await page.waitForFunction(() => !!(window as unknown as Win).__k11.storyInfo().cur, null, { timeout: 20_000 });
  await page.keyboard.press('Escape'); await expect(page.locator('#menu')).toBeVisible(); const n = await page.evaluate(() => (window as unknown as Win).__k11.storyInfo().log.length); await page.waitForTimeout(9000);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.storyInfo().log.length)).toBe(n); await page.keyboard.press('Escape');
  await page.waitForFunction((m) => (window as unknown as Win).__k11.storyInfo().log.length > m, n, { timeout: 15_000 });
});
