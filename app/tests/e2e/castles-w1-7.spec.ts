import { expect, test, type Page } from '@playwright/test';

/* THE CASTLES OF WORLDS 1 TO 7 (index.html, the block of that name, 2026-12-25). A reviewer: "the boss fights of Worlds 1 to 7 share one recipe: dodge, wait till
   he stops, stomp". Each castle is now won in a way of its own. Checked here, for each: the robot (the arena's own: it only holds left, right, jump and kick)
   wins it on EASY, MEDIUM and HARD in 40 to 90 seconds or near it; jumping on the boss as in the old days wins nothing and costs nothing; a lost try begins
   again from the start; and the thing itself, step by step. The voices, gates and the way out are b1-boss-arenas, b2-boss-arenas, w6-world and w7-world */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
const PORT = process.env.KVM_PORT || 4174;

async function open(page: Page, look = 1): Promise<string[]> {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('kinan-remaster-v1', JSON.stringify({ name: 'Kinan', unlocked: 5, introSeen: true, toughSet: true, pets: { ids: [], names: {}, soloCat: true, soloDog: true } })); });
  await page.goto(`http://127.0.0.1:${PORT}/index.html?devtools=1&cuts=0&look=${look}`);
  await page.waitForFunction(() => (window as Any).__k11 && (window as Any).KinanLevels?.ready, null, { timeout: 60_000 });
  await page.evaluate(() => {
    const w = window as Any, k = w.__k11;
    /* to the flag before the gate of a castle; then the fight begun, his turn */
    w.to = (id: string, tough = 'medium') => { k.storyStop(); k.tough(tough); k.playLevel(id); k.clearFoes(); const a = k.arenaInfo(); k.place(a.cp.x - 6, a.floorY - 18); k.step(20); k.storyStop(); return k.arenaInfo(); };
    w.until = (f: (a: Any) => boolean, n = 6000) => { let a = k.arenaInfo(), i = 0; for (; i < n && !f(a); i++) a = k.arenaBot(1); return a; };
    w.begin = (id: string, tough = 'medium') => { w.to(id, tough); return w.until((a: Any) => a.state === 'fight' && a.boss.state !== 'intro'); };
    /* the keys of a player: held left / right, a press of jump, a press of kick */
    w.key = (h: Any, n = 1) => k.step(n, { left: !!h.left, right: !!h.right, jump: !!h.jump, tapJump: !!h.jump, tapFire: !!h.kick, down: false });
    /* he only walks about for n frames; something of his hits Kinan */
    w.quiet = (n: number) => { const b = k.petWorld().L.arena.boss; b.state = 'pace'; b.t = n; };
    w.hurtHim = () => { const { P, L } = k.petWorld(); if (L.arena.state === 'fight') { P.inv = 0; L.arena.calm = 0; L.arena.shots.push({ kind: 'sock', x: P.x - 2, y: P.y, w: 14, h: 14, vx: 0, vy: 0, g: 0, tx: null }); } };
    w.toast = () => document.querySelector('#toast')!.textContent;
    /* the old way: run to him and jump on him, for so many frames */
    w.hop = (n: number) => { let a = k.arenaInfo(), top = 0, hits = 0, hp = a.hp; for (let i = 0; i < n && a.state === 'fight'; i++) { const d = a.boss.x + a.boss.w / 2 - a.px - 5; w.key({ left: d < -3, right: d > 3, jump: a.onGround && Math.abs(d) < 60 || a.vy < 0 }); a = k.arenaInfo(); if (Math.abs(d) < a.boss.w && a.vy < -5 && !a.onGround) top++; if (a.hp < hp) hits++; hp = a.hp; if (a.hp < 3) k.arenaSetHp(3); } return { a, top, hits }; };
  });
  return errors;
}

const CASTLES: { id: string; own: string; sec: [number, number] }[] = [
  { id: '1-castle', own: 'socks', sec: [40, 80] },
  { id: '2-castle', own: 'bigbell', sec: [36, 80] },
  { id: '3-castle', own: 'signs', sec: [36, 80] },
  { id: '4-castle', own: 'plates', sec: [38, 90] },
  { id: '5-castle', own: 'rodeo', sec: [36, 90] },
  { id: '6-castle', own: 'bones', sec: [38, 90] },
  { id: '7-castle', own: 'garden', sec: [38, 90] }
];

