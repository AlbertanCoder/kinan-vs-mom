import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Browser, type Page } from '@playwright/test';

/* 2026-12-26, what an outside check of the game on a phone found: held sideways the see-through buttons lay on Kinan at the start and at the finish of every level and on the
   "?" of the puzzle rooms, what they say in the levels was 11 px high, the line with the keys was tiny on a laptop, and Settings had a donation link.
   Now the picture makes room for him (index.html padView), the buttons have a size and a lighter look in Settings > Picture, and the words are 15 px or more. */
const GAME = `http://127.0.0.1:${process.env.KVM_PORT || 4174}/index.html?devtools=1&xmas=1`;
const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
type Win = Window & { __k11?: unknown; KinanLevels?: { ready: boolean } };
const PHONES = [[667, 375], [844, 390], [932, 430]] as const;
const SAVE = { unlocked: 60, beaten: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], levelsBeaten: { '1-1': 1 }, bTour: 1, introSeen: true, portraitOk: true, tough: 'medium', toughSet: true };
test.setTimeout(240_000);

/* a device of its own: w x h, a phone (fingers) or a computer; `save` goes on top of the kept game */
async function device(browser: Browser, w: number, h: number, o: { desk?: boolean; save?: Record<string, unknown> } = {}): Promise<{ page: Page; done: () => Promise<void> }> {
  const cx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: !o.desk, isMobile: !o.desk, deviceScaleFactor: 1, serviceWorkers: 'block' });
  const page = await cx.newPage(), errors: string[] = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((s) => { if (!localStorage.getItem('kinan-remaster-v1')) for (const k of ['kinan-remaster-v1', 'kinan-remaster-v1-backup']) localStorage.setItem(k, JSON.stringify(s)); }, { ...SAVE, ...o.save });
  await page.goto(GAME); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
  return { page, done: async () => { expect(errors).toEqual([]); await cx.close(); } };
}
/* `code` runs in the page with: go(id) a level, frame() a moment of the real clock, kin() Kinan's box on the screen, pads() the buttons one sees, hit(box) which of them lie on it */
const TOOLS = `const k = window.__k11, W = () => k.petWorld(), $ = (q) => document.querySelector(q), sleep = (n) => new Promise((r) => setTimeout(r, n));
  const go = async (id) => { k.playLevel(id); k.storyStop(); k.godMode(true); k.step(2, {}); await sleep(450); k.storyStop(); };
  /* (without padView the picture is the one before this fix: it stops at the level's two ends) */
  const cv = $('#cv') || $('#stage canvas'), dot = () => cv.getBoundingClientRect().width / cv.width;
  const cam = () => (k.padView ? k.padView().cam : Math.min(Math.max(0, W().camX - (cv.width - 432) / 2), W().L.w * 16 - cv.width));
  const boxAt = (x, y, w, h) => { const q = cv.getBoundingClientRect(), s = dot(), up = k.padView ? k.padView().y : 0; return { l: q.left + (x - cam()) * s, t: q.top + (y + up) * s, r: q.left + (x + w - cam()) * s, b: q.top + (y + h + up) * s }; };
  const kin = () => { const P = W().P; return boxAt(P.x, P.y, P.w, P.h); };
  const pads = () => { const out = [], add = (e, sel) => { const r = e.getBoundingClientRect(); if (r.width > 1 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).display !== 'none') out.push({ n: sel, l: r.left, t: r.top, r: r.right, b: r.bottom, round: /acts/.test(sel) }); };
    if ($('#pad').hidden) return out;
    for (const b of document.querySelectorAll('.pad .dpad button')) add(b, 'dpad ' + b.dataset.k); for (const b of document.querySelectorAll('.pad .fpad')) add(b, 'cross'); for (const b of document.querySelectorAll('.pad .acts button')) add(b, 'acts ' + b.dataset.k); return out; };
  const hit = (o) => pads().filter((p) => { if (!(o.l < p.r && o.r > p.l && o.t < p.b && o.b > p.t)) return false; if (!p.round) return true;
    const R = (p.r - p.l) / 2, cx = (p.l + p.r) / 2, cy = (p.t + p.b) / 2, dx = Math.max(o.l - cx, 0, cx - o.r), dy = Math.max(o.t - cy, 0, cy - o.b); return Math.hypot(dx, dy) < R; }).map((p) => p.n);`;
