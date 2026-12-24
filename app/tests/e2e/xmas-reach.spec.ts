import { expect, test, type Page } from '@playwright/test';

/* 2026-12-24, Shad playing Christmas 1: "There's a trampoline, with a wooden platform on top. No matter how hard Keenan tries, he can't jump
   to get to it... You can't have something he can't reach... find more stuff like that." (The platform itself: xmas-feel.spec.ts, "every arch".)
   Here: no present where he can never go, no ledge out of reach, the trucks hold him, and the three golden canes that need a trick. */
const URL = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
type Win = Window & { __k11?: unknown; KinanLevels?: { ready: boolean } };
test.setTimeout(120_000);
/* `code` runs in the page with: st(keys) one frame, W() the world, pc() his middle, O nothing held */
async function run(page: Page, code: string) {
  const errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => { for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ unlocked: 60, beaten: [], introSeen: true, portraitOk: true, difficulty: 'medium' })); });
  await page.goto(URL); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
  const out = await page.evaluate((src) => (0, eval)(src) as unknown, `(() => { const k = window.__k11, W = () => k.petWorld(), O = { left: false, right: false, jump: false, down: false, up: false, tapJump: false };
    const st = (i) => { k.storyStop(); k.step(1, { ...O, ...i }); }, pc = () => W().P.x + W().P.w / 2, gold = () => W().items.find((i) => i.kind === 'gold');
    const until = (f, n, keys) => { for (let i = 0; i < n && !f(); i++) st(typeof keys === 'function' ? keys() : keys || {}); return !!f(); }; const go = (id) => { k.playLevel(id); k.storyStop(); };
    ${code} })()`);
  expect(errors).toEqual([]); return out;
}

test('every present can be got at: none past the finish, none under a puzzle switch', async ({ page }) => {
  expect(await run(page, `const bad = []; for (let n = 1; n <= 29; n++) { go('xmas-' + n); const L = W().L, up = L.up | 0, end = Math.floor(L.goal.x / 16);
      for (const q in L.gifts) { const c = q % L.w, r = Math.floor(q / L.w) - up; if (c >= end) bad.push('xmas-' + n + ' past the finish c' + c + ' r' + r); if (L.g[+q] !== 3 && !L.hiddenGifts.has(+q)) bad.push('xmas-' + n + ' under something c' + c + ' r' + r); }
      for (const i of W().candles) if (i.x / 16 > end + 1) bad.push('xmas-' + n + ' a cane past the finish c' + (i.x / 16).toFixed(0)); } return bad;`)).toEqual([]);
});

test('no little ledge sticks out of a wall higher than he can jump', async ({ page }) => {   /* solid, a wall right beside it, air under it. 9: off the box next to it; 10, 26 and 28: the next step is a jump away; 17: the way up the balloon */
  expect(await run(page, `const bad = [], s = (c, r) => k.solidAt(c, r); for (let n = 1; n <= 29; n++) { if ([9, 10, 17, 26].includes(n)) continue; go('xmas-' + n); const L = W().L, up = L.up | 0;
      for (let c = 1; c < L.w - 1; c++) for (let r = 1 - up; r < 12; r++) if (s(c, r) && !s(c, r - 1) && (s(c - 1, r - 1) || s(c + 1, r - 1))) { let q = r; while (s(c, q) && q < 14) q++; if (q >= 14) continue; let f = q; while (f < 14 && !s(c, f) && k.tileAt(c, f) !== 7) f++; if (f - r > 4) bad.push('xmas-' + n + ' c' + c + ' r' + r); } } return bad;`)).toEqual([]);
});

test('Dad\'s pickup and Chenoa\'s food truck hold him: bed, cab, counter and roof, with a plain jump', async ({ page }) => {
  expect(await run(page, `const out = {}; for (const [id, who] of [['xmas-1', 'truck'], ['xmas-29', 'foodtruck']]) { go(id); k.godMode(true); k.clearFoes(); let base = 0, c = 0, row = 0; for (const a of W().L.levelDef.areas) { for (const q of a.cast || []) if (q[2] === who) { c = base + q[0]; row = q[1]; } base += a.cols; }
      const stand = (from, to) => { k.place(from * 16 + 3, row * 16 - 16); until(() => false, 20); st({ jump: true, tapJump: true }); for (let f = 0; f < 80; f++) { const d = to * 16 + 3 - (W().P.x + W().P.vx * 7); st({ left: d < -3, right: d > 3, jump: f < 30 }); if (f > 8 && W().P.onGround) break; } until(() => false, 12); return (row * 16 - W().P.y - 16) / 16; };
      out[who] = who === 'truck' ? [stand(c - 5, c - 2), stand(c + 4, c + 1)] : [stand(c + 5, c + 2)]; } return out;`)).toEqual({ truck: [1, 2], foodtruck: [4] });
});

