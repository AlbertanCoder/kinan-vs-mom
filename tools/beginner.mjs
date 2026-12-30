#!/usr/bin/env node
/*
 * THE BEGINNER (2026-12-29). s2-sweep.mjs answers "can this level be finished?"; this answers "how does it treat somebody who has
 * never played it?". A pretend child with real keys (left, right, jump, kick): he holds RIGHT, reacts about a quarter of a second
 * late, misjudges jumps by most of his own width, overlooks a monster now and then, and does not know what a new thing does
 * until he has been told or has failed at it. He gets a little better at a place every time he fails there.
 * WHO below is what he is like. It was written down once, before the first run: a change to a LEVEL can then be measured with him.
 *   node tools/beginner.mjs --levels ny-1,ny-2 [--tough medium] [--tries 20] [--minutes 5] [--port 4400] [--out file.json]
 * Finished = the goal within --minutes of game time. He is only a yardstick: compare levels, or before and after, not him and a child.
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..'), args = process.argv.slice(2), val = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const WHO = { lag: 15, lagVar: 6, aim: 9, hold: 5, overlook: 0.2, walkOff: 0.5, walkOffLater: 0.15, understand: 0.5, dodge: 0.6, better: 0.85, idleJump: 500 };

function page(WHO) {
  const k = window.__k11, G = () => k.petWorld(), bot = window.__beg = {}; let m, a;
  const seed = (s) => { let x = s >>> 0; Math.random = () => { x = (x + 0x6D2B79F5) >>> 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  /* his own luck, so that a change to the game's luck does not change him */
  let y = 1; const R = () => { y = (y + 0x6D2B79F5) >>> 0; let t = y; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = (s) => s * (R() + R() + R() + R() - 2) * 1.73, lag = () => Math.max(5, Math.round(WHO.lag + N(WHO.lagVar)));
  const spot = (x) => Math.round(x / 160), fails = (x) => m.fail[spot(x)] || 0, skill = (x) => Math.pow(WHO.better, fails(x));
  const knows = (what) => { const q = m.know[what] || (m.know[what] = { yes: R() < WHO.understand, seen: 0 }); return q.yes; };
  const learn = (what) => { const q = m.know[what]; if (q && !q.yes && R() < WHO.understand) q.yes = true; };
  /* what he can stand on at x, near this height: the ground, or something that moves */
  function under(g, x, feet) {
    const { L, T, ROWS, solid, tileAt, slopeSurfaceY } = g, c = Math.floor(x / T); let best = null;
    for (let r = Math.max(0, Math.floor((feet - 64) / T)); r < ROWS + (L.rows ? 0 : 0); r++) { const s = slopeSurfaceY(c, r, x); const yy = s != null ? s : solid(c, r) && !solid(c, r - 1) || tileAt(c, r) === 7 ? r * T : null; if (yy != null && yy > feet - 64 && yy < feet + 210) { best = { y: yy }; if (yy >= feet - 6) break; } }
    if (best && L.s2 && L.s2.hazards.some((z) => x > z.x0 - 2 && x < z.x1 + 2 && best.y > z.y0)) best = null;
    for (const p of (L.tw && L.tw.movers) || []) if (p.kind === 'pad' && !p.off && x >= p.x && x <= p.x + p.w && p.y > feet - 64 && p.y < feet + 90 && (!best || p.y < best.y)) best = { y: p.y, pad: p };
    return best;
  }
  const press = (g, n) => { g.input.jumpBuf = 8; m.hold = Math.max(4, Math.round(n)); m.lastJump = m.f; };
  function walk(g) {
    const { P, L, T, input, solid } = g, cx = P.x + P.w / 2, feet = P.y + P.h; let dir = 1;
    const toy = ((L.tw && L.tw.t4) || []).find((t) => cx > t.x - 40 && cx < t.x + (t.o.w || 0) * T + 20), ride = P.rideM;
    if (!P.onGround) {   /* in the air he steers for the place he meant, a little late */
      if (toy && toy.k === 'city' && toy.fly > 0) { if (!m.up) m.up = m.f + lag(); if (m.f > m.up && m.upTo !== toy.to) { m.upTo = toy.to; const n = toy.C[toy.to]; m.land = n ? { pad: n.m } : { x: toy.x + (toy.o.w - 6) * T }; m.airErr = N(WHO.aim * skill(cx)); } }   /* (something threw him up: on to the next one) */
      const l = m.land; if (l) { const t = l.pad ? l.pad.x + l.pad.w / 2 : l.x + 14, d = t + (m.airErr || 0) - cx - P.vx * 6; if (m.f % 6 === 0 || m.airDir == null) m.airDir = d > 5 ? 1 : d < -5 ? -1 : 0; dir = m.airDir; }
      return dir;
    }
    m.airDir = null; m.up = 0; m.upTo = null;
    /* on something that moves */
    if (ride && !ride.foam) {
      if (m.ride !== ride) { m.ride = ride; m.rideAt = m.f; const n = m.rides[toy ? toy.k : 'pad'] = (m.rides[toy ? toy.k : 'pad'] || 0) + 1; m.careless = R() < (n > 1 || fails(cx) ? WHO.walkOffLater : WHO.walkOff); m.lean = 0; m.leanT = 0; }
      if (toy && toy.k === 'spoon' && toy.st !== 'there') {
        if (m.careless) return 1;
        const mid = ride.x + ride.w / 2; if (toy.v === 0 && toy.st === 'fly' || m.f > m.leanT) { m.leanT = m.f + 50 + R() * 50; const rock = (toy.o.rocks || []).find((q) => toy.px + toy.w0 > toy.x + q[0] * T - 60 && toy.px < toy.x + q[1] * T); m.lean = rock ? ((rock[2] < 0.6) === knows('spoon') ? -1 : 1) : R() < 0.35 ? (R() < 0.5 ? -1 : 1) : 0; if (rock && toy.v === 0) learn('spoon'); }
        const t = mid + m.lean * 19; if (m.f >= (m.tapT || 0)) { const d = t - cx; m.tapT = m.f + lag(); m.tapN = Math.abs(d) > 8 ? m.f + Math.max(2, Math.abs(d) / 4 + N(2)) : 0; m.stepTo = Math.sign(d); } return m.f < m.tapN ? m.stepTo : 0;   /* (he taps) */
      }
      if (toy && toy.k === 'tube' && ride.tube != null) { if (toy.foam.some((F) => F.i === ride.tube && F.t >= 0)) return m.f - m.rideAt > lag() ? 1 : 0; if (m.f - (m.lastJump || 0) > 50) press(g, 10); return 0; }
    } else if (!ride) m.ride = null;
    /* a tube of toothpaste (a yellow arrow points down at it) */
    if (toy && toy.k === 'tube' && !ride) { const q = toy.tubes.find((z) => z.m.x + z.m.w > cx && z.m.x - cx < 90), live = toy.foam.some((F) => F.t >= 0 && F.t < 60); if (q && !live && (knows('tube') || fails(cx) > 1)) { const d = q.m.x - (P.x + P.w); if (d < 14 + N(WHO.aim) && m.f - (m.lastJump || 0) > lag()) { m.land = { pad: q.m, x: q.m.x }; m.airErr = N(WHO.aim * skill(cx)); press(g, 12 + N(3)); } return d > 0 ? 1 : 0; } }
    /* a monster in the way */
    const foe = g.foes.find((f) => f.alive && !f.hidden && f.x > P.x && f.x - P.x < 95 && Math.abs(f.y - P.y) < 30);
    if (foe) { if (m.foe !== foe) { m.foe = foe; m.foeAt = m.f + lag(); m.foeMiss = R() < WHO.overlook * skill(cx); m.foeD = 40 + N(WHO.aim * 1.3); } if (!m.foeMiss && m.f > m.foeAt && foe.x - P.x < m.foeD && m.f - (m.lastJump || 0) > 14) { m.land = null; press(g, 14 + N(WHO.hold)); } }
    /* a step or a wall */
    const fc = Math.floor((P.x + P.w + 7) / T), fr = Math.floor((feet - 3) / T); if (solid(fc, fr) && g.slopeSurfaceY(fc, fr, P.x + P.w + 7) == null && m.f - (m.lastJump || 0) > lag()) { m.land = null; press(g, 24 + N(WHO.hold)); }
    /* the edge */
    const front = P.x + P.w; let e = -1; for (let d = 0; d < 90; d += 4) { const u = under(g, front + d, feet); if (!u || u.pad && u.y < feet - (fails(cx) ? 3 : 10)) { e = d; break; } }   /* (something higher is not the way on: it is a place to jump to. A low step he only sees as one when he has walked under it once) */
    if (e >= 0) {
      let l = null; for (let d = e; d < e + 190; d += 4) { const u = under(g, front + d, feet); if (u && u.pad !== ride) { l = { x: front + d, d: d - e, pad: u.pad, y: u.y }; break; } }
      const key = Math.round((front + e) / 48); if (m.gap !== key) { m.gap = key; m.gapErr = N(WHO.aim * skill(cx)); m.off = Math.max(-2, 7 + N(WHO.aim * 0.8 * skill(cx))); m.look = R() < 0.75 || fails(cx) > 0; m.go = 0; }
      const can = l && l.d + (feet - l.y) * 0.5 < Math.max(58, 82 - 6 * fails(cx)) + m.gapErr;   /* (how far he thinks he can jump: less after every fall) */
      if (can) { if (!m.go) m.go = m.f + (l.pad && !l.pad.foam ? lag() : 0); if (m.f >= m.go && e <= m.off + Math.abs(P.vx) * 2) { m.land = l; m.airErr = N(WHO.aim * skill(cx)); press(g, 13 + l.d / 9 + N(WHO.hold)); return 1; } if (m.f < m.go && e < 18 + Math.abs(P.vx) * 6) return e < 5 ? -1 : 0; }   /* (he stands still while he makes up his mind) */
      else { m.go = 0; const wait = ((L.tw && L.tw.movers) || []).some((p) => p.kind === 'pad' && !p.foam && p.x > front - 20 && p.x < front + 260) || toy && toy.k === 'tube'; if (wait && m.look) { if (toy && toy.k === 'tube' && !ride && m.f % 200 === 0) learn('tube'); if (toy && toy.k === 'tube' && !ride && knows('tube') && !toy.foam.some((F) => F.t >= 0)) return -1; return e < 18 + Math.abs(P.vx) * 6 ? (e < 5 ? -1 : 0) : 1; } if (e <= m.off) { m.land = l; press(g, 26 + N(WHO.hold)); } }
    } else m.gap = null;
    if (R() < 1 / WHO.idleJump) { m.land = null; press(g, 8 + R() * 14); }
    return dir;
  }
  /* a fight: he goes to the thing that lies there and kicks, often at the wrong moment, until he has understood when */
  function fight(g) {
    const { P, L, input, T } = g, A = L.arena, X = A.xf, b = A.boss, cx = P.x + P.w / 2, mid = b.x + b.w / 2; if (!X) return null;
    if (m.f < (m.think || 0)) return m.fdir || 0; m.think = m.f + 6;
    const see = (key, f) => { m.saw = m.saw || {}; const q = m.saw[key] || (m.saw[key] = { at: m.f + lag(), ok: R() < WHO.dodge + (1 - WHO.dodge) * (1 - Math.pow(WHO.better, m.fights || 0)) }); return m.f > q.at && q.ok && f; };
    const bad = [].concat((X.food || []).filter((q) => q.st === 'fly').map((q) => [q.x1, 'f' + q.x1]), (X.marks || []).map((x) => [x, 'k' + x]), (X.mints || []).map((q) => [q.x1, 'm' + q.x1]), (X.rain || []).map((q) => [q.x, 'r' + q.x])), hit = bad.find(([x, key]) => Math.abs(x - cx) < 24 && see(key, true));
    if (hit) return (m.fdir = cx < hit[0] ? -1 : 1);
    if (X.sw && X.st === 'sweep') { const d = (cx - X.sw.x) * X.sw.d; if (d > 0 && d < 46 + N(14) && P.onGround && see('s' + X.sweeps, true)) press(g, 16 + N(4)); return (m.fdir = 0); }
    if (X.foam && see('foam' + Math.round(X.foam.s) + Math.round(m.f / 200), true)) return (m.fdir = (X.foam.s > 0 ? cx > mid - 40 : cx < mid + 40) ? -X.foam.s : 0);
    let t = null, now = false; if (X.food) { const l = X.food.filter((q) => q.st === 'lie').sort((p, q) => Math.abs(p.x - cx) - Math.abs(q.x - cx))[0]; if (l) t = l.x; if (X.st === 'no' && m.no !== X.yells) { m.no = X.yells; m.noAt = m.f + lag() + 6; if (X.yells > 1) learn('when'); } now = X.st === 'no' && m.f > (m.noAt || 0); }
    else if (X.plug) { t = X.plug.x; now = X.st === 'charge'; knows('when'); if (now) learn('when'); }
    if (t == null) return (m.fdir = R() < 0.3 ? (R() < 0.5 ? -1 : 1) : 0);
    const s = Math.sign(mid - t) || 1, want = X.plug ? -s : s, at = t - want * 17; if (Math.abs(at - cx) > 9) return (m.fdir = Math.sign(at - cx));
    if (P.face !== want) return (m.fdir = want); if (knows('when') ? now : R() < 0.12) { if (m.f - (m.lastKick || 0) > 20) { input.fireBuf = 10; m.lastKick = m.f; } } return (m.fdir = 0);
  }
  bot.start = (q) => {
    a = q; const g0 = G(); g0.progress.pets.ids = ['cat1', 'dog1']; g0.progress.pets.equippedCat = null; g0.progress.pets.equippedDog = null; g0.progress.pets.soloCat = g0.progress.pets.soloDog = true;
    seed(q.seed); y = q.seed * 7919 + 13; k.storyStop(); k.tough(q.tough); if (!k.playLevel(q.id)) return false; k.freeze(true); const g = G(); g.setFrame(0); seed(q.seed);
    m = bot.m = { f: 0, hold: 0, fail: {}, know: {}, rides: {}, deaths0: g.deaths, hearts: 0, lost: [], fights: 0, far: 0, offers: 0 }; return true;
  };
  bot.run = (n) => {
    k.freeze(false); let g = G();
    for (let i = 0; i < n; i++) {
      g = G(); const { P, L, input } = g; if (!L || L.cleared || m.f >= a.max) break; m.f++;
      const ask = document.getElementById('glitchyAsk'); if (ask && !ask.hidden) { m.offers++; for (const t of ['keydown', 'keyup']) window.dispatchEvent(new KeyboardEvent(t, { code: 'KeyN', key: 'n' })); }
      const hp = P.hp, x = P.x, y0 = P.y, dead = !!P.dead, d0 = g.deaths, fighting = L.arena && L.arena.state === 'fight';
      let dir = dead ? 0 : fighting ? fight(g) : walk(g); if (dir == null) { k.arenaBot(1); continue; }
      if (k.storyInfo && m.f % 30 === 0 && k.storyInfo().hold) input.jumpBuf = 8;
      input.left = dir < 0; input.right = dir > 0; input.jump = m.hold > 0; if (m.hold > 0) m.hold--; input.down = false; input.runHeld = false;
      g.update(1 / 60); const h = G();
      const fell = !dead && (h.P.y - y0 > 40 || Math.abs(h.P.x - x) > 60 && !h.P.dead && h.P.x < x) && !fighting, hurt = h.P.hp < hp && !h.P.dead, died = !dead && h.P.dead;
      if (hurt) m.hearts += hp - h.P.hp; if ((fell || hurt || died) && m.f - (m.lostF || -99) > 45) { m.lostF = m.f; const t = ((L.tw && L.tw.t4) || []).find((q) => x > q.x - 20 && x < q.x + (q.o.w || 0) * g.T + 20); m.lost.push([Math.round(x / g.T), fighting ? 'fight' : t ? t.k : 'run', died ? 'dead' : fell ? 'fell' : 'hurt', m.f]); if (fell || died) { m.fail[spot(x)] = fails(x) + 1; m.fail[spot(x) + 1] = fails(x + 160) + 1; if (died && fighting) m.fights++; const w = t && t.k; if (w && m.know[w]) learn(w); } }
      if (h.P.x > m.far) m.far = h.P.x;
    }
    k.freeze(true); g = G(); return { f: m.f, done: !!(g.L && g.L.cleared) || m.f >= a.max };
  };
  bot.end = () => { const g = G(); return { cleared: !!(g.L && g.L.cleared), frames: m.f, deaths: g.deaths - m.deaths0, hearts: m.hearts, lost: m.lost, offers: m.offers, far: Math.round(m.far / g.T), cols: g.L ? g.L.w : 0 }; };
}