const run = <R>(page: Page, code: string): Promise<R> => page.evaluate((src) => (0, eval)(src) as R, `(async () => { ${TOOLS} ${code} })()`);

test('a phone held sideways: Kinan stands clear of every button at the start and at the finish', async ({ browser }) => {
  for (const [w, h] of PHONES) {
    const { page, done } = await device(browser, w, h);
    const r = await run<{ n: number; bad: string[] }>(page, `let n = 0; const bad = [];
      for (const id of ['1-1', '1-2', '4-3', '7-2', '9-4', '11-1', '13-1', '13-2', '14-1', '15-1', 'xmas-1', 'xmas-12']) { await go(id); const L = W().L, P = W().P;
        const see = (at) => { const o = kin(), who = hit(o); n++; if (who.length) bad.push(id + ' ' + at + ': ' + who.join(', ')); if (o.l < 0 || o.r > innerWidth) bad.push(id + ' ' + at + ': off the screen'); };
        see('start'); const c = L.w - 2, up = L.up | 0; let row = 14; while (row > -up && L.g[(row + up) * L.w + c]) row--; k.teleport(L.w * 16 - 26); P.x = L.w * 16 - 26; P.y = row * 16 + 16 - P.h; P.vy = 0; await sleep(900); see('finish'); }
      return { n, bad };`);
    expect(r.n).toBe(24); expect(r.bad, `${w}x${h}`).toEqual([]); await done();
  }
});

for (const [w, h, save] of [[667, 375, {}], [844, 390, {}], [844, 340, {}], [932, 430, {}], [844, 390, { padSize: 'large' }], [844, 390, { padUp: true, padSize: 'small' }]] as [number, number, Record<string, unknown>][]) test(`a phone held sideways, ${w}x${h} ${JSON.stringify(save)}: the ground, and whoever stands on it, is above every button; when he is high up the picture goes up with him`, async ({ browser }) => {
  {
    const { page, done } = await device(browser, w, h, { save });
    const r = await run<{ n: number; bad: string[] }>(page, `let n = 0; const bad = [], room = ${JSON.stringify(save)}.padSize || ${h} < 350 ? 9 : 1;
      for (const id of ['1-1', '1-3', '4-1', '7-2', '9-4', '1-castle', '4-castle', '10-castle', '13-2', 'xmas-1']) { await go(id); const A = k.arenaInfo(), L = W().L, up = L.up | 0;
        /* a place where the ground is row 12 (in a castle: in the middle of the fight) */
        let c = A ? A.gateL + 6 : Math.round(L.w * 0.4); while (!(L.g[(12 + up) * L.w + c] === 1 && !L.g[(11 + up) * L.w + c] && !L.g[(10 + up) * L.w + c])) c++;
        W().P.x = c * 16; W().P.y = 12 * 16 - W().P.h; W().P.vy = 0; await sleep(900); const s = dot(), g = boxAt(W().P.x, 12 * 16, 16, 1);
        const low = pads().filter((p) => p.n !== 'dpad up' && !/down/.test(p.n) && p.t < g.t - room * s); n++; if (low.length) bad.push(id + ' ground at ' + Math.round(g.t) + ', over it: ' + low.map((p) => p.n + ' ' + Math.round(p.t)).join(', '));
        const cvb = cv.getBoundingClientRect(); if (cvb.bottom < innerHeight - 1) bad.push(id + ': the picture stops at ' + cvb.bottom); }
      /* high up: he never stands behind the bar at the top */
      await go('1-2'); W().P.y = 40; W().P.x = 300; k.freeze(true); W().P.y = 40; for (let i = 0; i < 200; i++) k.drawOnce(); const hud = document.querySelector('.hud').getBoundingClientRect(); if (kin().t < hud.bottom - 12) bad.push('high up at ' + Math.round(kin().t) + ', the bar ends at ' + Math.round(hud.bottom)); k.freeze(false);
      return { n, bad };`);
    expect(r.n).toBe(10); expect(r.bad, `${w}x${h} ${JSON.stringify(save)}`).toEqual([]); await done();
  }
});

