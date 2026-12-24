import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/* THE PUZZLE ROOMS (2026-12-23, Shad: "he likes puzzles"). Every room is dealt anew on every play; this takes the plain rules
   out of index.html and proves, by trying everything, that a deal can always be solved and that he can never get stuck in one. */
type S = Record<string, unknown> & { done?: boolean };
type Kind = { make: (r: () => number, lv: number) => S; act: (s: S, k: unknown, r?: () => number) => string; back: (s: S) => void; next?: (s: S) => unknown; moves?: (s: S) => unknown[]; key?: (s: S) => string };
type Help = { hint: number; on: boolean; told: boolean; offer: boolean };
type Rules = { kinds: Record<string, Kind> & { socks: Kind & { fits: (s: S) => unknown[] }; elves: Kind & { can: (s: S) => number[] }; clocks: Kind & { next5: (r: number[]) => number[] }; bake: Kind & { left: (s: S) => number[][] }; beam: Kind & { trace: (s: S) => { hit: boolean } }; case: Kind & { fits: (row: number[], cards: unknown[]) => number[] } };
  way: (k: string, s: S) => unknown[] | null; help: (h: Help, ev: string, free?: boolean) => string; next: (k: string, s: S) => unknown; copy: (s: S) => S; all: string[] };
const html = readFileSync(join(process.cwd(), '..', 'index.html'), 'utf8');
const part = /\/\* PZ RULES START \*\/([\s\S]*?)\/\* PZ RULES END \*\//.exec(html);
const PZ = new Function(`${part ? part[1] : ''};return PZ`)() as Rules;
const rng = (a: number) => () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const LEVELS = [0, 1, 2], DEALS = 60, SEARCHED = ['scale', 'socks', 'puck', 'train', 'lights', 'beam', 'crane', 'art', 'jugs', 'ferry', 'stars'];

/* walk through EVERY position he can bring a deal into, then back from the solved ones: what is left over is a dead end */
function stuckIn(kind: string, s: S): string[] {
  const K = PZ.kinds[kind], from: Record<string, string[]> = {}, seen = new Set([K.key!(s)]), won: string[] = [];
  let ring = [s];
  while (ring.length) {
    const next: S[] = [];
    for (const q of ring) {
      const a = K.key!(q); if (q.done) { won.push(a); continue; }
      for (const m of K.moves!(q)) { const t = PZ.copy(q); if (K.act(t, m) === 'no') continue; const b = K.key!(t); (from[b] = from[b] || []).push(a); if (!seen.has(b)) { seen.add(b); next.push(t); } }
    }
    ring = next;
  }
  const ok = new Set(won), todo = won.slice();
  while (todo.length) for (const a of from[todo.pop()!] || []) if (!ok.has(a)) { ok.add(a); todo.push(a); }
  return [...seen].filter((k) => !ok.has(k));
}

