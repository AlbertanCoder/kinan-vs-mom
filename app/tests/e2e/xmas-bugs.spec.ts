import { expect, test, type Page } from '@playwright/test';

/* The bug list of the hard inspection (2026-12-23): what he has won stays won in every Christmas fight, a fall off a big climb
   ends in a bubble back up, a puzzle room explains itself first, and no words cover what he has to see. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Hold = { left?: boolean; right?: boolean; jump?: boolean; tapJump?: boolean };
type Boss = { hp: number; max: number; phase: number };
type Arena = { state: string; boss: Boss; gateL: number; kept: unknown };
type Tier = { y: number; spans: number[][] };
type Climb = { C?: { tiers: Tier[]; foot: number; top: number; lift: unknown }; startX: number; state: string };
type World = { P: { x: number; y: number; h: number; vy: number; hp: number; inv: number; dead: number }; L: { arena: Arena; s2: { bosses: Climb[]; pz?: { x0: number; kind: string }[] } } };
type Dev = { teleport: (x: number) => void; playLevel: (id: string) => void; tough: (k: string) => unknown; storyStop: () => void; arenaBot: (n: number) => void; step: (n: number, h: Hold) => void; petWorld: () => World; freeze: (on: boolean) => void };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };

test.setTimeout(150_000);
let errors: string[] = [];
async function open(page: Page) {
  errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
}
test.afterEach(() => { expect(errors).toEqual([]); });

for (const id of ['xmas-2', 'xmas-3', 'xmas-6', 'xmas-8', 'xmas-9', 'xmas-12', 'xmas-14', 'xmas-16', 'xmas-18', 'xmas-20', 'xmas-21', 'xmas-24'])
  test(`${id}: a lost fight goes on from the points he has, and can still be won`, async ({ page }) => {
    await open(page);
    const r = await page.evaluate((lv) => {
      const k = (window as unknown as Win).__k11, none = { left: false, right: false, jump: false }; k.tough('medium'); k.playLevel(lv); k.storyStop();
      const w = k.petWorld(), A = () => k.petWorld().L.arena; k.teleport((A().gateL - 2) * 16);
      const until = (stop: () => boolean) => { for (let g = 0; g < 16000; g++) { if (stop() || A().state === 'open' || A().state === 'friend') return true; w.P.hp = 3; if (A().state === 'wait') k.step(1, { right: true, left: false, jump: false }); else k.arenaBot(1); } return false; };
      const max = A().boss.max; if (!until(() => A().boss.hp < max && A().state === 'fight')) return { stuck: 1 };
      const had = A().boss.hp; w.P.hp = 0; w.P.inv = 0; w.P.dead = 1;
      for (let g = 0; g < 500 && (w.P.dead || A().state !== 'wait'); g++) k.step(1, none);
      for (let g = 0; g < 900 && A().state === 'wait'; g++) k.step(1, { right: true, left: false, jump: false });
      const again = A().boss.hp, toast = document.querySelector('#toast')!.textContent; until(() => false);
      return { had, again, toast, end: A().state };
    }, id);
    expect(r.again).toBe(r.had); expect(r.toast).toMatch(/counts|still has your|still have (ONE|TWO)/); expect(['open', 'friend']).toContain(r.end);
  });

test('a flag he went past too high never takes him back behind a later one', async ({ page }) => {
  await open(page);
  const r = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11 as unknown as { playLevel: (id: string) => void; storyStop: () => void; teleport: (x: number) => void; step: (n: number, h: object) => void; petWorld: () => { P: { x: number; y: number; h: number; hp: number; inv: number; dead: number }; L: { s2: { cps: { x: number; y: number; hit: boolean }[] } } } };
    const none = { left: false, right: false, jump: false }; k.playLevel('xmas-21'); k.storyStop();
    const P = () => k.petWorld().P, C = k.petWorld().L.s2.cps, last = C[C.length - 1], before = C[C.length - 2];
    k.teleport(last.x + 8); P().y = last.y - P().h; k.step(20, none); const touched = last.hit; before.hit = false; before.y = P().y + P().h;   /* (as if he had flown over the one before) */
    k.step(5, none); P().hp = 0; P().inv = 0; P().dead = 1; for (let i = 0; i < 400 && P().dead; i++) k.step(1, none);
    return { touched, back: Math.abs(P().x - last.x) < 40 };
  });
  expect(r).toEqual({ touched: true, back: true });
});