for (const c of CASTLES) {
  test(`${c.id} (${c.own}): won on Medium, Easy and Hard with nothing but the keys, three rounds, words of its own between them`, async ({ page }) => {
    test.setTimeout(120_000); const errors = await open(page);
    for (const tough of ['medium', 'easy', 'hard']) {
      const r = await page.evaluate(({ id, tough }) => { const w = window as Any, k = w.__k11; w.begin(id, tough); let a = k.arenaInfo(), n = 0, ph = 1; const words: string[] = [w.toast()], own = a.xf.kind;
        for (; n < 12000 && a.state === 'fight'; n++) { a = k.arenaBot(1); if (a.boss.phase !== ph) { ph = a.boss.phase; words.push(w.toast()); } }
        return { state: a.state, sec: n / 60, words, deaths: a.deaths, own, winds: a.log.filter((e: Any) => e.ev === 'windup').map((e: Any) => e.wind) }; }, { id: c.id, tough });
      const say = `${c.id} on ${tough}: ${JSON.stringify(r)}`; console.log(say);
      expect(r.state, say).toBe('friend'); expect(r.own, say).toBe(c.own); expect(r.words.length, say).toBe(3); expect(r.words.join(' '), say).not.toMatch(/SMARTE|STOMP/);
      for (const w of r.winds) expect(w, say).toBeGreaterThanOrEqual(36);
      if (tough !== 'hard') expect(r.deaths, say).toBe(0);
      if (tough === 'medium') { expect(r.sec, say).toBeGreaterThan(c.sec[0]); expect(r.sec, say).toBeLessThan(c.sec[1]); }
    }
    expect(errors).toEqual([]);
  });

  test(`${c.id} (${c.own}): a lost try begins again from the start, and after a few of them he is a little slower`, async ({ page }) => {
    test.setTimeout(60_000); await open(page);
    const r = await page.evaluate((id) => { const w = window as Any, k = w.__k11; w.to(id); const wind: number[] = [], back: Any[] = [];
      for (let t = 0; t < 4; t++) { let a = w.until((q: Any) => q.state === 'fight' && q.boss.state === 'windup'); wind.push(a.log.filter((e: Any) => e.ev === 'windup').pop().wind); if (t === 0) a = w.until((q: Any) => q.boss.phase === 2 && q.boss.state === 'windup'); const d = a.deaths; for (let i = 0; i < 900 && k.arenaInfo().deaths === d; i++) { if (i % 30 === 0) { k.arenaSetHp(1); w.hurtHim(); } k.step(1, {}); } k.step(2, {}); a = k.arenaInfo(); back.push({ state: a.state, ph: a.boss.phase, hp: a.boss.hp, hearts: a.hp, xf: a.xf }); }
      return { wind, back }; }, c.id);
    const say = JSON.stringify(r); for (const b of r.back) expect(b, say).toMatchObject({ state: 'wait', ph: 1, hp: 3, hearts: 3 }); expect(r.back[0].xf, say).toEqual(r.back[3].xf);
    expect(r.wind[1], say).toBe(r.wind[0]); expect(r.wind[3], say).toBeGreaterThan(r.wind[0]);
  });
}

