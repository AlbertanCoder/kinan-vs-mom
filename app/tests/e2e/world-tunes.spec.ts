import { expect, test, type Page } from '@playwright/test';

/* THE TUNES OF THE WORLDS (index.html, "THE TUNES OF THE WORLDS"): every world has a tune of its own. Here: which one a level plays,
   what the caption line says, that the tune comes back after a fight, plays on after a try from a checkpoint and starts again in a new
   level, that the Christmas levels play what they always played, and that "music off" really is silent (measured at the music's own
   volume knob, before the speakers). The notes themselves are app/tests/unit/world-tunes.test.ts. */
const BASE = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1`;
type Info = { song: string | null; tune: string | null; step: number; on: boolean; band: number | null };
type Boss = { kind: string; state: string; startX: number; endX: number };
type Dev = {
  audioInfo: () => Info; playLevel: (id: string) => unknown; levelInfo: () => { id: string | null; checkpointHit: boolean }; storyStop: () => void; godMode: () => void; clearFoes: () => void; hurtMe: () => void;
  step: (n: number, hold?: Record<string, boolean>) => unknown; place: (x: number, y: number) => unknown; arenaInfo: () => { state: string; cp: { x: number }; floorY: number } | null; arenaBot: (n: number) => { state: string };
  petWorld: () => { P: { x: number; y: number; hp: number; dead: number }; L: { song: string | null; arena: { boss: { hp: number } } | null; s2: { bosses: Boss[] } | null }; deaths: number };
};
type Win = Window & { __k11: Dev; KinanLevels: { ready: boolean }; __band?: AnalyserNode; __osc: number };

test.setTimeout(240_000);

async function open(page: Page, more = ''): Promise<string[]> {
  const errors: string[] = []; page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); page.on('pageerror', (e) => errors.push(e.message));
  const save = JSON.stringify({ unlocked: 3, beaten: [], introSeen: true, portraitOk: true, captions: true, captionsSet: 1, voices: false, levelsBeaten: { '1-1': 1 }, wallet: 20, totalCandles: 20, pets: { ids: [], names: {}, soloCat: true, soloDog: true }, xmas: { gift: 1, gift2: 1, gift3: 1, gift4: 1, 'xmas-24': 1 }, goldenCandles: {} });
  await page.addInitScript((s) => {
    if (!localStorage.getItem('tuneSeed')) { localStorage.setItem('tuneSeed', '1'); localStorage.setItem('kinan-remaster-v1', s); localStorage.setItem('kinan-remaster-v1-backup', s); }
    /* listen at the music's own volume knob (the only gain made at 0.26), and count the notes that are made */
    const w = window as unknown as Win; w.__osc = 0;
    const con = AudioNode.prototype.connect as (...a: unknown[]) => unknown;
    AudioNode.prototype.connect = function (this: AudioNode, ...a: unknown[]) {
      if (!w.__band && this instanceof GainNode && Math.abs(this.gain.value - 0.26) < 1e-4) { const an = this.context.createAnalyser(); an.fftSize = 32768; w.__band = an; con.call(this, an); }
      return con.apply(this, a);
    } as typeof AudioNode.prototype.connect;
    const mk = BaseAudioContext.prototype.createOscillator; BaseAudioContext.prototype.createOscillator = function (this: BaseAudioContext) { w.__osc++; return mk.call(this); };
  }, save);
  await page.goto(BASE + more); await page.waitForFunction(() => !!(window as unknown as Win).__k11 && (window as unknown as Win).KinanLevels?.ready);
  await page.locator('body').click({ position: { x: 5, y: 5 } }); await page.keyboard.press('ArrowUp');   /* sound waits for the first tap */
  await expect.poll(() => info(page).then((i) => i.band), { timeout: 15_000 }).not.toBeNull();
  return errors;
}
const info = (page: Page): Promise<Info> => page.evaluate(() => (window as unknown as Win).__k11.audioInfo());
const play = (page: Page, id: string): Promise<{ id: string | null; song: string | null; tune: string | null; caption: string; step: number }> => page.evaluate((q) => {
  const k = (window as unknown as Win).__k11, c = document.getElementById('captions')!; c.textContent = ''; k.playLevel(q); const said = c.textContent || ''; k.storyStop();
  const a = k.audioInfo(); return { id: k.levelInfo().id, song: a.song, tune: a.tune, caption: said, step: a.step };
}, id);
/* how loud the music is right now (the last 0.7 s of it) */
const loud = (page: Page): Promise<number> => page.evaluate(() => { const an = (window as unknown as Win).__band!, b = new Float32Array(an.fftSize); an.getFloatTimeDomainData(b); let s = 0; for (const v of b) s += v * v; return Math.sqrt(s / b.length); });

test('every world plays a tune of its own, and the caption line names it', async ({ page }) => {
  const errors = await open(page); const songs: string[] = [], names: string[] = [];
  for (let w = 1; w <= 15; w++) if (w !== 12) {   /* (there is no World 12: World 11 flies on to World 13) */
    const a = await play(page, w + '-1'), n = 'w' + String(w).padStart(2, '0');
    expect(a.id).toBe(w + '-1'); expect(a.song).toBe(n); expect(a.step, 'from its beginning').toBeLessThan(3);
    expect(a.caption).toBe('(♪ ' + a.tune + ')'); songs.push(a.song!); names.push(a.tune!);
  }
  expect(new Set(songs).size).toBe(14); expect(new Set(names).size).toBe(14); expect(names).not.toContain('stage theme'); expect(names[0]).toBe('Saskatoon morning');
  for (const [id, song] of [['3-8', 'w03'], ['3-fort', 'w03f'], ['3-secret', 'w03s'], ['3-castle', 'w03'], ['13-5', 'w13'], ['15-secret', 'w15s']]) expect((await play(page, id!)).song, id).toBe(song);
  expect(errors).toEqual([]);
});

test('it is heard; it plays on after a try from a checkpoint, and starts again in a new level', async ({ page }) => {
  const errors = await open(page); await play(page, '1-2');
  await page.evaluate(() => (window as unknown as Win).__k11.clearFoes());
  await expect.poll(() => loud(page), { timeout: 15_000 }).toBeGreaterThan(0.001);
  await expect.poll(() => info(page).then((i) => i.step), { timeout: 20_000 }).toBeGreaterThan(12);
  const before = await info(page);
  /* he loses his hearts and comes back: the tune takes no notice */
  const back = await page.evaluate(() => { const k = (window as unknown as Win).__k11, d = k.petWorld().deaths; for (let n = 0; n < 1500 && k.petWorld().deaths === d; n++) { if (k.petWorld().P.hp > 0 && !k.petWorld().P.dead) k.hurtMe(); k.step(4, {}); } k.step(90, {}); return { died: k.petWorld().deaths - d, hp: k.petWorld().P.hp, a: k.audioInfo() }; });
  expect(back.died).toBeGreaterThan(0); expect(back.hp).toBeGreaterThan(0); expect(back.a.song).toBe('w01'); expect(back.a.step).toBeGreaterThanOrEqual(before.step);
  /* the next level of the same world: the same tune, from its beginning */
  const next = await play(page, '1-3'); expect(next.song).toBe('w01'); expect(next.step).toBeLessThan(3);
  expect(errors).toEqual([]);
});

test("after a fight the level's own tune comes back: an arena, and a run from the avalanche", async ({ page }) => {
  const errors = await open(page); expect((await play(page, '1-castle')).song).toBe('w01');
  const fight = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11; k.clearFoes(); const a = k.arenaInfo()!; k.place(a.cp.x - 6, a.floorY - 18); k.step(20);
    let s = k.arenaBot(1); for (let n = 0; n < 600 && s.state === 'wait'; n++) s = k.arenaBot(1);
    const during = k.audioInfo().song; k.petWorld().L.arena!.boss.hp = 1;
    for (let n = 0; n < 12000 && s.state === 'fight'; n++) { k.godMode(); s = k.arenaBot(1); }
    return { during, state: s.state, after: k.audioInfo().song };
  });
  expect(fight.during).toBe('boss'); expect(fight.state).not.toBe('fight'); expect(fight.after).toBe('w01');
  expect((await play(page, '13-8')).song).toBe('w13');
  const run = await page.evaluate(() => {
    const k = (window as unknown as Win).__k11, w = k.petWorld(), B = w.L.s2!.bosses.find((b) => b.kind === 'chase')!; k.clearFoes(); k.godMode();
    w.P.x = B.startX + 8; k.step(3, {}); const during = k.audioInfo().song; w.P.x = B.endX + 4; k.step(3, {}); return { during, state: B.state, after: k.audioInfo().song };
  });
  expect(run).toEqual({ during: 'boss', state: 'done', after: 'w13' });
  expect(errors).toEqual([]);
});

test('the Christmas levels play what they always played', async ({ page }) => {
  const errors = await open(page, '&xmas=1');
  for (const [id, song, says] of [['xmas-1', 'jingle', 'Jingle Bells'], ['xmas-2', 'deck', 'Deck the Halls'], ['xmas-24', 'jingle', 'Jingle Bells'], ['xmas-29', 'july', 'beach music']]) {
    const a = await play(page, id!); expect(a.id).toBe(id); expect(a.song).toBe(song); expect(a.tune).toBe(says);
  }
  expect(errors).toEqual([]);
});

test('music off is silent, and the tune is back when it is turned on again', async ({ page }) => {
  const errors = await open(page); await play(page, '13-1'); await page.evaluate(() => (window as unknown as Win).__k11.clearFoes());
  const set = (v: string) => page.evaluate((x) => { const e = document.querySelector('#volMusic') as HTMLInputElement; e.value = x; e.dispatchEvent(new Event('input', { bubbles: true })); }, v);
  await expect.poll(() => loud(page), { timeout: 15_000 }).toBeGreaterThan(0.001);
  const quiet = (what: string) => expect.poll(() => loud(page), { timeout: 20_000, message: what }).toBeLessThan(1e-5);   /* (the last echo dies away: under what an ear hears after a second, to nothing in five) */
  await set('0'); await page.waitForTimeout(1600); expect(await loud(page), 'the music slider at 0').toBeLessThan(1e-3); await quiet('and then nothing at all');
  const made = await page.evaluate(() => (window as unknown as Win).__osc); await page.waitForTimeout(1500);
  expect(await page.evaluate(() => (window as unknown as Win).__osc) - made, 'and it makes no notes nobody hears').toBeLessThan(6);
  await set('100'); await expect.poll(() => loud(page), { timeout: 15_000 }).toBeGreaterThan(0.001); expect((await info(page)).song).toBe('w13');
  await page.evaluate(() => (document.querySelector('#snd') as HTMLElement).click()); expect((await info(page)).on).toBe(false);
  await quiet('the sound switch off');
  await page.evaluate(() => (document.querySelector('#snd') as HTMLElement).click()); await expect.poll(() => loud(page), { timeout: 15_000 }).toBeGreaterThan(0.001);
  expect(errors).toEqual([]);
});