/* 2026-12-25, late worlds: the cross covered the lower left of Worlds 12 to 15 down to the ground, and KICK stood where foes and pits come into view when the floor is low */
for (const [w, h] of [[844, 390], [667, 375]] as const) test(`a phone held sideways, ${w}x${h}: where the floor is low, he and the ground's edge are above every button; the cross is smaller, and KICK stands no higher than JUMP`, async ({ browser }) => {
  const { page, done } = await device(browser, w, h, { save: { unlocked: 200 } });
  const r = await run<{ n: number; rows: number[]; bad: string[]; cross: number; kick: number; jump: number }>(page, `let n = 0; const bad = [], rows = [], room = 1;
    for (const id of ['4-3', '4-4', '7-1', '5-1', '10-6', '11-castle', '13-7', '14-4', '15-7', '15-8']) { await go(id); k.clearFoes(); const L = W().L, P = W().P, up = L.up | 0, seen = {};
      for (let c = 8; c < L.w - 12; c++) { let row = 14; while (row > 11 && !L.g[(row + up) * L.w + c]) row--; while (row > 9 && L.g[(row - 1 + up) * L.w + c]) row--; if (row < 12 || row > 13 || seen[row] > (row === 13 ? 1 : 0) || c < (seen.at || 0)) continue; seen.at = c + 25;   /* a place with the usual floor, two with the floor one row lower */
        k.teleport(c * 16); k.step(40, {}); if (!P.onGround || Math.abs(P.y + P.h - row * 16) > 4) continue; seen[row] = (seen[row] || 0) + 1; k.freeze(true); for (let i = 0; i < 160; i++) k.drawOnce(); const s = dot(), g = boxAt(P.x, row * 16, 16, 1), who = hit(kin()); n++; rows.push(row);
        const low = pads().filter((p) => p.n !== 'dpad up' && !/down/.test(p.n) && p.t < g.t - room * s); if (low.length) bad.push(id + ' column ' + c + ', floor ' + row + ' at ' + Math.round(g.t) + ', over it: ' + low.map((p) => p.n + ' ' + Math.round(p.t)).join(', ')); if (who.length) bad.push(id + ' column ' + c + ': on him ' + who.join(', ')); k.freeze(false); } }
    const q = (s) => $(s).getBoundingClientRect(); return { n, rows, bad, cross: q('.pad .dpad').width, kick: q('.pad .acts .pow').top, jump: q('.pad .acts .jump').top };`);
  expect(r.n).toBeGreaterThan(8); expect(r.rows.filter((x) => x === 13).length, 'places with a low floor').toBeGreaterThan(1); expect(r.bad).toEqual([]);
  expect(r.cross, 'the cross (it was 52 % of the short side)').toBeLessThanOrEqual(h * 0.445); expect(r.cross).toBeGreaterThan(140); expect(r.kick, 'KICK').toBeGreaterThanOrEqual(r.jump - 2); await done();
});
test('on a tablet the cross and the picture are as they were', async ({ browser }) => {
  const { page, done } = await device(browser, 1180, 820);
  const r = await run<{ cross: number; kick: number; jump: number }>(page, `await go('14-4'); const q = (s) => $(s).getBoundingClientRect(); return { cross: q('.pad .dpad').width, kick: q('.pad .acts .pow').top, jump: q('.pad .acts .jump').top };`);
  expect(Math.round(r.cross)).toBe(226); expect(r.kick, 'KICK stands higher there, like always').toBeLessThan(r.jump - 10); await done();
});