const PORT = Number(val('--port', 4400)), levels = val('--levels', 'ny-1').split(','), tough = val('--tough', 'medium'), tries = Number(val('--tries', 20)), max = Number(val('--minutes', 5)) * 3600;
const require = createRequire(join(ROOT, 'app', 'package.json')), { chromium } = require('@playwright/test');
const server = spawn(process.execPath, [join(ROOT, 'tools', 'preview-server.mjs'), '--root', ROOT, '--port', String(PORT)], { stdio: 'ignore' }); const out = {}; let browser;
try {
  await new Promise((r) => setTimeout(r, 1200)); browser = await chromium.launch(); const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${PORT}/index.html?devtools=1`); await p.waitForFunction(() => window.__k11 && window.KinanLevels && window.KinanLevels.ready, null, { timeout: 30000 }); await p.addScriptTag({ content: `(${page.toString()})(${JSON.stringify(WHO)});` });
  for (const id of levels) {
    const runs = out[id] = [];
    for (let s = 1; s <= tries; s++) { if (!(await p.evaluate((q) => window.__beg.start(q), { id, tough, seed: s, max }))) throw new Error('no level ' + id); let r; do { r = await p.evaluate(() => window.__beg.run(600)); await new Promise((q) => setTimeout(q, r.done ? 0 : 25)); } while (!r.done); runs.push(await p.evaluate(() => window.__beg.end())); }
    const ok = runs.filter((r) => r.cleared), avg = (f) => (runs.reduce((q, r) => q + f(r), 0) / runs.length).toFixed(1), why = {}; for (const r of runs) for (const l of r.lost) { const key = `${l[1]}@${Math.floor(l[0] / 20) * 20}:${l[2]}`; why[key] = (why[key] || 0) + 1; }
    console.log(`${id} ${tough}: finished ${ok.length} of ${runs.length} in ${max / 3600} min | lost all hearts ${avg((r) => r.deaths)} times | hearts lost ${avg((r) => r.hearts)} | first try without starting over ${runs.filter((r) => r.cleared && !r.deaths).length} | worst places: ${Object.entries(why).sort((q, w) => w[1] - q[1]).slice(0, 9).map(([q, n]) => q + ' x' + n).join(', ')}${errs.length ? ' | PAGE ERRORS ' + errs[0] : ''}`);
  }
} finally { if (browser) await browser.close(); server.kill(); }
if (val('--out')) writeFileSync(resolve(val('--out')), JSON.stringify({ WHO, tough, max, out }));