test('1-castle: jumping on Mom wins nothing and never hurts; a sock is picked up, its twin makes the pair; a wrong one does not', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; let a = w.begin('1-castle');
    /* on her head while she only walks about: a bounce, no heart, no round */
    w.quiet(400); k.place(a.boss.x + 4, a.floorY - 90); let up = 0; for (let i = 0; i < 90; i++) { k.step(1, {}); a = k.arenaInfo(); if (a.vy < -4) up++; } out.head = { up, phase: a.boss.phase, hp: a.boss.hp, hearts: a.hp }; w.quiet(10);
    /* the first sock of round one lies on the floor: walk over it, then over its twin */
    a = w.until((q: Any) => q.xf.held >= 0); out.one = { held: a.xf.held, phase: a.boss.phase }; a = w.until((q: Any) => q.boss.phase === 2); out.pair = a.boss.phase;
    /* round three: with a sock of one colour in his hands, one of the other colour is no pair */
    a = w.until((q: Any) => q.boss.phase === 3 && q.xf.held >= 0); const held = a.xf.held; for (let i = 0; i < 900 && !a.xf.socks.some((s: Any) => s.st === 'lie' && s.c !== held); i++) { k.godMode(); k.step(1, {}); a = k.arenaInfo(); }
    const s = a.xf.socks.find((q: Any) => q.st === 'lie' && q.c !== held); k.place(s.x - 5, a.floorY - 16); k.step(12, {}); a = k.arenaInfo(); out.wrong = { held: a.xf.held === held, got: a.xf.got, lies: a.xf.socks.some((q: Any) => q.c === s.c && q.st === 'lie') };
    /* the twin of what he holds is in a laundry pile: landing on it folds it, and the twin lies there */
    for (let i = 0; i < 900 && !a.xf.piles.some((q: Any) => q.c === held && q.st === 'roll'); i++) { k.godMode(); k.step(1, {}); a = k.arenaInfo(); }
    const p = a.xf.piles.find((q: Any) => q.c === held); out.pile = !!p; if (p) { k.place(p.x - 5, a.floorY - 70); for (let i = 0; i < 500 && k.arenaInfo().xf.piles.some((q: Any) => q.c === held); i++) { const q = k.arenaInfo(), z = q.xf.piles.find((v: Any) => v.c === held); w.key({ left: q.px + 5 > z.x + 2, right: q.px + 5 < z.x - 2, jump: q.onGround || q.vy < 0 }); } out.fold = k.arenaInfo().log.some((e: Any) => e.ev === 'fold' && e.c === held); }
    return out; });
  const say = JSON.stringify(r); expect(r.head.up, say).toBeGreaterThan(0); expect(r.head, say).toMatchObject({ phase: 1, hp: 3, hearts: 3 });
  expect(r.one, say).toMatchObject({ held: 0, phase: 1 }); expect(r.pair, say).toBe(2); expect(r.wrong, say).toEqual({ held: true, got: 0, lies: true }); expect(r.pile && r.fold, say).toBe(true);
});

test('2-castle: the bell over the desk rings the round in only while the hand of the clock is on the gold; too early or too late costs nothing', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any[] = []; w.begin('2-castle'); const X = k.petWorld().L.arena.xf, bell = (on: number) => { w.quiet(300); const A = k.petWorld().L.arena; A.shots.length = 0; A.marks.length = 0; X.still = 0; const a = k.arenaInfo(), right = [[0, 1], [1, 0, 1], [0, 1, 0]][a.boss.phase - 1][X.rung];
      k.place((a.gateL + 1 + a.gateR) * 8 + (right ? 88 : -88) - 5, a.floorY - 48 - 16); k.step(6, {}); X.a = (((X.g + X.dir * on) % 1) + 1) % 1; const was = [a.boss.phase, X.rung]; w.key({ jump: true }, 14); k.step(30, {}); const z = k.arenaInfo(), l = z.log.filter((e: Any) => e.ev === 'ring').pop(); out.push({ on, was, now: [z.boss.phase, X.rung], hearts: z.hp, ring: l && l.on }); };
    bell(-0.3); bell(0.3); bell(-0.02); bell(-0.02); const mid = k.arenaInfo(); w.until((a: Any) => a.boss.phase === 2 && a.boss.state === 'charge'); const b = k.arenaInfo(), hp = b.hp;
    /* his run hurts who stands in its way; he himself, walking about, does not */
    k.petWorld().P.inv = 0; k.place(b.boss.x + b.boss.w / 2 - 5, b.floorY - 16); k.step(3, {}); const run = hp - k.arenaInfo().hp; k.step(200, {}); w.quiet(300); k.arenaSetHp(3); const q = k.arenaInfo(); k.place(q.boss.x + q.boss.w / 2 - 5, q.floorY - 16); k.step(30, {}); return { out, phase: mid.boss.phase, run, walk: 3 - k.arenaInfo().hp }; });
  const say = JSON.stringify(r); expect(r.out[0], say).toMatchObject({ ring: false, was: [1, 0], now: [1, 0], hearts: 3 }); expect(r.out[1], say).toMatchObject({ ring: false, now: [1, 0], hearts: 3 });
  expect(r.out[2], say).toMatchObject({ ring: true, now: [1, 1] }); expect(r.out[3], say).toMatchObject({ ring: true, was: [1, 1] }); expect(r.phase, say).toBe(2); expect(r.run, say).toBe(1); expect(r.walk, say).toBe(0);
});

