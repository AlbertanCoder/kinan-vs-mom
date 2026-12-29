#!/usr/bin/env node
/*
 * SEASON 2 SWEEP (2026-11-11, play-tester A). A robot with real inputs (the game's own input flags: left, right, jump,
 * kick, down) plays every Season 2 level (Worlds 12-15: 44 levels, the forts, secrets and castles too) from its start,
 * and writes what happened, level by level, so "the robot clears all 44" is a file and not a sentence.
 *
 *   node tools/s2-sweep.mjs                    play all 44 levels, write app/audit/season2-ready/sweep.json
 *   node tools/s2-sweep.mjs --levels 12-1,13-4 only these levels, to app/audit/season2-ready/sweep-partial.json
 *                                              (a quick look; never the saved proof)
 *   node tools/s2-sweep.mjs --shots <dir>      also save a screenshot at every stuck spot (default: none)
 *   node tools/s2-sweep.mjs --resume           the whole sweep, carried on from app/audit/season2-ready/sweep-progress.json
 *                                              (written after every level) when the code is the same; a run stopped by the
 *                                              laptop-heat rule picks up at the next level. Same levels, seeds and pass rule
 *   node tools/s2-sweep.mjs --verify           no browser: check sweep.json is bound to the current code (sha256 of
 *                                              index.html, sw.js, every file under levels/ and map/, and this file):
 *                                              STALE = exit 2. Then exit 0 only if every one of the 44 levels was
 *                                              cleared WITHOUT god mode, with 0 page errors and 0 s2audit problems.
 *
 * Per level it records: cleared (and whether only god mode got there), frames, deaths (back to a checkpoint), hearts
 * lost, hazard falls, stuck spots (no progress for STUCK_FRAMES, with x,y and the tile), page errors and console
 * errors, candles collected vs total, __k11.s2audit() (unreachable candles / gifts / golden candle, foes in walls,
 * ladders to nowhere, an unreachable goal) taken at the spawn, Glitchy's help offers (5 falls in one spot), and the
 * pets' frames inside a wall / floating / in a hazard (the measures of tools/pet-probe.mjs).
 *
 * How it works: it starts tools/preview-server.mjs on port 4183, opens index.html?devtools=1 in headless (Season 2 is part
 * of the main game since 2026-11-12: no ?season2=1)
 * Chromium (one browser, one page), and for each level calls __k11.playLevel(id), then steps the game itself
 * (update(), 60 per game second) in batches while the page's own clock is paused, choosing the keys every frame from
 * what a player can see: the ground, walls, hazard trenches, ropes, bars, rings, ladders, water, foes and the bosses.
 * Between batches real time passes, so the talk lines (they run on real timers) move on: a castle's exit opens only
 * after its rescue lines are said. Math.random is seeded per level, so a run is repeatable on the same code.
 * A level the robot cannot clear is tried once more with god mode (nothing can hurt Kinan; hazard falls still count),
 * and that is recorded as clearedGod: it is a finding, never a pass.
 */
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.KV_SWEEP_PORT) || 4183;   /* a port of its own lets groups of levels run side by side */
const OUT_DIR = join(ROOT, 'app', 'audit', 'season2-ready');
const DEFAULT_OUT = join(OUT_DIR, 'sweep.json');
const args = process.argv.slice(2);
const SEED_ = +(args[args.indexOf('--seed') + 1] || 0) * (args.includes('--seed') ? 1 : 0);   /* --seed N: the same levels with other luck (one clear can be luck; several starts tell) */
const argVal = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };

const MAX_FRAMES = 30000;     /* 8 minutes of game time per try */
const STUCK_FRAMES = 420;     /* 7 s of game time with no progress = a stuck spot */
const GIVE_UP_FRAMES = 2700;  /* 45 s with no progress: the robot gives the level up */
const BATCH = 600;            /* game frames per page call (10 s of game time) */

/* the Season 2 levels: levels/w12..w15, those that are there (World 12 is away since 2026-12-26) (l01..l08, fort, secret, castle) */
function levelIds() {
  const ids = [];
  for (const w of [12, 13, 14, 15]) {
    const dir = join(ROOT, 'levels', 'w' + w); if (!existsSync(dir)) continue;
    for (const f of readdirSync(dir).sort()) {
      const m = /^l0?(\d+)\.js$/.exec(f);
      if (m) ids.push(w + '-' + Number(m[1]));
      else if (/^(fort|secret|castle)\.js$/.test(f)) ids.push(w + '-' + f.replace('.js', ''));
    }
  }
  const order = (id) => { const [w, s] = id.split('-'); return Number(w) * 100 + (/^\d+$/.test(s) ? Number(s) : s === 'fort' ? 4.5 : s === 'secret' ? 50 : 60); };
  return ids.sort((a, b) => order(a) - order(b));
}

/* ---------------------------------------------------------------- hashes */
function sha(file) { return createHash('sha256').update(readFileSync(file)).digest('hex'); }
function filesUnder(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...filesUnder(p)); else out.push(p);
  }
  return out;
}
function hashes() {
  const h = { 'index.html': sha(join(ROOT, 'index.html')), 'sw.js': sha(join(ROOT, 'sw.js')), 'tools/s2-sweep.mjs': sha(fileURLToPath(import.meta.url)), 'tools/late-bots.js': sha(join(ROOT, 'tools', 'late-bots.js')) };
  for (const d of ['levels', 'map']) for (const f of filesUnder(join(ROOT, d)).sort()) h[relative(ROOT, f).split('\\').join('/')] = sha(f);
  return h;
}

/* ---------------------------------------------------------------- the pass rule */
function auditCount(a) { return a ? (a.unreach || []).length + (a.issues || []).length : 1; }
function judge(saved, ids) {
  const fails = [];
  for (const id of ids) {
    const r = saved.levels[id];
    if (!r) { fails.push(`${id}: not in the results`); continue; }
    if (!r.cleared) fails.push(`${id}: not cleared by the robot${r.clearedGod ? ' (cleared only with god mode)' : ''}${r.stuck && r.stuck.length ? `; stuck at ${r.stuck.map((s) => `x${s.x},y${s.y}`).join(' ')}` : ''}`);
    if ((r.pageErrors || []).length) fails.push(`${id}: ${r.pageErrors.length} page error(s): ${r.pageErrors[0]}`);
    if (auditCount(r.audit)) fails.push(`${id}: s2audit found ${auditCount(r.audit)} problem(s): ${JSON.stringify([...(r.audit && r.audit.unreach || []), ...(r.audit && r.audit.issues || [])].slice(0, 3))}`);
  }
  return fails;
}