test('only the picture moves: the game\'s own camera, the level and the way he runs and jumps are the same at every button size', async ({ browser }) => {
  const seen: string[] = [];
  for (const save of [{}, { padSize: 'small' }, { padSize: 'large', padLight: true }]) {
    const { page, done } = await device(browser, 844, 390, { save });
    seen.push(await run<string>(page, `const out = []; for (const id of ['1-2', '13-1', 'xmas-1']) { let z = 12345; Math.random = () => (z = (z * 1103515245 + 12345) % 2147483648) / 2147483648; k.playLevel(id); k.storyStop(); k.godMode(true); for (let i = 0; i < 300; i++) { k.storyStop(); k.step(1, { right: i > 20, jump: i % 90 > 70, tapJump: i % 90 === 71 }); if (i % 30 === 0) out.push([id, W().P.x.toFixed(2), W().P.y.toFixed(2), W().camX.toFixed(2), W().L.w].join(' ')); } } return out.join('\\n');`));
    await done();
  }
  expect(seen[0].length).toBeGreaterThan(300); expect(seen[1]).toBe(seen[0]); expect(seen[2]).toBe(seen[0]);
});

test('puzzle rooms on a phone held sideways: at the "?" the block is beside the arrows, and arrows that lie on a block or on him are faint', async ({ browser }) => {
  for (const [w, h] of [[667, 375], [844, 390]] as const) {
    const { page, done } = await device(browser, w, h);
    const r = await run<{ n: number; bad: string[] }>(page, `let n = 0; const bad = [], faint = (s) => { const e = s === 'dpad' ? $('.pad .dpad') : $('.pad .acts'); return Number(getComputedStyle(e).opacity) < 0.5; };
      for (const id of ['xmas-3', 'xmas-4', 'xmas-8', 'xmas-16', 'xmas-22']) { await go(id); for (const R of W().L.s2.pz) { k.teleport(R.x0 + 200); k.storyStop(); k.step(100, {}); k.storyStop(); await sleep(300);
        const q = R.ctl.find((b) => b.k === 'hint' || b.k === '?') || R.ctl[0], at = (b) => boxAt(R.x0 + b.c * 16, (R.fr - (b.pad ? 2 : 4)) * 16, 32, 16);
        for (const x of [q.c * 16 + 8, 200]) { k.teleport(R.x0 + x); k.storyStop(); k.step(4, {}); await sleep(900); n++;
          const on = R.ctl.map((b) => [b.k, hit(at(b))]).concat([['Kinan', hit(kin())]]), here = id + ' ' + R.kind + ' x' + x + ' ';
          if (x !== 200 && hit(at(q)).length) bad.push(here + 'the ? is under ' + hit(at(q)));
          for (const s of ['dpad', 'acts']) { const under = on.filter((o) => o[1].some((p) => p.startsWith(s))); if (under.length && !faint(s)) bad.push(here + s + ' not faint over ' + under.map((o) => o[0])); } } } }
      return { n, bad };`);
    expect(r.n).toBeGreaterThan(9); expect(r.bad, `${w}x${h}`).toEqual([]); await done();
  }
});