test('Christmas 2: the magpies carry him up to the golden cane, and down onto the roof', async ({ page }) => {
  expect(await run(page, `go('xmas-2'); const q = W().L.s2.toy1.find((t) => t.o && t.o.lift), r = {}; k.place(265 * 16, 9 * 16); st({}); const g = gold();
    r.shiny = until(() => q.s === 'carry', 1200, { right: true }); r.birds = until(() => q.up, 1200); until(() => Math.abs(pc() - g.x - 6) < 4, 600, () => (pc() < g.x + 6 ? { right: true } : { left: true })); until(() => false, 20);
    st({ jump: true, tapJump: true }); r.gold = until(() => g.got, 700, () => ({ jump: true, right: W().P.x + 5 < g.x + 3, left: W().P.x + 5 > g.x + 9 }));
    until(() => W().P.x > 284 * 16, 700, { jump: true, right: true }); r.roof = until(() => W().P.onGround, 600) && W().P.y < 20; r.off = until(() => W().P.x > 296 * 16, 1200, { right: true }) && !W().P.dead; return r;`)).toEqual({ shiny: true, birds: true, gold: true, roof: true, off: true });
});

test('Christmas 15: freeze the fish and climb them like stairs to the golden cane, whenever he steps on the button', async ({ page }) => {
  expect(await run(page, `const out = []; for (const late of [0, 20, 40]) { go('xmas-15'); const L = W().L, F = L.s2.w3.filter((o) => o.k === 'fish'), D = L.s2.w3.filter((o) => o.k === 'pedal' && o.x < F[0].x).pop(), g = gold(); k.place(D.x - 46, D.y - 16); st({});
      const T = F[2]; until(() => { const u = (T.u % T.per) / T.per / 0.72; return u > 0.28 && u < 0.3; }, 900); until(() => false, late + 10); until(() => D.s, 200, { right: true });
      const hop = (tx) => { const px = () => pc() + W().P.vx * 7; until(() => !(W().P.onGround && !W().P.rideM && pc() < F[0].x - 44), 90, { right: true }); st({ right: true, jump: true, tapJump: true });
        for (let n = 0; n < 80 && (n < 8 || !(W().P.onGround || W().P.rideM)); n++) st({ jump: n < 28, right: px() < tx - 3, left: px() > tx + 3 }); until(() => false, 14, () => ({ right: px() < tx - 3, left: px() > tx + 3 })); };
      for (const q of F) hop(q.x); if (!g.got) hop(g.x + 4); until(() => g.got, 40, () => ({ right: pc() < g.x + 4, left: pc() > g.x + 8 })); out.push(!!g.got); } return out;`)).toEqual([true, true, true]);
});

test('Christmas 18: push the mirror, free the duck and then the cage, ride the duck up to the golden cane', async ({ page }) => {
  expect(await run(page, `go('xmas-18'); const all = (q) => W().L.s2.w3.filter((o) => o.k === q), r = {}, cage = all('cage')[0], turn = all('turn')[0], D = all('cube').find((q) => Math.abs(q.x - turn.x) < 144), m = all('mirror').find((q) => Math.abs(q.x - turn.x) < 256), g = gold();
    k.place(m.x - 40, m.y - 16); until(() => m.at === D, 900, { right: true }); r.duck = until(() => D.open, 1500); until(() => m.x >= turn.x - 1, 900, { right: true }); r.cage = until(() => cage.open, 2400);
    for (let t = 0; t < 6 && !g.got; t++) { until(() => Math.abs(pc() - (D.bx - 26)) < 4, 900, () => (pc() > D.bx - 26 ? { left: true } : { right: true })); until(() => D.by >= D.fy - 1, 300); st({ jump: true, tapJump: true, right: true });
      for (let n = 0; n < 70 && !W().P.rideM; n++) st({ jump: n < 26, right: pc() < D.bx - 2, left: pc() > D.bx + 2 }); if (!W().P.rideM) continue; until(() => D.bx >= D.x + D.dx - 3, 500); until(() => false, 20);
      st({ jump: true, tapJump: true, right: true }); for (let n = 0; n < 160 && !g.got && W().P.y < m.y - 30; n++) st({ jump: n < 28, right: true }); } r.gold = !!g.got; return r;`)).toEqual({ duck: true, cage: true, gold: true });
});