/* ---------------------------------------------------------------- verify */
if (args.includes('--verify')) {
  const OUT = DEFAULT_OUT;
  if (!existsSync(OUT)) { console.log(`NO RESULTS: ${relative(ROOT, OUT)} does not exist. Run node tools/s2-sweep.mjs first.`); process.exit(2); }
  const saved = JSON.parse(readFileSync(OUT, 'utf8'));
  if (saved.partial) { console.log('REFUSED: the saved results are a partial run (--levels). Run the whole sweep.'); process.exit(2); }
  const now = hashes(), was = saved.hashes || {};
  const stale = [...new Set([...Object.keys(now), ...Object.keys(was)])].filter((k) => now[k] !== was[k]);
  if (stale.length) { console.log(`STALE: the code changed since the sweep was saved (${stale.length} file(s)): ${stale.slice(0, 8).join(', ')}${stale.length > 8 ? ' ...' : ''}`); process.exit(2); }
  const ids = levelIds();
  if (ids.length !== 44) { console.log(`FAIL: expected 44 Season 2 levels, found ${ids.length}`); process.exit(1); }
  console.log(`results: ${relative(ROOT, OUT)} (${Object.keys(saved.levels).length} levels, saved ${saved.when}), hashes match (${Object.keys(now).length} files)`);
  for (const id of ids) {
    const r = saved.levels[id];
    if (!r) { console.log(`  FAIL ${id} missing`); continue; }
    const ok = r.cleared && !(r.pageErrors || []).length && !auditCount(r.audit);
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${id.padEnd(10)} cleared ${r.cleared ? 'yes' : r.clearedGod ? 'GOD ' : 'NO  '} deaths ${r.deaths} stuck ${(r.stuck || []).length} pageErrors ${(r.pageErrors || []).length} audit ${auditCount(r.audit)} candles ${r.candles}/${r.candlesTotal}`);
  }
  const fails = judge(saved, ids);
  if (fails.length) { console.log(`FAIL (${fails.length}):\n  ` + fails.join('\n  ')); process.exit(1); }
  console.log('PASS: all 44 Season 2 levels cleared by the robot without god mode, 0 page errors, 0 s2audit problems');
  process.exit(0);
}

/* ---------------------------------------------------------------- the page side */
/* installed once in the page. Everything the robot reads comes through the dev hooks (__k11.petWorld(), s2audit(),
   state(), foes()); everything it does is the player's input flags. */
function pageInstall() {
  const w = window, k = w.__k11, G = () => k.petWorld();
  const seed = (s) => { let a = s >>> 0; Math.random = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const bot = w.__s2bot = {};

  /* ---- the pets (the same measures as tools/pet-probe.mjs) ---- */
  const pet = { on: false, stats: {} };
  const petSample = () => {
    if (!pet.on) return;
    const { P, pets, L, T, ROWS, solid, tileAt, slopeSurfaceY, s2InWater } = G();
    if (!P || !L) return;
    const mid = (p) => p.x + (p.w || 12) / 2;
    const box = (p, hgt) => { const cx = mid(p); for (let ty = Math.floor((p.y + 2) / T); ty <= Math.floor((p.y + hgt - 4) / T); ty++) for (let tx = Math.floor((cx - 3) / T); tx <= Math.floor((cx + 3) / T); tx++) if (tx >= 0 && tx < L.w && solid(tx, ty)) return true; return false; };
    const supported = (p, hgt) => {
      const feet = p.y + hgt, r = Math.round(feet / T);
      if (Math.abs(feet - r * T) <= 1.5) for (let tx = Math.floor(p.x / T); tx <= Math.floor((p.x + (p.w || 12) - 1) / T); tx++) if (solid(tx, r) || tileAt(tx, r) === 7) return true;
      const cx = mid(p), c2 = Math.floor(cx / T);
      for (let ty = Math.floor(feet / T) - 1; ty <= Math.floor(feet / T) + 1; ty++) { const s = slopeSurfaceY(c2, ty, cx); if (s != null && Math.abs(feet - s) <= 3) return true; }
      return false;
    };
    const allowed = (p, hgt) => !!(p.s2swim || p.s2climb || p.s2leap || P.s2warp || s2InWater(mid(p), p.y + hgt / 2));
    const inPit = (p, hgt) => { if (p.y + hgt > ROWS * T + 8) return true; for (const Z of L.s2.hazards) if (mid(p) > Z.x0 && mid(p) < Z.x1 && p.y + hgt > Z.y0 + 2) return true; return false; };
    for (const [p, kind, hgt] of pets.cats.map((c) => [c, 'cat', 10]).concat(pets.dogs.map((d) => [d, 'dog', 11]))) {
      const key = kind + ':' + p.id;
      const S = pet.stats[key] || (pet.stats[key] = { id: p.id, kind, frames: 0, inWallFrames: 0, floatingFrames: 0, pitFrames: 0, first: [], prev: null });
      S.frames++;
      const cur = { x: p.x, y: p.y };
      const note = (what) => { if (S.first.length < 4) S.first.push(`${what} pet(${Math.round(p.x)},${Math.round(p.y)}) kinan(${Math.round(P.x)},${Math.round(P.y)})`); };
      if (S.prev) {
        const dx = p.x - S.prev.x, dy = p.y - S.prev.y, ddy = dy - S.prev.dy, big = Math.abs(dx) >= 12 || Math.abs(dy) >= 24;
        cur.dy = dy;
        if (box(p, hgt)) { S.inWallFrames++; note('in-wall'); }
        const pit = inPit(p, hgt); if (pit) { S.pitFrames++; if (!S.prev.pit) note('pit'); } cur.pit = pit;
        const sup = supported(p, hgt); cur.sup = sup;
        if (!big && !pit && !sup && !allowed(p, hgt)) { const arc = ddy >= 0.1 || dy >= 5 || S.prev.sup || (dy < 0 && S.prev.dy >= -0.01); if (!arc) { S.floatingFrames++; note('floating'); } }
      } else cur.dy = 0;
      S.prev = cur;
    }
  };
  k.petProbe(petSample);

  /* ---- the robot's eyes ---- */
  let a0 = {};   /* how this run was started (clumsy: jumps a bit early or late, sees enemies late: closer to a kid) */
  const press = (m, input, n) => { m.slopZ = null; input.jumpBuf = 8; m.hold = Math.max(m.hold, n || 16); m.lastPress = m.f; };
  const hazardAhead = (S, P, dir, T) => {   /* the nearest hazard trench in front of his feet: [zone, px to its edge] */
    let best = null, bd = 1e9;
    for (const Z of S.hazards) {
      const d = dir > 0 ? Z.x0 - (P.x + P.w) : P.x - Z.x1;
      if (d > -P.w && d < bd && d < 5 * T) { bd = d; best = Z; }
    }
    return best ? [best, bd] : null;
  };

  /* ==== the toys of Christmas World 3 (index.html "TOYS OF CHRISTMAS WORLD 3"): what a player does with each of them.
     Returns null (nothing to do here) or { tx, jump: frames to hold, fire, still, noHaz: he takes care of the pit himself } ==== */
  const toyW3 = {
    mallow(o, g, m, me) {
      const { P, L, T } = g, { cx, feet } = me, W = 36;
      if (o.on) return null;
      if (o.slot != null) {   /* the river of hot chocolate: push it in, wait till it floats in the middle, hop on, hop off */
        const Z = L.s2.hazards.find((z) => o.slot + 18 > z.x0 && o.slot + 18 < z.x1); if (!Z || cx > Z.x1 || cx < o.hx - 5 * T) return null;
        const mid = o.x + W / 2;
        if (!o.sea) { if (!P.onGround && feet < o.y - 6 && cx > o.x - 12 && cx < o.x + W + 12) return { tx: o.x - 40, noHaz: true };
          if (P.x + P.w > o.x + 6 && P.y + P.h > o.y - 20 && cx > o.x) return cx < o.x + W + 8 && P.onGround ? { tx: o.x - 20, jump: 16, noHaz: true } : { tx: o.x - 20, jump: P.onGround && P.x < o.x + W + 14 ? 18 : 0, noHaz: true }; return { tx: o.x + W, noHaz: true }; }
        if (P.rideM === o.m) return { tx: Z.x1 + 20, jump: cx > mid + (a0.clumsy ? Math.random() * 14 - 2 : 8) ? 22 : 0, noHaz: true };
        if (cx > mid + 14 && !P.onGround && P.vy < 0) return { tx: Z.x1 + 20, noHaz: true };
        const edge = Z.x0 - (P.x + P.w);
        if (!P.onGround) return { tx: mid - P.vx * 7, noHaz: true };
        if (o.x - Z.x0 > 46 || o.sea.t < 60) return edge < 20 ? { still: true, noHaz: true } : { tx: Z.x0 - 24, noHaz: true };
        return { tx: mid, jump: edge < 6 + (a0.clumsy ? Math.random() * 8 : 0) ? 20 : 0, noHaz: true };
      }
      if (P.onGround && feet > o.y - (o.two ? 38 : 18) && feet <= o.y + 2 && o.x - (P.x + P.w) < 5 && o.x > P.x && (!o.free || o.x >= o.xb - 2)) return { jump: 18 };   /* it goes no farther: over it */
      return null;
    },
    fall(o, g, m, me) {   /* a waterfall down a wall: freeze it, then up its ledges */
      const { P, L, T } = g, { cx, feet } = me; if (cx > o.x + 46 || cx < o.x - 12 * T || feet < o.top + 20) return null;
      const pd = L.s2.w3.find((q) => q.k === 'pedal' && o.x >= q.a && o.x < q.b);
      if (!o.s) { if (P.onGround && Math.abs(cx - pd.x) < 15 && pd.on) m.w3off = m.f; return { tx: m.f - (m.w3off || -99) < 24 ? pd.x - 40 : pd.x }; }
      const up1 = o.pads.filter((q) => !q.off && q.y < feet - 8).sort((a, b) => b.y - a.y)[0], mid = up1 ? up1.x + up1.w / 2 : o.x + 90;
      if (!P.onGround) return { tx: m.w3mid || mid, noHaz: true };
      m.w3mid = mid;
      return { tx: mid, noHaz: true, jump: (up1 ? Math.abs(mid - cx) < 20 + (a0.clumsy ? Math.random() * 12 : 0) : true) ? 20 : 0 };
    },
    snore(o, g, m, me) {   /* the big one lies in the way: jump at the bells till he gets up */
      const { P, L, T } = g, { cx } = me; if (o.size < 2 || o.gone > 1 || cx > o.x) return o.gone > 1 && o.gone < 60 && cx < o.x && o.x - cx < 60 ? { still: true } : null;
      const l = L.s2.w3.filter((q) => q.k === 'bell' && q.x < o.x && o.x - q.x < 14 * T); if (cx < l[0].x - 3 * T) return null;
      const b = l[Math.floor(m.f / 70) % l.length]; return { tx: b.x, jump: Math.abs(b.x - cx) < 8 ? 20 : 0, still: Math.abs(b.x - cx) < 4 };
    },
    sock(o, g, m, me) {   /* the sock for the bell in the doorway */
      const { P } = g, { cx } = me; if (o.done || o.fly || cx > o.to || (a0.clumsy && a0.seed % 3 === 0)) return null;
      if (cx < o.x - 5 * 16) return null;
      return { tx: o.x, still: Math.abs(o.x - cx) < 4, jump: Math.abs(o.x - cx) < 7 ? 20 : 0 };
    },
    bell(o, g, m, me) {
      const { P, L, T } = g, { cx, feet } = me, H = L.s2.w3.find((q) => q.k === 'hush' && o.x >= q.x && o.x < q.x1); if (!H || H.mode === 'loud' || o.off || o.x < cx - 4) return null;
      const d = o.x - (P.x + P.w);
      if (d > 34) return null;
      if (o.len > 6) return d < 14 + (a0.clumsy ? Math.random() * 16 - 8 : 0) && P.onGround ? { jump: a0.clumsy ? 6 + Math.floor(Math.random() * 12) : 9 } : null;   /* low: a small hop */
      if (o.len < 1 && H.n > 0.5 && d < 20 && !(a0.clumsy && a0.seed % 2)) return { still: true };   /* in a doorway: wait till it is quiet */
      return null;
    },
    mirror(o, g, m, me) {   /* a mirror on a sled: push it under the balloon duck when a wall is in the way, else hop over it */
      const { P, T } = g, { cx, feet } = me, D = (o.spots || []).find((q) => q.k === 'cube' && q.must); if (cx < o.xa - 5 * T) return null;
      const gap = o.x - 9 - (P.x + P.w), over = { jump: 18, noHaz: true };
      if (!D) return cx < o.x && gap < 14 && gap > -4 && P.onGround ? over : null;
      const snow = o.spots.find((q) => q.what === 'snow' && q.open && !q.fall[0].on); if (snow && Math.abs(cx - snow.x) < 60 && !(a0.clumsy && a0.seed % 2)) return { tx: snow.x - 70, noHaz: true };
      if (cx > D.x + D.dx + 28 || (feet < D.fy - 60 && cx > D.x + D.dx && P.rideM !== D.m)) return null;
      if (D.open) {
        if (P.rideM === D.m) return D.bx > D.x + D.dx - 3 ? { tx: D.x + D.dx + 80, jump: 22, noHaz: true } : { tx: D.bx, still: Math.abs(D.bx - cx) < 8, noHaz: true };
        if (!P.onGround) return { tx: D.bx, noHaz: true };
        if (D.by < D.fy - 8) return { tx: D.x - 50, noHaz: true, jump: cx > o.x && cx - o.x < 30 && D.x < o.x ? 18 : 0 };
        return { tx: D.bx, noHaz: true, jump: Math.abs(D.bx - cx) < 46 ? 18 : 0 };
      }
      if (cx > o.x) return { tx: o.x - 40, jump: cx - o.x < 34 && P.onGround ? 18 : 0, noHaz: true };
      if (o.at === D) return { still: true, noHaz: true };
      return { tx: o.x + 60, noHaz: true };
    },
    kite(o, g, m, me) {   /* over the gorge on the scarf: jump at the edge, hold on till he is over firm ground */
      const { P, L, T } = g, { cx } = me, Z = L.s2.hazards.find((z) => z.x0 > o.x && z.x1 < o.x1 && z.x1 - z.x0 > 9 * T); if (!Z || cx < o.x || cx > Z.x1 + 4) return null;
      if (P.onGround) { const v = o.v[0], ph = o.t % (v.on + v.off); if (Z.x0 - (P.x + P.w) < 10 && !a0.clumsy && ph > v.on - 90) return { still: true, noHaz: true }; return { tx: Z.x1 + 30, noHaz: true, jump: Z.x0 - (P.x + P.w) < 8 ? 24 : 0, hold: true }; }
      return { tx: Z.x1 + 30, noHaz: true, hold: true };
    },
    glass(o, g, m, me) { const { P } = g, d = o.x - P.x - P.w; return !o.open && P.onGround && d > -4 && d < 14 ? { jump: 20 } : null; },   /* over the prize case */
    horses(o, g, m, me) {   /* ring the bell, wait at the edge, hop on a horse, hop off on the other side */
      const { P, L, T } = g, { cx } = me, Z = L.s2.hazards.find((z) => o.x > z.x0 && o.x < z.x1), B = L.s2.w3.find((q) => q.k === 'strong' && q.act === 'ride'); if (!Z || cx > Z.x1 || cx < B.x - 6 * T) return null;
      const i = o.m.indexOf(P.rideM); if (i >= 0) { const c = o.m[i].x + 16; if (c > o.x + o.half - 26) return { tx: Z.x1 + 40, jump: 20, noHaz: true }; return { tx: c, still: Math.abs(c - cx) < 5, noHaz: true }; }
      if (!P.onGround) { if (cx > Z.x0 - 6) { const h = o.m.map((q) => q.x + 16).filter((q) => q < o.x + 20).sort((a, b) => Math.abs(a - cx) - Math.abs(b - cx))[0]; return cx > o.x + o.half - 40 ? { tx: Z.x1 + 40, noHaz: true } : { tx: h + 8, noHaz: true }; } return { tx: o.run ? Z.x0 : B.x, noHaz: true }; }
      if (o.run < 300) return { tx: B.x, jump: Math.abs(B.x - cx) < 9 ? 22 : 0, still: Math.abs(B.x - cx) < 5, noHaz: true };
      if (Z.x0 - (P.x + P.w) > 6) return { tx: Z.x0 - 6, noHaz: true };
      const h = o.m.find((q) => q.dx > 0 && q.x + 16 > Z.x0 + 14 && q.x + 16 < Z.x0 + 44); return h ? { tx: h.x + 30, jump: a0.clumsy ? 8 + Math.floor(Math.random() * 10) : 13, noHaz: true } : { still: true, noHaz: true };
    },
  };
  const toysW3 = (g, m, me) => { for (const o of g.L.s2.w3 || []) if (toyW3[o.k] && Math.abs(o.x - me.cx) < 26 * g.T) { const r = toyW3[o.k](o, g, m, me); if (r) return r; } return null; };
  /* ==== end of the toys of Christmas World 3 ==== */

  /* the puzzle rooms (2026-12-23): the robot sees what a player sees (__k11.puz().see: the cards, the numbers, the board; never the
     answer) and works the next move out by itself, with its own copy of each room's rules */
  const pzMemo = {};
  function pzWay(start, key, moves, step, done) {   /* the shortest way: the first move of it */
    const seen = new Set([key(start)]); let ring = [[start, null]];
    if (done(start)) return null;
    while (ring.length) {
      const next = [];
      for (const [s, first] of ring) for (const mv of moves) {
        const q = step(s, mv); if (q == null) continue; /* (0 is a place: the top left corner) */ const h = key(q); if (seen.has(h)) continue; seen.add(h);
        const f = first == null ? mv : first; if (done(q)) return f; next.push([q, f]);
      }
      ring = next;
    }
    return null;
  }
  const orders = (l) => (l.length < 2 ? [l] : l.flatMap((q, i) => orders(l.filter((_, j) => j !== i)).map((r) => [q, ...r])));
  const pzSolve = {
    song: (v) => (v.playing ? null : v.heard[v.at]),
    rush: (v) => { const i = v.tables.indexOf(v.plate); return i < 0 ? null : i; },
    scale(v) {
      for (let b = 1; b < 1 << v.w.length; b++) if (v.w.reduce((s, w, i) => s + (b >> i & 1 ? w : 0), 0) === v.want) { const off = v.w.findIndex((_, i) => v.on[i] && !(b >> i & 1)); return off >= 0 ? off : v.w.findIndex((_, i) => !v.on[i] && (b >> i & 1)); }
      return null;
    },
    socks(v) {
      const ok = (c, p) => { const a = p.indexOf(c.a), b = p.indexOf(c.b); return { near: Math.abs(a - b) === 1, apart: Math.abs(a - b) > 1, left: a < b, end: a === 0 || a === p.length - 1 }[c.t]; };
      const goal = orders(v.row).find((p) => v.cards.every((c) => ok(c, p))), i = goal.findIndex((q, k2) => q !== v.row[k2]);
      if (v.pick >= 0) return i >= 0 && v.pick === i ? v.row.indexOf(goal[i]) : v.pick;
      return i < 0 ? 'try' : i;
    },
    puck(v) {
      const D = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };
      return pzWay(v.at, String, Object.keys(D), (at, d) => {
        let x = at % v.W, y = Math.floor(at / v.W); const [a, b] = D[d];
        while (x + a >= 0 && x + a < v.W && y + b >= 0 && y + b < v.H && !v.rocks.includes((y + b) * v.W + x + a)) { x += a; y += b; if (y * v.W + x === v.net) break; }
        const to = y * v.W + x; return to === at ? null : to;
      }, (at) => at === v.net);
    },
    train: (v) => pzWay(v.row, String, v.row.map((_, i) => i).slice(0, -1), (r, i) => r.slice(0, i).concat(r.slice(i).reverse()), (r) => String(r) === String(v.want)),
    bake(v) {
      const all = []; for (let a = 0; a < v.n; a++) for (let b = 0; b < v.n; b++) for (let c = 0; c < v.n; c++) if (a !== b && a !== c && b !== c) all.push([a, b, c]);
      const say = (want, row) => row.map((q, i) => (want[i] === q ? 2 : want.includes(q) ? 1 : 0)).join('');
      const left = all.filter((w) => v.log.every((q) => say(w, q.row) === q.hit.join('')) && v.cards.every((c) => !c || (c.t === 'first' ? w[0] === c.x : !w.includes(c.x))));
      const go = left.find((w) => v.bowl.every((q, i) => q === w[i])); return go ? go[v.bowl.length] : 'reset';
    },
    lights(v) {
      const n = v.on.length; let best = null;
      for (let b = 0; b < 1 << n; b++) { const on = v.on.map((q, i) => (q ? 1 : 0) ^ (b >> i & 1) ^ (i ? b >> (i - 1) & 1 : 0) ^ (i < n - 1 ? b >> (i + 1) & 1 : 0)); if (on.every(Boolean)) { const l = [...Array(n).keys()].filter((i) => b >> i & 1); if (!best || l.length < best.length) best = l; } }
      return best && best.length ? best[0] : null;
    },
    beam(v) {
      const hit = (b) => { let x = -1, y = v.src, a = 1, e = 0; for (let n = 0; n < 99; n++) { x += a; y += e; if (x === 6) return y === v.to; if (x < 0 || y < 0 || y > 3) return false; const q = v.rods[x].find((r) => r[0] === y); if (q) { const slash = q[1] ^ (b >> x & 1); [a, e] = slash ? [-e, -a] : [e, a]; } } return false; };
      let best = null; for (let b = 1; b < 64; b++) if (hit(b)) { const l = [0, 1, 2, 3, 4, 5].filter((i) => b >> i & 1); if (!best || l.length < best.length) best = l; }
      return best ? best[0] : null;
    },
    elves(v) {
      for (let h = 0; h < v.n; h++) { const plain = v.say.map((q) => (q.t === 'here' ? q.x === h : q.t === 'not' ? q.x !== h : null)), truth = v.say.map((q, i) => (q.t === 'fib' ? !plain[q.x] : plain[i])); if (truth.filter(Boolean).length === 1) return h; }
      return null;
    },
    clocks(v) {
      const w = (x) => ((x % 12) + 12) % 12, d = [w(v.row[1] - v.row[0]), w(v.row[2] - v.row[1]), w(v.row[3] - v.row[2])], g = w(d[1] - d[0]);
      const step = d[0] === d[2] ? d[1] : g === w(d[2] - d[1]) ? d[2] + g : null; if (step == null) return null;
      const diff = w(v.row[3] + step - v.set); return diff === 0 ? 'try' : diff <= 6 ? 'more' : 'less';
    },
    crane: (v) => pzWay({ p: v.p, up: v.up }, (s) => JSON.stringify(s), [0, 1, 2], (s, i) => {
      const p = s.p.map((q) => q.slice()), q = p[i]; if (!s.up) { if (!q.length) return null; const up = q.pop(); return { p, up }; }
      if (q.length && q[q.length - 1] < s.up) return null; q.push(s.up); return { p, up: 0 };
    }, (s) => s.p[2].length === 3),
    jugs: (v) => pzWay({ a: v.a, b: v.b }, (s) => s.a + ',' + s.b, ['fa', 'fb', 'da', 'db', 'ab', 'ba'], (s, k) => {
      const [A, B] = v.row, t = k === 'ab' ? Math.min(s.a, B - s.b) : k === 'ba' ? -Math.min(s.b, A - s.a) : 0;
      const n = k === 'fa' ? { a: A, b: s.b } : k === 'fb' ? { a: s.a, b: B } : k === 'da' ? { a: 0, b: s.b } : k === 'db' ? { a: s.a, b: 0 } : { a: s.a - t, b: s.b + t }; return n.a === s.a && n.b === s.b ? null : n;
    }, (s) => s.a === v.row[2] || s.b === v.row[2]),
    ferry: (v) => pzWay({ at: v.at, side: v.side }, (s) => JSON.stringify(s), [...Array(v.n).keys(), 'alone'], (s, k) => {
      if (k !== 'alone' && s.side[k] !== s.at) return null; const side = s.side.slice(); if (k !== 'alone') side[k] = 1 - s.at;
      return v.bad.some(([a, b]) => side[a] === s.at && side[b] === s.at) ? null : { at: 1 - s.at, side };
    }, (s) => s.side.every(Boolean)),
    stars(v) {   /* one line through every star picture: the first star of a way that uses up all the lines, or a fresh sky when there is none from here */
      const trail = (at, left) => { if (!left.length) return []; for (const q of left) if (q.includes(at)) { const to = q[0] === at ? q[1] : q[0], w = trail(to, left.filter((z) => z !== q)); if (w) return [to, ...w]; } return null; };
      if (v.at < 0) return [0, 1, 2, 3, 4].find((k2) => trail(k2, v.left)); const w = trail(v.at, v.left); return w ? w[0] : 'reset';
    },
    case(v) {
      if (v.round === 0) return v.row.indexOf(v.clue);   /* (he knows his own family) */
      if (v.round === 2) { const k = v.mark.indexOf(false); return k < 0 ? 'try' : k; }   /* six owners: everybody */
      const ok = (c, p) => { const q = v.row.indexOf(c.x); return { near: Math.abs(p - q) === 1, apart: Math.abs(p - q) > 1, left: p < q, right: p > q, end: p === 0 || p === 5, mid: p > 0 && p < 5 }[c.t]; };
      return [0, 1, 2, 3, 4, 5].find((p) => v.cards.every((c) => ok(c, p)));
    },
    art: (v) => pzWay(v.t, String, ['left', 'right', 'up', 'down'], (t2, d) => { const h = t2.indexOf(5), x = h % 3, y = Math.floor(h / 3), [a, b] = { left: [x + 1, y], right: [x - 1, y], up: [x, y + 1], down: [x, y - 1] }[d]; if (a < 0 || a > 2 || b < 0 || b > 1) return null; const n = t2.slice(); n[h] = n[b * 3 + a]; n[b * 3 + a] = 5; return n; }, (t2) => String(t2) === '0,1,2,3,4,5')
  };
  /* ===== TOYS OF CHRISTMAS WORLD 1 (index.html, the same name): what a player works out by looking at them ===== */
  const solidW1 = (g, c, r) => { const t = g.tileAt(c, r); return t >= 1 && t <= 6; };
  function toyW1(g, m, q) {   /* q: this frame's plan { dir, jump, holdN, fire }; changes it when a toy is in play */
    const { P, L, T } = g, cx = P.x + P.w / 2, feet = P.y + P.h;
    for (const t of L.s2.toy1) {
      if (Math.abs(t.c * T - cx) > 60 * T) continue;
      if (t.k === 'ball' && !t.done && t.x) {   /* the ball stands against a wall: hop on it, and from there over the wall */
        const wallAt = (() => { for (let k = 1; k < 6; k++) { const c = Math.floor(cx / T) + k, r = Math.floor((feet - 1) / T); let h = 0; while (h < 7 && solidW1(g, c, r - h)) h++; if (h > 4) return k; } return 0; })();
        if (P.onGround && t.o.auto && wallAt && feet > t.y + 2 && t.x < cx - 4 && cx - t.x < 24 * T) m.t1back = t;   /* he ran past it, and the wall is too high: back behind the ball, and push */
        if (m.t1back === t) { if (cx > t.x - t.R - 12) { q.dir = -1; q.jump = P.onGround && cx > t.x && cx - t.x < t.R + 22; q.holdN = 18; continue; } m.t1back = null; }
        const d = (t.x - cx) * (q.dir || 1);
        if (P.onGround && d > 0 && d < t.R + 9 && Math.abs(t.vx) < 0.1 && Math.abs(P.vx) < 0.3 && feet > t.y) { q.jump = true; q.holdN = 14; }
        if (P.onGround && feet < t.y && t.y - feet < t.R + 3 && Math.abs(t.x - cx) < t.R + 6) { q.jump = true; q.holdN = 30; }
      }
      if (t.k === 'shiny') {
        const X = (c) => (t.c + c) * T, B = t.o.bridge, pl = t.o.plate; if (cx > X(t.o.to || 0) + 2 * T || t.s === 'gone') continue;
        const back = (t.s === 'home' || t.s === 'back') && cx > t.hx + 10;   /* he left it behind */
        if (B && cx < X(B[0]) + 2) {
          const full = t.press >= B[1]; if (full) continue;
          if (back && cx < X(B[0])) { q.dir = -1; q.jump = false; continue; }
          if (t.s === 'carry' && cx > X(pl[0]) - 3 * T) { q.dir = 0; q.jump = false; if (m.f % 40 === 0) q.fire = true; }
          if ((t.s === 'air' || t.s === 'rest') && cx > X(B[0]) - 4 * T) { q.dir = 0; q.jump = false; }
        } else if (t.o.lift && cx < X(t.o.fat[0]) - 3 * T) {
          if (back) { q.dir = cx - t.hx > 4 ? -1 : 1; q.jump = false; continue; }
          const w = X(t.o.house[0]) - cx; if (t.s === 'carry' && w < 5 * T && w > -T && P.onGround) { if (!t.up) { q.dir = 0; q.jump = false; } else { q.jump = true; q.holdN = 170; } }
        }
      }
      if (t.k === 'lamp' && t.o.road) {
        const lamps = L.s2.toy1.filter((p) => p.k === 'lamp' && p.o.g && p.o.g === t.o.g), dark = t.lit ? t.o.all && lamps.find((p) => !p.lit) : t, d = t.x0 - cx;
        if (d < 26 && cx < t.x1 && (t.ride || Math.abs(feet - (t.r + t.o.road[1] + 1) * T) < 6)) {
          if (dark) { q.dir = dark.x < cx ? -1 : 1; q.jump = false; } else { q.jump = false; if (t.x0 + t.len < cx + 20 && t.len < t.x1 - t.x0) q.dir = 0; }
        }
      }
      if (t.k === 'chim' && Math.abs(t.x - cx) < 14 * T) {
        const on = P.onGround && Math.abs(cx - t.x) < t.w / 2 + 6 && Math.abs(feet - t.y) < 3, still = () => { q.dir = Math.abs(cx - t.x) > 5 ? Math.sign(t.x - cx) : 0; q.jump = false; };
        let h = 0; { const c = Math.floor((t.x + t.w / 2) / T) + (t.o.next || 0); for (let k = 0; k < 5 && !h; k++) { let r = t.r, n = 0; while (n < 14 && solidW1(g, c + k, r - n)) n++; h = n; } }   /* how high the wall behind it is, over its mouth */
        if (t.ride) { q.jump = false; q.dir = feet < t.y - Math.min(t.tall - T, h * T + 4) ? 1 : Math.abs(cx - t.x) > 6 ? Math.sign(t.x - cx) : 0; if (t.o.plug && t.tall > 12 * T && feet > t.y - 12 * T) q.dir = Math.abs(cx - t.x) > 6 ? Math.sign(t.x - cx) : 0; m.t1up = t; continue; }
        if (m.t1up === t) { if (P.onGround) m.t1up = null; else if (cx < t.x + 6 * T) { q.dir = 1; q.jump = false; } }
        const M = t.o.plug && L.s2.toy1.find((p) => p.o.id === t.o.plug);
        if (M && cx < t.x + t.w && feet > t.y - 3 * T && cx > M.gx - 4 * T) {   /* first the present into the other one */
          if (!M.stuck && M.g.s === 'home' && P.onGround) { const d = M.g.x - 15 - cx; q.jump = d < 0 && cx > M.x - 3 * T && q.jump; q.dir = d > 6 ? 1 : d < -6 ? -1 : 0; if (d < -6 && Math.abs(P.vx) < 0.2) { q.jump = true; q.holdN = 14; } if (Math.abs(d) <= 6) { if (P.face < 0) q.dir = 1; else q.fire = m.f % 10 === 0; } continue; }
          if (!M.stuck) { q.dir = 0; q.jump = false; continue; }
        }
        if (m.t1back === t) { if (P.onGround && m.f - m.lastPress > 4) m.t1back = null; else { q.dir = Math.abs(cx - t.x) > 4 ? Math.sign(t.x - cx) : 0; q.jump = false; continue; } }   /* (on his way back up on it) */
        if (on && h > 4) still();
        else if (P.onGround && h > 4 && cx > t.x && feet > t.y + 2 && cx - t.x < 6 * T && t.y - feet > -5 * T) { q.dir = -1; q.jump = cx - t.x < t.w / 2 + 22; q.holdN = 20; if (q.jump) m.t1back = t; }   /* beside it, in front of a wall too high: back up on it */
      }
      if (L.t1.box && q.fire && !L.t1.box.by) { let n = 0; for (const f of m.foesNow || []) if (f.alive && Math.abs(f.x - cx) < 70 && Math.abs(f.y - P.y) < 40) n++; q.fire = false; if (n > 2 && L.s2.toy1.every((p) => (p.k !== 'pdoor' && p.k !== 'claw') || Math.abs(p.c * T - cx) > 26 * T)) q.fire = true; }
      if ((t.k === 'claw' || t.k === 'pdoor') && Math.abs(t.c * T - cx) < 26 * T) {
        const M = L.s2.toy1.filter((p) => p.k === 'wrap' && p.c < t.c).pop(), end = (t.c + 1) * T + 6;
        if (!L.t1.box && !t.free && M && cx > M.x + 12 && cx < end && !t.has) { q.dir = -1; q.jump = q.jump && cx - M.x > 60; }   /* not wrapped up: back to the machine */
        else if (t.k === 'claw' && L.t1.box && P.onGround && Math.abs(cx - t.x0) < 30) { q.dir = Math.abs(cx - t.x0) < 12 ? 0 : Math.sign(t.x0 - cx); q.jump = false; }
        else if (t.k === 'claw' && t.has) q.jump = false;
      }
      if (t.k === 'nap' && cx > (t.c + t.o.back - 2) * T && cx < (t.c + t.o.to) * T) {
        const slow = a0.clumsy ? 12 : 4;   /* (how long he takes to see it) */
        if (t.o.lamp) {
          const D = t.D, d = D.x - cx, dark = t.x - t.o.lamp * T;
          if (cx < dark && t.f < 0) { if (D.s === 'home') { q.dir = Math.abs(d) > 14 ? Math.sign(d) : 0; q.jump = false; if (Math.abs(d) <= 14 && m.f % 12 === 0) q.fire = true; } else if (cx > dark - 24) { q.dir = 0; q.jump = false; } }
          else if (cx < t.x + 6 && t.f > 0) { q.jump = false; if (cx > t.x - 6) q.dir = 0; }
        } else if (t.s === 'hm') { m.t1hm = (m.t1hm || 0) + 1; if (m.t1hm > slow) { q.dir = 0; q.jump = false; } }
        else { m.t1hm = 0; const k = t.t % 190, on = t.o.boards.some(([p0, p1]) => cx > (t.c + p0) * T - 14 && cx < (t.c + p1 + 1) * T + 4); if (t.o.snore && on && k > 100 + slow) { q.dir = 0; q.jump = false; } }
      }
      if (t.k === 'fort' && t.left && P.onGround && L.t1.bricks.has((Math.floor((feet - 1) / T) + (L.up | 0)) * L.w + Math.floor((q.dir > 0 ? P.x + P.w + 3 : P.x - 3) / T))) { q.fire = true; q.jump = false; }   /* no ball at hand: kick a brick out */
    }
  }
  /* ===== THE TOYS OF CHRISTMAS WORLD 4 (index.html T4): what a player sees: where the toy's footholds are now, what is running, and
     the way from the near bank to the far one (the level's own `bank` and `way`). It works the timing out by itself ===== */
  const t4Bot = (g, m) => {
    const { P, L, input, T } = g, list = L.tw && L.tw.t4; if (!list || !L.t4At || P.dead) return null;
    const cx = P.x + P.w / 2, feet = P.y + P.h, t = list.find((q) => cx > q.x - 6 && cx < q.x + q.w); if (!t || !t.o.way) return null;
    const flat = (d0, d1, h) => ({ x0: t.x + d0 * T, x1: t.x + d1 * T, y: t.y - h * T });
    const way = t.o.way, rect = (q) => (q[0] === 'pad' ? { x0: t.pads[q[1]].x, x1: t.pads[q[1]].x + t.pads[q[1]].w, y: t.pads[q[1]].y, off: t.pads[q[1]].off, pad: t.pads[q[1]] } : flat(q[1], q[2], q[3]));
    const end = rect(way[way.length - 1]), bank = flat(t.o.bank[0], t.o.bank[1], 0);
    if (cx > end.x0 + 5 && P.onGround && !P.rideM && Math.abs(feet - end.y) < 6 || cx > end.x1 - 2) return null;   /* over it */
    const M = m.t4 = m.t4 && m.t4.t === t ? m.t4 : { t, f: 0, at: -1, best: -1, wait: 0, bonks: 0 }; M.f++;
    if (M.f < (t.k === 'show' ? 9000 : 3600)) {   /* (the fireworks of ny-6 last 75 seconds) */ m.noProg = 0; m.farF = m.f; }
    let tx = cx, still = true, jump = 0, fire = false;
    const link = (a, b, more) => { const dy = a.y - b.y, gap = Math.max(b.x0 - a.x1, a.x0 - b.x1, 0); return !b.off && dy <= 57 && gap <= (dy > 40 ? 34 + (more || 0) : dy > 24 ? 46 : 62); };
    const knob = (k) => { const b = t.knobs[k || 0]; tx = b.x + 16; still = Math.abs(tx - cx) <= 6; if (still && P.onGround && b.bump === 0) { jump = 12; M.bonks++; } return b; };
    const S2 = a0.clumsy ? 1 : 0;
    if (P.onGround || t.on) {   /* (t.on: he rides the spark of ny-6) */
      let at = P.rideM ? way.findIndex((q) => q[0] === 'pad' && t.pads[q[1]] === P.rideM) : way.findIndex((q) => { const r = rect(q); return q[0] === 'at' && Math.abs(feet - r.y) < 6 && cx > r.x0 - 8 && cx < r.x1 + 8; });
      if (at === way.length - 1) return null;   /* on the far bank: over it */
      const here = at >= 0 ? rect(way[at]) : bank, nx = way[at + 1], to = nx && rect(nx);
      if (at !== M.at) { M.at = at; M.wait = S2 ? 8 + Math.floor(Math.random() * 26) : 0; }
      if (M.wait > 0) M.wait--;
      else {
        const all = [bank, ...way.map(rect)].every((r, i, l) => !i || link(l[i - 1], r));
        const far = t.k === 'bones' && at === 1 ? 17 : 0;   /* up on the flying skeleton: a running jump over the wall makes 51 px (it drifts back while he climbs; he used to go down and coax it closer again and again) */
        const WF = t4Wish[t.k] || t.wish, w = WF ? WF(t, { at, all, ok: to && link(here, to, far), to, here, cx, knob, mem: M, P }) : 'go';
        if (w === 'run') return null;
        if (w === 'go' && to) {
          const want = Math.max(to.x0 + 8, Math.min(to.x1 - 8, cx)), away = Math.max(to.x0 - here.x1, here.x0 - to.x1, 0), dy = here.y - to.y; tx = want; still = false;
          const edge = want > cx ? here.x1 - cx : cx - here.x0;   /* px left on this foothold on the way over */
          if (link(here, to, far) && (dy > 6 || away > 2) && (edge < 12 || Math.abs(want - cx) < 26 || dy > 6 && Math.max(to.x0 - cx, cx - to.x1, 0) < 40)) jump = far ? 26 : dy > 24 ? 22 : 16;
          else if (!link(here, to, far)) { tx = want > cx ? here.x1 - 7 : here.x0 + 7; if (P.rideM) tx = (here.x0 + here.x1) / 2 + Math.sign(want - cx) * ((here.x1 - here.x0) / 2 - 8); still = Math.abs(tx - cx) < 4; }
          else if (Math.abs(want - cx) < 4) still = true;
        } else if (w && typeof w === 'object') { if (w.tx != null) { tx = w.tx; still = Math.abs(tx - cx) < 5; } if (w.jump) jump = w.jump; if (w.fire) fire = true; if (w.face) { still = true; if (P.face !== w.face) { tx = cx + w.face * 20; still = false; } } }
        M.to = w && w.to ? w.to : w && w.stay ? here : to;
      }
    } else if (M.to) { const q = M.to.pad ? { x0: M.to.pad.x, x1: M.to.pad.x + M.to.pad.w } : M.to; if (m.hold > 0 || P.vy > -9) { const ah = cx + P.vx * (((M.same || 0) >> 1 & 1) === (t.k === 'key' ? 1 : 0) ? 0 : 7); /* (where he slides to; the same jump missed twice: he aims the other way, like anybody) */ tx = cx + Math.max(q.x0 + 7, Math.min(q.x1 - 7, ah)) - ah + (M.err || 0); still = Math.abs(tx - cx) < 3; } if (M.up) { still = true; } }
    if (P.onGround) M.up = !!jump && still;
    m.mode = 'toy'; m.dbg = { tx: Math.round(tx), dir: still ? 0 : Math.sign(tx - cx), mode: 'toy', toy: t.k, at: M.at };
    const dir = still ? 0 : tx > cx + 2 ? 1 : tx < cx - 2 ? -1 : 0;
    if (jump && (P.onGround || t.on) && m.f - (m.lastPress || 0) > 10) { M.same = M.from === M.at ? (M.same || 0) + 1 : 0; M.from = M.at; press(m, input, jump); M.err = S2 ? (Math.random() - 0.5) * 20 : 0; }
    input.jump = m.hold > 0; if (m.hold > 0) m.hold--;
    input.left = dir < 0; input.right = dir > 0; input.down = false; input.fireHeld = false; input.runHeld = false;
    if (fire && m.f - (m.lastFire || 0) > 12) { input.fireBuf = 10; m.lastFire = m.f; }
    return { dir };
  };
  const t4Wish = {   /* on a foothold (at: which, -1 the near bank): 'go' to the next one, or what to do first */
    key(t, q) {
      if (q.at >= 0) return 'go';
      if (t.o.still) { if (q.all && t.run <= 0) return 'go'; if (q.all && t.run > 0) { q.knob(); return; } if (t.run <= 0) { q.knob(); return; } const b = t.knobs[0]; return { tx: b.x + 16 }; }   /* wait right under the key, and stop it when they make a staircase */
      if (t.run < 150) { if (t.run > 0) return { tx: t.knobs[0].x + 16 }; q.knob(); return; }
      return 'go';
    },
    beat(t, q) { if (q.at >= 0) return q.ok || t.a > 0 ? 'go' : { tx: t.knobs[0].x + 16 }; if (t.a > 0) return { tx: t.knobs[0].x + 16 }; if (q.all) return 'go'; q.knob(); },
    bones(t, q) {   /* look away until it is where he needs it, then look at it */
      const b = t.who[0], b2 = t.who[1];
      if (q.at === 0 && !q.ok && b2) return { face: q.cx > b2.x + b2.w / 2 ? 1 : -1 };
      if (q.at === 1 && !q.ok) return { tx: q.here.x1 + 30 };
      if (q.at >= 0) return q.ok ? 'go' : { tx: (q.here.x0 + q.here.x1) / 2 };
      if (q.all && t.who.every((w) => !w.st)) return 'go';
      if (b2 && !b.st && q.cx > b.x + b.w && q.cx - b.x - b.w < 36) return 'go';
      const end = t.x + t.o.way[t.o.way.length - 1][1] * 16;
      if (b.home > t.x + t.w / 2) { const e = t.x + t.o.bank[1] * 16 - 30; return Math.abs(q.cx - e) > 8 && q.cx < e ? { tx: e } : { face: -1 }; }
      const spot = end - (t.who.length > 1 ? 40 : 12); return q.cx < spot - 6 ? { tx: spot } : { face: 1 };
    },
    fuse(t, q) {   /* light it, wait for all the stars, go */
      if (q.at >= 0) return q.ok ? 'go' : { tx: (q.here.x0 + q.here.x1) / 2 };
      if (q.all) return 'go'; if (t.o.auto != null) return { tx: q.here.x1 - 16 };
      const s = t.sets[0]; if (s.fuse >= 0 || s.stars.some((p) => p.go)) return { tx: t.knobs[0].x + 16 }; q.knob(0);
    },
    hour(t, q) {   /* what hour does the next step need? Set it, wait until everything has moved, go; and hop over the mouse */
      const ms = t.mice.find((s) => s.st === 1 && s.n > 34 && s.x > q.cx && s.x - q.cx < 42); if (ms) { if (q.mem.ms !== t.h) { q.mem.ms = t.h; q.mem.slow = a0.clumsy && Math.random() < 0.4; } if (!q.mem.slow) return { tx: Math.min(q.cx + 60, ms.hole + 26), jump: 16 }; }
      const need = t.o.need[q.at + 1], k = q.at < 0 ? 0 : 1; if (need == null) return 'go'; if (t.v < t.h) return { tx: q.at < 0 ? t.knobs[0].x + 16 : q.cx };
      if (t.h % 4 !== need) { q.knob(k); return; }
      return q.ok && !t.birds.some((b) => b.hours.includes(t.h % 4) && b.o < 1) && !t.doors.some((d) => d.hours.includes(t.h % 4) && d.o < 1) ? 'go' : { tx: q.at < 0 ? t.knobs[0].x + 16 : q.cx };
    },
    crane(t, q) {
      const kn = (id) => t.knobs.findIndex((b) => b.id === id), wait = () => ({ tx: t.knobs[kn(t.at && t.o.load !== 'gravel' && !t.o.ride ? 'hook' : 'go')].x + 16 });
      if (t.o.load === 'gravel') { if ((t.heap[2] || 0) >= 2) return 'run'; if (t.ph !== 'idle') return wait(); q.knob(kn(t.at === 2 ? 'hook' : 'go')); return; }
      if (t.o.ride) {
        if (q.at === 0) return q.ok && q.to.x0 - q.here.x1 < 22 ? 'go' : { tx: (q.here.x0 + q.here.x1) / 2 };
        const home = t.at === 0 && t.rest === t.low; if (t.ph === 'idle' && home || t.ph === 'beep' && t.q.length < 2 && !t.q.includes('go')) { q.knob(kn(t.q.includes('hook') ? 'go' : 'hook')); return; }
        return t.at === 0 && t.q.length === 2 ? 'go' : { tx: t.knobs[0].x + 16 };
      }
      if (q.at >= 0) return 'go';
      if (t.ph !== 'idle' && !(t.at === 1 && !t.on)) return wait();
      if (t.at !== 1) { q.knob(kn('go')); return; } if (t.on) { q.knob(kn('hook')); return; }
      return 'go';
    }
  };
  /* ===== (the end of the toys of Christmas World 4) ===== */
  /* ===== TOYS OF CHRISTMAS WORLD 2 =====: what each toy looks like comes from __k11.toys2() (what a player sees); how to use it is
     worked out here. Each one gives the keys of this frame: {to: where to go (px), jump: hold frames, fire, face, still} or null (run on as usual) */
  const T2 = {
    hop(g, m, q, x0, x1, y) {   /* onto a small foothold from the ground: from where he stands, a jump and steer to its middle */
      const { P } = g, cx = P.x + P.w / 2, mid = (x0 + x1) / 2, d = mid - cx;
      if (P.onGround) return Math.abs(d) < 44 ? { to: mid, jump: 20 } : { to: mid - Math.sign(d) * 30 };
      return { to: Math.max(x0 + 8, Math.min(x1 - 8, cx)) };
    },
    cloud(g, m, q) {
      const { P, T } = g, cx = P.x + P.w / 2, feet = P.y + P.h; if (q.off) return { still: true };
      if (q.rain) {
        if (q.onBow) return { to: cx + 60 };
        if (q.bow > 260 && P.onGround) return { to: cx + 60 };
        if (q.bow > 0) return q.on ? { to: cx + 60 } : { still: P.onGround };
        const mid = q.x + q.w / 2; if (q.on) return Math.abs(mid - q.sun) < 26 ? { still: true } : q.wet ? { to: mid - 40 } : { still: true };
        if (Math.abs(q.vx) > 0.3) return { still: true };
        if (Math.abs(mid - q.sun) > 26) return Math.abs(cx - (q.x - 4)) > 10 ? { to: q.x - 4 } : { fire: true, face: 1 };
        return T2.hop(g, m, q, q.x, q.x + q.w, q.y);
      }
      if (cx > q.xb - 4 && P.onGround && !q.on) return null;
      if (q.on) {
        if (q.xb - q.x - q.w < 6) return Math.abs(q.y + 0 - 192) < 6 ? { to: cx + 60 } : cx < q.x + q.w - 14 ? { to: cx + 40 } : { to: cx + 60, jump: 24 };
        const mid = q.x + q.w / 2; if (Math.abs(q.vx) < 0.5) return { fire: true, face: 1 };
        return Math.abs(mid - cx) > 5 ? { to: mid } : { still: true };
      }
      if (q.x + q.w < cx - 60 && P.onGround) return { still: true };   /* gone without him: it comes back */
      if (!P.onGround) return { to: q.xb - q.x - q.w < 6 && feet < q.y + 4 ? cx + 40 : Math.max(q.x + 8, Math.min(q.x + q.w - 8, cx + 12)) };
      if (Math.abs(q.y - 192) < 6) return cx < q.xa - 14 || q.x > q.xa + 24 && cx < q.xa - 8 ? { to: q.x < q.xa + 24 ? q.x + 20 : q.xa - 12 } : { to: q.x + q.w / 2 };
      return T2.hop(g, m, q, q.x, q.x + q.w, q.y);
    },
    lamp(g, m, q) {
      const { P } = g, cx = P.x + P.w / 2, feet = P.y + P.h, G = 192 + (q.pads[0] ? 0 : 0), px0 = P.x, px1 = P.x + P.w;
      if (q.mode === 'turn') { if (q.at !== q.want && cx < q.lx + 60 && cx > q.lx - 90) return Math.abs(cx - q.lx) > 22 ? { to: q.lx - 16 * Math.sign(q.lx - cx) } : Math.abs(cx - q.lx) < 8 ? { to: q.lx - 14 } : { fire: true, face: cx < q.lx ? 1 : -1 }; }
      if (q.mode === 'sweep') {
        const [p0, p1] = q.pads[0], R = q.rest[0], wr = q.wx + q.ww;
        if (cx > p1 + 8) return null;
        if (!P.onGround) return { to: cx < R[0] ? cx + 40 : Math.min(cx + 40, wr - 14) };
        if (cx < p0) return cx < p0 - 44 ? { to: p0 - 40 } : (q.wn > 0 && q.wx < p0 + 24 && (q.wd || true) && wr > p0 + 60 && (q.wd > 0 || m.t2ok)) ? { to: cx + 50 } : { still: true };
        if (Math.abs(feet - R[2]) < 3) return wr > R[1] + 70 && q.wx < R[1] - 4 && q.wn > 0 ? { to: cx + 50 } : { still: true };
        if (px1 > R[0] - 22 && cx < R[0]) return { to: cx + 50, jump: 14 };
        return cx > wr - 26 && wr < p1 ? { to: q.wx + q.ww - 30 } : { to: cx + 50 };
      }
      /* step by step over what is lit: from the foothold he is on to the next one to the right */
      const all = q.pads.map((p) => [p[0], p[1], p[2], p[3]]).concat(q.rest.map((r) => [r[0], r[1], r[2], 1])).filter((p) => p[2] >= 176).sort((a, b) => a[0] - b[0]), go = q.mode === 'turn' || q.lit && q.left > 74;
      const nx = all.find((p) => p[0] > cx + 4 && (q.mode !== 'turn' || p[3])), here = all.find((p) => px1 > p[0] && px0 < p[1] && Math.abs(feet - p[2]) < 3);
      if (!P.onGround) return { to: nx && nx[0] - cx < 40 ? nx[0] + 18 : here || all.find((p) => cx > p[0] - 8 && cx < p[1]) ? cx + 24 : cx + 50 };
      const edge = here ? here[1] : nx ? nx[0] - 16 : null; if (!here && !nx) return null;
      const blinkPad = here && q.pads.some((p) => p[0] === here[0]);
      if (!blinkPad && !go && nx && cx > edge - 18) return { still: true };
      if (px1 > edge - 4 || cx > edge - 8) return { to: cx + 60, jump: 14 };
      return { to: Math.max(cx + 20, edge + 6) };
    },
    cookie(g, m, q) { const { P } = g; if (!q.front) return null; const d = q.front - (P.x + P.w); if (d <= 10) { m.ck = (m.ck || 0) + 1; if (m.ck > 130) m.ck = 0; if (m.ck > 70) return { to: P.x + 70 }; }   /* bitten through at his own height, up on a step: on into the hole (he kicked at nothing for ever) */
      return d > 10 ? P.rideM && d > 34 ? null : { to: q.front - 6 } : { fire: true, face: 1 }; },
    tower(g, m, q) { const { P } = g, cx = P.x + P.w / 2, d = q.front - (P.x + P.w); if (q.st === 'up') return d > 8 ? { to: q.front - 6 } : { fire: true, face: 1 }; return q.st === 'down' && (q.sink < 3 || cx > q.front + 60) ? { to: cx + 60 } : cx < q.front + 30 ? { still: true } : { to: cx + 60 }; },
    cube(g, m, q) {
      const { P } = g, cx = P.x + P.w / 2, mid = q.x + q.w / 2;
      if (q.st === 'shelf') return cx > q.front + 32 ? null : q.front - (P.x + P.w) > 8 ? { to: q.front - 6 } : { fire: true, face: 1 };
      if (q.st !== 'float') return { still: true };
      if (q.on) return q.x + q.w > q.xb - 3 ? { to: cx + 60 } : Math.abs(cx - mid) > 5 ? { to: mid } : { still: true };
      return cx < q.xa + 4 && q.x > q.xa + 40 ? { still: true } : { to: mid };
    },
    stone(g, m, q) {
      const { P } = g, cx = P.x + P.w / 2, C = q.crack; if (!q.up && (q.goals || !q.goal)) return null;
      if (q.stones.some((s) => s[2] === 'fall' || s[2] === 'ice' && Math.abs(s[1]) > 0.5)) { const s = q.stones.find((z) => z[2] === 'ice' && z[1] < -1.5 && z[0] > cx && z[0] - cx < 46); return s ? { still: true, jump: 16 } : { still: true }; }
      const end = q.up ? q.pin : q.goal, live = q.stones.filter((s) => s[2] === 'ice' && s[0] < end + 4); if (!live.length) return { still: true };
      const ahead = live.filter((z) => z[0] > cx - 2), s = ahead.length ? ahead.reduce((a, b) => b[0] < a[0] ? b : a) : live.reduce((a, b) => b[0] > a[0] ? b : a), at = s[0] - 13;   /* the next one in his way first: it knocks the others on */
      if (C && !C[2] && at > C[0] && cx < C[0] + 8) return cx > C[0] - 22 ? { to: C[1] + 40, jump: 18 } : { to: C[0] - 6 };
      if (cx > s[0]) return cx - s[0] < 30 ? { to: s[0] - 40, jump: 16 } : { to: at };   /* past it: back over it with a hop */
      return cx > s[0] - 6 || cx < s[0] - 24 ? { to: at } : { fire: true, face: 1 };
    },
    cart(g, m, q) {
      const { P } = g, cx = P.x + P.w / 2, mid = q.x + q.w / 2;
      if (q.on) return q.side > 0 ? { to: cx + 60 } : q.go ? Math.abs(cx - mid) > 20 ? { to: mid } : { still: true } : cx < q.x + 24 ? { to: q.x + 40 } : { fire: true, face: 1 };
      if (cx > q.lever + 40) return P.onGround ? null : { to: mid };
      if (q.go) return { still: true }; if (q.side < 0) return { to: cx + 60 };
      return cx > q.lever - 6 || cx < q.lever - 22 ? { to: q.lever - 14 } : { fire: true, face: 1 };
    },
    truck(g, m, q) {
      const { P } = g, cx = P.x + P.w / 2, feet = P.y + P.h, mid = q.x + q.w / 2, under = () => { const d = q.rx[0] - cx; return Math.abs(d) > 4 ? { to: q.rx[0] } : { still: true, jump: P.onGround ? 18 : 0 }; };
      const waits = q.st === 'warm' || q.st === 'go' && q.v > 0;
      if (!q.pit && !q.box && !q.shut && !q.up) return null;
      if (q.up || q.shut && !q.box) return waits || q.st === 'sad' || q.st === 'go' || q.st === 'end' ? (Math.abs(cx - q.rx[0] - 20) > 8 ? { to: q.rx[0] + 20 } : { still: true }) : under();
      if (q.box) return cx < q.box - 18 ? { to: q.box - 8 } : { fire: true, face: 1 };
      const [s0, s1, sy] = q.seat;
      if (cx > q.pit[1] + 6) return null;
      if (cx > s0 - 4 && cx < s1 + 4 && Math.abs(feet - sy) < 3) {   /* on the chair: to its far end, and onto the truck when it comes out from under it */
        if (cx < s1 - 12) return { to: s1 - 8 }; return q.v > 0 && q.x + q.w > s1 + 34 && q.x < s1 + 16 ? { to: s1 + 50 } : { still: true };
      }
      if (q.on) { if (cx > s1) return { to: Math.max(q.x + 14, Math.min(q.x + q.w - 14, cx)) }; const gap = s0 - (P.x + P.w); return gap < 26 && gap > -10 ? { to: cx + 50, jump: 20 } : { to: q.x + q.w - 12 }; }
      if (!P.onGround) return feet < sy + 4 && cx > s0 - 30 && cx < s1 ? { to: Math.max(s0 + 16, cx) } : { to: Math.max(q.x + 12, Math.min(q.x + q.w - 12, cx)) };
      if (q.st === 'home') return under();
      if (waits && q.x < q.pit[0] - q.w - 20) return T2.hop(g, m, q, q.x, q.x + q.w, q.y);
      return Math.abs(cx - q.rx[0]) > 40 ? { to: q.rx[0] + 20 } : { still: true };
    },
  };
  function toyKeys(g, m) {
    if (!k.toys2 || !g.L.tw || !g.L.tw.toys2) return null;
    const { P, input } = g, cx = P.x + P.w / 2;
    if (P.dead) return null;
    for (const q of k.toys2()) {
      if (cx < q.z0 || cx > q.z1 || !T2[q.k]) continue;
      const a = T2[q.k](g, m, q); if (!a) continue;
      if (a0.clumsy && P.onGround && (a.jump || a.fire) && !(m.t2w > m.f)) { if (!m.t2w || m.f - m.t2w > 24) { m.t2w = m.f + 6 + Math.floor(Math.random() * 40); } }   /* (he looks first) */
      if (m.t2w > m.f) { a.jump = 0; a.fire = false; a.still = true; }
      m.mode = 'toy'; m.noProg = Math.min(m.noProg, 300); m.dbg = { toy: q.k, a };
      let dir = a.still || a.to == null ? 0 : a.to > cx + 3 ? 1 : a.to < cx - 3 ? -1 : 0;
      if (a.fire) { if (a.face && P.face !== a.face) dir = a.face; else if (m.f - (m.lastFire || 0) > 26) { input.fireBuf = 10; m.lastFire = m.f; } }
      if (a.jump && P.onGround && m.f - (m.lastPress || 0) > 10) press(m, input, a0.clumsy ? a.jump - 4 + Math.floor(Math.random() * 6) : a.jump);
      if (dir && P.onGround && !P.rideM && !a.push) { const fx = Math.floor((dir > 0 ? P.x + P.w + 4 : P.x - 5) / g.T), fr = Math.floor((P.y + P.h - 1) / g.T); if (g.solid(fx, fr) && !g.solid(fx, fr - 3) && m.f - (m.lastPress || 0) > 10) press(m, input, 16); }   /* a low step on the way */
      input.jump = m.hold > 0; if (m.hold > 0) m.hold--;
      input.left = dir < 0; input.right = dir > 0; input.down = !!a.down; input.fireHeld = false; input.runHeld = false;
      return { dir };
    }
    return null;
  }
  /* THE BOSSES OF WORLDS 12 TO 15 (2026-12-25): tools/late-bots.js knows how each is made a friend, and the way up each tower. false: not there (any more), he walks on */
  function lateBoss(g, m, B) {
    const { P, L, input } = g, cx = P.x + P.w / 2, who = B.lb.look, live = B.state === 'crab' || B.state === 'fight';
    const tower = B.kind === 'tide' && !B.own && !live && B.state !== 'friend' && P.x + P.w > B.x0 && P.x < B.x1 + g.T;
    if (!live && !tower || P.dead) { m.late = null; return false; }
    const key = live ? 'fight' : 'tower'; if (!m.late || m.late.key !== key || tower && P.onGround && m.late.bot.i > 0 && P.y + P.h >= 12 * g.T - 2 && m.late.n++ > 240) m.late = { key: key, n: 0, bot: w.BOTS[who]() };
    const k2 = m.late.bot({ P, L, B, F: B.lb, T: g.T, solid: g.solid, tileAt: g.tileAt, f: m.f, cx: cx, feet: P.y + P.h }) || {}, was = m.late.was || {};
    m.mode = live ? 'crab' : 'shaft'; m.bossInfo = B.lb.st + ':h' + B.hits; m.dbg = { late: who, key: key, i: m.late.bot.i };
    if (k2.jump && !was.jump) input.jumpBuf = 8; if (k2.kick && !was.kick) input.fireBuf = 10; if (k2.down && !was.down && !P.onGround) input.slamBuf = 6; m.late.was = k2;
    input.left = !!k2.left; input.right = !!k2.right; input.up = !!k2.up; input.down = !!k2.down; input.jump = !!k2.jump; input.fireHeld = !!k2.kick; input.runHeld = false;
    m.lateDir = k2.right ? 1 : k2.left ? -1 : 0; return true;
  }
  /* one frame's keys */
  function decide(g, m) {
    const { P, L, input, solid, tileAt, T } = g, S = L.s2;
    const cx = P.x + P.w / 2, cy = P.y + P.h / 2, feet = P.y + P.h, col = Math.floor(cx / T), frow = Math.floor((feet - 1) / T);
    const up = L.up | 0;
    let tx = L.w * T + 100, mode = 'run', bossB = null;
    let wantJump = false, holdN = 16, fire = false, down = false, still = false, noJumpHold = false;
    /* the bosses */
    for (const B of S.bosses) {
      if (B.kind === 'mole' && cx > B.x0 && cx < B.x1 && B.state !== 'wait' && B.state !== 'friend') { mode = 'mole'; bossB = B; }
      if (B.kind === 'climb' && P.x + P.w > B.x0 && P.x < B.x1) { if (B.state === 'fight') { mode = 'cfight'; bossB = B; } else if (B.state === 'climb') { mode = 'climb'; bossB = B; } }
      if (B.own && B.state === 'rise' && !P.dead && (m.ownT = (m.ownT || 0) + 1) > 90) { P.x = B.x0 + 20; P.y = B.summitY - P.h - 2; P.vx = P.vy = 0; m.ownT = 0; }   /* a world's own climb: app/tests/e2e/own-climbs.spec.ts climbs it with real keys; here he is lifted to its top */
      if (B.lb && lateBoss(g, m, B)) return m.lateDir;   /* the bosses of Worlds 12 to 15: a fight and a tower of their own each */
      if (B.kind === 'tide' && P.x + P.w > B.x0 && P.x < B.x1) {
        if (B.state === 'crab' && B.crab) { mode = 'crab'; bossB = B; }
        else if (feet > B.summitY + 2) { mode = S.climbs.some((c) => c.x + T > B.x0 && c.x < B.x1) ? 'shaft' : 'hop'; bossB = B; }
      }
    }
    m.mode = mode;
    if (mode === 'mole') {
      const B = bossB, h = B.hole;
      if (B.state === 'up' && h) {
        tx = h.x;
        if (P.onGround && Math.abs(h.x - cx) < 34) wantJump = true;
      } else if (B.state === 'tell' && h) {
        tx = h.x + (cx < h.x ? -26 : 26);
      } else still = true;
      for (const d of B.drops || []) if (!d.fall && Math.abs(d.x - cx) < 14) { tx = cx + (d.x < cx ? 40 : -40); still = false; }   /* a marked ceiling rock: step aside */
    } else if (mode === 'crab') {
      /* a summit creature (King Crab's rules: it walks at him, shows a tell, charges to a wall and is dizzy there). Since
         2026-11-12 it reaches every tile of the summit (there is no safe corner any more), so the robot fights it the way
         a player does: it keeps about seven tiles away on its own side, jumps straight up as a charge comes at it (the
         creature runs on under him to the wall, or stops under him at the wall, dizzy), jumps over it if it walks him into
         a wall, and hops on its head while it is dizzy */
      const B = bossB, c = B.crab, ccx = c.x + c.w / 2, T = g.T;
      m.bossInfo = c.st + ':' + Math.round(ccx) + ':h' + B.hits;
      const TF = k.tough(), SPD = [2.7, 3.2, 3.7, 4.1][Math.min(3, B.hits)] * (TF.soft ? 0.86 : TF.more ? 1.1 : 1) / Math.sqrt(TF.ease || 1);   /* (as fast as the difficulty pick makes it) */
      const wl = B.x0 + 8, wr = B.gateCol * T - 8;   /* where his middle can be on the summit (the left wall, the shut gate) */
      const side = cx < ccx ? -1 : 1, gapB = side < 0 ? c.x - (P.x + P.w) : P.x - (c.x + c.w), coming = c.dir === side;
      if (c.st === 'tired') {
        tx = ccx + side * 9;   /* land on his side of its middle: the stomp pushes it away from him */
        if (P.onGround && Math.abs(tx - cx) < 34) { wantJump = true; holdN = 14; }
        if (!P.onGround && Math.abs(tx - cx) < 5) still = true;
      } else if (c.st === 'aim' || c.st === 'drop') {   /* Sir Chestnut's shadow: off it, to the side with more room, and keep going */
        if (!m.offDir || c.st === 'aim' && c.t > 60) m.offDir = cx - wl > wr - cx ? -1 : 1;
        if (cx < wl + 6) m.offDir = 1; else if (cx > wr - 6) m.offDir = -1;
        tx = c.st === 'aim' && c.t > 40 ? cx : cx + m.offDir * 60; if (tx === cx) still = true;
      } else if (c.st === 'charge' && coming) {
        tx = cx; still = true;
        if (P.onGround && gapB < 16 * SPD) { wantJump = true; holdN = 22; }   /* straight up, ~16 frames ahead: it runs on under him */
      } else if (c.st === 'charge') {
        tx = ccx + side * 24;   /* it ran past him: run after it, so he is there while it is dizzy at the wall */
      } else {
        const want = ccx + side * 7 * T;
        if ((want < wl || want > wr) && c.st === 'walk' && coming && gapB < 10) {   /* backed into a wall: over its head */
          tx = ccx - side * 7 * T; if (P.onGround) { wantJump = true; holdN = 22; }
        } else { tx = Math.max(wl, Math.min(wr, want)); if (Math.abs(tx - cx) < 2) still = true; }
        if (Math.abs(ccx - cx) > 60) for (const q of B.bubbles) {   /* a lobbed bubble (only from far away): step out of its way */
          const a2 = 0.04, b2 = q.vy, c2 = q.y - (B.summitY - 8), disc = b2 * b2 - 4 * a2 * c2;
          if (disc < 0) continue;
          const tl = (-b2 + Math.sqrt(disc)) / (2 * a2), lx = q.x + q.vx * tl;
          if (tl > 0 && tl < 90 && Math.abs(lx - cx) < 20) { tx = cx + (lx < cx ? 44 : -44); still = false; }
        }
      }
      for (const wv of B.waves) if (Math.abs(wv.x - cx) < 30 && P.onGround) wantJump = true;
    } else if (mode === 'hop') {
      /* a rising climb without ladders (tools/season2/climbs.py): from foothold to foothold, the highest one he can land on, the
         moving ones where they will be by then; from a floor with nothing in reach to a spring, or he waits for a ride */
      const B = bossB, T = g.T, low = !!(L.tw && L.tw.lowGrav && L.tw.lowGrav[col]), G1 = low ? 0.228 : 0.38, G2 = low ? 0.372 : 0.62, top = 8.2 * 8.2 / (2 * G1);
      if (m.hopB !== B) {
        m.hopB = B; m.hopF = [];
        const iced = [...(L.iceBlk || new Map()).values()].map((b) => b.x / T + ',' + b.y / T), sol2 = (c, r) => solid(c, r) && !iced.includes(c + ',' + r), kind = (c, r) => { const t = tileAt(c, r); return t === 7 ? 1 : t === 6 ? 2 : sol2(c, r) && !sol2(c, r - 1) ? 3 : 0; };
        for (let r = Math.round(B.summitY / T); r <= 12; r++) { let run = null; for (let c = Math.floor(B.x0 / T); c <= Math.floor(B.x1 / T); c++) { const q = c * T >= B.x1 ? 0 : kind(c, r); if (run && run.k !== q) { m.hopF.push(run); run = null; } if (q && !run) run = { k: q, y: r * T, x0: c * T, x1: 0 }; if (run) run.x1 = (c + 1) * T; } }
      }
      const air = (dy) => dy >= top - 2 ? -1 : 8.2 / G1 + Math.sqrt(2 * (top - dy) / G2);   /* frames from the jump until he comes down on something dy higher */
      const reach = low ? 118 : 70, run = m.hopF.filter((q) => q.k !== 2);
      const pads = L.tw.movers.filter((q) => q.kind === 'pad' && !q.off && !(q.ride === 'crumb' && q.n > 20)), all = run.map((q) => ({ y: q.y, x0: q.x0, x1: q.x1, k: q.k, id: q })).concat(pads.map((q) => ({ y: q.y, x0: q.x, x1: q.x + q.w, k: 4, id: q })));
      const seenAt = (q, n) => { if (q.k !== 4 || !q.id.path) return q; const o = {}; q.id.path(o, L.tw.t + n); return { y: o.y, x0: o.x, x1: o.x + q.id.w, k: 4, id: q.id }; };
      const topOf = (q) => { if (q.k !== 4 || !q.id.path) return q.y; let y = 1e9; const o = {}; for (let n = 0; n <= 240; n += 20) { q.id.path(o, L.tw.t + n); y = Math.min(y, o.y); } return y; };   /* how high a ride goes in the next 4 seconds */
      const gapTo = (q) => Math.max(q.x0 + 6 - cx, cx - q.x1 + 6, 0);
      const cur = P.rideM ? all.find((q) => q.id === P.rideM) : all.find((q) => q.k !== 4 && Math.abs(q.y - feet) < 4 && cx > q.x0 - 9 && cx < q.x1 + 9);
      if (P.onGround) {
        let best = null, bs = 0;
        const door = m.iceX != null && Math.abs(cx - m.iceX) < 8 * T && feet > B.summitY + 8 * T ? m.iceX : null;   /* through the door he kicked in, and up behind it */
        for (const q of all) {
          if (cur && q.id === cur.id || door != null && q.x0 > door + T) continue;
          let at = q, n = 30; for (let z = 0; z < 2; z++) { n = air(feet - at.y); if (n < 0) break; at = seenAt(q, n); }
          const dy = feet - at.y, top2 = topOf(q); if (n < 0 || dy > reach || dy < 10 && !(q.k === 4 && dy > -44 && feet - top2 > 24 && at.y - top2 > 24)) continue;
          const edge = cur ? Math.min(gapTo(at), Math.max(0, at.x0 + 6 - cur.x1, cur.x0 - at.x1 + 6)) : gapTo(at);
          if (edge > n * (cur && cur.x1 - cur.x0 > 5 * T ? 2.4 : 2.0)) continue;
          if (at.k === 3 && cur && !P.rideM && cur.x0 >= at.x0 && cur.x1 <= at.x1) continue;   /* right under a solid ledge */
          const v = dy - edge * 0.25 + (at.y <= B.summitY + 2 ? 60 : 0) + (at.y - top2) * 0.5; if (v > bs) { bs = v; best = { q, at, n }; }
        }
        if (best || P.rideM) m.hopIdle = m.f; else if (cur && m.f - (m.hopIdle || 0) > 80) {   /* nothing higher from here: across, or down a step, to another floor */
          for (const q of all) { if (q.id === cur.id || q.k === 4) continue; const dy = feet - q.y, edge = Math.max(0, q.x0 + 6 - cur.x1, cur.x0 - q.x1 + 6), n = air(dy); if (dy > 10 || dy < -72 || n < 0 || edge > n * 2) continue; const v = 100 + dy - edge * 0.3; if (v > bs) { bs = v; best = { q, at: q, n }; } }
        }
        const ice = L.iceBlk && [...L.iceBlk.values()].find((b) => Math.floor(b.y / T) === frow && Math.abs(b.x + 8 - cx) < 7 * T);
        if (ice && a0.seed % 2 && !P.rideM) { m.iceX = ice.x; best = null; tx = ice.x + 8; if (Math.abs(ice.x + 8 - cx) < 24 && m.f % 14 === 0) fire = true; }   /* (every other robot kicks the door of ice in) */
        if (best && P.rideM && cur && topOf(cur) < best.at.y - 8 && best.at.y > B.summitY + 2) { best = null; }   /* this ride goes higher than that: stay on */
        if (a0.clumsy) { if (!m.hopOn) { m.hopOn = true; m.hopWait = m.f + 12 + Math.random() * 45; m.hopErr = (Math.random() - 0.5) * 26; } if (m.f < m.hopWait) best = null; }   /* (he looks first, and does not land where he meant to) */
        m.hopT = best && best.q;
        if (best) {
          const at = best.at, want = Math.max(at.x0 + 10, Math.min(at.x1 - 10, cx)); tx = want; let ok = gapTo(at) < best.n * 1.7;
          if (at.k === 3 && cx > at.x0 - 9 && cx < at.x1 + 9) { tx = cx - at.x0 < at.x1 - cx && (!cur || cur.x0 < at.x0 - 8) || cur && cur.x1 < at.x1 + 8 ? at.x0 - 14 : at.x1 + 14; ok = false; }   /* out from under it first */
          else if (!ok && cur) tx = want > cx ? cur.x1 - 5 : cur.x0 + 5;
          if (!ok && cur && Math.abs(tx - cx) < 5) ok = !(at.k === 3 && cx > at.x0 - 9 && cx < at.x1 + 9);
          const roof = [P.x + 1, P.x + P.w - 1].some((x) => solid(Math.floor(x / T), Math.round(feet / T) - 2));   /* (no jump with a roof on his head: out first) */
          if (ok && roof && !P.rideM) { ok = false; tx = want; }
          if (ok) { wantJump = true; holdN = Math.min(40, 8.2 / G1); } else if (Math.abs(tx - cx) < 3) still = true;
        } else if (!ice && door != null && cx > door - T) tx = door - 2 * T;
        else if (!ice || !(a0.seed % 2)) {   /* (the ones that go round the door of ice stand still while they look, too) */
          const sp = m.hopF.filter((q) => q.k === 2 && Math.abs(q.y - feet) < 4 && cur && q.x1 >= cur.x0 - 4 && q.x0 <= cur.x1 + 4)[0];
          if (sp) tx = (sp.x0 + sp.x1) / 2; else { tx = cur ? Math.max(cur.x0 + 10, Math.min(cur.x1 - 10, P.rideM ? (cur.x0 + cur.x1) / 2 : cx)) : cx; if (Math.abs(tx - cx) < 5) still = true; }
        }
      } else {
        m.hopOn = false;
        if (P.vy < -8.6 && P.springy) { const hi = run.filter((q) => q.k === 1 && q.y < feet - 90 && feet - q.y < 230 && gapTo(q) < 130).sort((p, q) => p.y - q.y)[0]; if (hi) m.hopT = { y: hi.y, x0: hi.x0, x1: hi.x1, k: 1, id: hi }; }
        const q = m.hopT;
        if (q) { const at = seenAt(q, P.vy < 0 ? 14 : 5); tx = at.k === 3 && feet > at.y && cx < at.x0 - 6 ? at.x0 - 8 + (feet < at.y + 18 ? 14 : 0) : at.k === 3 && feet > at.y && cx > at.x1 + 6 ? at.x1 + 8 - (feet < at.y + 18 ? 14 : 0) : Math.max(at.x0 + 9, Math.min(at.x1 - 9, cx)) + (a0.clumsy ? m.hopErr || 0 : 0); if (Math.abs(tx - cx) < 3) still = true; } else still = true;
      }
    } else if (mode === 'climb') {
      /* a big Christmas climb: onto the highest floor or moving pad he can jump to from where he stands (twice, with the
         jingle boots); from a floor with nothing in reach, to a spring, or he waits (a pad comes, a sneeze throws him) */
      const B = bossB, T = g.T, reach = P.boots ? 100 : 62;
      if (!m.cpl || m.cplB !== B) {
        m.cplB = B; m.cpl = [];
        for (let r = Math.round(B.summitY / T); r < 12; r++) { let run = null; for (let c = Math.floor(B.x0 / T); c <= Math.floor(B.x1 / T); c++) { const t = L.g[(r + up) * L.w + c], k = t === 7 ? 1 : t === 6 ? 2 : 0; if (run && run.k !== k) { m.cpl.push(run); run = null; } if (k && !run) run = { k, y: r * T, x0: c * T, x1: 0 }; if (run) run.x1 = (c + 1) * T; } if (run) m.cpl.push(run); }
      }
      const pads = L.tw.movers.filter((q) => q.kind === 'pad' && !q.ride && !q.off && q.look !== 'arrow').map((q) => ({ y: q.y + q.dy * 14, x0: q.x + q.dx * 22, x1: q.x + q.w + q.dx * 22, pad: q }));
      const gap = (q) => Math.max(q.x0 + 8 - cx, cx - q.x1 + 8, 0);
      if (P.onGround) {
        const wt = B.look === 'wheel' ? B.C.w && !B.C.w[0].v ? B.C.tiers[1].y : B.C.w && !B.C.w[1].fixed && B.C.at >= 2 && !(B.C.w[1].v && Math.abs(feet - B.C.tiers[3].y) < 24) ? B.C.tiers[3].y : null : null;   /* the frozen wheel: never past a motor that still has to be cracked */
        const can = m.cpl.filter((q) => q.k === 1).concat(pads).filter((q) => (wt == null || q.y >= wt - 4) && q.pad !== P.rideM && q.y < feet - 8 && feet - q.y <= reach);
        if (B.look === 'wheel' && can.some((q) => !q.pad || q.pad.dy <= 0.05)) for (let i = can.length - 1; i >= 0; i--) if (can[i].pad && can[i].pad.dy > 0.05) can.splice(i, 1);   /* the wheel: never onto a cabin on its way down (round and round, once in thirty runs) */
        let best = null; for (const q of can) if (!best || (gap(q) < 84) > (gap(best) < 84) || ((gap(q) < 84) === (gap(best) < 84) && (q.y < best.y - 4 || (Math.abs(q.y - best.y) <= 4 && gap(q) < gap(best))))) best = q;
        if (B.look === 'giant' && B.C.at === 4 && !P.rideM) { best = null; tx = B.C.cx + 60; still = Math.abs(tx - cx) < 8; }   /* on his nose: wait for the sneeze */
        if (B.look === 'wheel' && B.C.w && (B.C.at === 1 || B.C.at === 3) && !P.rideM && Math.abs(feet - B.C.tiers[B.C.at].y) < 60 && !B.C.w[B.C.at === 3 ? 1 : 0].v) { best = null; tx = B.C.cx; if (Math.abs(cx - tx) < 16 && m.f - (m.lastPress || 0) > 30) { wantJump = true; holdN = 12; } still = !wantJump && Math.abs(cx - tx) < 10; }   /* a frozen motor: land on it */
        m.ctgt = best;
        if (P.rideM && B.look === 'wheel' && B.C.w && B.C.w[0].v && !B.C.w[1].v && !B.C.w[1].fixed && feet < B.C.tiers[3].y - 8) {   /* on a standing cabin over the second motor (the boots carried him there): nothing comes, down to the motor */
          m.ctgt = m.cpl.find((q) => Math.abs(q.y - B.C.tiers[3].y) < 6 && q.x0 < B.C.cx && q.x1 > B.C.cx) || null; tx = B.C.cx; const R = P.rideM; if ((tx > cx ? R.x + R.w - cx : cx - R.x) < 10) { wantJump = true; holdN = 22; }
        }
        else if (best) { tx = Math.max(best.x0 + 12, Math.min(best.x1 - 12, cx)); if (P.rideM && gap(best) > 84) tx = P.rideM.x + P.rideM.w / 2; else if (gap(best) < 60 || (B.look === 'wheel' && B.C.at >= 2 && B.C.w && !B.C.w[1].v && P.rideM && Math.abs(tx - cx) > 8 && (cx - P.rideM.x < 8 || P.rideM.x + P.rideM.w - cx < 8))) { wantJump = true; holdN = 26; } else if (B.look === 'wheel' && B.C.at >= 2 && B.C.w && !B.C.w[1].v && P.rideM) { }   /* (a frozen wheel brings no cabin closer: to the edge of this one, and jump) */  else if (P.rideM) { tx = P.rideM.x + P.rideM.w / 2; } }
        else if (P.rideM) tx = P.rideM.x + P.rideM.w / 2;
        else { const sp = m.cpl.filter((q) => q.k === 2 && Math.abs(q.y - feet) < 4).sort((a, b) => gap(a) - gap(b))[0]; if (sp) tx = (sp.x0 + sp.x1) / 2; else if (!(B.look === 'giant' && B.C.at === 4) && !(B.look === 'wheel' && wantJump) && Math.abs(tx - cx) < 8) still = true; }
      } else {
        if (P.vy < -9.6 && !m.cflung) { m.cflung = true; const hi = m.cpl.filter((q) => q.k === 1 && q.y < feet - 40 && feet - q.y < 190).sort((a, b) => a.y - b.y)[0]; m.ctgt = hi || m.ctgt; }
        const q = m.ctgt; if (q) { const p = q.pad ? { x0: q.pad.x, x1: q.pad.x + q.pad.w, y: q.pad.y } : q; tx = Math.max(p.x0 + 10, Math.min(p.x1 - 10, cx)); const over = P.vy > 0 && feet <= p.y && cx > p.x0 && cx < p.x1;   /* coming down right on top of it: no second jump (that press made him hop on the spot for ever) */ if (P.airJumps > 0 && P.vy > -0.6 && !over && feet > p.y - 14 && feet - p.y < 60 && m.f - (m.lastPress || 0) > 10) press(m, input, 22); } else still = true;
      }
      if (P.onGround) m.cflung = false;
      const I = B.C.ice; if (I && Math.abs(I.x - cx) < 13 && P.onGround && !wantJump) { tx = cx + (I.x < cx ? 30 : -30); still = false; }
    } else if (mode === 'cfight') {
      /* the character at the top of a big climb: each has its own way to win */
      const B = bossB, C = B.C, f = C.f, T = g.T, wl = B.x0 + 12, wr = B.gateCol * T - 12;
      m.bossInfo = (f && f.st) + ':h' + B.hits;
      if (B.look === 'giant') {
        const A = C.pads.arrow, ax = A.x + 64;
        if (P.rideM === A) { if (!m.crun || Math.abs(cx - ax) > 40) m.crun = cx < ax ? 1 : -1; tx = cx + m.crun * 60; }
        else if (f.st === 'open') { const s2 = cx < ax ? -38 : 38; tx = ax + s2; if (Math.abs(tx - cx) < 14 && P.onGround) { wantJump = true; holdN = 18; } }
        else {
          const spots = [0, 30, -30, 60, -60, 92, -92, 124, -124].map((d) => cx + d).filter((x) => x > wl && x < wr && f.eggs.every((e) => Math.abs(e.x - x) > 17));
          tx = f.eggs.length ? (spots[0] == null ? cx : spots[0]) : Math.max(wl + 20, Math.min(wr - 20, ax + (cx < ax ? -80 : 80))); if (Math.abs(tx - cx) < 5) still = true;
        }
      }
      if (B.look === 'rocket') {   /* land on the numbers, biggest first, off a panel a spark is coming to; on the ride, through the rings */
        const F = C.fly, w = (B.gateCol * T - B.x0) / 5, mid = (k) => B.x0 + (k + 0.5) * w, at = Math.max(0, Math.min(4, Math.floor((cx - B.x0) / w)));
        if (F) { const G = F.ring, foe = F.things.find((q) => !q.hit && q.y > 10 && q.y < 150 && Math.abs(q.x - F.x) < 44), go = foe ? F.x + (F.x < foe.x ? -60 : 60) : G ? G.x : F.x; still = Math.abs(go + 0 - F.x - F.vx * 9) < 6; tx = cx + (go > F.x + F.vx * 9 ? 60 : -60); }
        else if (f.st === 'count') {
          const hot = (k) => f.burn[k] > 0 || f.shots.some((q) => q.k === k), k = f.num.indexOf(f.next), safe = [0, 1, 2, 3, 4].filter((q) => !hot(q)).sort((p, q) => Math.abs(mid(p) - cx) - Math.abs(mid(q) - cx));
          const to = k >= 0 && !(f.burn[k] > 0 || f.shots.some((q) => q.k === k && q.n - q.t < (at === k ? 26 : 999))) ? k : safe[0];   /* already on it with a spark still high up: there is time to hop on it first */
          tx = Math.max(B.x0 + 14, mid(to == null ? at : to)); if (Math.abs(tx - cx) < 14) { if (to === k && P.onGround && Math.abs(P.vx) < 1) { wantJump = true; holdN = 8; } else still = true; }   /* (he stops on it first: a hop at full speed sails past the number) */
          else if (hot(at) && f.burn[at] > 0 || [Math.sign(tx - cx)].some((d) => f.burn[at + d] > 0 && Math.abs(cx - (B.x0 + (d > 0 ? at + 1 : at) * w)) < 22)) { wantJump = true; holdN = 22; }
        } else still = true;
      }
      if (B.look === 'wheel') {   /* stand on the cracked ice (or in the middle of a panel); when she leaps, off it */
        const pk = f.pan.findIndex((q) => q === 1), k = pk >= 0 ? pk : Math.max(0, Math.min(5, Math.floor((cx - B.x0) / 72))), mid = B.x0 + k * 72 + 36;
        if (f.st === 'air') { const d = cx < f.aim ? -1 : 1, t2 = f.aim + d * 56; tx = t2 < wl || t2 > wr ? f.aim - d * 56 : t2; }
        else { tx = Math.max(wl + 8, Math.min(wr - 8, mid)); if (Math.abs(tx - cx) < 6) still = true; }
      }
      for (const wv of B.waves) if (Math.abs(wv.x - cx) < 32 && (cx - wv.x) * wv.vx > 0 && P.onGround && !P.rideM) { wantJump = true; holdN = 16; }
    } else if (mode === 'shaft') {
      const B = bossB;
      let best = null, bd = 1e9;
      for (const c of S.climbs) {
        if (c.x + T < B.x0 || c.x > B.x1) continue;
        if (Math.abs(c.bot - feet) <= T + 2 && c.top < feet - T) { const d = Math.abs(c.x + T / 2 - cx); if (d < bd) { bd = d; best = c; } }
      }
      if (best) { tx = best.x + T / 2; m.climbTo = best; if (Math.abs(tx - cx) < 4 && P.onGround) { still = true; wantJump = true; } }
      else tx = (B.x0 + B.x1) / 2;
      /* the tallest tree: a nut rolling at him on his own branch: jump it */
      for (const n of (B.tree && B.tree.nuts) || []) if (!n.fall && !n.hold && P.onGround && Math.abs(n.y - feet) < 14 && (cx - n.x) * n.vx > 0 && Math.abs(n.x - cx) < 38) { wantJump = true; still = false; holdN = 20; }
    }
    if (!S.bosses.length || mode === 'run') {
      /* the castle's summit after the fight: the goal (behind the gate) */
      if (L.goal) tx = Math.max(tx, (L.goal.tx + 1) * T);
    }
    /* the Christmas present-box puzzles: a shut wall of boxes, or a bridge that is not there yet: go and bonk the switch before it */
    if (L.tw && L.tw.circuit && mode === 'run') {
      const near = (c) => c > col && c - col < 12, over = (c) => S.hazards.some((Z) => c * T + 8 > Z.x0 && c * T + 8 < Z.x1);
      const shut = L.tw.onB.concat(L.tw.offB).filter(([c, r]) => near(c) && !over(c) && solid(c, r)).map((b) => b[0]);
      const gone = L.tw.onB.concat(L.tw.offB).filter(([c, r]) => near(c) && over(c) && !solid(c, r)).map((b) => b[0]);
      const at = Math.min(...shut, ...gone);
      if (at < 1e9) {
        const walls = L.tw.onB.concat(L.tw.offB).filter(([c, r]) => !over(c) && c < col && solid(c, r)).map((b) => b[0]), back = Math.max(-1, ...walls);
        const sw = Object.keys(L.tw.swAt).map((q) => q % L.w).filter((c) => c < at && c > back && at - c < 14).sort((a, b) => b - a)[0];
        if (sw != null) { tx = sw * T + T / 2; const swr = Math.min(...Object.keys(L.tw.swAt).filter((q) => q % L.w === sw).map((q) => Math.floor(q / L.w))); if (P.onGround && feet <= swr * T + 2) { if (Math.abs(tx - cx) < 34) tx = cx - 60; } else /* (he landed ON the switch: step down first) */ if (Math.abs(tx - cx) <= 4) { still = true; wantJump = true; holdN = 18; } }
      }
    }
    const Z0 = S.pz && k.puz ? k.puz() : null; m.pz = Z0;
    if (Z0 && Z0.shut) {   /* a puzzle room: the next move, worked out from what is on the wall */
      mode = m.mode = 'puzzle'; still = true;
      if (Z0.state === 'live' && !Z0.busy) {
        const h = Z0.kind + JSON.stringify(Z0.see); if (m.pzH !== h) { m.pzH = h; m.pzK = pzSolve[Z0.kind](Z0.see); }
        const b = m.pzK == null ? null : Z0.ctl.find((q) => q.k === m.pzK);
        if (b) { tx = b.x; const top = b.pad && feet <= Z0.fy - 30; still = Math.abs(tx - cx) <= (b.pad ? 7 : 5); if (!b.pad && P.onGround && feet <= Z0.fy - 40) { if (Math.abs(tx - cx) < 26) tx = b.x + 44; still = false; }   /* (in light gravity he can land ON the blocks: step down first) */
          else if (still && (P.onGround || top)) { wantJump = true; holdN = 18; } }
      }
      m.dbg = { tx: Math.round(tx), dir: still ? 0 : Math.sign(tx - cx), mode, kind: Z0.kind, move: m.pzK };
    }
    if (mode === 'run') { const t2 = toyKeys(g, m); if (t2) return t2.dir; }   /* TOYS OF CHRISTMAS WORLD 2 */
    for (const s of (L.tw && L.tw.signs) || []) if (s.kind === 'jump' && P.onGround && s.x - (P.x + P.w) > -2 && s.x - (P.x + P.w) < 20) { wantJump = true; holdN = 12; }   /* a low cable: hop over it */
    if (mode === 'run') { const q = t4Bot(g, m); if (q) return q.dir; }   /* the toys of Christmas World 4 */
    const w3 = mode === 'run' && L.s2.w3 ? toysW3(g, m, { cx, feet, frow, col }) : null;
    if (w3) { if (w3.tx != null) tx = w3.tx; if (w3.still) still = true; if (w3.jump) { wantJump = true; holdN = w3.jump; } if (w3.fire) fire = true; if (w3.down) down = true; if (w3.hold) m.hold = Math.max(m.hold, 2); }
    let dir = still ? 0 : tx > cx + 3 ? 1 : tx < cx - 3 ? -1 : 0;
    m.dbg = { tx: Math.round(tx), dir, mode, feet: Math.round(feet), climbTo: m.climbTo ? [m.climbTo.x / T, m.climbTo.top / T, m.climbTo.bot / T] : null };
    /* ---- held by something ---- */
    if (P.s2rope) {   /* a rope or the grappling hook: face the way on, let go on the forward swing */
      const R = P.s2rope, f = dir || 1, v = R.om * R.r * f;   /* v: how fast the rope moves the way on */
      const push = Math.abs(R.om) < 0.002 ? (R.th > 0 ? -1 : 1) : Math.sign(R.om);   /* with the swing, back and forth: it grows (the real rope, 2026-11-14) */
      input.left = push < 0; input.right = push > 0; input.jump = false; input.up = false; input.down = !R.ring;
      if (R.t > 14 && v > (R.ring ? 2.2 : 3.1) && R.th * f > 0.25) { input.jumpBuf = 8; input.down = false; input.left = f < 0; input.right = f > 0; }
      return dir;
    }
    if (P.s2bar) { input.left = dir < 0; input.right = dir >= 0; input.jump = false; input.down = false; return dir; }
    if (P.s2climb) {   /* a ladder or vine: up (hold JUMP), off sideways only when it is not the way */
      const C = P.s2climb, upWay = m.climbing && (mode === 'shaft' || m.climbing === C);
      input.left = input.right = false; input.down = false;
      if (upWay || mode === 'shaft') { input.jump = true; }
      else { input.jump = true; if (m.f - (m.climbStart || 0) > 240) { input.right = dir >= 0; input.left = dir < 0; input.jumpBuf = 8; } }   /* jump off: an arrow with a fresh JUMP tap (an arrow with JUMP held climbs on) */
      return dir;
    }
    m.climbing = mode === 'shaft' ? m.climbTo : (m.climbing && P.onGround && Math.abs(feet - m.climbFeet) > 2 * T ? null : m.climbing);
    /* ---- swimming ---- */
    const wet = S.water.find((r) => cx >= r.x0 && cx < r.x1 && cy >= r.y0 && cy < r.y1);
    if (wet) {
      input.left = dir < 0; input.right = dir > 0; input.down = false;
      const nearBank = dir > 0 ? wet.x1 - cx < 3 * T : cx - wet.x0 < 3 * T;
      /* a stroke when he sinks; at the far bank, a stroke at the surface jumps him out */
      if (m.f - (m.lastPress || 0) > 5 && ((nearBank && P.y < wet.y0 + 6) || P.vy > 0.3)) press(m, input, 8);
      input.jump = m.hold > 0; if (m.hold > 0) m.hold--;
      return dir;
    }
    /* ---- on the ground or in the air ---- */
    const front = dir > 0 ? P.x + P.w : P.x;
    if (P.onGround && dir) {
      const fx = Math.floor((front + dir * 3) / T);
      /* a wall in front of his feet: how tall? */
      let hgt = 0; for (let r = frow; r >= frow - 20 && solid(fx, r); r--) hgt++;
      const board = (L.boards && L.boards.size && L.boards.has((frow + up) * L.w + fx)) || !!(L.iceBlk && L.iceBlk.has((frow + up) * L.w + fx));
      if (board) { fire = true; }
      else if (hgt > 0 && hgt <= 4) { wantJump = true; holdN = 18; }
      else if (hgt > 4) {
        /* too tall to jump: a ladder or vine by it? else wall-jump */
        const c = S.climbs.find((c2) => Math.abs(c2.x + T / 2 - cx) < 3 * T && c2.bot >= feet - 2 && c2.top < feet - T);
        if (c) { tx = c.x + T / 2; dir = Math.abs(tx - cx) < 3 ? 0 : tx > cx ? 1 : -1; m.climbing = c; m.climbFeet = feet; if (!dir) { wantJump = true; m.climbStart = m.f; } }
        else { wantJump = true; holdN = 18; m.wallJump = m.f; }
      }
      /* a hazard trench ahead: jump at its edge */
      const hz = w3 && w3.noHaz ? null : hazardAhead(S, P, dir, T);
      if (hz) {
        const [Z, d] = hz, speed = Math.abs(P.vx);
        if (a0.clumsy && m.slopZ !== Z) { m.slopZ = Z; m.slop = Math.random() * 26 - 4; }
        if (d <= Math.max(3, speed * 2.2) + (a0.clumsy ? m.slop : 0) && d > -P.w + 2) { wantJump = true; holdN = a0.clumsy ? 14 + Math.floor(Math.random() * 9) : 22; m.overZ = Z; }
      }
      /* a foe in front: jump on it */
      if (m.f % 3 === 0) m.foesNow = k.foes();
      if (a0.clumsy && m.f % 40 === 0) m.see = 14 + Math.random() * 24;   /* (sometimes he sees an enemy late) */
      for (const f of m.foesNow || []) if (f.alive && (f.x - P.x) * dir > 0 && Math.abs(f.x - P.x) < (a0.clumsy ? m.see || 34 : 34) && Math.abs(f.y - P.y) < 24) { if (S.hazards.some((Z) => { const d = dir > 0 ? Z.x0 - (P.x + P.w) : P.x - Z.x1; return d > 12 && d < 150; })) { if (Math.abs(f.x - P.x) < 26) fire = true; } else wantJump = true; break; }   /* (a pit right behind him: a jump at him would end in it, so a kick) */
      /* a low ceiling: never jump into it (the tunnel crawl handles it) */
      if (solid(col, frow - 1) || solid(col, frow - 2)) { if (!fire && hgt <= 1) wantJump = wantJump && !solid(col, frow - 1); }
    }
    if (!P.onGround) {
      /* the grappling hook: JUMP near a gold ring ahead */
      if (S.rings.length && !(P.s2ropeCd > 0) && m.f - (m.lastPress || 0) > 6) {
        for (const R of S.rings) if (R !== P.s2ringLast && (R.x - cx) * (dir || 1) > 0 && R.y < P.y - 4 && Math.hypot(R.x - cx, R.y - P.y) < 90) { press(m, input, 8); break; }
      }
      /* the dash kick over a wide trench */
      if (S.dash && !P.s2dashUsed && P.vy > -1.2) {
        const Z = S.hazards.find((z) => cx > z.x0 - 2 * T && cx < z.x1);
        if (Z && (dir > 0 ? Z.x1 - cx : cx - Z.x0) > 2.5 * T && feet > Z.y0 - 6 * T) fire = true;
      }
      /* the wall jump: a wall at his side in the air */
      if (m.wallJump && m.f - m.wallJump < 600 && P.s2wallT > 0 && P.vy > -1.5 && m.f - (m.lastPress || 0) > 8) press(m, input, 14);
    }
    if (S.toy1 && L.t1 && mode === 'run') { const q = { dir, jump: wantJump, holdN, fire }; toyW1(g, m, q); dir = q.dir; wantJump = q.jump; holdN = q.holdN; fire = q.fire; }   /* TOYS OF CHRISTMAS WORLD 1 */
    /* up on a shelf against a wall too high to jump, with open floor under both: step back off the shelf and run underneath */
    if (mode === 'run' && dir && !P.rideM) {
      if (m.offF && (feet > m.offF + 6 || m.f - m.offAt > 90)) m.offF = 0;
      if (!m.offF && P.onGround) {
        const fr = Math.round(feet / T), fc = Math.floor(cx / T), wc = Math.floor((dir > 0 ? P.x + P.w + 3 : P.x - 3) / T);
        if (tileAt(fc, fr) === 7 && solid(wc, fr - 1)) {
          let top = fr - 1; while (top > fr - 9 && solid(wc, top - 1)) top--;
          let fl = fr + 1; while (fl < fr + 5 && !solid(fc, fl)) fl++;
          if (feet - top * T > 64 && solid(fc, fl) && !solid(wc, fl - 1)) { m.offF = feet; m.offAt = m.f; }
        }
      }
      if (m.offF) { dir = -dir; wantJump = false; m.hold = 0; }
    }
    if (wantJump && P.onGround && m.f - (m.lastPress || 0) > 10) press(m, input, holdN);
    /* hold JUMP: a full jump; in France also the glide while falling over a trench or a drop */
    let hold = m.hold > 0; if (m.hold > 0) m.hold--;
    if (S.glide && !P.onGround && P.vy > 0.5 && !noJumpHold && mode === 'run') hold = true;   /* (never in a fight: a glide floats him past the stomp) */
    if (mode === 'shaft' && m.climbing && !P.onGround) hold = true;
    input.jump = hold;
    input.left = dir < 0; input.right = dir > 0;
    input.fireHeld = false; input.runHeld = false;
    if (fire && m.f - (m.lastFire || 0) > 12) { input.fireBuf = 10; m.lastFire = m.f; }
    input.down = down;
    return dir;
  }

  /* ---- a level ---- */
  bot.start = (a) => {
    const g0 = G(), progress = g0.progress;
    a0 = a;
    progress.pets.ids = ['cat1', 'dog1', 'cat2', 'dog2', 'cat3', 'cat4'];
    progress.pets.equippedCat = a.cat; progress.pets.equippedDog = a.dog; progress.pets.soloCat = false; progress.pets.soloDog = false;
    seed(a.seed);
    k.storyStop();
    if (a.tough) k.tough(a.tough);   /* --tough easy | medium | hard */
    const info = k.playLevel(a.id);
    if (!info) return { error: 'level did not load: ' + JSON.stringify(k.levelProblems()) };
    k.freeze(true);
    const g = G();
    g.setFrame(0); seed(a.seed);
    const audit = k.s2audit();
    const st = k.state();
    bot.m = { f: 0, hold: 0, lastPress: -99, lastFire: -99, god: !!a.god, best: -1e9, bestY: 1e9, hitsSeen: 0, noProg: 0, stuck: [], stuckNow: false, recover: 0, recN: 0,
      deaths0: g.deaths, hp: g.P.hp, hearts: 0, falls: 0, fallAt: [], liveIssues: [], trace: a.trace ? [] : null, offers: [], stuckTotal: 0, gaveUp: false, cols: g.L.w, spawn: { x: Math.round(g.P.x), y: Math.round(g.P.y) }, modes: {} };
    pet.on = true; pet.stats = {};
    return { audit, candlesTotal: st.totalCandles, cols: g.L.w, spawn: bot.m.spawn, goal: g.L.goal ? { tx: g.L.goal.tx, ty: g.L.goal.ty } : null };
  };
  bot.run = (n) => {
    const m = bot.m;
    k.freeze(false);
    let g = G();
    for (let i = 0; i < n; i++) {
      g = G();
      const { P, L, input } = g;
      if (!L || !L.s2 || L.cleared) break;
      const ask = document.getElementById('glitchyAsk');
      if (ask && !ask.hidden) {   /* Glitchy's help offer (5 falls in one spot): the robot says no, and it is written down */
        m.offers.push({ x: Math.round(P.x), y: Math.round(P.y), f: m.f });
        w.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyN', key: 'n' }));
        w.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyN', key: 'n' }));
      }
      if (m.god) P.inv = Math.max(P.inv, 9e5);
      m.f++;
      /* progress: farther right, higher up (a shaft), a boss stomp */
      const hits = L.s2.bosses.reduce((s, B) => s + (B.hits || 0) + (B.state === 'friend' ? 10 : 0) + (B.state === 'done' ? 10 : 0), 0);
      const cxp = P.x + P.w / 2, fy = P.y + P.h;
      let prog = false;
      if (cxp > m.best + 6) { m.best = cxp; prog = true; }
      if ((m.mode === 'shaft' || m.mode === 'climb' || m.mode === 'hop') && fy < m.bestY - 6) { m.bestY = fy; prog = true; }
      if (hits > m.hitsSeen) { m.hitsSeen = hits; prog = true; } else if (hits < m.hitsSeen) m.hitsSeen = hits;   /* a lost fight starts over */
      if (m.f % 30 === 0) { const si = k.storyInfo(); m.holdNow = si.hold; m.talkWait = L.s2.bosses.some((B) => B.state === 'friend' && B.lockGoal) && k.s2().locked; }
      if (m.talkWait) { m.talkFrames = (m.talkFrames || 0) + 1; if (m.talkFrames % 30 === 0) { m.yield = true; } }   /* the castle's exit waits for its rescue lines (real-time talk): let real time pass */
      const cB = L.s2.bosses.find((q) => q.C); if (cB && cB.state === 'fight') { const v = cB.hits * 10 + ((cB.C.f && cB.C.f.run) || 0); if (v > (m.cbest == null ? -1 : m.cbest) + 0.01) { m.cbest = v; m.noProg = 0; } }   /* a turn of the arrow is progress too */
      if ((m.mode === 'climb' || m.mode === 'hop') && P.onGround && fy > m.bestY + 160) { m.bestY = fy; prog = true; }   /* he fell a long way down a climb: he climbs again from there (not "stuck" until he beats his old best) */
      const pz = m.pz; if (pz) { m.pzRooms = m.pzRooms || {}; const q = m.pzRooms[pz.kind] = m.pzRooms[pz.kind] || { f0: m.f, moves: 0 }; if (pz.state === 'live') q.f = m.f - q.f0; if ((pz.moves > q.moves || (pz.see && pz.see.playing) || pz.state !== 'live') && pz.moves < 260) { m.noProg = 0; m.farF = m.f; } q.moves = pz.moves; q.tries = pz.tries; q.hint = pz.hint; q.state = pz.state; }   /* a move in a puzzle room is progress */
      if (prog || m.holdNow || m.talkWait || P.dead) { m.noProg = 0; m.recover = 0; } else m.noProg++;
      if (m.noProg === STUCK_FRAMES_) {
        const where = { x: Math.round(P.x), y: Math.round(P.y), col: Math.floor(cxp / g.T), row: Math.floor((fy - 1) / g.T), f: m.f, mode: m.mode, ground: !!P.onGround,
          rope: !!P.s2rope, bar: !!P.s2bar, climb: !!P.s2climb, swim: !!P.s2swim, hp: P.hp, best: Math.round(m.best), robot: m.dbg || null };
        m.stuck.push(where); m.stuckNow = true; m.recover = ['crab', 'mole', 'cfight'].includes(m.mode) ? 0 : 1;   /* in a boss fight the robot keeps fighting (a stomp is the progress) */
      }
      if (cxp > (m.far || -1e9) + 6 || ((m.mode === 'shaft' || m.mode === 'climb' || m.mode === 'hop') && fy < (m.farY || 1e9) - 6) || prog && hits > 0) { m.far = Math.max(m.far || -1e9, cxp); if ((m.mode === 'shaft' || m.mode === 'climb' || m.mode === 'hop')) m.farY = Math.min(m.farY || 1e9, fy); m.farF = m.f; }
      if (m.noProg >= GIVE_UP_ || m.f - (m.farF || 0) > 2 * GIVE_UP_) { m.gaveUp = true; m.gaveUpWhy = m.noProg >= GIVE_UP_ ? 'no progress' : 'keeps falling back (no new ground for ' + Math.round(2 * GIVE_UP_ / 60) + ' s)'; break; }
      if (L.arena && !P.dead && (L.arena.state === 'fight' || L.arena.state === 'friend')) {   /* a boss arena (the Christmas levels): the game's own arena bot fights it */
        const h0 = P.hp; k.arenaBot(10); m.f += 9; m.modes.arena = (m.modes.arena || 0) + 1; m.noProg = 0; m.farF = m.f;
        const p1 = G().P; if (p1.hp < h0) m.hearts += h0 - p1.hp;
        m.arenaTries = L.arena.tries;
        if (m.f >= MAX_FRAMES_) break;
        continue;
      }
      let dir;
      if (m.recover) {   /* stuck: try something else for a while (back off and take a run-up, jump the other way, let go) */
        const r = m.noProg - STUCK_FRAMES_, kind = Math.floor(r / 150) % 4, t = r % 150;
        input.fireHeld = false; input.runHeld = false; input.down = false; input.fireBuf = 0;
        if (kind === 0) { input.left = t < 40; input.right = t >= 40; if (t === 60) input.jumpBuf = 8; input.jump = t >= 60 && t < 84; }
        else if (kind === 1) { input.left = false; input.right = true; if (t % 30 === 0) input.jumpBuf = 8; input.jump = t % 30 < 20; }
        else if (kind === 2) { input.left = false; input.right = t > 30; input.down = t < 10; input.jump = false; if (t === 50) input.fireBuf = 10; }
        else { input.right = false; input.left = t < 70; if (t % 35 === 0) input.jumpBuf = 8; input.jump = t % 35 < 22; }
        dir = 0;
      } else dir = decide(g, m);
      m.modes[m.mode] = (m.modes[m.mode] || 0) + 1;
      const hp0 = P.hp, y0 = P.y, dead0 = !!P.dead;
      g.update(1 / 60);
      const g2 = G();
      if (g2.P.hp < hp0 && !g2.P.dead) { m.hearts += hp0 - g2.P.hp; (m.hurtAt = m.hurtAt || []).push([Math.round(g2.P.x), Math.round(g2.P.y), m.mode, m.f, ['crab', 'mole', 'cfight'].includes(m.mode) ? m.bossInfo : '']); }
      if (g2.P.y - y0 > 40 && !dead0 && !g2.P.dead && !g2.P.s2dash) { m.falls++; if (m.fallAt.length < 12) m.fallAt.push({ x: Math.round(P.x), y: Math.round(y0), f: m.f }); }   /* a hazard touch drops him off the bottom of the picture (the pit rule) */
      if (m.trace && m.f % 15 === 0 && m.trace.length < 4000) m.trace.push([m.f, Math.round(g2.P.x), Math.round(g2.P.y), m.mode, m.dbg ? m.dbg.dir : null, m.dbg ? m.dbg.tx : null, g2.P.hp, g2.P.onGround ? 1 : 0, g2.P.s2rope ? 'R' : g2.P.s2bar ? 'B' : g2.P.s2climb ? 'C' : g2.P.s2swim ? 'W' : '', m.recover ? 'REC' : '', m.mode === 'crab' ? m.bossInfo : '']);
      if ((dead0 && !g2.P.dead) || g2.P.y - y0 > 40 || y0 - g2.P.y > 40) { m.best = g2.P.x + g2.P.w / 2; m.bestY = g2.P.y + g2.P.h; }   /* back at a checkpoint or safe ground: progress counts from here */
      if (m.f >= MAX_FRAMES_) break;
      if (m.stuckNow) break;   /* the caller may take a screenshot of the stuck spot */
      if (m.yield) { m.yield = false; m.yielded = true; break; }
    }
    k.freeze(true);
    g = G();
    if (g.L && g.L.s2 && !g.L.cleared) {   /* the audit again during play: a foe that walked into a wall (not the pass rule: that is the audit at the start) */
      const au = k.s2audit();
      for (const q of (au && au.issues) || []) { const key = q.join(','); if (!m.liveIssues.some((x) => x.key === key) && m.liveIssues.length < 20) m.liveIssues.push({ key, f: m.f, issue: q }); }
    }
    const st = k.state();
    const talk = !!m.yielded; m.yielded = false;
    return { talk, f: m.f, cleared: !!(g.L && g.L.cleared), x: Math.round(g.P.x), y: Math.round(g.P.y), stuckNow: m.stuckNow, gaveUp: m.gaveUp, done: !!(g.L && g.L.cleared) || m.gaveUp || m.f >= MAX_FRAMES_, candles: st.candles, mode: m.mode };
  };
  bot.shotReady = () => { bot.m.stuckNow = false; const g = G(); g.draw(); return true; };
  bot.end = () => {
    const m = bot.m, g = G();
    pet.on = false;
    const pets = Object.values(pet.stats).map((s) => ({ id: s.id, kind: s.kind, frames: s.frames, inWallFrames: s.inWallFrames, floatingFrames: s.floatingFrames, pitFrames: s.pitFrames, first: s.first }));
    const st = k.state();
    return { frames: m.f, cleared: !!(g.L && g.L.cleared), deaths: g.deaths - m.deaths0, heartsLost: m.hearts, falls: m.falls, fallAt: m.fallAt, hurtAt: m.hurtAt || [], trace: m.trace, stuck: m.stuck, gaveUp: m.gaveUp, gaveUpWhy: m.gaveUpWhy || null, helpOffers: m.offers, auditDuringPlay: m.liveIssues.map((x) => ({ f: x.f, issue: x.issue })),
      candles: st.candles, candlesTotal: st.totalCandles, end: { x: Math.round(g.P.x), y: Math.round(g.P.y), col: Math.floor((g.P.x + g.P.w / 2) / g.T), best: Math.round(m.best), cols: m.cols },
      bosses: g.L && g.L.s2 ? g.L.s2.bosses.map((B) => ({ kind: B.kind, state: B.state, hits: B.hits })) : [], goalLocked: g.L && g.L.s2 ? k.s2().locked : null, talkQueue: k.storyInfo().queue.length,
      modes: m.modes, puzzles: m.pzRooms || null, pets, s2stats: g.L && g.L.s2 ? JSON.parse(JSON.stringify(g.L.s2.stats)) : null };
  };
}

/* ---------------------------------------------------------------- run */
async function waitHttp(url, ms) {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try { const r = await fetch(url); if (r.ok) return true; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 200));
  }
  return false;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PAIRS = [['cat2', 'dog1'], ['cat3', 'dog2'], ['cat4', 'dog1'], ['cat2', 'dog2']];

async function main() {
  const all = levelIds().concat(Array.from({ length: 29 }, (_, k) => 'xmas-' + (k + 1)).concat(Array.from({ length: 8 }, (_, k) => 'ny-' + (k + 1))).filter((id) => (argVal('--levels') || '').split(',').includes(id)));   /* the Christmas and New Year's Eve levels: only when asked for by name */
  const only = argVal('--levels') ? argVal('--levels').split(',') : null;
  const shotsDir = argVal('--shots') ? resolve(argVal('--shots')) : null;
  const OUT = resolve(argVal('--out') || (only ? join(OUT_DIR, 'sweep-partial.json') : DEFAULT_OUT));
  const levels = only || all;
  for (const id of levels) if (!all.includes(id)) throw new Error('not a Season 2 level: ' + id);
  const before = hashes();
  const require = createRequire(join(ROOT, 'app', 'package.json'));
  const { chromium } = require('@playwright/test');
  const server = spawn(process.execPath, [join(ROOT, 'tools', 'preview-server.mjs'), '--root', ROOT, '--port', String(PORT)], { stdio: 'ignore' });
  let browser = null;
  const t0 = Date.now();
  try {
    if (!(await waitHttp(`http://127.0.0.1:${PORT}/index.html`, 15000))) throw new Error('preview server did not start on port ' + PORT);
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
    let cur = '(page load)';
    const errs = {};
    const add = (kind, msg) => { (errs[cur] = errs[cur] || { page: [], console: [] })[kind].push(msg.slice(0, 400)); };
    page.on('pageerror', (e) => add('page', e.message));
    page.on('console', (m) => { if (m.type() === 'error') add('console', m.text()); });
    await page.goto(`http://127.0.0.1:${PORT}/index.html?devtools=1`);   /* the normal game (Season 2 is in it since 2026-11-12) */
    await page.waitForFunction(() => !!window.__k11 && window.KinanLevels && window.KinanLevels.ready, null, { timeout: 30000 });
    const src = `(${pageInstall.toString()})();`.replace(/STUCK_FRAMES_/g, String(STUCK_FRAMES)).replace(/GIVE_UP_/g, String(GIVE_UP_FRAMES)).replace(/MAX_FRAMES_/g, String(MAX_FRAMES));
    await page.addScriptTag({ path: join(ROOT, 'tools', 'late-bots.js') });   /* the players for the bosses of Worlds 12 to 15 */
    await page.addScriptTag({ content: src });
    if (!(await page.evaluate(() => !!window.__s2bot))) throw new Error('the robot could not be installed (are the __k11 dev hooks there?)');
    let results = {}, resumed = 0;
    const PROGRESS = join(OUT_DIR, 'sweep-progress.json');
    if (args.includes('--resume') && !only && existsSync(PROGRESS)) {
      const pr = JSON.parse(readFileSync(PROGRESS, 'utf8'));
      if (JSON.stringify(pr.hashes) === JSON.stringify(before)) { results = pr.levels || {}; resumed = Object.keys(results).length; console.log(`resuming: ${resumed} level(s) already played on this code`); }
      else console.log('sweep-progress.json is from other code: starting over');
    }
    for (let n = 0; n < levels.length; n++) {
      const id = levels[n], pair = PAIRS[n % PAIRS.length];
      if (results[id]) continue;   /* (--resume: played already on this same code) */
      const tries = [];
      for (const god of args.includes('--god') ? [true] : [false, true]) {
        cur = id;
        const t1 = Date.now();
        const s = await page.evaluate((a) => window.__s2bot.start(a), { id, cat: pair[0], dog: pair[1], seed: 2000 + all.indexOf(id) + SEED_ * 1000, god, trace: args.includes('--trace'), clumsy: args.includes('--clumsy'), tough: args.includes('--tough') ? args[args.indexOf('--tough') + 1] : null });
        if (s.error) throw new Error(`${id}: ${s.error}`);
        let r, guard = 0, shots = [];
        do {
          r = await page.evaluate((b) => window.__s2bot.run(b), BATCH);
          if (r.stuckNow) {
            if (shotsDir && !god && shots.length < 3) {
              await page.evaluate(() => window.__s2bot.shotReady());
              mkdirSync(shotsDir, { recursive: true });
              const file = join(shotsDir, `stuck-${id}-x${r.x}-y${r.y}.png`);
              await page.screenshot({ path: file });
              shots.push(relative(ROOT, file).split('\\').join('/'));
            } else await page.evaluate(() => { window.__s2bot.m.stuckNow = false; });
          }
          if (r.talk) await page.evaluate(() => window.__k11.freeze(false));   /* (2026-12-23: with the menu open no Christmas line is said, so the exit would never open) */
          await sleep(r.done ? 0 : r.talk ? 500 : 40);   /* real time for the talk timers (a castle's rescue lines: game time at real speed) */
          if (r.talk) await page.evaluate(() => window.__k11.freeze(true));
        } while (!r.done && ++guard < 2000);
        const e = await page.evaluate(() => window.__s2bot.end());
        tries.push(Object.assign({ god, seconds: Math.round((Date.now() - t1) / 1000), audit: s.audit, goal: s.goal, spawn: s.spawn, shots }, e));
        if (e.cleared) break;
      }
      const first = tries[0], last = tries[tries.length - 1];
      const er = errs[id] || { page: [], console: [] };
      results[id] = {
        cleared: first.cleared, clearedGod: !first.cleared && last.god ? last.cleared : null,
        frames: first.frames, deaths: first.deaths, heartsLost: first.heartsLost, falls: first.falls, fallAt: first.fallAt, hurtAt: first.hurtAt, stuck: first.stuck, gaveUp: first.gaveUp, gaveUpWhy: first.gaveUpWhy, helpOffers: first.helpOffers,
        candles: first.candles, candlesTotal: first.candlesTotal, bosses: first.bosses, goalLocked: first.goalLocked, auditDuringPlay: first.auditDuringPlay, talkQueue: first.talkQueue, audit: first.audit, end: first.end, goal: first.goal, spawn: first.spawn, shots: first.shots,
        pageErrors: er.page, consoleErrors: er.console, pets: first.pets, modes: first.modes, puzzles: first.puzzles, s2stats: first.s2stats, trace: first.trace || undefined,
        godTry: last.god ? { cleared: last.cleared, frames: last.frames, deaths: last.deaths, falls: last.falls, stuck: last.stuck, end: last.end } : null
      };
      const R = results[id], pw = R.pets.reduce((s, p) => s + p.inWallFrames, 0), pf = R.pets.reduce((s, p) => s + p.floatingFrames, 0), pp = R.pets.reduce((s, p) => s + p.pitFrames, 0);
      if (!only) { mkdirSync(OUT_DIR, { recursive: true }); writeFileSync(PROGRESS, JSON.stringify({ hashes: before, levels: results })); }
      console.log(`${id.padEnd(10)} ${R.cleared ? 'CLEARED' : R.clearedGod ? 'GOD-ONLY' : 'NOT-CLEARED'} frames ${String(R.frames).padStart(5)} deaths ${R.deaths} falls ${R.falls} hearts ${R.heartsLost} stuck ${R.stuck.length}${R.stuck.length ? ' @' + R.stuck.map((q) => `(${q.x},${q.y})`).join('') : ''} candles ${R.candles}/${R.candlesTotal} audit ${auditCount(R.audit)} auditInPlay ${(R.auditDuringPlay || []).length} pageErr ${R.pageErrors.length} consoleErr ${R.consoleErrors.length} pets wall ${pw} float ${pf} pit ${pp}${R.helpOffers.length ? ' helpOffers ' + R.helpOffers.length : ''}`);
    }
    const after = hashes();
    if (JSON.stringify(after) !== JSON.stringify(before)) throw new Error('the code changed while the sweep ran: results not saved');
    const saved = { tool: 'tools/s2-sweep.mjs', when: new Date().toISOString(), seconds: Math.round((Date.now() - t0) / 1000), partial: !!only || args.includes('--god'), hashes: after,
      rule: 'pass = every level cleared by the robot without god mode, 0 page errors, 0 s2audit problems (unreach + issues)', loadErrors: errs['(page load)'] || null, levels: results };
    const fails = judge(saved, levels);
    saved.pass = !only && fails.length === 0; saved.failures = fails;
    const tot = { levels: levels.length, cleared: levels.filter((i) => results[i].cleared).length, godOnly: levels.filter((i) => results[i].clearedGod).length,
      notCleared: levels.filter((i) => !results[i].cleared && !results[i].clearedGod).length, deaths: levels.reduce((s, i) => s + results[i].deaths, 0),
      stuckSpots: levels.reduce((s, i) => s + results[i].stuck.length, 0), pageErrors: levels.reduce((s, i) => s + results[i].pageErrors.length, 0),
      consoleErrors: levels.reduce((s, i) => s + results[i].consoleErrors.length, 0), auditProblems: levels.reduce((s, i) => s + auditCount(results[i].audit), 0),
      candles: levels.reduce((s, i) => s + results[i].candles, 0), candlesTotal: levels.reduce((s, i) => s + results[i].candlesTotal, 0) };
    saved.totals = tot; saved.resumedLevels = resumed;
    mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, JSON.stringify(saved, null, 1));
    if (!only && existsSync(join(OUT_DIR, 'sweep-progress.json'))) unlinkSync(join(OUT_DIR, 'sweep-progress.json'));   /* (the whole sweep is saved: the progress file is done) */
    console.log(`\nsaved ${relative(ROOT, OUT)} in ${saved.seconds}s (${levels.length} levels${only ? ', PARTIAL' : ''})`);
    console.log('totals: ' + JSON.stringify(tot));
    if (fails.length) { console.log(`FAIL (${fails.length}):\n  ` + fails.join('\n  ')); process.exitCode = 1; } else console.log('PASS');
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