test('Settings > Picture: the size and the lighter look of the buttons are kept, every button stays 44 px or more, an old or odd save has the usual look', async ({ browser }) => {
  const { page, done } = await device(browser, 844, 390);
  const wide = () => run<{ kick: number; jump: number; left: number; op: number; min: number }>(page, `if (!$('#menu').hidden) $('#menuX').click(); await go('1-2'); await sleep(300); const g = (q) => $(q).getBoundingClientRect(), m = Math.min(...pads().map((p) => Math.min(p.r - p.l, p.b - p.t)));
    return { kick: g('#powBtn').width, jump: g('.acts .jump').width, left: g('.dpad [data-k=left]').width, op: Number(getComputedStyle($('.pad .acts')).opacity), min: m };`);
  const settings = async () => { await page.locator('#menuBtn').click(); await page.locator('#settingsBtn').click(); await page.locator('.settab[data-tab="picture"]').click(); };
  const now = await wide(); expect(now.min).toBeGreaterThanOrEqual(44); expect(now.op).toBe(1);
  await settings(); const size = page.locator('#padSizeBtn'), light = page.locator('#padLightBtn');
  await expect(size).toHaveText(/Normal/); await expect(light).toHaveText(/OFF/);
  await size.click(); await expect(size).toHaveText(/Large/); const large = await wide(); expect(large.jump).toBeGreaterThan(now.jump * 1.1); expect(large.left).toBeGreaterThan(now.left * 1.1);
  await settings(); await size.click(); await expect(size).toHaveText(/Small/); await light.click(); await expect(light).toHaveText(/ON/);
  const small = await wide(); expect(small.jump).toBeLessThan(now.jump * 0.9); expect(small.op).toBeLessThan(0.7); expect(small.min).toBeGreaterThanOrEqual(44);
  for (const lv of ['13-1', '15-fort', 'xmas-1']) expect(await run<number>(page, `await go('${lv}'); return Math.min(...pads().map((p) => Math.min(p.r - p.l, p.b - p.t)));`), lv).toBeGreaterThanOrEqual(44);
  await page.reload(); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
  const again = await wide(); expect(again.jump).toBeCloseTo(small.jump, 0); expect(again.op).toBeCloseTo(small.op, 1); await done();
  for (const save of [{}, { padSize: 'huge', padLight: 'yes' }, { padSize: 7 }]) {
    const d = await device(browser, 844, 390, { save });
    const q = await run<{ jump: number; op: number; cls: string }>(d.page, `await go('1-2'); await sleep(300); return { jump: $('.acts .jump').getBoundingClientRect().width, op: Number(getComputedStyle($('.pad .acts')).opacity), cls: document.documentElement.className };`);
    expect(q.jump, JSON.stringify(save)).toBeCloseTo(now.jump, 0); expect(q.op).toBe(1); expect(q.cls).not.toMatch(/pad(small|large|light)/); await d.done();
  }
});

test('a question on the screen (Glitchy can show you the way): the level\'s buttons do not lie on its answers, even when they are LARGE', async ({ browser }) => {
  const { page, done } = await device(browser, 667, 375, { save: { padSize: 'large' } });
  const on = await run<string[]>(page, `await go('1-2'); $('#glitchyAsk').hidden = false; await sleep(400); const out = []; for (const id of ['glitchyYes', 'glitchyNo']) { const q = $('#' + id).getBoundingClientRect(); for (const [x, y] of [[q.left + 6, q.top + 6], [q.right - 6, q.bottom - 6], [q.left + 6, q.bottom - 6], [q.right - 6, q.top + 6]]) { const e = document.elementFromPoint(x, y); if (!e || e.id !== id) out.push(id + ' under ' + (e && (e.id || e.className))); } } return out;`);
  expect(on).toEqual([]); await done();
});

test('held upright the buttons are as they were, whatever Settings says', async ({ browser }) => {
  const at: string[] = [];
  for (const save of [{}, { padSize: 'small', padLight: true }, { padSize: 'large' }]) {
    const { page, done } = await device(browser, 390, 844, { save });
    at.push(await run<string>(page, `await go('1-2'); return JSON.stringify([pads().map((p) => [p.n, Math.round(p.l), Math.round(p.t), Math.round(p.r), Math.round(p.b)]), getComputedStyle($('.pad .acts')).opacity]);`)); await done();
  }
  expect(at[0]).toContain('acts jump'); expect(at[1]).toBe(at[0]); expect(at[2]).toBe(at[0]);
});