test('3-castle: run on GO and the switches light in turn; who runs on STOP is blown back and loses no heart; who stands still is safe from the cones', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; w.begin('3-castle'); let a = k.arenaInfo();
    const till = (f: (a: Any) => boolean, h: (a: Any) => Any, n = 900) => { let q = k.arenaInfo(), i = 0; for (; i < n && !f(q); i++) { w.key(h(q)); q = k.arenaInfo(); } return q; };
    /* runs on through amber and STOP: caught, back, no heart */
    a = till((q) => q.log.some((e: Any) => e.ev === 'caught'), (q) => ({ right: q.xf.side > 0 && q.px < 1500 || q.xf.light === 'stop', left: false })); const x = a.px; for (let i = 0; i < 40; i++) w.key({ right: true }); a = k.arenaInfo(); out.caught = { back: x - a.px, hearts: a.hp, n: a.xf.n };
    /* stands still on STOP, right where he is, for three STOPs: not one cone on him */
    a = till((q) => q.xf.light === 'go', () => ({})); const c0 = a.log.length; a = till((q) => q.log.slice(c0).filter((e: Any) => e.ev === 'attack' && e.atk === 'rain').length >= 3 && q.xf.light === 'go', (q) => (q.xf.light === 'go' && q.xf.lt < 30 ? { right: q.px < 1450, left: q.px > 1450 } : {}), 1600); out.still = { hearts: a.hp, cones: a.log.slice(c0).filter((e: Any) => e.ev === 'attack' && e.atk === 'rain').length, phase: a.boss.phase };
    /* the switch: to the lit end on GO */
    const side = a.xf.side, n = a.xf.n; a = w.until((q: Any) => q.xf.n > n || q.boss.phase > 1); out.sw = { n: a.xf.n - n, side: a.xf.side === -side };
    /* and a cone that lands on him does cost a heart */
    k.arenaSetHp(3); w.hurtHim(); k.step(2, {}); out.cone = 3 - k.arenaInfo().hp; return out; });
  const say = JSON.stringify(r); expect(r.caught.back, say).toBeGreaterThan(60); expect(r.caught, say).toMatchObject({ hearts: 3, n: 0 }); expect(r.still, say).toMatchObject({ hearts: 3, cones: 3, phase: 1 }); expect(r.sw, say).toEqual({ n: 1, side: true }); expect(r.cone, say).toBe(1);
});

test('4-castle: a plate is hot in the air and harmless on the floor; kicked, it flies to Chenoa and she catches it; jumping on her wins nothing', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; let a = w.begin('4-castle'); w.quiet(500); const X = k.petWorld().L.arena.xf;
    k.place(a.boss.x + 4, a.floorY - 90); let up = 0; for (let i = 0; i < 80; i++) { k.step(1, {}); a = k.arenaInfo(); if (a.vy < -4) up++; } out.head = { up, phase: a.boss.phase, n: a.xf.n, hearts: a.hp };
    /* one comes down on him: a heart */
    const mid = (a.gateL + a.gateR + 1) * 8, b = k.petWorld().L.arena.boss; b.x = mid + 100; w.quiet(500); k.place(mid - 65, a.floorY - 16); k.step(2, {}); k.petWorld().P.inv = 0; const fly = (x: number) => X.pl.push({ x, y: a.floorY - 60, vx: 0, vy: 0, g: 0.18, tx: x, st: 'fly', t: 0 }); fly(mid - 60); k.step(40, {}); out.hot = 3 - k.arenaInfo().hp; k.arenaSetHp(3);
    /* one that has landed: he runs through it and back, nothing; then he kicks it */
    fly(mid - 10); k.step(60, {}); a = k.arenaInfo(); out.lies = a.xf.pl.map((s: Any) => s.st); for (let i = 0; i < 40; i++) w.key({ right: true }); for (let i = 0; i < 40; i++) w.key({ left: true }); out.cool = 3 - k.arenaInfo().hp;
    k.place(mid - 28, a.floorY - 16); w.key({ right: true }); k.step(8, {}); w.key({ kick: true }); k.step(70, {}); a = k.arenaInfo(); out.after = { n: a.xf.n, pl: a.xf.pl.length, log: a.log.filter((e: Any) => e.ev === 'kicked' || e.ev === 'caught').map((e: Any) => e.ev), hearts: a.hp };
    /* the fourth one is too many: the round is hers no more */
    X.n = 3; w.quiet(500); k.place(mid - 90, a.floorY - 16); fly(mid - 10); k.step(60, {}); k.place(mid - 28, a.floorY - 16); w.key({ right: true }); k.step(8, {}); w.key({ kick: true }); k.step(70, {}); out.round = k.arenaInfo().boss.phase; return out; });
  const say = JSON.stringify(r); expect(r.head.up, say).toBeGreaterThan(0); expect(r.head, say).toMatchObject({ phase: 1, n: 0, hearts: 3 }); expect(r.hot, say).toBe(1); expect(r.lies, say).toEqual(['spin']); expect(r.cool, say).toBe(0);
  expect(r.after, say).toEqual({ n: 1, pl: 0, log: ['kicked', 'caught'], hearts: 3 }); expect(r.round, say).toBe(2);
});