test('a fall of two floors or more off a big climb ends in a bubble back up; one floor down is his own choice', async ({ page }) => {
  await open(page);
  for (const id of ['xmas-26', 'xmas-27', 'xmas-28']) {
    const r = await page.evaluate((lv) => {
      const k = (window as unknown as Win).__k11, none = { left: false, right: false, jump: false }; k.tough('medium'); k.playLevel(lv); k.storyStop();
      const w = k.petWorld(), B = w.L.s2.bosses.find((q) => q.C)!, C = B.C!; k.teleport(B.startX + 24); k.step(20, none);
      const put = (t: number) => { const q = C.tiers[t]; w.P.x = q.spans[0][0] + 20; w.P.y = q.y - w.P.h - 2; w.P.vy = 0; k.step(20, none); };
      [0, 1, 2, 3].forEach(put); put(2); const step = !!C.lift; put(3);
      w.P.x = B.startX + 30; w.P.y = C.foot - w.P.h - 30; let lifted = false; for (let i = 0; i < 260; i++) { k.step(1, none); lifted = lifted || !!C.lift; }
      return { step, lifted, y: Math.round(w.P.y + w.P.h), want: C.tiers[3].y };
    }, id);
    expect(r).toEqual({ step: false, lifted: true, y: r.want, want: r.want });
  }
});

test('a puzzle room says first what it is about, also while somebody is talking; the talk goes on after it', async ({ page }) => {
  await open(page);
  for (const [lv, who] of [[3, 'DAD'], [14, 'ELF'], [15, 'CHENOA'], [20, 'DAD']] as [number, string][]) {
    await page.evaluate((id) => { const k = (window as unknown as Win).__k11; k.playLevel(id); }, `xmas-${lv}`);
    await expect(page.locator('#storyLine')).toBeVisible();
    await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.step(2, {}); k.teleport(k.petWorld().L.s2.pz![0].x0 + 40); });
    await expect(page.locator('.stage.pzroom #storyLine')).toContainText(who, { timeout: 3000 });
  }
});

test('no words over what he has to see: the rocket\'s numbers, the hockey scoreboard, the puzzle boards', async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.playLevel('xmas-28'); k.storyStop(); const w = k.petWorld(), B = w.L.s2.bosses.find((q) => q.C)!, C = B.C!; k.teleport(B.startX + 24); k.step(20, {});
    C.tiers.forEach((q) => { w.P.x = q.spans[0][0] + 30; w.P.y = q.y - w.P.h - 2; w.P.vy = 0; k.step(20, {}); });
  });
  await expect(page.locator('.stage.sumtop #storyLine')).toBeVisible({ timeout: 15_000 });
  const place = (sel: string) => page.evaluate((s) => { const a = document.querySelector(s)!.getBoundingClientRect(), g = document.querySelector('.stage canvas')!.getBoundingClientRect(); return { top: (a.top - g.top) / g.height, bottom: (a.bottom - g.top) / g.height }; }, sel);
  expect((await place('#storyLine')).bottom).toBeLessThan(0.4);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('xmas-8'); k.storyStop(); const A = k.petWorld().L.arena; k.teleport((A.gateL - 2) * 16); for (let i = 0; i < 500 && k.petWorld().L.arena.state === 'wait'; i++) k.step(1, { right: true, left: false, jump: false }); k.step(5, { right: false }); });
  await expect(page.locator('#toast')).toContainText('GOALIE'); expect((await place('#toast')).bottom).toBeLessThan(0.27);
  await page.evaluate(() => { const k = (window as unknown as Win).__k11; k.playLevel('xmas-9'); k.storyStop(); k.step(2, {}); k.teleport(k.petWorld().L.s2.pz![0].x0 + 40); k.step(3, { left: false, right: false }); });
  await expect(page.locator('#toast')).toContainText('THE TURNTABLE'); expect((await place('#toast')).top).toBeGreaterThan(0.62);
});
