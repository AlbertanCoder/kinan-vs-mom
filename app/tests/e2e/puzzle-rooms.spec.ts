import { expect, test, type CDPSession, type Page } from '@playwright/test';

/* THE PUZZLE ROOMS (index.html "THE PUZZLE ROOMS"), played with real keys (laptop) and real touches (tablet, phone): every
   room can be worked through to its open door, a wrong try never costs a heart, the reset always brings the start back. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Ctl = { k: string | number; x: number; pad?: boolean };
type Room = { kind: string; state: string; shut: boolean; x0: number; busy: boolean; hint: number; on: boolean; told: boolean; offer: boolean; tries: number; moves: number; ctl: Ctl[]; see: Record<string, unknown>; arrow: string | number | null };
type Dev = { teleport: (x: number) => void; playLevel: (id: string) => void; tough: (k: string) => unknown; storyStop?: () => void; puz: () => Room | null; pzNext: () => string | number | null; progress: () => { xmas: Record<string, number> };
  petWorld: () => { P: { x: number; w: number; vx: number; hp: number; onGround: boolean }; L: { pzAt?: unknown; arena?: { state: string } | null; s2: { pz?: { x0: number }[] } } } };
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean } };
const ROOMS: [number, string][] = [[3, 'song'], [4, 'scale'], [6, 'socks'], [8, 'puck'], [9, 'train'], [10, 'bake'], [11, 'stars'], [13, 'lights'], [14, 'elves'], [15, 'beam'], [16, 'jugs'], [17, 'ferry'], [20, 'clocks'], [21, 'crane'], [22, 'art'], [24, 'case']];

test.setTimeout(120_000);
class Hands {   /* Kinan's hands: the keyboard, or a finger on the game's own cross and JUMP button */
  cdp: CDPSession | null = null;
  errors: string[] = [];
  constructor(readonly page: Page, readonly touch: boolean) { page.on('pageerror', (e) => this.errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') this.errors.push(m.text()); }); }
  async spot(k: 'left' | 'right' | 'jump') {
    return this.page.evaluate((key) => {
      const f = key === 'jump' ? null : document.querySelector('#pad .fpad')?.getBoundingClientRect();
      if (f && f.width) return { x: f.left + f.width * (key === 'left' ? 0.17 : 0.83), y: f.top + f.height / 2 };
      const r = document.querySelector(`#pad [data-k="${key}"]`)!.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, k);
  }
  async down(k: 'left' | 'right' | 'jump') {
    if (!this.touch) return this.page.keyboard.down({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space' }[k]);
    this.cdp = this.cdp || await this.page.context().newCDPSession(this.page);
    await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [await this.spot(k)] });
  }
  async up(k: 'left' | 'right' | 'jump') {
    if (!this.touch) return this.page.keyboard.up({ left: 'ArrowLeft', right: 'ArrowRight', jump: 'Space' }[k]);
    await this.cdp!.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  at() { return this.page.evaluate(() => { const P = (window as unknown as Win).__k11.petWorld().P; return { x: P.x + P.w / 2, hp: P.hp }; }); }
  room() { return this.page.evaluate(() => (window as unknown as Win).__k11.puz()); }
  async enter(level: number, tough = 'medium') {
    await this.page.goto(URL);
    await this.page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
    await this.page.evaluate(([id, t]) => { const k = (window as unknown as Win).__k11; k.tough(t); k.playLevel(id); }, [`xmas-${level}`, tough]);
    await this.page.waitForFunction(() => !!(window as unknown as Win).__k11.petWorld().L?.pzAt);
    await this.page.evaluate(() => { const k = (window as unknown as Win).__k11, L = k.petWorld().L; if (L.arena) L.arena.state = 'open';   /* (the case waits behind the last fight: it is won) */
      k.teleport(L.s2.pz![0].x0 - 20); k.storyStop?.(); });
    await this.down('right');
    await this.page.waitForFunction(() => { const k = (window as unknown as Win).__k11, z = k.puz(); return !!z && k.petWorld().P.x > z.x0 + 60; }, null, { polling: 'raf' });
    await this.up('right');
    await this.page.waitForTimeout(700); await this.calm();
  }
  calm() { return this.page.waitForFunction(() => { const z = (window as unknown as Win).__k11.puz(); return !z || !z.busy; }, null, { timeout: 16_000 }); }
  async stand(x: number) {
    const was: number[] = [];
    for (let i = 0; i < 16; i++) {
      const d = x - (await this.at()).x; was.push(Math.round(d)); if (Math.abs(d) <= 16) return;   /* (measured: everything can be pressed from 18 px either side of its middle) */
      const k = d > 0 ? 'right' : 'left'; await this.down(k);
      await this.page.waitForFunction(([to, way]) => { const P = (window as unknown as Win).__k11.petWorld().P, c = P.x + P.w / 2 + P.vx * (Math.abs(way) > 40 ? 5 : 2); return way > 0 ? c >= to : c <= to; }, [x, d], { polling: 'raf', timeout: 8_000 });
      await this.up(k); await this.page.waitForTimeout(160);
    }
    throw new Error(`could not stand at ${x}: off by ${was.join(' ')}`);
  }
  async press(k: string | number) {   /* walk under it (or beside it) and jump */
    const z = (await this.room())!, c = z.ctl.find((q) => q.k === k)!; expect(c, `${z.kind}: the thing "${k}"`).toBeTruthy();
    await this.stand(c.x); await this.down('jump'); await this.page.waitForTimeout(230); await this.up('jump');
    await this.page.waitForFunction(() => (window as unknown as Win).__k11.petWorld().P.onGround, null, { timeout: 4_000 });
    await this.page.waitForTimeout(60); await this.calm();
  }
  async leave() {   /* the door goes up, and he walks out: his hearts at that moment (somebody may be walking up the street outside) */
    await this.page.waitForFunction(() => { const z = (window as unknown as Win).__k11.puz(); return !z || !z.shut; }, null, { timeout: 9_000 });
    await this.down('right');
    const out = await this.page.waitForFunction(() => { const k = (window as unknown as Win).__k11; return k.puz() ? null : { hp: k.petWorld().P.hp }; }, null, { polling: 'raf', timeout: 12_000 });
    await this.up('right'); return (await out.jsonValue())!.hp;
  }
}
const isTouch = (name: string) => /touch|phone|mobile|tablet/.test(name);
const piece = (page: Page, kind: string) => page.evaluate((k) => (window as unknown as Win).__k11.progress().xmas['pz_' + k] || 0, kind);

for (const [level, kind] of ROOMS) test(`${kind} (Christmas ${level}): a wrong try costs no heart, the "?" shows the way, the door opens`, async ({ page }, info) => {
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(level);
  let z = (await h.room())!; expect(z.kind).toBe(kind); expect(z.state).toBe('live');
  const hearts = (await h.at()).hp, free = z.ctl.filter((q) => !['?', 'reset', 'replay'].includes(String(q.k)));
  for (const q of free) { await h.press(q.k); if ((await h.room())!.moves) break; }   /* (a slide with nothing to slide is no move) */
  expect((await h.room())!.moves).toBeGreaterThan(0);
  await h.press('?'); expect((await h.room())!.hint, 'first the words').toBe(1);
  await h.press('?'); z = (await h.room())!; expect([z.hint, z.on, z.told], 'then what the arrow costs, and no arrow yet').toEqual([1, false, true]);
  await expect(page.locator('#toast'), 'in clear words').toContainText('no gold puzzle piece'); await page.waitForTimeout(1500);
  await h.press('?'); expect((await h.room())!.on, 'and only then the arrow').toBe(true);
  let n = 0, off = 0;
  for (; n < 80; n++) { z = (await h.room())!; if (!z || z.state !== 'live') break; if (!z.on) { off++; await h.press('?'); continue; }   /* (a new round: the arrow is off again) */
    if (z.arrow == null) { await page.waitForTimeout(120); continue; } await h.press(z.arrow); }
  expect(n).toBeLessThan(80); if (['case', 'jugs', 'song', 'clocks', 'stars'].includes(kind)) expect(off, 'every new round starts without the arrow').toBeGreaterThan(0);
  expect(await h.leave()).toBe(hearts); expect(await piece(page, kind), 'no gold piece with the arrow').toBe(0); expect(h.errors).toEqual([]);
});

test('worked out alone: a gold puzzle piece, kept in the save; and the next visit deals a new one', async ({ page }, info) => {
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(13);
  for (let n = 0; n < 12; n++) {
    const z = (await h.room())!; if (z.state !== 'live') break;
    const on = z.see.on as unknown[], c = on.length; let best: number[] | null = null;
    for (let b = 1; b < 1 << c; b++) if (on.every((q, i) => (q ? 1 : 0) ^ (b >> i & 1) ^ (i ? b >> (i - 1) & 1 : 0) ^ (i < c - 1 ? b >> (i + 1) & 1 : 0))) { const l = [...Array(c).keys()].filter((i) => b >> i & 1); if (!best || l.length < best.length) best = l; }
    await h.press(best![0]);
  }
  await h.leave(); expect(await piece(page, 'lights')).toBe(1); expect(h.errors).toEqual([]);
  await h.enter(13); expect((await h.room())!.state, 'the door is shut again').toBe('live'); expect(await piece(page, 'lights')).toBe(1);
});

test('the reset block brings the start back, and a wrong bell says so without hurting', async ({ page }, info) => {
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(8);
  const start = (await h.room())!.see.at; let moved = false;
  for (const k of ['left', 'up', 'right', 'down']) { if ((await h.room())!.state !== 'live') break; await h.press(k); if ((await h.room())!.see.at !== start) { moved = true; break; } }
  expect(moved).toBe(true);
  if ((await h.room())!.state === 'live') { await h.press('reset'); expect((await h.room())!.see.at).toBe(start); }
  await h.enter(6); const hearts = (await h.at()).hp; await h.press('try'); const z = (await h.room())!;
  expect(z.state).toBe('live'); expect(z.tries).toBe(1); expect((await h.at()).hp).toBe(hearts); expect(h.errors).toEqual([]);
});

test('on EASY the words come by themselves, soon; the arrow never does, and the gold piece is still his', async ({ page }, info) => {
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(4, 'easy');
  await expect.poll(async () => (await h.room())!.hint, { timeout: 30_000 }).toBe(1);
  await expect.poll(async () => (await h.room())!.offer, { timeout: 45_000 }).toBe(true);   /* the "?" offers the arrow, that is all */
  await page.waitForTimeout(4000); const z = (await h.room())!; expect([z.hint, z.on, z.arrow]).toEqual([1, false, null]);
  for (let n = 0; n < 12 && (await h.room())!.state === 'live'; n++) await h.press((await page.evaluate(() => (window as unknown as Win).__k11.pzNext()))!);
  await h.leave(); expect(await piece(page, 'scale'), 'however long he thought about it').toBe(1); expect(h.errors).toEqual([]);
});

/* the three newest, worked out alone with real hands: a gold piece in each. In WHO DID IT? he makes the mistake everybody makes: not all six */
for (const [level, kind] of [[16, 'jugs'], [17, 'ferry'], [24, 'case']] as [number, string][]) test(`${kind}: solved with his own head, a gold piece`, async ({ page }, info) => {
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(level); let early = false;
  for (let n = 0; n < 40; n++) {
    const z = (await h.room())!; if (z.state !== 'live') break; const see = z.see as { round?: number; mark?: boolean[] };
    if (kind === 'case' && !early && see.round === 2 && see.mark!.filter(Boolean).length === 3) { early = true; await h.press('try'); const q = (await h.room())!; expect(q.state).toBe('live'); expect(q.tries).toBe(1); continue; }
    await h.press((await page.evaluate(() => (window as unknown as Win).__k11.pzNext()))!);
  }
  await h.leave(); expect(await piece(page, kind)).toBe(1); if (kind === 'case') expect(early).toBe(true); expect(h.errors).toEqual([]);
});

/* SANTA'S HOUSE IN ONE LINE (Christmas 11): what a kid does: a star, then the house from the top (that never works), then from the bottom */
test("stars: a line that is not there costs nothing, a dead end starts over by itself, the house from the bottom corner opens the door: the sixteenth gold piece", async ({ page }, info) => {
  type See = { round: number; at: number; left: [number, number][] };
  await page.addInitScript(() => {   /* a save from before this room was built: all fifteen pieces */
    if (localStorage.getItem('stars-seed')) return; localStorage.setItem('stars-seed', '1'); const xmas: Record<string, number> = {}; for (let i = 1; i < 11; i++) xmas['xmas-' + i] = 1;
    for (const k of ['song', 'scale', 'socks', 'puck', 'train', 'bake', 'lights', 'beam', 'elves', 'clocks', 'crane', 'art', 'jugs', 'ferry', 'case']) xmas['pz_' + k] = 1;
    const s = JSON.stringify({ unlocked: 3, beaten: [], introSeen: true, portraitOk: true, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: ['cat1'] }, xmas, goldenCandles: {}, voices: false }); localStorage.setItem('kinan-remaster-v1', s); localStorage.setItem('kinan-remaster-v1-backup', s);
  });
  const h = new Hands(page, isTouch(info.project.name)); await h.enter(11); const see = async () => (await h.room())!.see as See;
  const hearts = (await h.at()).hp; expect((await see()).left.length).toBe(5);
  await h.press(1); await h.press(0); expect((await see()).at, 'no line from there to there: he is where he was').toBe(1); expect((await h.room())!.tries).toBe(0);
  for (const k of [2, 3, 0, 4, 1]) await h.press(k); expect(await see()).toMatchObject({ round: 1, at: -1 }); expect((await see()).left.length).toBe(8);
  for (const k of [2, 0, 4, 2]) await h.press(k);
  let z = (await h.room())!; expect(z.tries).toBe(1); expect(z.state).toBe('live'); expect(await see()).toMatchObject({ round: 1, at: -1 }); expect((await see()).left.length, 'a fresh sky').toBe(8);
  await h.press(1); await h.press(0); await h.press('reset'); expect((await see()).left.length, 'the block does the same').toBe(8);
  for (const k of [1, 0, 2, 4, 0, 3, 4, 1, 3]) await h.press(k);
  z = (await h.room())!; expect(['won', 'open']).toContain(z.state); await expect(page.locator('#toast')).toContainText('16 of 16'); await h.leave();
  expect((await h.at()).hp).toBeGreaterThanOrEqual(hearts); expect(await piece(page, 'stars')).toBe(1);
  await page.reload(); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready); expect(await piece(page, 'stars'), 'and it is in the save').toBe(1); expect(h.errors).toEqual([]);
});

/* 2026-12-25 (a slow tablet's hand strayed back to the way in of the star room, and a snowball was waiting there): while he is in a
   puzzle room nobody comes to its way in either */
test('the way in of a puzzle room is safe too, as long as he is in the room', async ({ page }) => {
  await page.goto(URL); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  const hp = await page.evaluate(() => {
    const k = (window as any).__k11, still = { left: false, right: false }; k.tough('medium'); k.playLevel('xmas-11');
    const x0 = k.petWorld().L.s2.pz[0].c0 * 16; k.teleport(x0 - 20); k.storyStop();
    for (let i = 0; i < 200 && k.petWorld().P.x < x0 + 62; i++) k.step(1, { left: false, right: true });
    k.step(30, still);
    for (let i = 0; i < 200 && k.petWorld().P.x > x0 + 24; i++) k.step(1, { left: true, right: false });
    k.step(900, still); return [k.petWorld().P.hp, !!k.puz()];
  });
  expect(hp).toEqual([3, true]);
});
