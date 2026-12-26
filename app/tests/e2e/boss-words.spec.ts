import { expect, test, type Page } from '@playwright/test';

/* 2026-12-25: a reviewer played Worlds 1 to 15. "Boss instructions are walls of text during a live fight", two boxes of words at once, a gate that
   stays shut for half a minute after the win, a heart gone at the start without a button, and a boss bar that says only "BOSS". */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&cuts=0`;
type Win = Window & { __k11: any; KinanLevels: any }; // eslint-disable-line @typescript-eslint/no-explicit-any
const ARENAS = Array.from({ length: 11 }, (_, k) => [`${k + 1}-fort`, `${k + 1}-castle`]).flat();
test.use({ hasTouch: true, viewport: { width: 844, height: 390 } });

async function boot(page: Page) {
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, tough: 'medium', toughSet: true })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
}
/* walks into the arena of a level: the fight has just begun */
const ENTER = `async (id) => { const k = window.__k11; await k.playLevel(id); k.storyStop(); const a = k.arenaInfo(); k.place((a.gateL - 2) * 16, a.floorY - 16); for (let n = 0; n < 200 && k.arenaInfo().state === 'wait'; n++) k.step(1, { right: true }); k.step(1, { right: false }); }`;

test('every fort and castle of Worlds 1 to 11 speaks in short lines, one for each of the boss\'s moves', async ({ page }) => {
  await boot(page);
  const kinds = await page.evaluate((ids) => {
    const w = window as unknown as Win, on = ids.map((id) => w.KinanLevels.get(id)).map((d) => (d.areas || [d]).map((a: any) => a.arena).filter(Boolean)[0].boss); // eslint-disable-line @typescript-eslint/no-explicit-any
    return w.__k11.arenaKinds().filter((k: { kind: string }) => on.includes(k.kind));
  }, ARENAS) as { kind: string; hint: string; smarter: string[]; friend: string; ways: Record<string, string> | null; moves: string[]; own: boolean }[];
  expect(kinds.length).toBeGreaterThanOrEqual(20);
  const words = (t: string) => t.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length;
  for (const k of kinds) {
    expect(words(k.hint), `${k.kind}: ${k.hint}`).toBeLessThanOrEqual(12);
    for (const s of k.smarter) expect(words(s), `${k.kind}: ${s}`).toBeLessThanOrEqual(11);
    for (const [m, t] of Object.entries(k.ways || {})) expect(words(t), `${k.kind} ${m}: ${t}`).toBeLessThanOrEqual(10);
    if (!k.own && k.kind !== 'glitchy-last') for (const m of k.moves) expect(k.ways && (k.ways[m] || k.ways[m.replace(/\d$/, '')]), `${k.kind}: a hint for ${m}`).toBeTruthy();   /* ('pinch2' is two pinches) */   /* (glitchy-last: every move is one he has beaten before; own: a fight with rules and words of its own) */
  }
});

test('the boss waits until the opening words are gone, a tap is "next", and after a lost try only one short line comes back', async ({ page }) => {
  test.setTimeout(150_000);
  await boot(page);
  const r = await page.evaluate(async (enter) => {
    const k = (window as unknown as Win).__k11, q = (i: string) => document.getElementById(i)!;
    await (0, eval)(enter)('8-fort');
    const words: string[] = []; let n = 0, both = 0;
    for (; n < 2400 && k.arenaInfo().boss.state === 'intro'; n++) {
      k.step(1, {}); const a = k.arenaInfo(), t = getComputedStyle(q('toast')).visibility !== 'hidden' && !q('toast').hidden, l = !q('bossLine').hidden && getComputedStyle(q('bossLine')).visibility !== 'hidden';
      if (t && l) both++; if (a.subtitle && words[words.length - 1] !== a.subtitle) words.push(a.subtitle);
    }
    const a1 = k.arenaInfo(), log = a1.voiceLog.slice(), begun = a1.log.some((e: { ev: string }) => e.ev === 'windup');
    /* he loses his last heart to a tentacle */
    for (let i = 0; i < 2400 && !k.arenaInfo().log.some((e: { ev: string; atk: string }) => e.ev === 'attack' && e.atk === 'grab'); i++) k.step(1, {});
    k.arenaSetHp(1); const P = k.petWorld().P; P.toque = P.hat = P.power = null; k.hurtMe();   /* (nothing on his head that would save him) */
    for (let i = 0; i < 400 && k.arenaInfo().state !== 'wait'; i++) k.step(1, {});
    const said = k.arenaInfo().voiceLog.length;
    for (let i = 0; i < 300 && k.arenaInfo().state === 'wait'; i++) k.step(1, { right: true });
    k.step(1, { right: false }); const toast = q('toast').textContent, tries = k.arenaInfo().tries;
    for (let i = 0; i < 120; i++) k.step(1, {});
    return { n, both, words, begun, log, again: k.arenaInfo().voiceLog.slice(said), toast, tries };
  }, ENTER);
  expect(r.log.slice(0, 3)).toEqual(['t_octo_01', 't_w8_kinan_01', 't_w8_chenoa_01']);
  expect(r.begun, 'no move of his before the words are over').toBe(false); expect(r.n).toBeLessThan(2400); expect(r.both, 'one box at a time').toBe(0);
  expect(r.tries).toBe(2); expect(r.toast).toBe('Tentacles slam on the shadows: step off!'); expect(r.again, 'nothing of the opening').toEqual([]);
  /* tapped through, the opening is over at once */
  await page.evaluate(async (enter) => { await (0, eval)(enter)('8-fort'); }, ENTER);
  await expect(page.locator('#toast')).toContainText('PAT!');
  const t0 = Date.now(); while (Date.now() - t0 < 20_000 && await page.evaluate(() => (window as unknown as Win).__k11.arenaInfo().boss.state === 'intro')) { await page.touchscreen.tap(420, 190); await page.waitForTimeout(350); }
  expect(await page.evaluate(() => (window as unknown as Win).__k11.arenaInfo().boss.state)).not.toBe('intro');
  expect(await page.evaluate(() => (window as unknown as Win).__k11.arenaInfo().voiceLog.length), 'every line was begun').toBeGreaterThanOrEqual(3);
});

test('a flying boss is never behind the hint on a phone held sideways', async ({ page }) => {
  await boot(page);
  await page.evaluate(async (enter) => { await (0, eval)(enter)('9-fort'); }, ENTER);
  await expect(page.locator('#toast')).toContainText('HATCH');
  const r = await page.evaluate(() => { const t = document.getElementById('toast')!.getBoundingClientRect(), s = document.getElementById('stage')!.getBoundingClientRect(); return { top: t.top - s.top, h: s.height, w: t.width, b: document.getElementById('toast')!.classList.contains('clearcard') }; });
  expect(r.top, 'below the fight, where the talk stands').toBeGreaterThan(r.h * 0.7);
});

test('one box of words at a time: the talk steps aside for a hint and comes back', async ({ page }) => {
  await boot(page);
  await page.evaluate(async () => { const k = (window as unknown as Win).__k11; await k.playLevel('13-1'); });
  await expect(page.locator('#storyLine')).toBeVisible({ timeout: 15_000 });
  await page.evaluate(() => (window as unknown as Win).__k11.toast('<b>SWING!</b> Press left and right.', 1200));
  await expect(page.locator('#toast')).toBeVisible(); await expect(page.locator('#storyLine')).toBeHidden();
  await expect(page.locator('#toast')).toBeHidden({ timeout: 6_000 }); await expect(page.locator('#storyLine')).toBeVisible();
});

test('after the win the gate is open within a second, he can walk on, and every line is still said', async ({ page }) => {
  test.setTimeout(240_000);
  await boot(page);
  for (const id of ['9-castle', '10-fort', '8-castle']) {
    const r = await page.evaluate(async ([enter, i]) => {
      const k = (window as unknown as Win).__k11; await (0, eval)(enter)(i); k.arenaBot(20);
      for (let n = 0; n < 14000 && !['friend', 'open'].includes(k.arenaInfo().state); n++) k.arenaBot(1);
      const won = k.arenaInfo().state; let gate = 0; for (; gate < 3000 && k.arenaInfo().state === 'friend'; gate++) k.step(1, { left: false, right: false, jump: false });
      let walk = 0; for (; walk < 900 && !k.petWorld().L.cleared; walk++) k.step(1, { right: true, jump: walk % 50 < 18 });
      const cleared = !!k.petWorld().L.cleared; for (let n = 0; n < 3600 && !k.petWorld().L.returned; n++) k.step(1, { right: false, jump: false });
      const A = k.petWorld().L.arena, K = A.K.lines; return { won, gate, cleared, back: !!k.petWorld().L.returned, missing: K.defeat.concat(...(K.beats || [])).filter((x: string) => !A.voiceLog.includes(x)) };
    }, [ENTER, id]);
    expect(r.won, id).toBe('friend'); expect(r.gate, id).toBeLessThanOrEqual(75); expect(r.cleared, id).toBe(true); expect(r.missing, id).toEqual([]); expect(r.back, id).toBe(true);
  }
});

test('nobody loses a heart at a start or at a flag before he has touched a button', async ({ page }) => {
  test.setTimeout(240_000);
  await boot(page);
  /* (the ones a robot that stands still lost a heart at; the whole list of the 15 worlds was walked once, 2026-12-25) */
  for (const id of ['1-5', '1-8', '2-7', '3-8', '9-3', '13-7', '14-5', '15-3', '15-4', '15-castle']) {
    const r = await page.evaluate(async (i) => {
      const k = (window as unknown as Win).__k11, idle = { left: false, right: false, up: false, down: false, jump: false };
      const stand = () => { const hp = k.petWorld().P.hp, d = k.petWorld().deaths; for (let f = 0; f < 1200; f += 20) { k.step(20, idle); const W = k.petWorld(); if (W.P.hp < hp || W.P.dead || W.deaths > d) return f; } return -1; };
      await k.playLevel(i); const out: Record<string, number> = { start: stand() }, spots = k.flagSpots();
      for (let q = 0; q < spots.length; q++) { await k.playLevel(i); k.place(spots[q][0] + 3, spots[q][1]); out['flag' + q] = stand(); }
      return out;
    }, id);
    for (const [where, f] of Object.entries(r)) expect(f, `${id} ${where}: a heart gone after ${f} frames`).toBe(-1);
  }
});

test('"someone\'s calling" is said before the black belt\'s call, and not once he has the belt', async ({ page }) => {
  await boot(page);
  /* everything said or waiting to be said while he comes up to the fight */
  const run = () => page.evaluate(async () => {
    const k = (window as unknown as Win).__k11; await k.playLevel('11-castle'); k.storyStop(); k.place(88 * 16, 11 * 16); const all: string[] = [];
    for (let n = 0; n < 60; n++) { k.step(1, { right: n < 20 }); const s = k.storyInfo(); for (const id of [s.cur, ...s.queue]) if (id) all.push(k.storyLine(id)); }
    return all.join('|');
  });
  expect(await run()).toContain("someone's calling");
  await page.evaluate(() => { const S = JSON.parse(localStorage.getItem('kinan-remaster-v1')!); S.blackBelt = true; sessionStorage.setItem('belt', JSON.stringify(S)); });
  await page.addInitScript(() => { const b = sessionStorage.getItem('belt'); if (b) for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, b); });
  await page.reload(); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && !!(window as unknown as Win).KinanLevels?.ready);
  expect(await page.evaluate(() => (window as unknown as Win).__k11.progress().blackBelt)).toBe(true);
  expect(await run()).not.toContain("someone's calling");
});

test('the boss bar of Worlds 13 to 15 says who it is', async ({ page }) => {
  test.setTimeout(120_000);
  await boot(page);
  const names = await page.evaluate(async () => {
    const w = window as unknown as Win, out: [string, string][] = [];
    for (let i = 13; i <= 15; i++) for (const s of ['fort', 'castle']) { const id = `${i}-${s}`; if (!w.KinanLevels.get(id)) continue; await w.__k11.playLevel(id); for (const n of w.__k11.s2BossNames()) out.push([id, n]); }
    return out;
  });
  expect(names.length, JSON.stringify(names)).toBeGreaterThanOrEqual(6);
  for (const [id, name] of names) { expect(name, id).not.toBe('BOSS'); expect(String(name).length, id).toBeGreaterThan(3); }
});
