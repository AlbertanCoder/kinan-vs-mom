import { expect, test, type Page } from '@playwright/test';

/* Shad's four points of 2026-12-23, from an outside play-test:
   1. Santa Claws (1-3): 3, 4 and 4 tricks a round, and the caps already traded stay traded after a loss (not on HARD)
   2. talk that holds Kinan still: JUMP, Enter or a tap anywhere is the next line, it says so, and it never lasts over 8 seconds
   3. after a Christmas boss the way opens at once
   4. after a good hit nothing hurts for a moment, not even running at the boss */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type Arena = { state: string; gateL: number; gateR: number; calm: number; line: string | null; lineQ: string[]; boss: { hp: number; max: number; phase: number; x: number; w: number }; phases: { pattern: string[] }[] };
type Win = Window & { KinanLevels: { ready: boolean }; __k11: { playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h?: Hold) => void; tough: (k: string) => void; arenaBot: (n: number) => void; arenaSetHp: (n: number) => number; hurtMe: () => void;
  storyInfo: () => { cur: unknown }; petWorld: () => { P: { x: number; w: number; hp: number; inv: number; dead: number }; L: { arena: Arena } } } };

async function open(page: Page, id: string, tough = 'medium') {
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.evaluate(([i, t]) => { const k = (window as unknown as Win).__k11; k.tough(t); k.playLevel(i); }, [id, tough]);
  await page.waitForFunction(() => !!(window as unknown as Win).__k11.petWorld()?.L);
  await page.evaluate(() => (window as unknown as Win).__k11.storyStop());
}
/* the robot fights until the boss has `hp` points left (or the fight is won: 0) */
const fightTo = (page: Page, hp: number) => page.evaluate((hp) => {
  const k = (window as unknown as Win).__k11; let A = k.petWorld().L.arena;
  if (A.state === 'wait') k.teleport((A.gateL - 2) * 16);
  for (let n = 0; n < 16000; n++) {
    const w = k.petWorld(); A = w.L.arena; w.P.hp = 3;
    if (A.boss.hp <= hp && A.state !== 'wait') break;
    if (A.state === 'wait') k.step(1, { right: true, left: false, jump: false }); else k.arenaBot(1);
  }
  return { state: A.state, hp: A.boss.hp, phase: A.boss.phase };
}, hp);

test('Santa Claws: 3, 4 and 4 tricks a round; after a loss the traded caps still count on MEDIUM, on HARD he starts over', async ({ page }) => {
  test.setTimeout(120_000);
  for (const [tough, kept] of [['medium', 2], ['hard', 3]] as const) {
    await open(page, 'xmas-3', tough);
    expect(await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.arena.phases.map((p) => p.pattern.length))).toEqual([3, 4, 4]);
    expect(await fightTo(page, 2)).toMatchObject({ state: 'fight', hp: 2, phase: 2 });
    const after = await page.evaluate(() => {
      const k = (window as unknown as Win).__k11, still = { left: false, right: false, jump: false };
      const A = k.petWorld().L.arena; A.calm = 0;
      k.arenaSetHp(1); k.hurtMe();
      for (let n = 0; n < 600 && k.petWorld().P.dead; n++) k.step(1, still);
      for (let n = 0; n < 900 && k.petWorld().L.arena.state !== 'fight'; n++) k.step(1, { right: true, left: false, jump: false });
      const B = k.petWorld().L.arena; return { state: B.state, hp: B.boss.hp, phase: B.boss.phase, toast: document.querySelector('.toast')?.textContent || '' };
    });
    expect(after).toMatchObject({ state: 'fight', hp: kept, phase: 4 - kept });
    if (kept === 2) expect(after.toast).toContain('He still has your first cap');
  }
});

test('a talk that holds Kinan still says JUMP or TAP, moves on with a jump, Enter and a tap, and lets go after 8 seconds', async ({ page, isMobile }) => {
  test.setTimeout(120_000);
  const at = () => page.evaluate(() => { const k = (window as unknown as Win).__k11, s = document.getElementById('storyLine')!; return { x: Math.round(k.petWorld().P.x), still: s.classList.contains('still') && !s.hidden, text: s.hidden ? '' : s.textContent || '', next: s.dataset.next || '' }; });
  const walkUp = async () => { await open(page, 'xmas-13'); await page.evaluate(() => (window as unknown as Win).__k11.teleport(397 * 16)); await page.keyboard.down('ArrowRight'); await expect.poll(async () => (await at()).still, { timeout: 10_000 }).toBe(true); };
  await walkUp();
  const a = await at();
  expect(a.next).toMatch(/JUMP|TAP/);
  for (const how of ['jump', 'Enter', 'tap'] as const) {
    const was = (await at()).text;
    await page.waitForTimeout(600);
    if (how === 'jump') await page.keyboard.press('Space', { delay: 60 });
    else if (how === 'Enter') await page.keyboard.press('Enter');
    else if (isMobile) await page.touchscreen.tap((page.viewportSize()!.width / 2) | 0, (page.viewportSize()!.height * 0.45) | 0);
    else await page.mouse.click((page.viewportSize()!.width / 2) | 0, (page.viewportSize()!.height * 0.45) | 0);
    await expect.poll(async () => (await at()).text !== was, { timeout: 3000, message: how }).toBe(true);
  }
  await page.keyboard.up('ArrowRight');
  await walkUp();
  const t0 = Date.now();
  await expect.poll(async () => (await at()).still, { timeout: 14_000 }).toBe(false);
  expect(Date.now() - t0).toBeLessThan(9800);
  await page.keyboard.up('ArrowRight');
});

for (const id of ['xmas-3', 'xmas-9', 'xmas-14', 'xmas-21']) {
  test(`${id}: running at the boss after a good hit costs nothing for two and a half seconds, and the way opens at once after the win`, async ({ page }) => {
    test.setTimeout(120_000);
    await open(page, id);
    const max = await page.evaluate(() => (window as unknown as Win).__k11.petWorld().L.arena.boss.max);
    for (let hp = max - 1; hp > 0; hp--) {
      await fightTo(page, hp);
      const lost = await page.evaluate(() => {
        const k = (window as unknown as Win).__k11; const { P } = k.petWorld(); P.inv = 0; P.hp = 3;
        for (let n = 1; n <= 150; n++) { const b = k.petWorld().L.arena.boss, d = b.x + b.w / 2 - P.x - P.w / 2; k.step(1, { left: d < -2, right: d > 2, jump: false }); if (P.hp < 3) return n; }
        return 0;
      });
      expect(lost, `frame of the lost heart with ${hp} to go`).toBe(0);
    }
    await fightTo(page, 0);
    const open1 = await page.evaluate(() => { const k = (window as unknown as Win).__k11; let n = 0; for (; n < 600 && k.petWorld().L.arena.state !== 'open'; n++) k.step(1, { left: false, right: false, jump: false }); const A = k.petWorld().L.arena; return { n, talking: !!(A.line || A.lineQ.length) }; });
    expect(open1.n).toBeLessThan(90);
    expect(open1.talking).toBe(true);
  });
}