test('what they say in a level is 15 px or more on a phone, whole in its box, and not on Kinan or the top bar', async ({ browser }) => {
  for (const [w, h] of [...PHONES, [390, 844], [360, 640]] as const) {
    const { page, done } = await device(browser, w, h);
    const bad = await run<string[]>(page, `const bad = [], LONG = Object.values(KINAN_STORY.lines).map((d) => '<b>' + d[0] + ':</b> ' + d[1].replace(/</g, '&lt;')).sort((a, b) => b.length - a.length).slice(0, 10); if (LONG.length < 10) bad.push('no lines');   /* the ten longest */
      for (const id of ['1-2', '8-2', '13-1', 'xmas-1', 'xmas-3']) { await go(id); if (id === 'xmas-3') { const R = W().L.s2.pz[0]; k.teleport(R.x0 + 200); k.storyStop(); k.step(120, {}); k.storyStop(); await sleep(400); }
        const b = $('#storyLine'), bar = $('.hud').getBoundingClientRect();
        for (const t of LONG) { if (k.talkBox) k.talkBox(t); else { b.innerHTML = t; b.hidden = false; } await sleep(id === 'xmas-3' ? 500 : 30); const q = b.getBoundingClientRect(), o = kin(), here = id + ' "' + b.textContent.slice(0, 24) + '": ', fs = parseFloat(getComputedStyle(b).fontSize);
          if (fs < 15) bad.push(here + fs + ' px'); if (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1) bad.push(here + 'out of its box'); if (q.left < 0 || q.right > innerWidth || q.bottom > innerHeight) bad.push(here + 'off the screen');
          if (q.top < bar.bottom - 1) bad.push(here + 'on the top bar'); if (q.left < o.r && q.right > o.l && q.top < o.b - 9 && q.bottom > o.t) bad.push(here + 'on Kinan'); if (k.talkBox) k.talkBox(''); else b.hidden = true; } 
        for (const s of ['#toast', '#bossLine', '#dialog']) { const e = $(s), was = e.hidden; e.hidden = false; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 15) bad.push(id + ' ' + s + ' ' + f + ' px'); e.hidden = was; } }
      return bad;`);
    expect(bad, `${w}x${h}`).toEqual([]); await done();
  }
});

test('a computer: the line with the keys is 14 px or more, in one piece on the screen, and the talk stands above it', async ({ browser }) => {
  for (const [w, h] of [[1280, 800], [1366, 768], [1024, 700]] as const) {
    const { page, done } = await device(browser, w, h, { desk: true });
    const r = await run<{ fs: number; l: number; r: number; b: number; t: number; talk: number }>(page, `await go('1-2'); const e = $('#keys'), q = e.getBoundingClientRect(), b = $('#storyLine'); b.innerHTML = 'Mom: ' + 'one more word '.repeat(9); b.hidden = false; const t = b.getBoundingClientRect(); b.hidden = true;
      return { fs: parseFloat(getComputedStyle(e).fontSize), l: q.left, r: q.right, t: q.top, b: q.bottom, talk: t.bottom };`);
    expect(r.fs, `${w}x${h}`).toBeGreaterThanOrEqual(14); expect(r.l).toBeGreaterThanOrEqual(0); expect(r.r).toBeLessThanOrEqual(w); expect(r.b).toBeLessThanOrEqual(h + 1); expect(r.b - r.t).toBeGreaterThan(10); expect(r.talk).toBeLessThanOrEqual(r.t + 1); await done();
  }
});

test('the donation link is gone from Settings, from the page and from everything the game can show', async ({ browser }) => {
  expect(readFileSync(`${ROOT}index.html`, 'utf8')).not.toMatch(/ko-?fi|support future worlds/i);
  const { page, done } = await device(browser, 844, 390);
  await page.evaluate(() => { document.querySelector<HTMLElement>('#menuBtn')!.click(); document.querySelector<HTMLElement>('#settingsBtn')!.click(); document.querySelector<HTMLElement>('.settab[data-tab="save"]')!.click(); });
  await expect(page.locator('#creditsLine')).toBeVisible(); await expect(page.locator('#menu a[href^="http"]')).toHaveCount(0); await done();
});