test('5-castle: on his back the song plays; leaning against his bucking keeps Kinan up, doing nothing drops him softly, and the song waits where it stopped', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; w.begin('5-castle'); const X = k.petWorld().L.arena.xf, b = k.petWorld().L.arena.boss;
    const up = () => { const a = k.arenaInfo(); k.place(a.boss.x + a.boss.w / 2 - 5, a.boss.y - 44); for (let i = 0; i < 60 && !k.arenaInfo().xf.on; i++) k.step(1, {}); return k.arenaInfo(); };
    /* right at the start he is too spooked: a bounce, no heart */
    w.quiet(200); k.step(2, {}); let a = up(); out.wild = { on: a.xf.on, hearts: a.hp }; a = w.until((q: Any) => q.xf.wild === 0); k.petWorld().L.arena.shots.length = 0; b.x = (a.gateL + a.gateR) * 8; b.state = 'pace'; b.t = 300; a = up(); out.on = a.xf.on;
    /* hands off: thrown off softly within a few seconds, no heart lost, the song kept */
    let n = 0; for (; n < 600 && k.arenaInfo().xf.on; n++) k.step(1, {}); a = k.arenaInfo(); out.fall = { n, hearts: a.hp, song: a.xf.song, falls: a.xf.falls }; w.quiet(300); k.step(40, {}); a = up(); out.again = { on: a.xf.on, song: a.xf.song >= out.fall.song };
    /* the way the arrow points, till the song is over */
    for (n = 0; n < 900 && k.arenaInfo().boss.phase === 1; n++) { const s = k.arenaInfo().xf.side; w.key({ left: s > 0, right: s < 0 }); } a = k.arenaInfo(); out.song = { phase: a.boss.phase, falls: a.xf.falls, hearts: a.hp };
    /* the last round: a hay bale. Without a jump he stumbles, with one they are over it */
    a = w.until((q: Any) => q.xf.bale != null); const f0 = X.falls; for (n = 0; n < 200 && X.falls === f0; n++) k.step(1, {}); out.hay = X.falls - f0; a = w.until((q: Any) => q.xf.bale != null); a = w.until((q: Any) => q.xf.bale == null); out.over = X.falls - f0 - 1; return out; });
  const say = JSON.stringify(r); expect(r.wild, say).toEqual({ on: false, hearts: 3 }); expect(r.on, say).toBe(true); expect(r.fall, say).toMatchObject({ hearts: 3, falls: 1 }); expect(r.fall.n, say).toBeGreaterThan(80); expect(r.fall.song, say).toBeGreaterThan(60);
  expect(r.again, say).toEqual({ on: true, song: true }); expect(r.song, say).toEqual({ phase: 2, falls: 1, hearts: 3 }); expect(r.hay, say).toBe(1); expect(r.over, say).toBe(0);
});