describe('the puzzle rooms', () => {
  it('there are sixteen different ones', () => expect(PZ.all).toEqual(['song', 'scale', 'socks', 'puck', 'train', 'bake', 'lights', 'beam', 'elves', 'clocks', 'crane', 'art', 'jugs', 'ferry', 'case', 'stars']));

  for (const kind of SEARCHED) it(`${kind}: every deal can be solved, from every position he can bring it into`, () => {
    const K = PZ.kinds[kind], seen = new Set<string>();
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const s = K.make(rng(i * 101 + lv), lv);
      expect(s, `${kind} ${lv} ${i}`).toBeTruthy();
      expect(s.done).toBeFalsy();
      seen.add(JSON.stringify(s));
      const w = PZ.way(kind, s);
      expect(w, `${kind} ${lv} ${i} has no way out`).toBeTruthy();
      const t = PZ.copy(s); for (const m of w!) { expect(t.done).toBeFalsy(); K.act(t, m); }
      expect(t.done).toBe(true);
      if (i < 25) expect(stuckIn(kind, s), `${kind} ${lv} ${i}: positions with no way out`).toEqual([]);
      const b = PZ.copy(s); for (const m of w!.slice(0, -1)) K.act(b, m); K.back(b); expect(K.key!(b)).toBe(kind === 'jugs' ? '1:0,0' : kind === 'stars' ? `${lv > 1 ? 2 : 1}:-1,0` : K.key!(s));   /* the reset really is the start again (the cocoa and the star pictures: of the round he is in) */
    }
    expect(seen.size, 'different deals').toBeGreaterThan(kind === 'crane' ? 16 : 24);   /* (three beams on three spots: 27 ways in all); dealt anew: not the same few over and over */
  }, 30_000);

  /* 2026-12-24, a play-through: the words of these two hints were not true. Now they are, done word for word */
  it('lights: "left to right; still dark: bonk the one right AFTER it. If the last one stays dark, bonk the FIRST bulb and go again" always works', () => {
    const K = PZ.kinds.lights, again = [0, 0, 0], seen = new Set<string>();
    const follow = (s: S, lv: number) => {
      const n = s.n as number, dark = (i: number) => !(s.on as boolean[])[i], go = () => { for (let i = 0; i < n - 1 && !s.done; i++) if (dark(i)) K.act(s, i + 1); };
      go(); if (!s.done && dark(n - 1)) { again[lv]++; K.act(s, 0); go(); } return s.done;
    };
    for (const lv of LEVELS) for (let i = 0; i < 1500; i++) {   /* every picture that can be dealt, and the ones he makes of it with up to two bonks of his own */
      const s = K.make(rng(i * 13 + lv), lv), k = lv + ':' + K.key!(s); if (seen.has(k)) continue; seen.add(k);
      expect(follow(PZ.copy(s), lv), k).toBe(true);
      for (const m of K.moves!(s)) { const t = PZ.copy(s); K.act(t, m); if (t.done) continue; expect(follow(PZ.copy(t), lv), `${k} after ${m}`).toBe(true);
        for (const q of K.moves!(t)) { const u = PZ.copy(t); K.act(u, q); if (!u.done) expect(follow(u, lv), `${k} after ${m} ${q}`).toBe(true); } }
    }
    expect(again[0], 'with four bulbs the second sentence is needed').toBeGreaterThan(0); expect(again[1], 'with five it never is').toBe(0);
  });
  it('stars: "some pictures have two SPECIAL stars" (an odd number of lines): the first has none, all others two, and only from those it can be drawn', () => {
    type P = number[][]; const K = PZ.kinds.stars as unknown as Kind & { odd: (p: P) => number[]; trail: (p: P, at: number, on: number) => number[] | null };
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const pics = K.make(rng(i * 7 + lv), lv).pics as P[]; expect(pics.length).toBe(lv > 1 ? 3 : 2);
      pics.forEach((p, n) => { const odd = K.odd(p), from = [0, 1, 2, 3, 4].filter((k) => K.trail(p, k, 0)); expect(odd.length).toBe(n ? 2 : 0); expect(from).toEqual(n ? odd : [0, 1, 2, 3, 4]); });
    }
  });

  for (const kind of PZ.all) it(`${kind}: whoever follows the hint arrow gets there`, () => {
    const K = PZ.kinds[kind];
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const r = rng(i * 37 + lv), s = K.make(r, lv);
      for (let n = 0; n < 60 && !s.done; n++) { const m = PZ.next(kind, s); expect(m).not.toBeNull(); if (m === 'back') K.back(s); else expect(['go', 'pick', 'round', 'done']).toContain(K.act(s, m, r)); }
      expect(s.done, `${kind} ${lv} ${i}`).toBe(true);
    }
  });

  it('the dinner rush (the July level, none of the sixteen): every plate has one table, and whoever remembers gets there', () => {
    const K = PZ.kinds.rush as Kind & { shut: (s: S) => boolean }; expect(PZ.all).not.toContain('rush');
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const r = rng(i * 23 + lv), s = K.make(r, lv) as S & { n: number; want: number[]; seat: number[]; plates: number[]; at: number; fed: boolean[]; swap: number[] | null };
      let served = 0, wrong = 0, swaps = 0;
      for (let n = 0; n < 60 && !s.done; n++) {
        expect(new Set(s.want).size).toBe(s.n); expect(s.want[0]).toBe(0);   /* (Dad: just water) */
        const k = K.next!(s) as number; expect(k).toBeGreaterThanOrEqual(0); expect(s.fed[s.seat[k]]).toBe(false);
        const other = s.seat.findIndex((c, t) => t !== k && !s.fed[c]); if (other >= 0) { const was = JSON.stringify(s); expect(K.act(s, other, r)).toBe('wrong'); expect(JSON.stringify(s)).toBe(was); wrong++; }
        expect(['go', 'round', 'done']).toContain(K.act(s, k, r)); served++; if (s.swap) { swaps++; expect(s.swap.every((t) => !s.fed[s.seat[t]])).toBe(true); }
      }
      expect(s.done).toBe(true); expect(served).toBe(s.n * 3); expect(wrong).toBeGreaterThan(0); expect(swaps).toBeGreaterThan(0);
    }
  });
  it('help: what comes by itself is words and an offer, never the arrow, and never costs the gold piece', () => {
    const h: Help = { hint: 0, on: false, told: false, offer: false }, got: string[] = [];
    for (let i = 0; i < 50; i++) { if (i % 9 === 8) PZ.help(h, 'round'); got.push(PZ.help(h, 'wait')); expect(h.on).toBe(false); expect(h.hint).toBe(1); }
    expect(got[0]).toBe('words'); expect(got.slice(1).every((q) => q === 'offer' || q === '')).toBe(true); expect(got.filter((q) => q === 'offer').length).toBeGreaterThan(3);
  });
  it('help: the arrow takes his own hand on the "?", after he was told what it costs, and goes off with the round', () => {
    const h: Help = { hint: 0, on: false, told: false, offer: false }, ask = (free = false) => PZ.help(h, 'ask', free);
    expect(ask()).toBe('words'); expect(ask()).toBe('tell'); expect(h.hint, 'told, not taken').toBe(1); expect(h.on).toBe(false);
    expect(PZ.help(h, 'wait')).toBe('offer'); expect(h.hint).toBe(1);
    expect(ask()).toBe('arrow'); expect([h.hint, h.on, h.offer]).toEqual([2, true, false]); expect(ask()).toBe('on'); expect(PZ.help(h, 'wait')).toBe('');
    PZ.help(h, 'round'); expect(h.on, 'a new round: off again').toBe(false); expect(ask(), 'he knows the price by now').toBe('arrow');
    const own: Help = { hint: 0, on: false, told: false, offer: false }; expect([PZ.help(own, 'ask', true), PZ.help(own, 'ask', true)], 'nothing to lose: no warning').toEqual(['words', 'arrow']);
  });
  it('who did it: every card is needed and leaves one suspect; the clue is really theirs; only ALL SIX is the last answer', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const K = PZ.kinds.case, s = K.make(rng(i * 29 + lv), lv) as S & { row: number[]; clues: number[]; cards: unknown[][]; round: number; at: number; mark: boolean[]; miss: number };
      expect([...s.row].sort()).toEqual([0, 1, 2, 3, 4, 5]); expect([...s.clues].sort()).toEqual([0, 1, 2, 3, 4, 5]);
      s.cards.forEach((cards, n) => {
        expect(cards.length).toBeGreaterThanOrEqual(2); expect(PZ.kinds.case.fits(s.row, cards)).toEqual([s.row.indexOf(s.clues[3 + n])]);
        for (const c of cards) expect(PZ.kinds.case.fits(s.row, cards.filter((q) => q !== c)).length).toBeGreaterThan(1);
      });
      for (let n = 0; n < 6; n++) { const k = s.row.indexOf(s.clues[n]), at = s.at; expect(K.act(s, 'try')).toBe('no'); expect(K.act(s, (k + 1) % 6)).toBe('wrong'); expect(s.at).toBe(at); expect(K.act(s, k)).toBe(n % 3 === 2 ? 'round' : 'go'); }
      expect(K.act(s, 'try'), 'nobody').toBe('wrong');
      for (let k = 0; k < 6; k++) { expect(s.done).toBeFalsy(); K.act(s, (k + i) % 6); if (k < 5) { expect(K.act(s, 'try'), 'not all of them').toBe('wrong'); expect(s.mark[s.miss]).toBe(false); } }
      expect(K.act(s, 'try')).toBe('done');
    }
  });
  it("Santa's house in one line: the first star can not go wrong, the house only from its two bottom corners, and a dead end starts over by itself", () => {
    type Pic = [number, number][]; const K = PZ.kinds.stars as Kind & { odd: (p: Pic) => number[]; trail: (p: Pic, at: number, on: number) => number[] | null };
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const r = rng(i * 19 + lv), s = K.make(r, lv) as S & { pics: Pic[]; at: number; on: number; round: number }; expect(s.pics.length).toBe([2, 2, 3][lv]);
      s.pics.forEach((p, n) => {
        expect(new Set(p.map((q) => [...q].sort().join())).size, 'no line twice').toBe(p.length); expect(p.length).toBe([5, 8, 9][n]);
        const good = [0, 1, 2, 3, 4].filter((k) => K.trail(p, k, 0)), odd = K.odd(p); expect(good).toEqual(odd.length ? odd : [0, 1, 2, 3, 4]);
        expect(odd.length).toBe(n ? 2 : 0); if (n === 1) expect(odd).toEqual([1, 3]); if (n === 2) expect(odd).not.toEqual([1, 3]);
      });
      const any = (left: number[]) => left[Math.floor(r() * left.length)];   /* the warm-up: whatever he draws, it works */
      K.act(s, any([0, 1, 2, 3, 4])); for (let n = 0; n < 5; n++) { const p = s.pics[0], to = p.filter((q, j) => !(s.on >> j & 1) && q.includes(s.at)).map((q) => (q[0] === s.at ? q[1] : q[0])); expect(K.act(s, any(to))).toBe(n < 4 ? 'go' : 'round'); }
      for (const k of [2, 0, 4]) expect(K.act(s, k)).toBe('go'); const was = K.key!(s); expect([K.act(s, 0), K.act(s, 4), K.act(s, 3)].slice(0, 2), 'used, or he is there already').toEqual(['no', 'no']);
      expect(K.key!(s)).not.toBe(was); K.back(s); for (const k of [2, 0, 4]) K.act(s, k); expect(PZ.next('stars', s), 'no way on from here: the arrow points at the fresh start').toBe('back');
      expect(K.act(s, 2), 'stuck at the top').toBe('wrong'); expect([s.at, s.on, s.round]).toEqual([-1, 0, 1]);
    }
  });
  it('the cable car: a trip that would leave trouble behind never happens, and one passenger has to come back (not on easy)', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const K = PZ.kinds.ferry, s = K.make(rng(i * 31 + lv), lv) as S & { side: number[]; at: number; bad: number[][] }, was = K.key!(s);
      expect(K.act(s, 'alone')).toBe('wrong'); expect(K.key!(s)).toBe(was);
      const w = PZ.way('ferry', s)!; expect(w.length).toBe([5, 7, 9][lv]);
      for (const m of w) { K.act(s, m); for (const [a, b] of s.bad) expect(s.side[a] === s.side[b] && s.side[a] !== s.at).toBe(false); }
    }
  });
  it('the stockings: the cards allow exactly one order, and every card is needed', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const s = PZ.kinds.socks.make(rng(i * 11 + lv), lv), cards = s.cards as unknown[];
      expect(PZ.kinds.socks.fits(s).length).toBe(1);
      for (const c of cards) expect(PZ.kinds.socks.fits({ ...s, cards: cards.filter((q) => q !== c) }).length).toBeGreaterThan(1);
    }
  });
  it('the elves: exactly one hat fits "only one of us tells the truth", in every round', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const r = rng(i * 13 + lv), s = PZ.kinds.elves.make(r, lv);
      for (let n = 0; n < 8 && !s.done; n++) { expect(PZ.kinds.elves.can(s)).toEqual([s.key]); PZ.kinds.elves.act(s, n % 2 ? s.key : ((s.key as number) + 1) % 3, r); }
    }
  });
  it('the elves: a wrong hat costs a key (not on easy), so guessing goes nowhere', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const r = rng(i * 7 + lv), K = PZ.kinds.elves, s = K.make(r, lv), miss = () => K.act(s, ((s.key as number) + 1) % 3, r);
      expect(miss()).toBe('wrong'); expect(s.round).toBe(0);
      expect(K.act(s, s.key, r)).toBe('round'); expect(s.round).toBe(1);
      expect(miss()).toBe('wrong'); expect(s.round).toBe(lv ? 0 : 1); expect(K.can(s)).toEqual([s.key]);
    }
  });
  it('the clocks: every rule a kid may think of gives the same answer', () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) for (const row of PZ.kinds.clocks.make(rng(i * 17 + lv), lv).rows as number[][]) {
      expect(row.every((h) => h >= 1 && h <= 12)).toBe(true);
      expect(PZ.kinds.clocks.next5(row.slice(0, 4))).toEqual([row[4]]);
    }
  });
  it("Mom's cookie: whoever thinks (bakes only what still can be right) has it in seven cookies at most, without the torn cards", () => {
    for (const lv of LEVELS) for (let i = 0; i < DEALS; i++) {
      const s = PZ.kinds.bake.make(rng(i * 19 + lv), lv); let n = 0;
      while (!s.done && n < 20) { const left = PZ.kinds.bake.left(s); expect(left.length).toBeGreaterThan(0); for (const k of left[Math.floor(left.length / 2)]) PZ.kinds.bake.act(s, k); n++; }
      expect(s.done).toBe(true); expect(n).toBeLessThanOrEqual(7);
    }
  });

  /* 2026-12-23: through the doorway the last board already said EVERYBODY DID IT. A room he has not walked into is not a solved one. */
  it('a room he has not entered yet is never drawn as a solved one', () => {
    const at = html.indexOf('const PZV ='), views = html.slice(at, html.indexOf('function julPlate', at));
    expect(at).toBeGreaterThan(0); expect(views.length).toBeGreaterThan(20_000);
    expect(views.match(/R\.state !== 'live'/g)).toBeNull(); expect(views).toContain('pzOver(R)');
  });
});