test('the present\'s page with no internet, never opened before, says so; it is not the game\'s title screen', () => {
  const sw = readFileSync(`${ROOT}sw.js`, 'utf8');
  expect(sw).toMatch(/startsWith\(home \+ 'present\/'\) \? NEEDS_NET\(\)/); expect(sw).toContain('This page needs the internet.');
});

/* 2026-12-26, the Inspector: "pits at the far right sit close to KICK": on a phone held sideways he stands a little further left, so more of the way ahead is clear of the
   buttons; the picture never sways, and on a tablet and a computer it is as it was */
test('a phone held sideways: he stands a little left of the middle, always the same much; on a tablet and a computer he stands where he did', async ({ browser }) => {
  const look = `const out = []; for (const id of ['1-2', '7-2', '13-2']) { await go(id); k.clearFoes(); k.teleport(W().L.w * 7); await sleep(500); const at = []; for (let i = 0; i < 6; i++) { k.step(20, { right: i % 2 === 0, left: i % 2 === 1 }); k.freeze(true); for (let j = 0; j < 160; j++) k.drawOnce(); const v = k.padView(); at.push(((v.on ? v.cam : v.plain) - v.plain) / cv.width); k.freeze(false); }
    const kick = $('.pad .acts .pow').getBoundingClientRect(); out.push({ id, min: Math.min(...at), max: Math.max(...at), ahead: (kick.left - kin().r) / (16 * dot()) }); } return out;`;
  type R = { id: string; min: number; max: number; ahead: number }[];
  for (const [w, h] of PHONES) { const { page, done } = await device(browser, w, h, { save: { unlocked: 200 } }); for (const q of await run<R>(page, look)) { expect(q.min, `${w}x${h} ${q.id}`).toBeGreaterThan(0.05); expect(q.max, `${w}x${h} ${q.id}`).toBeLessThan(0.07); expect(q.ahead, `${w}x${h} ${q.id}: blocks between him and KICK`).toBeGreaterThan(7); } await done(); }
  for (const [w, h, desk] of [[1180, 820, false], [1366, 768, true]] as const) { const { page, done } = await device(browser, w, h, { desk, save: { unlocked: 200 } }); for (const q of await run<R>(page, look)) expect(Math.max(Math.abs(q.min), Math.abs(q.max)), `${w}x${h} ${q.id}`).toBeLessThan(0.002); await done(); }
});

/* ... and "Kinan is small in busy scenes": in the new look he is cut out of light paper, one dot wide; Christmas and the original look have him as he was */
test('the light paper edge around Kinan is there in the new look of the worlds, and nowhere else', async ({ browser }) => {
  const { page, done } = await device(browser, 1366, 768, { desk: true, save: { unlocked: 200 } });
  for (const [look, id, edge] of [[1, '1-2', true], [1, '7-2', true], [1, '13-2', true], [1, 'xmas-1', false], [0, '1-2', false], [0, '13-2', false]] as const) {
    await page.goto(`${GAME}&look=${look}`); await page.waitForFunction(() => !!(window as Win).__k11 && !!(window as Win).KinanLevels?.ready);
    const r = await run<{ edge: boolean; light: number }>(page, `await go('${id}'); await sleep(700); k.freeze(true); k.drawOnce(); const D = window.__k11Draw, b = kin(), q = cv.getBoundingClientRect(), s = dot(), x = Math.round((b.l - q.left) / s) - 6, y = Math.round((b.t - q.top) / s) - 8;
      const c = cv.getContext('2d').getImageData(x, y, 24, 34).data; let light = 0; for (let i = 0; i < c.length; i += 4) if (c[i] > 225 && c[i + 1] > 210 && c[i + 2] > 170) light++;   /* (the light of the place is laid over it) */
       k.freeze(false); return { edge: !!D.edge, light };`);
    expect(r.edge, `${id}, look ${look}`).toBe(edge); if (edge) expect(r.light, `${id}: light dots around him`).toBeGreaterThan(20);
  }
  await done();
});