test('6-castle: a thrown bone makes him forget everything and fetch it; only while he gnaws the wire can be plugged in; too late, and the next bone comes; the baby dino gives its bone back', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; w.begin('6-castle'); const A = k.petWorld().L.arena, X = A.xf, b = A.boss, mid = (A.gateL + A.gateR + 1) * 8, still = () => { A.shots.length = 0; A.marks = []; A.ring = null; };
    const bone = (x: number) => { X.bone = { x, y: A.floorY, vx: 0, vy: 0, st: 'lie', t: 0, up: false, cool: 0 }; X.got = false; }, on = () => { k.place(b.x + b.w / 2 - 5, b.y - 40); for (let i = 0; i < 40; i++) { k.step(1, {}); if (k.arenaInfo().vy < -4) break; } };
    /* the old way: he only bounces */
    b.x = mid + 60; w.quiet(300); on(); let a = k.arenaInfo(); out.head = { n: a.xf.n, phase: a.boss.phase, hearts: a.hp };
    /* walk into a bone, look to the right, kick: he drops what he is about to do and runs for it */
    k.place(mid - 60, A.floorY - 18); bone(mid - 30); w.quiet(300); for (let i = 0; i < 60 && !X.got; i++) w.key({ right: true }); out.got = X.got; k.step(12, {}); b.state = 'windup'; b.cur = 'wave'; b.t = 40; b.feintAt = 0; w.key({ kick: true }); for (let i = 0; i < 30 && b.state !== 'fetch'; i++) k.step(1, {}); out.fetch = b.state;
    for (let i = 0; i < 200 && b.state !== 'gnaw'; i++) k.step(1, {}); out.gnaw = b.state; still(); on(); out.one = X.n;
    /* he gnaws and nobody comes: all eaten, nothing lost, and another bone comes by itself */
    still(); b.x = mid + 40; b.state = 'pace'; b.t = 200; k.place(mid - 100, A.floorY - 18); bone(mid + 40); X.bone.st = 'fly'; X.bone.t = 20; for (let i = 0; i < 200 && b.state !== 'gnaw'; i++) k.step(1, {}); for (let i = 0; i < 400 && b.state === 'gnaw'; i++) k.step(1, {}); a = k.arenaInfo(); out.late = { n: X.n, bone: a.xf.bone, hearts: a.hp }; a = w.until((q: Any) => q.xf.bone != null, 900); out.next = !!a.xf.bone;
    /* the last round: a bone nobody takes goes with the baby dino, and a touch brings it back */
    a = w.until((q: Any) => q.boss.phase === 3 && q.boss.state === 'pace'); out.last = a.boss.phase; k.step(4, {}); still(); b.x = mid - 160; w.quiet(2000); k.place(mid + 110, A.floorY - 18); bone(mid + 60); for (let i = 0; i < 600 && k.arenaInfo().xf.baby !== 'go'; i++) k.step(1, {}); out.baby = k.arenaInfo().xf.baby; const hp = k.arenaInfo().hp; for (let i = 0; i < 300 && !X.got; i++) { const d = X.baby ? X.baby.f.x - k.arenaInfo().px : 0; w.key({ left: d < 0, right: d > 0 }); } out.back = { got: X.got, lost: hp - k.arenaInfo().hp }; return out; });
  const say = JSON.stringify(r); expect(r.head, say).toEqual({ n: 0, phase: 1, hearts: 3 }); expect(r.got, say).toBe(true); expect(r.fetch, say).toBe('fetch'); expect(r.gnaw, say).toBe('gnaw'); expect(r.one, say).toBe(1);
  expect(r.late, say).toEqual({ n: 1, bone: null, hearts: 3 }); expect(r.next, say).toBe(true); expect(r.last, say).toBe(3); expect(r.baby, say).toBe('go'); expect(r.back, say).toEqual({ got: true, lost: 0 });
});

test('7-castle: Drizzle comes after Kinan wherever he goes; its rain makes the dry flowers stand up, only then it rests and the sun lamp can be switched on', async ({ page }) => {
  test.setTimeout(60_000); await open(page);
  const r = await page.evaluate(() => { const w = window as Any, k = w.__k11, out: Any = {}; w.begin('7-castle'); const A = k.petWorld().L.arena, X = A.xf, b = A.boss, bed = X.beds[0], lamp = A.lamps[0], mid = () => b.x + b.w / 2, stand = (x: number, n: number) => { k.place(x - 5, A.floorY - 18); w.quiet(n + 50); k.step(n, {}); };
    /* the lamp says no before the flowers stand; far from the bed nothing grows */
    A.shots.length = 0; A.marks = []; b.state = 'pace'; stand(lamp.x, 5); out.early = { lit: lamp.lit, phase: b.phase }; stand((A.gateR - 3) * 16, 240); out.far = { near: Math.abs(mid() - (A.gateR - 3) * 16) < 40, w: bed.w };
    /* he goes to the bed, the cloud comes along, and it rains on the flowers */
    const x0 = mid(); stand(bed.x, 60); out.comes = mid() < x0 - 20; stand(bed.x, 330); out.wet = bed.w > 0.3; const half = bed.w; stand((A.gateR - 3) * 16, 200); const kept = bed.w; out.kept = kept >= half && kept < 1;
    stand(bed.x, 5); for (let i = 0; i < 1500 && b.state !== 'tired'; i++) { if (b.state !== 'pace') { b.state = 'pace'; b.t = 200; A.marks = []; } k.step(1, {}); } out.rest = { st: b.state, w: bed.w, hearts: k.arenaInfo().hp }; k.step(600, {}); out.waits = b.state;   /* the lamp waits as long as he likes */
    for (let i = 0; i < 300 && !lamp.lit; i++) { const d = lamp.x - k.arenaInfo().px - 5; w.key({ left: d < 0, right: d > 0 }); } out.lit = { lit: lamp.lit, phase: b.phase, beds: X.beds.map((q: Any) => q.w) }; return out; });
  const say = JSON.stringify(r); expect(r.early, say).toEqual({ lit: false, phase: 1 }); expect(r.far, say).toEqual({ near: true, w: 0 }); expect(r.comes, say).toBe(true); expect(r.wet, say).toBe(true); expect(r.kept, say).toBe(true);
  expect(r.rest, say).toEqual({ st: 'tired', w: 1, hearts: 3 }); expect(r.waits, say).toBe('tired'); expect(r.lit, say).toEqual({ lit: true, phase: 2, beds: [1, 0, 0, 0, 0] });
});

test('all seven: left in the second round and opened again he stands at the flag, the fight begins from the start and can be won', async ({ page }) => {
  test.setTimeout(180_000); const errors = await open(page);
  const r = await page.evaluate((ids) => ids.map((id) => {
    const w = window as Any, k = w.__k11; w.begin(id); const mid = w.until((a: Any) => a.boss.phase === 2 && a.boss.state !== 'hurt'), on = mid.boss.phase;
    k.playLevel(id); const back = !!k.xflagBack(id); k.storyStop(); k.clearFoes(); k.step(5, {}); const a = k.arenaInfo(), fresh = { state: a.state, phase: a.boss.phase, hp: a.boss.hp, open: a.gates.L === false };
    const again = w.until((q: Any) => q.state === 'fight' && q.boss.state !== 'intro'), end = w.until((q: Any) => q.state === 'open', 14000); return { id, on, back, fresh, again: [again.boss.phase, again.boss.hp, again.tries], end: end.state, deaths: end.deaths };
  }), CASTLES.map((c) => c.id));
  for (const c of r) expect(c, JSON.stringify(c)).toEqual({ id: c.id, on: 2, back: true, fresh: { state: 'wait', phase: 1, hp: 3, open: true }, again: [1, 3, 1], end: 'open', deaths: 0 });
  expect(r.length).toBe(7); expect(errors).toEqual([]);
});

for (const look of [1, 0]) test(`all seven are drawn from the first word to the friend without an error (look=${look})`, async ({ page }) => {
  test.setTimeout(240_000); const errors = await open(page, look);
  const r = await page.evaluate(async (ids) => { const w = window as Any, k = w.__k11, out: Any[] = [];
    for (const id of ids) { w.to(id); let a = k.arenaInfo(), n = 0; const seen = new Set<string>(); while (n < 14000 && a.state !== 'open') { for (let i = 0; i < 30 && a.state !== 'open'; i++, n++) a = k.arenaBot(1); await new Promise((q) => requestAnimationFrame(q)); seen.add(a.state + ' ' + a.boss.state); } out.push({ id, state: a.state, seen: seen.size }); } return out; }, CASTLES.map((c) => c.id));
  for (const c of r) { expect(c.state, c.id).toBe('open'); expect(c.seen, c.id).toBeGreaterThan(5); } expect(errors).toEqual([]);
});
