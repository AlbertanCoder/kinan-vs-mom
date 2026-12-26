/* ============================================================================
   THE LAST LAP, THE OPENING ("Under the Tarp"): about 75 seconds at the farm, before the first race. Made of the same card and paper as the races and
   the garage (fx/paper.js, fx/paper-lap.js), so the car under the tarp IS the car he drives afterwards.

     LastLapOpening.play({
       host,                         // what to cover (default: the whole window)
       lap: Promise of the drawing kit of fx/paper-lap.js, or of null when this device draws the simple look
       car: {...}                    // how the car looks (kart/lap.js cfgOf): grey, rusty, a kitchen door for a hood
       pics: { grandpa, glitchy }    // small pictures from the game
       clip: (who, text) => url, audio: AudioContext, sound: true, onStart, onDone: (how) => {}    // how: 'done', 'skipped' or 'failed', always exactly once
     })                              // gives back { stop() }

   Nothing in here starts by itself or stays behind.
   ============================================================================ */
(function () {
'use strict';
let running = null;
const PI = Math.PI, TAU = PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)), pick = (a) => a[Math.floor(Math.random() * a.length)];
const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* what is said: who, the words, how long the recording is, and its name in audio/talk */
const LINES = {
  supper: ['MOM', "Supper in ten minutes, sweetie!", 2.14, '024c3e21'],
  hay: ['DAD', "And stay out of the barn, bud! Nothing in there. Just... hay.", 5.69, '62079307'],
  sand: ['GLITCHY', "Hey! HEY! That's MY sandwich!", 3.5, 'fce071f2'],
  notbarn: ['KINAN', "Glitchy! Not in the barn!", 2.66, '14286494'],
  come: ['GLITCHY', "Come out, you furry little thief!", 1.75, '941ce8a3'],
  touch: ['GLITCHY', "I didn't touch ANYTHING!", 1.27, '32f9b820'],
  nothay: ['KINAN', "That is NOT hay.", 1.27, 'c82b1348'],
  wow: ['KINAN', "It's a RACE car.", 1.27, 'ec76c641'],
  door: ['GLITCHY', "Why is there a kitchen door on it?", 1.54, '29e49071'],
  fix: ['DAD', "I was going to fix it. When I...", 2.69, '8ca62e06'],
  have: ['MOM', "...HAVE TIME!", 0.89, '5b2067fc'],
  have2: ['GRANDPA', "...have time.", 1.06, 'd36a4f5f'],
  years: ['DAD', "...have time. I've been saying that for eleven years.", 3.79, 'c44499f4'],
  ihave: ['KINAN', "I have time.", 1.13, 'c9f500fc'],
  rule: ['DAD', "Okay, bud. Rule number one. You hold the flashlight, and everything is the flashlight's fault.", 7.15, '46c2fe3a']
};
const WORDS = { place: 'A farm in Saskatchewan', first: 'Under the Tarp', last: 'THE LAST LAP' };

/* the family, pixel for pixel as in the other films */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#7a5847', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
const LEG = (c) => ['....jjj..jjj....', '....jjj..jjj....', '...kkkk..kkkk...'].map((r) => r.replace(/j/g, c));
const SPR = {
  kinan: { rows: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhsssssshhk..', '..khsddssddshk..', '.kSssskssksssSk.', '.kSssssssssssSk.', '.hksssussusssk..', '.dhksssuusssk...', '.hkrrrrrrrrrrk..', 'dkrrrrryyrrrrrk.', 'hkrrrrrwwrrrrrk.', 'Rsrrrrrwwrrrrrsk', 'ksrrrrmmmrrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..', '....jjj..jjj....', '...JRJJ..JJRJ...', '...wwww..wwww...'] },
  mom: { rows: ['......kkkk......', '.....kHHHHk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '..kHSkSSSSkSHk..', '..kHSSSSSSSSHk..', '..kHSSmwwmSSHk..', '...kHSSSSSSHk...', '..kvvSSSSSSvvk..', '.kvvvvwSSwvvvvk.', '.kvvvvvwwvvvvvk.', 'kSvvvvvvvvvvvvSk', 'kSvvvvvvvvvvvvSk', '..kJJJJJJJJJJk..', '..kJJJ....JJJk..'].concat(LEG('J')) },
  robin: { rows: ['....kkkkkkk.....', '...kqqqqqqqk....', '..kqqqqqqqqqk...', '..kAAAAAAAAAAAk.', '..kaffffffffak..', '..kafkffffkfak..', '..kffffffffffk..', '..kffddddddffk..', '...kffmmmmffk...', '.kJJJJJJJJJJJJk.', 'kJJQJJJJJJJJQJJk', 'kJJQJJJJJJJJQJJk', 'kfQQQQQQQQQQQQfk', 'kfJJJJJJJJJJJJfk', '..kJJJJ..JJJJk..'].concat(LEG('J')) },
};
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  robin: { 3: '..kqqqAAAAqqqkk.', 4: '..kaaakkkkaaak..', 5: '..kaaaaaaaaaak..', 6: '..kfaaaaaaaafk..', 7: '..kffaaaaaaffk..', 8: '...kffffffffk...', 10: 'kJJQQJJJJJJQQJJk', 11: 'kJJJJQQJJQQJJJJk', 14: '..kJzzJ..JzzJk..' },
};
const FACE = { mom: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63' }, robin: { e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#ecbd98' }, kinan: { e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a' } };
const NAMES = { mom: 'MOM', robin: 'DAD', kinan: 'KINAN' };

const SND = {
  ac: null, own: false, on: true, buf: {}, live: new Set(),
  wake(a, on) {
    this.on = on; if (!on) return; const A = window.AudioContext || window.webkitAudioContext; if (!a && !A) return;
    try {
      const ac = this.ac = a || new A(); this.own = !a; if (ac.state !== 'running' && ac.resume) { const p = ac.resume(); if (p && p.catch) p.catch(() => { }); }
      this.out = ac.createGain(); this.out.gain.value = 0.9; const c = ac.createDynamicsCompressor(), lim = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; const post = this.post = ac.createGain(); post.gain.value = 0.62; this.out.connect(c); c.connect(lim); lim.connect(post); post.connect(ac.destination);
      this.mus = ac.createGain(); this.mus.gain.value = this.mv; this.mus.connect(this.out); this.fx = ac.createGain(); this.fx.connect(this.out);
      const n = this.noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { this.ac = null; }
  },
  end() { clearInterval(this.mt); const ac = this.ac; this.ac = null; if (!ac) return; this.hush1(ac); try { this.post.gain.setTargetAtTime(0, ac.currentTime, 0.05); } catch (e) { /* gone */ } const p = this.post, own = this.own; setTimeout(() => { try { p.disconnect(); if (own) ac.close(); } catch (e) { /* gone */ } }, 400); this.buf = {}; },
  hush1(ac = this.ac) { if (this.vs && ac) try { this.vs.stop(ac.currentTime); } catch (e) { /* already over */ } this.vs = null; if (this.vo && ac) try { this.vo.stop(ac.currentTime); } catch (e) { /* already over */ } this.vo = null; },
  duck(s) { if (!this.ac) return; const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.hs ? 0 : 0.11, t, 0.05); g.setTargetAtTime(this.hs ? 0 : this.mv, t + s, 0.3); const x = this.fx.gain; x.cancelScheduledValues(t); x.setTargetAtTime(0.55, t, 0.05); x.setTargetAtTime(1, t + s, 0.2); },
  hush(on) { this.hs = on; if (this.ac) { const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 0 : this.mv, t, 0.2); } },
  jing(at, v) { for (const f of [6200, 8900]) this.burst(0.055, f, v, 'bandpass', Math.max(0, at), this.mus); },
  burst(len, f, v, type = 'bandpass', at = 0, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.connect(b); b.connect(g); g.connect(dest || this.fx); s.start(t, Math.random() * 0.2); s.stop(t + len + 0.02); },
  tone(f, len, v, type = 'sine', at = 0, to, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + Math.max(0, at), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + len + 0.02); },
  thud(k = 1) { this.tone(130, 0.22, 0.6 * k, 'sine', 0, 45); this.burst(0.05, 700, 0.25 * k, 'lowpass'); },
  rattle() { for (let i = 0; i < 4; i++) this.burst(0.03, 1500 + rnd(900), 0.22, 'bandpass', 0.03 + i * 0.045); },
  pop() { this.tone(260, 0.12, 0.6, 'sine', 0, 900); this.burst(0.05, 2400, 0.5); },
  boom(k = 1) { this.tone(110, 0.7, 0.9 * k, 'sine', 0, 32); this.burst(0.6, 260, 0.9 * k, 'lowpass'); },
  bell(f = 1318, at = 0, v = 0.22) { this.tone(f, 1.1, v, 'sine', at); this.tone(f * 2.76, 0.5, v * 0.35, 'sine', at); },
  sparkle() { [1568, 1976, 2349, 3136].forEach((f, i) => this.bell(f, i * 0.06, 0.12)); },
  crack() { this.burst(0.09, 3800, 0.8, 'highpass'); this.tone(1900, 0.07, 0.3, 'square', 0, 300); this.burst(0.2, 900, 0.4); },
  boing() { this.tone(200, 0.28, 0.4, 'triangle', 0, 620); },
  whistle(up, v = 0.16) { this.tone(up ? 500 : 2100, 0.7, v, 'sine', 0, up ? 2100 : 500); },
  bark() { for (const a of [0, 0.17]) { this.tone(420, 0.09, 0.4, 'sawtooth', a, 190); this.burst(0.05, 900, 0.3, 'bandpass', a); } },
  beep(n = 3) { for (let i = 0; i < n; i++) this.tone(1240, 0.06, 0.12, 'square', i * 0.13); this.tone(1660, 0.16, 0.12, 'square', n * 0.13); },
  drum(n = 12, d = 0.07) { for (let i = 0; i < n; i++) this.burst(0.05, 240, 0.35 + i / n * 0.5, 'lowpass', i * d); },
  cheer() { for (let i = 0; i < 34; i++) this.burst(0.03, 1100 + rnd(1300), 0.16 + rnd(0.2), 'bandpass', rnd(1.7)); for (const f of [330, 392, 494, 587]) this.tone(f * rnd(0.97, 1.03), 0.7, 0.07, 'sawtooth', rnd(0.12), f * 1.35); },
  fanfare() { [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.54], [1047, 0.66]].forEach(([f, a], i) => { const l = i > 4 ? 1.3 : 0.2; this.tone(f, l, 0.22, 'triangle', a); this.tone(f / 2, l, 0.14, 'square', a); this.tone(f * 1.5, l, 0.08, 'triangle', a); }); },
  tick(k = 1) { this.burst(0.02, 3200, 0.35 * k, 'bandpass'); this.tone(k > 1 ? 1500 : 1100, 0.03, 0.12 * k, 'square'); },
  phone() { for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) this.tone(i % 2 ? 1175 : 988, 0.06, 0.15, 'square', k * 0.5 + i * 0.06); },
  hang() { this.tone(620, 0.14, 0.16, 'square', 0, 420); this.tone(420, 0.2, 0.16, 'square', 0.16, 260); },
  gasp() { this.tone(660, 0.1, 0.2, 'square', 0, 990); this.tone(990, 0.22, 0.2, 'square', 0.09, 1320); },
  throwUp(i) { this.tone(240 + i * 22, 0.18, 0.12, 'triangle', 0, 520 + i * 30); this.burst(0.09, 1800, 0.08); },
  catch_(i) { this.tone([330, 392, 494][i], 0.1, 0.2, 'triangle'); this.burst(0.03, 900, 0.16, 'lowpass'); },
  whoosh() { this.burst(0.7, 900, 0.5, 'bandpass'); this.burst(0.5, 2200, 0.25, 'bandpass', 0.15); },
  kak() { for (const a of [0, 0.13, 0.26]) { this.tone(980, 0.08, 0.16, 'sawtooth', a, 620); this.burst(0.05, 2600, 0.16, 'bandpass', a); } },
  creak(at = 0) { for (let i = 0; i < 7; i++) this.tone(170 + i * 16, 0.045, 0.14, 'sawtooth', at + i * 0.045, 120 + i * 10); },
  pluck(i) { const f = [523, 494, 523, 440, 523, 494, 523, 440, 392, 784][i % 10]; this.tone(f, 0.22, 0.24, 'triangle'); this.tone(f * 2, 0.1, 0.08, 'sine'); },
  step(k = 1) { this.burst(0.07, 1500, 0.2 * k, 'bandpass'); this.tone(170, 0.09, 0.2 * k, 'sine', 0, 70); },
  poof() { this.burst(0.5, 700, 0.8, 'lowpass'); this.burst(0.35, 3000, 0.2, 'highpass', 0.03); },
  skid(k = 1) { this.burst(1.9 * k, 2300, 0.22, 'bandpass'); this.burst(1.6 * k, 700, 0.3, 'bandpass', 0.05); this.tone(900, 1.3 * k, 0.05, 'sawtooth', 0.05, 500); },
  barkQ() { this.tone(330, 0.13, 0.4, 'sawtooth', 0, 620); this.burst(0.06, 900, 0.25); },
  /* mumbling, if a recording cannot be reached */
  babble(who, text) { if (!this.ac) return; const b = { GLITCHY: 520, GRANDPA: 120, MOM: 330, DAD: 130, SHAD: 165, CHENOA: 370, ANNIE: 350, KINAN: 440 }[who] || 260; let at = 0.02; for (let i = 0; i < text.length && at < 2.6; i += 2) { if (text[i] === ' ') { at += 0.045; continue; } this.tone(b * (0.85 + (text.charCodeAt(i) % 9) * 0.045), 0.062, 0.13, 'square', at); at += 0.068; } this.duck(at); },
  /* fetched and unpacked before the curtain goes up, so nobody waits for a voice */
  async load(name, url) { if (!this.ac) return; const ac = this.ac, r = await fetch(url); if (!r.ok) throw 0; const raw = await r.arrayBuffer(); this.buf[name] = await new Promise((ok, no) => { const p = ac.decodeAudioData(raw, ok, no); if (p && p.then) p.then(ok, no); }); },
  voice(name, over) { if (!this.ac || !this.buf[name]) return 0; if (!over) this.hush1(); const b = this.buf[name], s = this.ac.createBufferSource(), g = this.ac.createGain(); if (!over) this.vs = s; else this.vo = s; g.gain.value = over ? 0.95 : 1.5; s.buffer = b; s.connect(g); g.connect(this.out); s.start(this.ac.currentTime); this.duck(b.duration); return b.duration; },
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; });
    return {
      /* Red River Valley, a prairie song from before 1900 */
      valley: { bar: 4, up: 1, m: n('55:.5 60:.5 64 64:.5 64:.5 64 62:.5 64:.5 62 60:2 55:.5 60:.5 64 60:.5 64:.5 67 65:.5 64:.5 62:3 67:.5 65:.5 64 64:.5 62:.5 60 62:.5 64:.5 67 65:2 57:.5 57:.5 55 59:.5 60:.5 62 64:.5 62:.5 60:3'), h: h('C:1 C:4 C:4 C:4 G:4 C:4 F:4 G:4 C:3') },
      /* tiptoe, my own: up a stair and down again */
      sneak: { bar: 4, up: 0, m: n('57:.5 60:.5 64:.5 60:.5 63:.5 60:.5 62 57:.5 60:.5 64:.5 60:.5 65:.5 64:.5 62 57:.5 60:.5 64:.5 69:.5 68:.5 64:.5 65 64:.5 62:.5 60:.5 59:.5 57:2'), h: h('Am:4 Dm:4 Am:4 Am:4') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], D: [38, 0, 4, 7], Bb: [34, 0, 4, 7], Am: [45, 0, 3, 7], Dm: [38, 0, 3, 7], Gm: [31, 0, 3, 7], Eb: [39, 0, 4, 7], Cm: [36, 0, 3, 7] },
  lv: 0, mv: 0.34,
  honk(k = 1) { for (const [a, l] of [[0, 0.16], [0.22, 0.75]]) for (const f of [311, 392, 466]) { this.tone(f, l * k, 0.16, 'sawtooth', a, f * 0.985); this.tone(f * 1.006, l * k, 0.07, 'square', a, f * 0.97); } },
  ting(at = 0) { this.bell(2093, at, 0.16); this.bell(3136, at + 0.07, 0.12); },
  drag(l = 1.6) { this.burst(l, 1300, 0.3, 'bandpass'); this.burst(l, 420, 0.3, 'lowpass', 0.05); },
  cluck() { for (let i = 0; i < 6; i++) this.tone(620 + rnd(300), 0.05, 0.12, 'square', i * 0.09 + rnd(0.03), 420); this.tone(700, 0.2, 0.14, 'square', 0.6, 1100); },
  clang() { [820, 1240, 1933].forEach((f, i) => this.tone(f, 0.5, 0.13, 'triangle', i * 0.004, f * 0.98)); for (let i = 0; i < 7; i++) this.tone(900 + i * 40, 0.05, 0.1 - i * 0.011, 'triangle', 0.35 + 0.16 * i * (1 - i * 0.05)); },
  chirp() { for (let i = 0; i < 3; i++) this.tone(4300, 0.03, 0.03, 'sine', i * 0.06); },
  music(song, bpm = 110) {
    clearInterval(this.mt); this.hs = false; if (!this.ac || !song) return; this.hush(false); const f = (n) => 440 * Math.pow(2, (n - 69) / 12), M = this.mus, S = this.songs[song], ev = [], b = 60 / bpm; let i = 0, at = this.ac.currentTime + 0.1, t0 = 0;
    for (const [n, l] of S.m) { ev.push([t0, 'm', n, l]); t0 += l; } S.len = t0; t0 = 0; for (const [c, l] of S.h) { ev.push([t0, 'h', c, l]); t0 += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]);
    const go = () => { if (!this.ac) return clearInterval(this.mt); if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2 - (ev[i] ? ev[i][0] * b : 0)); return; } const lv = this.lv; for (; ;) {
      const [bt, ty, n, l] = ev[i], t = at + bt * b - this.ac.currentTime; if (t > 0.4) break; if (t > -0.3) {
        if (ty === 'm') { this.tone(f(n + 12), 1.1, 0.46, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.5, 0.14, 'sine', t, 0, M); if (lv > 2) { this.tone(f(n), l * b * 0.95, 0.24, 'triangle', t, 0, M); this.tone(f(n) * 1.004, l * b * 0.9, 0.09, 'sawtooth', t, 0, M); } }
        if (ty === 'h' && this.chords[n]) { const [r, ...c] = this.chords[n]; this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.34, 'triangle', t, 0, M); const up = c.map((x) => r + 24 + x); for (let k = 0; k < l * 2; k++) this.tone(f(up[[0, 1, 2, 1][k % 4]] + (k % 8 > 3 ? 12 : 0)), 0.34, 0.1 + 0.015 * lv, 'triangle', t + k * b / 2, 0, M); }
        if (ty === 'b') { if (lv > 0) { this.jing(t, n ? 0.08 : 0.14); } if (lv > 2) { this.jing(t + b / 2, 0.06); if (n % 2 === 0) this.tone(105, 0.16, 0.55, 'sine', t, 45, M); else this.burst(0.05, 1900, 0.1, 'bandpass', t, M); } }
      } if (++i >= ev.length) { at += S.len * b; i = 0; } } }; go(); this.mt = setInterval(go, 120);
  }
};

/* ============================================================
   THE STAGE: a clock, a camera that is told what to look at, scraps of paper
   ============================================================ */
function makeStage(A, ui) {
  const { K, P } = A.kit, { T } = K, V = (x, y, z) => new T.Vector3(x, y, z);
  const st = P.stage({ sky: ['#3f78d0', '#ffb070', '#ffe39a'], fog: ['#ffd9a0', 1500, 5200], hemi: ['#ffe6c4', '#a8743f', 1.25], sun: ['#ffb866', 3.5], from: [-0.55, 0.34, -0.62], fill: ['#a8c0ff', 0.75, [0.6, 0.5, 0.8]], reach: 300, eye: 0.95 }), sc = st.sc, cam = st.cam;
  const S = { st, sc, cam, ui, t: 0, timers: [], anims: [], ticks: [], shake: 0, drift: 0, dead: false, folk: {}, w: 16, h: 9, c: { x: 0, y: 40, z: 0, w: 300, h: 170, pw: 160, yaw: 0, pyaw: 0, pitch: 0.1, sub: 0.05 }, view: { y0: -0.4, y1: 1.4, bloom: 1 }, dim: 1 };
  { const L = sc.children.filter((q) => q.isDirectionalLight); S.fill = L[1]; S.eye = L[2]; } cam.fov = 27; cam.near = 4; cam.far = 9000;
  S.after = (s, f) => S.timers.push({ t: S.t + s, f }); S.tick = (f) => { S.ticks.push(f); return f; }; S.anim = (d, f, done) => { const a = { t: 0, d, f, done }; S.anims.push(a); return a; };
  /* where to look. w, h: how much has to be in the picture; pw: how wide on a screen held upright; d: seconds to get there (0: a cut) */
  S.shot = (o, d = 0) => {
    const to = Object.assign({ yaw: 0, pitch: 0.12, z: 0, sub: 0.06 }, o), c = S.c, from = Object.assign({}, c); to.pw = to.pw || Math.min(to.w, 120); if (to.pyaw === undefined) to.pyaw = to.yaw; if (S.sa) S.anims = S.anims.filter((a) => a !== S.sa); S.drift = 0;
    if (!d) { Object.assign(c, to); S.sa = null; return; } S.sa = S.anim(d, (k) => { const e = o.even ? k : smooth(k); for (const q in to) if (typeof to[q] === 'number') c[q] = lerp(from[q] === undefined ? to[q] : from[q], to[q], e); }, () => { S.sa = null; });
  };
  S.say = (id) => { const [who, text, secs] = LINES[id], f = S.folk[who]; if (f) f.talk = S.t + secs - 0.2; if (!SND.voice(id)) SND.babble(who, text); ui.say(who, text, secs + 0.4); };
  /* light: outside in the evening, and inside the barn */
  S.light = (o) => { const u = st.dome.material.uniforms; u.a.value.set(o.sky[0]); u.b.value.set(o.sky[1]); u.c.value.set(o.sky[2]); sc.fog.color.set(o.fog[0]); S.fog0 = o.fog; st.hemi.color.set(o.hemi[0]); st.hemi.groundColor.set(o.hemi[1]); st.hemi.intensity = o.hemi[2]; S.eye.intensity = o.eye; S.fill.intensity = o.fill; st.sun.color.set(o.sun[0]); st.sun.intensity = o.sun[1]; st.dir.set(...o.from).normalize(); const q = st.sun.shadow.camera; q.left = q.bottom = -o.reach; q.right = q.top = o.reach; q.updateProjectionMatrix(); S.lit = o; };
  /* scraps: feathers, dust, straw */
  const bits = [], F = K.flock(sc, 200); S.bits = (x, y, z, n, cols, o = {}) => { for (let i = 0; i < n && bits.length < 200; i++) { const a = rnd(TAU), v = (o.v || 60) * rnd(0.3, 1); bits.push({ x: x + rnd(-1, 1) * (o.r || 0), y, z: z + rnd(-1, 1) * (o.r || 0), vx: Math.cos(a) * v, vy: (o.up || 70) * rnd(0.4, 1), vz: Math.sin(a) * v, a: rnd(6), b: rnd(6), w: rnd(-6, 6), s: (o.s || 2.6) * rnd(0.6, 1.4), c: pick(cols), t: rnd(0.7, 1.3) * (o.life || 1.8), g: o.g === undefined ? 190 : o.g }); } };
  S.step = (dt) => {
    if (S.dead) return; S.t += dt; const due = S.timers.filter((x) => x.t <= S.t).sort((a, b) => a.t - b.t); for (const x of due) { S.timers.splice(S.timers.indexOf(x), 1); x.f(); if (S.dead) return; }
    for (const a of S.anims.slice()) { a.t += dt; const k = Math.min(1, a.t / a.d); a.f(k, dt); if (k >= 1) { const i = S.anims.indexOf(a); if (i >= 0) S.anims.splice(i, 1); if (a.done) a.done(); } } for (const f of S.ticks) f(dt, S.t);
    F.begin(); for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.t -= dt; if (p.t <= 0) { bits.splice(i, 1); continue; } p.vy = Math.max(-46, p.vy - p.g * dt); const f = Math.exp(-1.8 * dt); p.vx *= f; p.vz *= f; p.x += p.vx * dt; p.y = Math.max(0.6, p.y + p.vy * dt); p.z += p.vz * dt; if (p.y > 1) { p.a += p.w * dt; p.b += p.w * 0.7 * dt; } F.put(p.x, p.y, p.z, p.s * Math.min(1, p.t * 4), p.a, p.b, 0, p.c); } F.end(); S.shake *= Math.exp(-6 * dt); S.drift += dt;
  };
  S.look = (w, h) => {   /* the camera is never quite still: it creeps in on whoever is talking */
    S.w = w; S.h = h; const c = S.c, half = Math.tan(cam.fov * PI / 360), p = w / h, wd = p < 1 ? c.pw : c.w, D = Math.max(c.h / 2 / half, wd / 2 / (half * p)) * (calm ? 1 : 1 - Math.min(0.05, S.drift * 0.007)), k = calm ? 0 : S.shake * 6, sw = calm ? 0 : Math.sin(S.t * 0.35) * 0.012, sub = c.sub + (w > h && h < 520 ? 0.045 : 0) - 0.12 * clamp((0.95 - p) * 3, 0, 1), cy = c.y - sub * 2 * half * D, yw = (p < 1 ? c.pyaw : c.yaw) + sw;
    const x = c.x + Math.sin(yw) * Math.cos(c.pitch) * D, y = Math.max(5, cy + Math.sin(c.pitch) * D), z = c.z + Math.cos(yw) * Math.cos(c.pitch) * D; if (S.fog0) { const e = Math.max(0, D - 420); sc.fog.near = S.fog0[1] + e; sc.fog.far = S.fog0[2] + e; }   /* (upright the camera stands further back: the air stays as clear) */ cam.position.set(x + rnd(-k, k), y + rnd(-k, k), z); cam.lookAt(c.x, cy, c.z); st.shine(c.lx === undefined ? c.x : c.lx, 0, c.lz === undefined ? c.z : c.lz);
  };
  return S;
}

/* a person as a solid little figure: only the outside faces of the pixels are built. Legs that walk, a mouth that talks, eyes that blink */
function puppet(A, S, name, x, z, px) {
  const { T } = A.kit.K, s = SPR[name], b0 = BACK[name] || {}, F = FACE[name], rows = s.rows, rear = rows.map((r, y) => { const q = b0[y]; return q ? [...r].map((c, i) => (c === '.' ? '.' : q[i] && q[i] !== '.' ? q[i] : c)).join('') : r; }), nl = 3, H = rows.length, W = rows[0].length, deep = 4.4, mat = A.kit.K.paper({ vertexColors: true, grain: 0.22 });
  const solid = (use, base) => {
    const P = [], N = [], C = [], I = [], k = new T.Color(), at = (R, x0, y0) => { const c = R[y0] && R[y0][x0]; return !c || c === '.' || !use(x0, y0) ? null : PAL[c]; }, quad = (a, b, c, d, n) => { const i = P.length / 3; for (const v of [a, b, c, d]) { P.push(v[0], v[1], v[2]); N.push(n[0], n[1], n[2]); C.push(k.r, k.g, k.b); } I.push(i, i + 1, i + 2, i, i + 2, i + 3); }, D = deep / 2;
    for (let y = 0; y < H; y++) for (let u = 0; u < W; u++) {
      const c = at(rows, u, y); if (!c) continue; const e = at(rear, u, y) || c, x0 = u - W / 2, x1 = x0 + 1, y1 = H - y - base, y0 = y1 - 1, inn = (R, d, own) => { for (let i = 0; i < 4; i++) { const q = at(R, u + d * i, y); if (!q) break; if (q !== PAL.k) return q; } return own; };
      k.set(c); quad([x0, y0, D], [x1, y0, D], [x1, y1, D], [x0, y1, D], [0, 0, 1]); k.set(e); quad([x1, y0, -D], [x0, y0, -D], [x0, y1, -D], [x1, y1, -D], [0, 0, -1]);
      for (const [a, b, R, own] of [[-D, 0, rear, e], [0, D, rows, c]]) {   /* from the side the front half is the front's colour, the back half the back's */
        if (!at(rows, u - 1, y)) { k.set(inn(R, 1, own)); quad([x0, y0, a], [x0, y0, b], [x0, y1, b], [x0, y1, a], [-1, 0, 0]); } if (!at(rows, u + 1, y)) { k.set(inn(R, -1, own)); quad([x1, y0, b], [x1, y0, a], [x1, y1, a], [x1, y1, b], [1, 0, 0]); }
        k.set(own); if (!at(rows, u, y - 1)) quad([x0, y1, b], [x1, y1, b], [x1, y1, a], [x0, y1, a], [0, 1, 0]); if (!at(rows, u, y + 1)) quad([x0, y0, a], [x1, y0, a], [x1, y0, b], [x0, y0, b], [0, -1, 0]);
      }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(I); const m = new T.Mesh(g, mat); m.castShadow = m.receiveShadow = true; return m;
  };
  const g = new T.Group(), b = new T.Group(), top = solid((u, y) => y < H - nl, nl); b.add(top); b.position.y = nl; g.add(b);
  const legs = [0, 1].map((k) => { const h = new T.Group(); h.add(solid((u, y) => y >= H - nl && (u < 8) === (k === 0), nl)); h.position.y = nl; g.add(h); return h; });
  const y0 = (r) => H - nl - 1 - r, bx = (w, h, c) => new T.Mesh(new T.BoxGeometry(w, h, 0.3), A.kit.K.paper({ color: c })), lids = F.e.map(([ex, ey]) => { const m = bx(1.02, 1.02, F.s); m.position.set(ex - 7.5, y0(ey) + 0.5, deep / 2); m.visible = false; b.add(m); return m; });
  const mo = bx(F.m[1] - F.m[0] + 1, 1, '#4a1020'); mo.position.set((F.m[0] + F.m[1]) / 2 - 7.5, y0(F.m[2]) + 0.2, deep / 2); mo.visible = false; b.add(mo);
  g.scale.setScalar(px); g.position.set(x, 0, z); S.sc.add(g); const u = { g, body: b, legs, px, walk: 0, w: 0, gait: 13, talk: 0, y: 0, air: 0, name }; let bl = rnd(1, 4); const ph = rnd(9); S.folk[NAMES[name]] = u;
  S.tick((dt, t) => { if (!g.visible) return; bl -= dt; if (bl < 0) bl = rnd(1.6, 5); lids.forEach((l) => { l.visible = bl < 0.12; }); const tk = u.talk > t; mo.visible = tk && Math.sin(t * 24 + ph) > -0.2; if (tk) mo.scale.y = 0.7 + 0.8 * Math.abs(Math.sin(t * 17)); b.rotation.z = tk ? Math.sin(t * 12) * 0.03 : 0;
    u.w = lerp(u.w, u.walk, 1 - Math.exp(-12 * dt)); const s2 = Math.sin(t * u.gait); legs[0].rotation.x = s2 * 0.75 * u.w; legs[1].rotation.x = -s2 * 0.75 * u.w; b.position.y = nl + Math.abs(s2) * 0.8 * u.w; b.scale.y = 1 + Math.sin(t * 2.2 + ph) * 0.012 + (tk ? Math.sin(t * 20) * 0.01 : 0); });
  /* what he can do */
  u.turn = (a, d = 0.25) => { let q = g.rotation.y; while (a - q > PI) a -= TAU; while (a - q < -PI) a += TAU; if (u.ta) S.anims = S.anims.filter((n) => n !== u.ta); u.ta = S.anim(d, (k) => { g.rotation.y = lerp(q, a, smooth(k)); }); };
  u.at = (tx, tz, d) => { const cy = S.w < S.h ? S.c.pyaw : S.c.yaw; let a = Math.atan2(tx - g.position.x, tz - g.position.z) - cy; if (a > PI) a -= TAU; if (a < -PI) a += TAU; const e = Math.abs(a); if (e > 0.85 && e < 2.35) a = Math.sign(a) * (e < 1.75 ? 0.85 : 2.35); u.turn(a + cy, d); };   /* (exactly from the side a flat face says nothing) */
  u.hop = (h = 9, d = 0.36) => { if (u.air > S.t) return; u.air = S.t + d; S.anim(d, (k) => { g.position.y = u.y + Math.sin(k * PI) * h; }); };
  u.go = (path, speed, done, o = {}) => { const pts = Array.isArray(path[0]) ? path : [path]; let i = 0; u.walk = 1; u.gait = o.gait || clamp(speed / 5.4, 9, 21); const next = () => { if (i >= pts.length) { u.walk = 0; if (o.end !== undefined) u.turn(o.end); if (done) done(); return; } const [tx, tz] = pts[i++], ax = g.position.x, az = g.position.z; if (!o.keep) u.at(tx, tz, 0.16); S.anim(Math.max(0.05, Math.hypot(tx - ax, tz - az) / speed), (k) => { g.position.x = lerp(ax, tx, k); g.position.z = lerp(az, tz, k); }, next); }; next(); };
  return u;
}

/* ============================================================
   THE CLOTH: a big old sheet that really lies on the car, slides and falls. A net of points on strings; the car underneath is a table of heights
   ============================================================ */
function tarp(A, S, car) {
  const { T } = A.kit.K, nx = 43, nz = 25, D = 4.7, N = nx * nz, P = new Float32Array(N * 3), Q = new Float32Array(N * 3), U = [], I = [], L = [], k = car.k;
  const roofY = [[-27.5, 9.4], [-23.5, 11.6], [-19, 11.8], [-9.5, 15.2], [-6, 16.4], [1.6, 15.9], [7.8, 13], [9, 13.2], [23.4, 12.6], [27, 10]], at = (q) => { if (q <= roofY[0][0] || q >= roofY[9][0]) return 0; for (let i = 1; i < 10; i++) if (q <= roofY[i][0]) { const a = roofY[i - 1], b = roofY[i]; return lerp(a[1], b[1], (q - a[0]) / (b[0] - a[0])); } return 0; };
  /* how high the car is at a place: a body, and a cabin that leans in */
  const H = (x, z) => k * H1(x, z), H1 = (x, z) => { const q = x / k, w = Math.abs(z) / k, t = at(q); if (!t || w > 12.4) return 0; const body = Math.min(t, 11); if (w > 10.8) return Math.min(t, body - (w - 10.8) * 1.6); return t > body ? (w < 6.2 ? t : lerp(t, body, Math.min(1, (w - 6.2) / 2.2))) : t; }, lumps = [];
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * nx + i; P[a * 3] = Q[a * 3] = (i - (nx - 1) / 2) * D + 0.5; P[a * 3 + 1] = Q[a * 3 + 1] = 40 + rnd(2); P[a * 3 + 2] = Q[a * 3 + 2] = (j - (nz - 1) / 2) * D; U.push(i / (nx - 1), j / (nz - 1)); if (i < nx - 1 && j < nz - 1) I.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1);
    if (i < nx - 1) L.push(a, a + 1, D); if (j < nz - 1) L.push(a, a + nx, D); if (i < nx - 1 && j < nz - 1) { L.push(a, a + nx + 1, D * 1.414); L.push(a + 1, a + nx, D * 1.414); } if (i < nx - 2) L.push(a, a + 2, -D * 2); if (j < nz - 2) L.push(a, a + nx * 2, -D * 2); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I);
  const pic = A.kit.K.canvas(344, 200, (c) => { const r = A.kit.K.seed(5); c.fillStyle = '#6f93a3'; c.fillRect(0, 0, 344, 200); for (let x = 0; x < 344; x += 4) { c.fillStyle = x % 8 ? 'rgba(255,255,255,.05)' : 'rgba(20,30,50,.07)'; c.fillRect(x, 0, 2, 200); } for (let y = 0; y < 200; y += 4) { c.fillStyle = 'rgba(20,30,50,.06)'; c.fillRect(0, y, 344, 2); }
    for (const x of [86, 172, 258]) { c.fillStyle = 'rgba(30,40,60,.28)'; c.fillRect(x, 0, 2, 200); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x + 2, 0, 1, 200); } for (let i = 0; i < 260; i++) { c.fillStyle = r() < 0.6 ? 'rgba(214,190,150,.22)' : 'rgba(50,60,80,.10)'; const q = 2 + (r() * 9 | 0) * 2; c.fillRect((r() * 172 | 0) * 2, (r() * 100 | 0) * 2, q, 2 + (r() * 3 | 0) * 2); }
    for (const [x, y, w, h, q] of [[60, 60, 34, 26, '#c2414f'], [230, 118, 28, 30, '#e2b64a'], [120, 142, 22, 20, '#5b7fae']]) { c.fillStyle = q; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < w; i += 6) { c.fillRect(x + i, y - 2, 3, 2); c.fillRect(x + i, y + h, 3, 2); } for (let i = 0; i < h; i += 6) { c.fillRect(x - 2, y + i, 2, 3); c.fillRect(x + w, y + i, 2, 3); } }
    c.fillStyle = 'rgba(247,239,220,.5)'; c.fillRect(0, 0, 344, 3); c.fillRect(0, 197, 344, 3); c.fillRect(0, 0, 3, 200); c.fillRect(341, 0, 3, 200); c.fillStyle = '#e2b64a'; for (let x = 8; x < 344; x += 24) { c.fillRect(x, 5, 4, 4); c.fillRect(x, 191, 4, 4); } });
  const m = new T.Mesh(g, A.kit.K.paper({ map: A.kit.K.texOf(pic, { soft: true }), side: T.DoubleSide, grain: 0.22 })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; const C = { m, hold: null, lumps, wind: 0, rest: false, grab: 3, H };
  const step = (dt, t) => {
    const g2 = 520 * dt * dt, h = C.hold; for (let i = 0; i < N; i++) { const a = i * 3; for (let q = 0; q < 3; q++) { const p = P[a + q], v = clamp((p - Q[a + q]) * 0.985, -7, 7); Q[a + q] = p; P[a + q] = p + v; } P[a + 1] -= g2; }
    for (let it = 0; it < 5; it++) {
      for (let i = 0; i < L.length; i += 3) { const a = L[i] * 3, b = L[i + 1] * 3, r0 = L[i + 2], r = Math.abs(r0), dx = P[b] - P[a], dy = P[b + 1] - P[a + 1], dz = P[b + 2] - P[a + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-4; if (r0 < 0 && d > r * 0.82) continue; const f = (d - r) / d * (r0 < 0 ? 0.08 : 0.5); P[a] += dx * f; P[a + 1] += dy * f; P[a + 2] += dz * f; P[b] -= dx * f; P[b + 1] -= dy * f; P[b + 2] -= dz * f; }
      if (h) for (let j = 0; j < (C.hem || C.grab); j++) for (let i = 0; i < C.grab; i++) { const a = ((nz - 1 - j) * nx + nx - 1 - i) * 3, q = 1; P[a] += (h.x - i * 2 - P[a]) * q; P[a + 1] += (h.y - j * (C.hem ? 0.7 : 1.5) - P[a + 1]) * q; P[a + 2] += (h.z - j * (C.hem ? 4.3 : 2) - P[a + 2]) * q; }
      for (let i = 0; i < N; i++) { const a = i * 3, x = P[a], z = P[a + 2]; let y = Math.max(0.7 + (i % 7) * 0.12, H(x, z) + (H(x, z) > 0 ? 1.8 : 0)); for (const l of lumps) { const d = Math.hypot(x - l.x, z - l.z); if (d < l.r * 1.5) y = Math.max(y, y + l.h * (1 - (d / (l.r * 1.5)) ** 2)); }
        if (P[a + 1] < y) { const up = y - P[a + 1], e = 0.6, hx = (H(x + e, z) - H(x - e, z)), hz = (H(x, z + e) - H(x, z - e)); if (up > 4 && Math.abs(hx) + Math.abs(hz) > 1 && H(Q[a], Q[a + 2]) < P[a + 1]) { P[a] = Q[a]; P[a + 2] = Q[a + 2]; } else P[a + 1] = y; const fr = y < 3 ? 0.35 : C.slip === undefined ? 0.5 : C.slip; P[a] = lerp(P[a], Q[a], fr * 0.25); P[a + 2] = lerp(P[a + 2], Q[a + 2], fr * 0.25); } }
    } void t;
  };
  for (let i = 0; i < 260; i++) step(1 / 60, 0); for (let i = 0; i < N * 3; i++) Q[i] = P[i]; g.computeVertexNormals(); let left = 0;
  S.tick((dt, t) => { if (!m.visible || C.rest) return; left += dt; let n = 0; while (left > 1 / 60 && n++ < 4) { step(1 / 60, t); left -= 1 / 60; } if (left > 0.1) left = 0; g.attributes.position.needsUpdate = true; g.computeVertexNormals(); });
  return C;
}

/* ============================================================
   THE TWO PLACES
   ============================================================ */
function outside(A, S) {
  const { K, W } = A.kit, S1 = A.S1, { T, Batch, seed } = K, g = new T.Group(), r = seed(21), B = new Batch(); B.wins = []; B.lamps = []; S.sc.add(g);
  /* the ground: a yard of trodden earth, tracks to the barn, and gold all round */
  const pic = K.canvas(512, 512, (c) => { c.fillStyle = '#c9a24e'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { c.fillStyle = ['#d9b45e', '#b98f42', '#e3c274', '#a9a04a'][r() * 4 | 0]; c.fillRect((r() * 256 | 0) * 2, (r() * 256 | 0) * 2, 2, r() < 0.4 ? 6 : 4); } const blot = (x, y, w, h, q) => { for (let i = 0; i < 900; i++) { const a = r() * TAU, d = Math.sqrt(r()); c.fillStyle = q[r() * q.length | 0]; c.fillRect((x + Math.cos(a) * d * w | 0) & ~1, (y + Math.sin(a) * d * h | 0) & ~1, 8 + r() * 10 | 0, 6); } }; const E = ['#b98a56', '#c49762', '#ae7f4c', '#c08f5a']; blot(256, 262, 120, 52, E); blot(256, 226, 40, 30, E); blot(150, 250, 70, 26, E); c.strokeStyle = '#a87a48'; c.lineWidth = 6; for (const d of [-9, 9]) { c.beginPath(); c.moveTo(256 + d, 226); c.quadraticCurveTo(270 + d, 330, 420 + d, 512); c.stroke(); } });
  const gm = new T.Mesh(new T.PlaneGeometry(2000, 2000), K.paper({ map: K.texOf(pic), grain: 0.3 })); gm.rotation.x = -PI / 2; gm.receiveShadow = true; g.add(gm);
  { const far = new Batch(), C = ['#d9b04e', '#b9b04c', '#e6c668', '#c79a40', '#e8d05a', '#a9a04a']; far.grain(0, 0); for (let k = 0; k < 14; k++) far.box(-3900 + k * 560, -6, -2500, 560, 5.6 + (k % 3) * 0.1, 3000, C[k % 6]); for (const s of [-1, 1]) for (let k = 0; k < 6; k++) far.box(s * 2450, -6, -800 + k * 420, 2900, 5.4, 420, C[(k + (s > 0 ? 2 : 0)) % 6]); far.box(0, -6, 2400, 8000, 5, 2800, '#d9b04e'); const m = far.mesh({ cast: false }); m.frustumCulled = false; g.add(m); }
  /* the barn, its door left open a hand's width */
  B.at(0, 0, -170, 0, 1.5); S1.barn(B, r); B.box(0, 0, 87.2, 60, 48, 0.8, '#2a1712'); B.up(); B.at(190, 0, -190, 0, 1.45); S1.silo(B, r); B.up().at(250, 0, -240, 0, 1.2); S1.silo(B, r); B.up();
  B.at(-300, 0, -70, 0.42, 1.3); S1.farmhouse(B, r); B.up(); B.at(345, 0, -120, -0.35, 1.5); S1.windmill(B); B.up(); B.at(-150, 0, -10, 0.5, 1.25); S1.pickup(B); B.up(); B.at(150, 0, 0, -0.3, 1.2); S1.bales(B); B.up(); B.at(-330, 0, 60, 0.2, 1.1); S1.sheet(B, r); B.up(); B.at(96, 0, -22, 0.3, 1.1); S1.crate(B, r); B.up(); B.at(255, 0, 60, -0.7, 1.4); S1.cow(B, r); B.up().at(318, 0, 20, 2.2, 1.4); S1.cow(B, r); B.up(); B.at(-96, 0, -34, 0, 1.1); S1.sun(B, r); B.up().at(-84, 0, -30, 0.5, 1); S1.sun(B, r); B.up().at(-108, 0, -28, -0.3, 0.9); S1.sun(B, r); B.up();
  for (const x of [-560, -470, 470, 560]) { B.at(x, 0, -330 + (x * 7 % 90), x, 2.2); W.deco.tree(B, r); B.up(); } for (const [x, z] of [[-820, -1500], [980, -1700]]) { B.at(x, 0, z, 0, 1.7); S1.elevator(B); B.up(); }
  /* the train that never ends */
  for (let k = 0; k < 16; k++) B.grain(4, 0.08).box(-620 + k * 74, 8, -1300, 66, 30, 20, ['#c2414f', '#7a8a5a', '#e2a23a', '#5b7fae', '#8f8a9a'][k * 7 % 5]);
  /* poles along the road, and the wheat in front that we fly in over */
  for (let k = 0; k < 6; k++) { B.at(430 + k * 40, 0, 260 - k * 190, 0.2, 1.2); S1.pole(B); B.up(); }
  for (let k = 0; k < 9; k++) for (let j = 0; j < 3; j++) { if (Math.abs(k - 5.4 - j * 0.8) < 0.7) continue; B.at(-620 + k * 152 + j * 30, 0, 400 + j * 150, r() * 0.1, 1.6); S1.wheat(B, r); B.up(); } for (const s of [-1, 1]) for (let j = 0; j < 4; j++) { B.at(s * (520 + j * 24), 0, 120 - j * 150, PI / 2, 1.6); (j % 2 ? S1.canola : S1.wheat)(B, r); B.up(); }
  const m = B.mesh({ rim: 1 }); m.frustumCulled = false; g.add(m);
  /* the sun going down behind it all, and clouds with gold under them */
  const sun = new T.Mesh(new T.CircleGeometry(190, 40), K.lit('#fff0b8', { p: 1.5, fog: false })); sun.position.set(-1050, 260, -3900); g.add(sun); for (const [q, a] of [[1500, 0.5], [3400, 0.32]]) { const h = K.glow('#ffb060', q, a); h.material.fog = false; h.position.set(-1050, 260, -3880); g.add(h); }
  W.clouds(g, S.st, 2600, 16, '#fff2e2', 430, '#ffb98a');
  /* four hens with things to do */
  const hens = [0, 1, 2, 3].map((k) => { const h = W.single((b) => S1.hen(b), { rim: 1 }), q = { g: new T.Group(), x: 22 + k * 15, z: 52 + (k % 2) * 16, a: k * 1.7, up: 0, vx: 0, vz: 0 }; q.g.add(h); q.g.scale.setScalar(1.35); g.add(q.g); S.tick((dt, t) => { if (!g.visible) return; if (q.up > 0) { q.up -= dt; q.x += q.vx * dt; q.z += q.vz * dt; q.a += dt * 9; h.rotation.z = Math.sin(t * 40) * 0.5; } else { h.rotation.z = -Math.max(0, Math.sin(t * 2.4 + k * 2)) * 0.7; } q.g.position.set(q.x, q.up > 0 ? Math.sin(q.up / 1.1 * PI) * 26 : 0, q.z); q.g.rotation.y = q.a; }); return q; });
  return { g, hens };
}
function inside(A, S) {
  const { K, W } = A.kit, S1 = A.S1, { T, Batch, seed } = K, g = new T.Group(), r = seed(31), B = new Batch(); g.visible = false; S.sc.add(g); const WD = '#8a5a3c', WD2 = '#7d5034', DOOR = [96, 204], H0 = 178, ZB = -150;
  for (let k = 0; k < 34; k++) B.grain(7, 0.13).box(0, -3, ZB + 6 + k * 14.5, 620, 3, 13.9, k % 3 ? '#7a5638' : '#6d4b30');
  /* the back wall: old boards with gaps the sun gets through, and the big door */
  const gaps = []; for (let k = 0; k < 44; k++) { const x = -308 + k * 14.1; if (x > DOOR[0] - 7 && x < DOOR[1] + 7) { B.grain(6, 0.12).box(x, 104, ZB, 13.6, H0 - 104, 3, k % 2 ? WD : WD2); continue; } const gap = k % 4 === 1; B.grain(6, 0.12).box(x - (gap ? 0.8 : 0), 0, ZB, gap ? 11.9 : 14.1, H0, 3, k % 2 ? WD : WD2); if (gap) gaps.push(x + 6.1); }
  for (const s of [-1, 1]) for (let k = 0; k < 26; k++) B.box(s * 300, 0, ZB + 8 + k * 14, 3, H0, 13.9, k % 2 ? WD2 : '#6f4730'); for (const x of [-210, -60, DOOR[0] - 4, DOOR[1] + 4]) B.grain(5, 0.12).box(x, 0, ZB + 5, 9, H0, 8, '#5f3a24'); B.box(0, 106, ZB + 6, 620, 9, 9, '#5f3a24'); for (const x of [-210, -60, 90, 240]) B.box(x, 142, 20, 10, 11, 350, '#5a3722'); for (const x of [-210, 240]) for (const s of [-1, 1]) B.at(x, 120, ZB + 30, 0, 1, s * 0.8).box(0, 0, 0, 7, 44, 7, '#5a3722').up(); for (let k = 0; k < 22; k++) B.grain(6, 0.12).box(-302 + k * 28.8, H0, ZB, 28.6, 250, 3, k % 2 ? '#6f4730' : '#654029'); for (const s of [-1, 1]) B.box(s * 300, H0, ZB + 190, 3, 250, 380, '#5f3d29'); B.box(0, 262, ZB + 6, 620, 9, 9, '#4f3020').box(0, 428, 40, 620, 4, 400, '#4a2d1e');
  /* everything a farm keeps, just in case */
  const bale = (x, y, z, a = 0) => { B.at(x, y, z, a).grain(1.8, 0.16).box(0, 0, 0, 40, 22, 24, { t: '#f0d07a', s: '#dcb04c' }).box(11, 0, 0, 1.4, 22.6, 24.6, '#c2414f').box(-11, 0, 0, 1.4, 22.6, 24.6, '#c2414f').up(); }; bale(-150, 0, -78, 0.1); bale(-196, 0, -70, -0.12); bale(-172, 22, -76, 0.04); bale(-222, 22, -78, 0.2); bale(-240, 0, -40, 0.7); bale(-118, 0, -104, 0.3); bale(258, 0, -96, 0.2); bale(262, 22, -98, 0);
  for (let k = 0; k < 5; k++) B.grain(0, 0).tube(262 + k % 2 * 2, k * 8.6, 10, 17, 17, 8, 18, ['#26232d', '#3b3644'], '#26232d').tube(262 + k % 2 * 2, k * 8.6 + 8, 10, 9, 9, 0.4, 12, '#8d94a0', '#17141d'); B.at(-226, 0, 30, 0.5, 1.4); S1.crate(B, r); B.up();
  B.at(20, 0, ZB + 18).grain(4, 0.1).box(-14, 30, 0, 92, 4, 24, '#94633a'); for (const x of [-54, 26]) B.box(x, 0, 0, 5, 30, 20, '#6b4028'); [['#c2414f', -48], ['#3f8fe8', -36], ['#e2b64a', -24]].forEach(([c, x]) => B.grain(0, 0).tube(x, 34, 0, 5, 5, 11, 12, ['#c3c9d3', c, c, '#c3c9d3'])); B.at(6, 34, 0).box(0, 0, 0, 16, 10, 9, '#c2414f').box(0, 10, 0, 9, 3, 2, '#26232d').up().up();
  for (let k = 0; k < 6; k++) B.at(-40 + k * 12, 72, ZB + 3).box(0, 0, 0, 2.4, 16 + k * 3, 1.4, '#c3c9d3').box(0, 14 + k * 3, 0, 6, 5, 1.4, '#c3c9d3').up(); B.at(-104, 70, ZB + 4, 0, 1, 0, 0.2).tube(0, 0, 0, 1, 1, 1, 3, WD).up();
  /* an old wheel, a lantern, a rope */ B.at(-128, 78, ZB + 4, 0, 1, PI / 2).tube(0, -2, 0, 22, 22, 4, 18, '#8a6238', '#6b4a2a').tube(0, 2.2, 0, 17, 17, 0.4, 18, '#5a3722', '#5a3722').up(); for (let k = 0; k < 8; k++) B.at(-128, 78, ZB + 8, 0, 1, 0, k / 8 * TAU).box(9, -1.2, 0, 18, 2.4, 2, '#8a6238').up();
  const m = B.mesh(); m.frustumCulled = false; g.add(m);
  /* the evening behind the door: a picture, and it throws no shadow */
  const pic = K.canvas(240, 200, (c) => { const q = c.createLinearGradient(0, 0, 0, 150); q.addColorStop(0, '#6f9ad8'); q.addColorStop(0.45, '#ffb878'); q.addColorStop(1, '#ffeab0'); c.fillStyle = q; c.fillRect(0, 0, 240, 200); c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(150, 112, 17, 0, 7); c.fill(); c.fillStyle = '#c4553a'; c.fillRect(30, 104, 26, 30); c.fillRect(37, 94, 12, 12); c.fillStyle = '#5f7a3c'; for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(78 + k * 8, 131, 7, 0, 7); c.fill(); } for (let k = 0; k < 17; k++) { c.fillStyle = k % 2 ? '#e6bc50' : '#d3a53e'; c.fillRect(0, 134 + k * 4, 240, 4); } });
  const bg = new T.Mesh(new T.PlaneGeometry(300, 250), new T.MeshBasicMaterial({ map: K.texOf(pic), color: new T.Color(1.35, 1.25, 1.1), fog: false })); bg.position.set(168, 74, ZB - 90); g.add(bg); const sky = new T.Mesh(new T.PlaneGeometry(1400, 420), K.lit('#ffcf8a', { p: 1.5, fog: false })); sky.position.set(0, 120, ZB - 95); g.add(sky);
  /* the door itself, a leaf on each side */
  const leaf = (s) => { const q = W.single((b) => { b.grain(5, 0.1); for (let k = 0; k < 4; k++) b.box(-20.6 + k * 13.7, 0, 0, 13.3, 104, 3, k % 2 ? '#a5432e' : '#983c29'); for (const y of [8, 92]) b.box(0, y, 2, 55, 6, 2, '#f7efdc'); b.at(0, 52, 2.4, 0, 1, 0, s * 0.95).box(0, -48, 0, 5, 96, 1.4, '#f7efdc').up(); }); q.position.set(150 + s * 27.5, 0, ZB - 5); g.add(q); return q; }, L = leaf(-1), Rr = leaf(1), door = { v: 0.16 }; S.tick(() => { if (!g.visible) return; L.position.x = 150 - 27.5 - door.v * 54; Rr.position.x = 150 + 27.5 + door.v * 54; });
  /* sunbeams: from every gap down to the floor, along the real light */
  const d = S.st.dir, beams = new T.Group(); g.add(beams); const beam = (x0, x1, y0, y1, a, wide) => { const f = new T.Vector3(...IN.from).normalize(), len = Math.min(330, y1 / f.y), dx = -f.x * len, dy = -f.y * len, dz = -f.z * len, geo = new T.BufferGeometry(), P = [], C = [], I = [], n = wide ? 7 : 1; for (let i = 0; i < n; i++) { const x = n > 1 ? lerp(x0, x1, i / (n - 1)) : (x0 + x1) / 2, o = P.length / 3; P.push(x, y0, ZB + 2, x, y1, ZB + 2, x + dx, y0 + dy, ZB + 2 + dz, x + dx, y1 + dy, ZB + 2 + dz); C.push(a, a * 0.8, a * 0.45, a, a * 0.8, a * 0.45, 0, 0, 0, 0, 0, 0); I.push(o, o + 1, o + 3, o, o + 3, o + 2); } geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new T.Float32BufferAttribute(C, 3)); geo.setIndex(I); const q = new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })); q.frustumCulled = false; beams.add(q); return q; }; void d;
  for (const x of gaps) if (x > -280 && x < 280) beam(x, x, 0, 150, 0.058); const big = beam(DOOR[0] + 6, DOOR[1] - 6, 0, 100, 0.075, true); S.tick(() => { big.material.opacity = door.v; });
  /* motes that hang in the light */
  const M = K.flock(S.sc, 90, new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0.75, side: T.DoubleSide, fog: false })), mo = Array.from({ length: 90 }, () => [rnd(-230, 230), rnd(6, 120), rnd(-130, 110), rnd(9), rnd(0.5, 1.1)]); S.tick((dt, t) => { M.begin(); if (g.visible) for (const q of mo) M.put(q[0] + Math.sin(t * 0.3 + q[3]) * 14, q[1] + Math.sin(t * 0.23 + q[3] * 2) * 9, q[2] + Math.cos(t * 0.27 + q[3]) * 12, q[4], t * 0.7 + q[3], t + q[3], 0, '#ffe9b8'); M.end(); });
  return { g, door };
}
const OUT = { sky: ['#3f78d0', '#ffb070', '#ffe39a'], fog: ['#ffd9a0', 1700, 5600], hemi: ['#ffe6c4', '#a8743f', 1.25], sun: ['#ffb866', 3.6], from: [-0.42, 0.36, -0.6], reach: 330, eye: 1.15, fill: 0.85 };
const IN = { sky: ['#3a2418', '#4a2e1e', '#4a2e1e'], fog: ['#4a2f20', 420, 1500], hemi: ['#ffdcb4', '#6a4028', 0.62], sun: ['#ffc070', 5], from: [0.16, 0.5, -0.74], reach: 250, eye: 0.95, fill: 0.55 };

/* ============================================================
   THE FILM, second by second
   ============================================================ */
function theFilm(A, S, over) {
  const { K, W, P } = A.kit, { T } = K, G = S.sc, o = outside(A, S), n = inside(A, S), CK = 2.15, Q = (s, f) => S.after(t0 + s, f); let t0 = 0;
  /* the car. It has not moved in eleven years */
  const cg = new T.Group(), ride = P.ride('lapcar', true); ride.man.visible = false; cg.add(ride.g); cg.scale.setScalar(CK / ride.g.scale.x); n.g.add(cg); const car = { k: CK, g: cg, vy: 0, y: 0, tilt: 0 }; S.tick((dt, t) => { car.vy += (-car.y * 420 - car.vy * 11) * dt; car.y += car.vy * dt; ride.body.position.y = car.y; ride.body.rotation.x = car.y * 0.02 + car.tilt * Math.sin(t * 60); car.tilt *= Math.exp(-5 * dt); });
  const cloth = tarp(A, S, car); n.g.add(cloth.m); const lamps = [-1, 1].map((s) => { const q = K.glow('#ffe2a0', 60, 0); q.position.set(27.4 * CK, 7.3 * CK, s * 6.2 * CK); n.g.add(q); return q; }), spot = new T.SpotLight('#ffe6b0', 0, 420, 0.5, 0.6, 0); spot.position.set(27 * CK, 7 * CK, 0); spot.target.position.set(260, 0, 30); n.g.add(spot, spot.target);
  /* everybody */
  const mom = puppet(A, S, 'mom', -232, 6, 2.3), dad = puppet(A, S, 'robin', -78, 44, 2.45), kin = puppet(A, S, 'kinan', 34, 38, 2.1), blobT = K.glow('#000', 1, 1).material.map; for (const u of [mom, dad, kin]) { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: blobT, color: '#1a1026', transparent: true, opacity: 0.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, fog: false })); m.rotation.x = -PI / 2; m.scale.set(u.px * 19, u.px * 9, 1); G.add(m); S.tick(() => { m.visible = u.g.visible; m.position.set(u.g.position.x, 0.5, u.g.position.z); m.material.opacity = 0.5 * clamp(1 - u.g.position.y / 60, 0, 1); }); }
  const pics = A.pics || {}, card = (id, im, s) => { const g = new T.Group(); if (im) { const m = K.cut('film' + id, im, {}); m.scale.setScalar(s); g.add(m); g.userData.m = m; } G.add(g); return g; };
  /* Glitchy: a card with a mind of its own */
  const gl = { g: card('gli', pics.glitchy, 1.15), x: 66, y: 34, z: 30, tx: 66, ty: 34, tz: 30, f: 0, talk: 0, sp: 3 }; S.folk.GLITCHY = gl; S.tick((dt, t) => { const k = 1 - Math.exp(-gl.sp * dt), ox = gl.x; gl.x = lerp(gl.x, gl.tx, k); gl.y = lerp(gl.y, gl.ty, k); gl.z = lerp(gl.z, gl.tz, k); const vx = (gl.x - ox) / Math.max(dt, 0.001); gl.g.position.set(gl.x, gl.y + Math.sin(t * 2.6) * 2.2 + (gl.talk > t ? Math.abs(Math.sin(t * 11)) * 3 : 0), gl.z); gl.g.rotation.z = clamp(-vx * 0.0022, -0.45, 0.45) + Math.sin(t * 1.9) * 0.05; gl.g.rotation.y = Math.atan2(S.cam.position.x - gl.x, S.cam.position.z - gl.z) * 0.8 + (gl.spin ? t * 14 : 0); });
  const glTo = (x, y, z, sp) => { gl.tx = x; gl.ty = y; gl.tz = z; if (sp) gl.sp = sp; }, glAt = (x, y, z) => { gl.x = gl.tx = x; gl.y = gl.ty = y; gl.z = gl.tz = z; };
  /* the gopher: small, fast, no conscience */
  const go = { g: new T.Group(), run: 0, y: 0 }; { const INK = '#1b1220', c = '#b9834e', m = W.single((b) => { b.grain(1.5, 0.08).ball(0, 6, 0, 5.4, [c, '#a87443'], 9, 1.3).ball(0, 6, 1.6, 4.4, '#e6c79a', 8, 1.25).ball(0, 14, 0.4, 4.6, [c, '#a87443'], 9).ball(0, 12.8, 3.4, 2.4, '#e6c79a', 7).box(0, 13.6, 5.6, 1.6, 1.2, 0.8, INK).box(0, 10.6, 5.2, 1.7, 1.8, 0.6, '#ffffff'); for (const s of [-1, 1]) b.box(s * 2, 15, 4, 1.1, 1.3, 0.8, INK).ball(s * 3.4, 17.6, 0, 1.5, c, 6).ball(s * 3.4, 7.6, 4, 1.4, c, 6).ball(s * 2.8, 0.8, 2, 1.7, c, 6); }, { rim: 1 }); go.m = m; go.g.add(m); go.g.scale.setScalar(1.12); G.add(go.g); }
  const sand = W.single((b) => { b.thin = 1; b.grain(1.2, 0.1).box(0, 0, 0, 9, 1.8, 7, '#d9a45c').box(0, 1.8, 0, 9.6, 0.9, 7.6, '#5bb04a').box(0, 2.7, 0, 9.2, 1, 7.2, '#e8545a').box(0, 3.7, 0, 9.6, 0.8, 7.6, '#ffd95a').box(0, 4.5, 0, 9, 2.2, 7, '#e2b06a'); }, { rim: 1 }); sand.scale.setScalar(1.15); G.add(sand); const sw = { by: 'gl' };
  S.tick((dt, t) => { const r = go.run; go.m.position.y = r ? Math.abs(Math.sin(t * 24)) * 3.4 : 0; go.m.rotation.x = r ? 0.35 : Math.sin(t * 5) * 0.05; if (sw.by === 'gl') { sand.position.set(gl.g.position.x + 14, gl.g.position.y + 2, gl.g.position.z + 6); sand.rotation.set(0, 0.4, Math.sin(t * 3) * 0.1); } else if (sw.by === 'go') { const a = go.g.rotation.y; sand.visible = go.g.visible; sand.position.set(go.g.position.x + Math.sin(a) * 9, go.g.position.y + go.m.position.y + 9, go.g.position.z + Math.cos(a) * 9); sand.rotation.set(0, a, Math.sin(t * 24) * 0.2); } });
  const dash = (pts, speed, done) => { let i = 0; go.run = 1; const next = () => { if (i >= pts.length) { go.run = 0; if (done) done(); return; } const [x, z] = pts[i++], a = go.g.position.clone(); go.g.rotation.y = Math.atan2(x - a.x, z - a.z); S.anim(Math.max(0.04, Math.hypot(x - a.x, z - a.z) / speed), (k) => { go.g.position.x = lerp(a.x, x, k); go.g.position.z = lerp(a.z, z, k); }, next); if (!S.quiet) S.bits(a.x, 2, a.z, 4, ['#d9b27a', '#c49a64'], { v: 40, up: 46, s: 3.4, life: 0.8 }); }; next(); };
  const pop = (x, z) => { go.g.visible = true; go.g.position.set(x, -24, z); S.anim(0.22, (k) => { go.g.position.y = lerp(-24, 0, k) + Math.sin(k * PI) * 9; }, () => { go.g.position.y = 0; }); S.bits(x, 2, z, 16, ['#8a6238', '#7a5530', '#a87443'], { v: 60, up: 110, s: 4 }); }; go.g.visible = false; go.g.position.y = -30;
  const mark = () => { const m = W.single((b) => { b.thin = 1; b.grain(0, 0).box(0, 0, 0, 4.4, 4.4, 3, '#ffd84a').box(0, 7, 0, 4.4, 13, 3, '#ffd84a'); }, { rim: 1 }); m.visible = false; G.add(m); return m; }, m1 = mark(), m2 = mark(), bang = (m, x, y, z) => { m.visible = true; S.anim(1, (k) => { m.position.set(x, y + Math.sin(Math.min(1, k * 4) * PI / 2) * 6, z); m.scale.setScalar(Math.max(0.01, Math.min(1, k * 7) * Math.min(1, (1 - k) * 7))); }, () => { m.visible = false; }); };
  const wrench = W.single((b) => { b.thin = 1; b.grain(0, 0).box(0, 0, 0, 2.8, 17, 2.2, '#dfe5ec').at(0, 17, 0, 0, 1, 0, 0.3).box(0, 0, 0, 8, 4, 2.6, '#dfe5ec').box(-3, 3.6, 0, 2.6, 4.4, 2.6, '#dfe5ec').box(3, 3.6, 0, 2.6, 4.4, 2.6, '#dfe5ec').up().tube(0, -1.6, 0, 3, 3, 1.6, 10, '#c3c9d3'); }, { rim: 1 }); wrench.visible = false; wrench.scale.setScalar(0.78); G.add(wrench);
  const torch = W.single((b) => { b.thin = 1; b.grain(0, 0).at(0, 0, 0, 0, 1, 0, -PI / 2).tube(0, 0, 0, 2, 2, 9, 10, '#e2b64a').tube(0, 9, 0, 2.4, 3.8, 4, 10, '#26232d', '#fff3c4').up(); }, { rim: 1 }); torch.visible = false; G.add(torch);
  /* Grandpa has been behind the hay the whole time */
  const gp = card('gpa', pics.grandpa, 1.9); gp.visible = false; gp.position.set(-172, -20, -96); S.folk.GRANDPA = { talk: 0 }; S.tick((dt, t) => { if (gp.visible && gp.userData.m) gp.rotation.z = Math.sin(t * (S.folk.GRANDPA.talk > t ? 9 : 1.4)) * 0.04; });
  const go2 = (out) => { o.g.visible = out; n.g.visible = !out; S.light(out ? OUT : IN); }, all = [mom, dad, kin];
  const home = { x: 0, y: 62, z: -60, w: 520, h: 250, pw: 235, yaw: -0.1, pyaw: -0.06, pitch: 0.07, lx: 0, lz: -20 };

  /* 1: evening. In over the wheat */
  go2(true); mom.turn(0.35, 0.01); dad.turn(1.0, 0.01); SND.mv = 0.5; SND.lv = 1; SND.music('valley', 92);
  S.shot({ x: -120, y: 96, z: 60, w: 900, h: 420, pw: 420, yaw: -0.34, pyaw: -0.3, pitch: 0.04, sub: 0.02, lx: -60, lz: -20 }); Q(0.05, () => S.shot(home, 4.3)); Q(0.5, () => S.ui.place(WORDS.place, 3.4)); Q(0.9, () => S.ui.title(WORDS.first, 3.0)); for (const s of [0.7, 1.9, 3.1]) Q(s, () => SND.chirp());
  Q(0.2, () => dad.go([[-46, 48]], 14, null, { end: 0.7 })); for (let i = 0; i < 4; i++) Q(0.8 + i * 0.75, () => { kin.hop(3, 0.24); S.bits(kin.g.position.x + 16, 24, kin.g.position.z + 8, 5, ['#ffe08a', '#f6c445'], { v: 34, up: 30, s: 1.8, life: 0.9 }); });
  t0 = 4.5; Q(0, () => { S.shot({ x: -238, y: 36, z: 0, w: 190, h: 104, pw: 112, yaw: 0.34, pitch: 0.06, sub: 0.02 }); S.say('supper'); mom.hop(4); });
  t0 = 6.9; Q(0, () => { S.shot({ x: -8, y: 32, z: 40, w: 176, h: 96, pw: 124, yaw: -0.2, pyaw: -0.12, pitch: 0.06, sub: 0.05, lx: 0, lz: 0 }); kin.at(-240, 0); dad.at(34, 50); glTo(60, 20, 0, 3); }); Q(0.15, () => S.say('hay')); Q(0.6, () => kin.at(-46, 60)); Q(1.6, () => { dad.at(0, -80); kin.at(0, -80); }); Q(2.9, () => { dad.at(40, 60, 0.16); dad.hop(4); }); Q(3.9, () => { dad.at(0, -80, 0.4); }); Q(4.7, () => dad.at(40, 70, 0.2)); Q(3.0, () => S.shot({ x: -10, y: 32, z: 44, w: 130, h: 70, pw: 122, yaw: 0.02, pitch: 0.05, sub: 0.05, lx: 0, lz: 0 }, 2.4)); Q(5.9, () => dad.go([[-180, 40], [-260, 30]], 74));

  /* 2: the sandwich */
  t0 = 13.0; Q(0, () => { S.shot({ x: 22, y: 26, z: 42, w: 132, h: 74, pw: 88, yaw: 0.08, pitch: 0.08, sub: 0.05, lx: 0, lz: 0 }, 0.5); kin.turn(0); glTo(-2, 24, 44); }); Q(0.7, () => { pop(26, 54); SND.pop(); S.bits(30, 2, 54, 6, ['#8a6238']); kin.at(26, 60); }); Q(1.05, () => { sw.by = 'go'; go.g.rotation.y = 0; SND.pluck(9); }); Q(1.35, () => { bang(m1, gl.x, 52, gl.z); SND.gasp(); });
  Q(1.75, () => { S.say('sand'); SND.lv = 3; SND.music('sneak', 196); SND.mv = 0.4; dash([[70, 60], [120, 40], [90, 74], [20, 78], [-60, 66], [-90, 30], [-30, 16], [24, 10], [6, -30], [0, -50]], 150, () => { go.g.visible = false; }); S.shot({ x: 6, y: 34, z: 30, w: 300, h: 150, pw: 190, yaw: -0.05, pitch: 0.16, sub: 0.02, lx: 0, lz: 0 }, 0.7); });
  const chase = [[60, 22, 64], [112, 22, 46], [92, 24, 78], [24, 22, 82], [-52, 24, 72], [-84, 22, 38], [-34, 24, 22], [14, 26, 14], [4, 28, -24], [0, 24, -62]]; chase.forEach((q, i) => Q(1.95 + i * 0.44, () => glTo(q[0], q[1], q[2], 9)));
  for (const [s, k] of [[2.9, 3], [3.1, 2], [3.2, 1], [3.35, 0]]) Q(s, () => { const h = o.hens[k]; h.up = 1.1; h.vx = rnd(-46, 46); h.vz = rnd(-10, 34); if (k > 1) SND.cluck(); S.bits(h.x, 14, h.z, 10, ['#ffffff', '#f4ead6'], { v: 46, up: 90, g: 60, life: 2.6, s: 3.4 }); }); Q(2.3, () => kin.at(80, 60)); Q(3.6, () => kin.at(-40, 70)); Q(4.6, () => kin.at(-60, 20)); Q(5.6, () => { kin.at(0, -80); }); Q(6.05, () => { gl.g.visible = false; SND.thud(0.7); S.bits(0, 20, -44, 10, ['#d9b27a'], { v: 40, up: 50 }); S.shot({ x: 14, y: 34, z: 0, w: 190, h: 100, pw: 110, yaw: 0.1, pitch: 0.05, sub: 0.04, lx: 0, lz: 0 }, 0.8); });
  Q(6.25, () => { S.say('notbarn'); kin.go([[20, 20], [3, -34], [0, -56]], 58, () => { kin.g.visible = false; }); });

  /* 3: inside. Something big, asleep under a sheet */
  t0 = 21.6; Q(0, () => { go2(false); SND.music(null); SND.hush(true); SND.creak(); all.forEach((u) => { u.g.visible = false; }); S.quiet = true; S.shot({ x: 10, y: 44, z: -10, w: 420, h: 200, pw: 215, yaw: -0.2, pyaw: 0.1, pitch: 0.12, sub: 0.02, lx: 0, lz: 0 }); S.shot({ x: 26, y: 40, z: -10, w: 330, h: 160, pw: 180, yaw: -0.06, pyaw: 0.05, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }, 5.4); kin.g.position.set(150, 0, -190); kin.g.visible = true; kin.turn(0, 0.01); });
  Q(0.4, () => { S.anim(1.1, (k) => { n.door.v = lerp(0.16, 0.72, smooth(k)); }); kin.go([[150, -118], [126, -72]], 34, null, { end: -0.7 }); go.g.visible = true; go.g.position.set(150, 0, -170); dash([[140, -90], [70, 40], [36, 10]], 170, () => { go.g.visible = false; lump.on = 1; }); gl.g.visible = true; glAt(150, 30, -170); glTo(120, 34, -60, 4); SND.rattle(); }); Q(1.3, () => glTo(74, 24, 44, 5)); Q(1.9, () => S.say('come')); Q(2.5, () => { glTo(44, 12, 22, 7); }); Q(2.95, () => { gl.g.visible = false; lump2.on = 1; SND.pop(); });
  const lump = { x: 50, z: 26, r: 12, h: 9, on: 0 }, lump2 = { x: 50, z: 27, r: 16, h: 15, on: 0 }; S.tick((dt, t) => { cloth.lumps.length = 0; for (const [q, off, amp] of [[lump, 0, 1], [lump2, 0.55, 1]]) if (q.on) { q.on += dt; const a = q.on * 1.5 - off; q.x = Math.cos(a) * 58 * amp; q.z = 25 + Math.sin(a * 2.1) * 3; cloth.lumps.push(q); } }); for (let i = 0; i < 7; i++) Q(1.8 + i * 0.32, () => SND.pluck(i));
  Q(3.0, () => { SND.rattle(); S.shot({ x: 18, y: 28, z: 10, w: 210, h: 104, pw: 130, yaw: 0.02, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }, 0.9); }); Q(3.7, () => { SND.thud(0.5); car.vy = 9; }); Q(4.3, () => { SND.rattle(); kin.go([[98, 6]], 40, null, { end: -0.75 }); });
  /* 4: HONK */
  Q(5.3, () => { SND.honk(); S.shake = 1; car.vy = 60; car.tilt = 0.02; lump.on = lump2.on = 0; kin.hop(22, 0.5); bang(m1, 98, 52, 8); S.shot({ x: 22, y: 34, z: 6, w: 250, h: 126, pw: 150, yaw: -0.05, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }, 0.16); S.bits(0, 60, 0, 70, ['#d8c8a4', '#c4b48e', '#f0e4c4'], { v: 90, up: 60, g: 24, life: 3.4, r: 60, s: 2.6 }); S.bits(-172, 50, -70, 24, ['#f0d07a', '#dcb04c'], { v: 40, up: 90, s: 3 });
    go.g.visible = true; go.g.position.set(-40, 0, 30); sand.visible = true; dash([[20, 60], [90, 50], [150, -60], [150, -220]], 250, () => { go.g.visible = false; }); gl.g.visible = true; glAt(-30, 20, 34); glTo(-44, 66, 40, 9); gl.spin = 1; });
  Q(6.2, () => { gl.spin = 0; glTo(-26, 50, 40, 4); }); Q(6.7, () => S.say('touch')); Q(8.0, () => { S.shot({ x: 82, y: 32, z: 14, w: 116, h: 62, pw: 72, yaw: -0.12, pitch: 0.06, sub: 0.05, lx: 20, lz: 0 }, 0.9); kin.at(40, 30, 0.5); }); Q(9.2, () => S.say('nothay')); Q(9.9, () => glTo(30, 58, 30, 3));

  /* 5: he takes a corner */
  t0 = 32.6; const hand = new T.Vector3(66, 6, 40), up1 = new T.Vector3(66, 47, 40); let grip = 0; S.tick(() => { if (!grip) return; const g = kin.g.position; if (grip === 1) hand.lerp(up1, 0.05); else hand.set(lerp(hand.x, g.x + 4, 0.3), lerp(hand.y, 27, 0.2), lerp(hand.z, g.z - 3, 0.3)); cloth.hold = hand; });
  Q(0, () => { kin.go([[92, 56], [68, 60]], 62, null, { end: 0.75 }); S.shot({ x: 60, y: 24, z: 24, w: 140, h: 74, pw: 92, yaw: 0.8, pyaw: 0.8, pitch: 0.08, sub: 0.03, lx: 20, lz: 0 }, 0.9); }); Q(0.7, () => { const p = cloth.m.geometry.attributes.position, a = (25 * 43 - 1); hand.set(p.getX(a), p.getY(a), p.getZ(a)); grip = 1; cloth.hem = 12; SND.drag(0.5); kin.hop(4); });
  Q(1.5, () => { kin.go([[60, 62]], 16, null, { end: 0.75 }); SND.drag(0.9); S.bits(60, 26, 26, 14, ['#e8dcc0', '#d8c8a4'], { v: 30, up: 30, g: 20, life: 2.4, s: 2 }); });
  /* one round eye looks back at him */
  Q(2.4, () => { S.anim(1.3, (k) => { lamps[1].material.opacity = Math.sin(k * PI) * 0.9; lamps[1].scale.setScalar(30 + 40 * Math.sin(k * PI)); }); SND.ting(); bang(m2, 60, 46, 62); S.shot({ x: 62, y: 21, z: 24, w: 112, h: 60, pw: 76, yaw: 0.9, pyaw: 0.7, pitch: 0.06, sub: 0.02, lx: 20, lz: 0 }, 1.6); });
  Q(4.2, () => { grip = 2; cloth.hem = 0; cloth.grab = 5; cloth.slip = 0.12; SND.mv = 0.62; SND.lv = 3; SND.music('valley', 112); SND.drag(2.2); SND.whoosh(); kin.go([[0, 66], [-90, 62], [-150, 40], [-172, 10]], 74, () => { kin.turn(1.0); grip = 2; S.after(0.5, () => { cloth.hold = null; }); }, { gait: 19 }); S.shot({ x: 46, y: 26, z: 10, w: 170, h: 88, pw: 108, yaw: 0.36, pitch: 0.08, sub: 0.03, lx: 0, lz: 0 }, 0.7); glTo(60, 74, -10, 3); });
  Q(5.0, () => S.shot({ x: -26, y: 28, z: 6, w: 236, h: 116, pw: 146, yaw: 0.1, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }, 2.6)); for (let i = 0; i < 9; i++) Q(4.4 + i * 0.4, () => S.bits(44 - i * 13, 34, rnd(-16, 20), 14, ['#e8dcc0', '#d8c8a4', '#c4b48e'], { v: 46, up: 46, g: 18, life: 3, s: 2.4, r: 12 })); Q(7.4, () => { SND.poof(); });
  /* and there she is */
  Q(8.0, () => { S.shot({ x: 0, y: 19, z: 0, w: 150, h: 74, pw: 128, yaw: 0.92, pyaw: 0.92, pitch: 0.09, sub: 0.02, lx: 0, lz: 0 }); S.shot({ x: 0, y: 19, z: 0, w: 146, h: 72, pw: 126, yaw: -0.18, pyaw: 0.35, pitch: 0.13, sub: 0.03, lx: 0, lz: 0, even: 1 }, 5.2); glTo(-10, 58, -10, 3); cloth.lumps.length = 0; }); Q(8.6, () => SND.sparkle()); for (let i = 0; i < 6; i++) Q(8.2 + i * 0.8, () => S.bits(rnd(-60, 60), 80, rnd(-30, 30), 5, ['#fff0c8', '#ffe0a0'], { v: 10, up: 0, g: 10, life: 3.4, s: 1.6 }));
  Q(10.6, () => { kin.g.position.set(-84, 0, 44); kin.turn(0.9, 0.01); cloth.hold = null; grip = 0; });
  Q(13.3, () => { S.shot({ x: -60, y: 30, z: 20, w: 124, h: 66, pw: 78, yaw: -0.16, pitch: 0.06, sub: 0.05, lx: 0, lz: 0 }); S.say('wow'); kin.hop(6); }); Q(14.8, () => { S.shot({ x: 32, y: 36, z: 4, w: 124, h: 68, pw: 80, yaw: 0.26, pitch: 0.12, sub: 0.03, lx: 0, lz: 0 }, 0.6); glAt(30, 30, 6); }); Q(15.2, () => S.say('door')); Q(16.9, () => { SND.clang(); car.vy = -16; S.shake = 0.3; const w = hub; w.visible = true; S.anim(1.7, (k) => { w.position.set(lerp(14.6 * CK, 78, smooth(k)), 9 + Math.abs(Math.sin(k * 9)) * 9 * (1 - k), 26 + k * 34); w.rotation.set(k > 0.86 ? (k - 0.86) / 0.14 * PI / 2 : 0, 0, -k * 11); w.position.y = k > 0.86 ? lerp(9, 1.4, (k - 0.86) / 0.14) : w.position.y; }); S.shot({ x: 40, y: 26, z: 20, w: 140, h: 74, pw: 92, yaw: 0.2, pitch: 0.12, sub: 0.03, lx: 0, lz: 0 }, 0.4); });
  const hub = W.single((b) => { b.thin = 1; b.at(0, 0, 0, 0, 1, PI / 2).grain(0, 0).tube(0, -0.8, 0, 7, 6.2, 1.6, 16, '#c3c9d3', '#e6ebf2').tube(0, 0.8, 0, 3, 2, 1, 10, '#8d94a0', '#e6ebf2').up(); }, { rim: 1 }); hub.visible = false; G.add(hub);

  /* 6: somebody in the door */
  t0 = 52.0; Q(0, () => { SND.mv = 0.3; SND.lv = 0; SND.music('valley', 76); S.anim(0.8, (k) => { n.door.v = lerp(0.72, 1, smooth(k)); }); SND.creak(); dad.g.position.set(150, 0, -150); dad.g.visible = true; dad.turn(0, 0.01); S.shot({ x: 108, y: 42, z: -90, w: 210, h: 112, pw: 126, yaw: -0.24, pyaw: -0.2, pitch: 0.05, sub: 0.03, lx: 30, lz: -30 }); S.shot({ x: 112, y: 38, z: -70, w: 170, h: 90, pw: 104, yaw: -0.2, pyaw: -0.18, pitch: 0.05, sub: 0.04, lx: 30, lz: -30 }, 2.6); kin.g.position.set(-24, 0, 42); kin.turn(1.0, 0.01); hub.visible = false; glTo(-10, 40, -2, 3); });
  Q(1.0, () => dad.go([[140, -90], [108, -30], [92, 26]], 46, null, { end: -0.7, gait: 9 })); Q(1.2, () => kin.at(120, 30)); Q(2.7, () => S.shot({ x: 40, y: 32, z: 20, w: 186, h: 98, pw: 142, yaw: 0.04, pitch: 0.08, sub: 0.05, lx: 0, lz: 0 }, 1.3)); Q(4.3, () => { dad.at(30, 20, 0.5); }); Q(5.0, () => { S.say('fix'); S.shot({ x: 84, y: 34, z: 20, w: 104, h: 58, pw: 70, yaw: -0.08, pitch: 0.05, sub: 0.05, lx: 10, lz: 0 }, 1.4); });
  Q(7.95, () => { mom.g.position.set(150, 0, -122); mom.g.visible = true; mom.turn(0, 0.01); S.say('have'); mom.hop(6); dad.hop(5); dad.at(150, -110, 0.18); S.shot({ x: 128, y: 34, z: -80, w: 130, h: 74, pw: 84, yaw: -0.12, pitch: 0.05, sub: 0.03, lx: 30, lz: -30 }); });
  Q(9.2, () => { gp.visible = true; S.anim(0.3, (k) => { gp.position.y = lerp(-20, 46, smooth(k)); }); S.bits(-172, 50, -72, 18, ['#f0d07a', '#dcb04c'], { v: 50, up: 80, s: 3 }); SND.pop(); S.shot({ x: -166, y: 62, z: -76, w: 120, h: 70, pw: 80, yaw: 0.18, pitch: 0.05, sub: 0.02, lx: -40, lz: 0 }); }); Q(9.45, () => S.say('have2')); Q(10.7, () => { S.shot({ x: 74, y: 34, z: 20, w: 112, h: 62, pw: 74, yaw: -0.06, pitch: 0.05, sub: 0.05, lx: 10, lz: 0 }); dad.at(40, 60, 0.2); }); Q(10.95, () => S.say('years')); Q(13.2, () => dad.at(20, 10, 0.5));
  /* 7: three words */
  t0 = 67.0; Q(0, () => { SND.music(null); SND.hush(true); S.shot({ x: -20, y: 25, z: 42, w: 92, h: 50, pw: 62, yaw: 0.14, pitch: 0.04, sub: 0.05, lx: 0, lz: 0 }); S.shot({ x: -18, y: 28, z: 42, w: 72, h: 40, pw: 52, yaw: 0.1, pitch: 0.03, sub: 0.05, lx: 0, lz: 0 }, 2.6); kin.turn(0.5); }); Q(0.7, () => { wrench.visible = true; kin.hop(4); S.anim(0.4, (k) => { const e = smooth(k); wrench.position.set(-6, lerp(10, 21, e), 50); wrench.rotation.z = lerp(-1.6, -0.25, e); }); SND.ting(0.25); }); Q(1.0, () => S.anim(0.5, (k) => { flash.position.set(-1, 41, 53); flash.material.opacity = Math.sin(k * PI) * 0.9; })); Q(1.25, () => S.say('ihave'));
  const flash = K.glow('#ffffff', 26, 0); G.add(flash); S.tick((dt, t) => { if (wrench.visible && !wrench.userData.k) wrench.position.y = 21 + Math.sin(t * 3) * 0.6; });
  Q(2.9, () => { S.shot({ x: 88, y: 36, z: 22, w: 88, h: 48, pw: 68, yaw: -0.1, pitch: 0.04, sub: 0.05, lx: 10, lz: 0 }); dad.turn(-0.75, 0.01); }); Q(3.6, () => dad.at(-24, 50, 0.4)); Q(4.4, () => { SND.mv = 0.42; SND.lv = 1; SND.music('valley', 96); dad.go([[34, 52]], 30, null, { end: -0.6 }); S.shot({ x: 6, y: 33, z: 40, w: 150, h: 80, pw: 104, yaw: 0.02, pitch: 0.06, sub: 0.05, lx: 0, lz: 0 }, 1.8); });
  Q(6.0, () => S.say('rule')); Q(9.0, () => { wrench.visible = false; torch.visible = true; torch.position.set(-6, 21, 50); torch.rotation.y = -0.3; SND.tick(2); kin.hop(4); kin.at(50, 40); beamOn = 1; }); let beamOn = 0; const beam = K.glow('#fff0b8', 60, 0); G.add(beam); S.tick((dt, t) => { if (!torch.visible) return; const a = Math.sin(t * 1.7) * 0.5; torch.rotation.z = 0.1 + a * 0.3; beam.position.set(26 + a * 16, 26 + a * 7, 26); beam.material.opacity = beamOn * 0.55; });
  Q(11.2, () => { S.anim(0.12, (k) => { beam.position.set(34, 40, 60); }); kin.hop(3); }); Q(12.6, () => dad.hop(3));
  /* and the car has the last word */
  t0 = 80.4; Q(0, () => { const up = S.w < S.h; mom.y = up ? 21 : 0; mom.g.position.set(up ? -8 : 118, mom.y, up ? -48 : 24); mom.turn(up ? 0.6 : -0.3, 0.01); mom.g.visible = true; gp.position.set(up ? -62 : -104, up ? 24 : 11, up ? -44 : 6); gp.rotation.y = up ? 0.7 : 0; glTo(up ? 6 : -20, up ? 76 : 50, 14, 4); go.g.visible = true; go.g.position.set(-4, 33.6, 0); go.g.rotation.y = 0.2; sw.by = 'go'; dad.go([[up ? 82 : 74, up ? 34 : 46]], 60, null, { end: up ? 0.5 : -0.5 }); kin.go([[up ? -14 : -54, up ? 56 : 50]], 60, null, { end: up ? 0.9 : 0.5 }); torch.visible = beam.visible = false; S.shot({ x: 4, y: 33, z: 10, w: 304, h: 150, pw: 146, yaw: 0.04, pyaw: 0.7, pitch: 0.08, sub: -0.02, lx: 0, lz: 0 }, 1.5); });
  Q(1.3, () => { SND.honk(0.7); car.vy = 40; S.shake = 0.5; all.forEach((u, i) => S.after(i * 0.06, () => u.hop(12, 0.4))); S.bits(0, 44, 0, 26, ['#e8dcc0', '#d8c8a4'], { v: 70, up: 60, g: 26, life: 2.6, r: 40 }); }); Q(1.75, () => { S.anim(0.5, (k) => { const f = k < 0.3 ? 1 : k < 0.5 ? 0 : (k - 0.5) * 2; lamps.forEach((q) => { q.material.opacity = f; q.scale.setScalar(74); }); spot.intensity = f * 5; }); });
  Q(2.0, () => { S.ui.title(WORDS.last, 9, true); SND.lv = 3; SND.mv = 0.6; SND.fanfare(); }); Q(4.7, () => S.ui.dark(1)); Q(5.6, over); S.length = t0 + 5.6;
}


/* ============================================================
   THE CURTAIN: the words, the skip button, and one promise: onDone is called exactly once, whatever happens
   ============================================================ */
const CSS = `.xo{position:absolute;inset:0;overflow:hidden;background:#07040d;color:#fff;font-family:'Pixelify Sans',var(--display,monospace),monospace;z-index:9000;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.xo.xo-top{position:fixed}.xo-pic{position:absolute;inset:0}
.xo i{position:absolute;left:0;right:0;height:var(--bar,0px);background:#07040d;pointer-events:none}.xo i:first-of-type{top:0}.xo i:last-of-type{bottom:0}
.xo-say{position:absolute;left:50%;bottom:calc(var(--bar,0px) + 8px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:max-content;max-width:min(680px,calc(100% - 24px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px)));box-sizing:border-box;background:rgba(18,9,28,.9);border:3px solid #f6c445;border-radius:10px;padding:8px 14px;font-size:clamp(16px,2.6vmin + 6px,24px);line-height:1.28;text-align:center;pointer-events:none}
.xo-say b{color:#ffd95a;font-weight:600;margin-right:.35em}
.xo-title{z-index:2;position:absolute;left:0;right:0;bottom:calc(var(--bar,0px) - 1px);background:linear-gradient(rgba(7,4,13,0),rgba(7,4,13,.82) 62%);text-align:center;font-weight:700;font-size:clamp(24px,7vmin,58px);line-height:1.1;padding:1.1em 16px calc(5vmin + env(safe-area-inset-bottom,0px));text-shadow:0 3px 0 #5a1030,0 0 18px rgba(0,0,0,.8);pointer-events:none;color:#fff3c4;animation:xo-in .5s ease-out both}.xo-title.big{font-size:clamp(30px,9.4vmin,78px);color:#ffd95a}
.xo-skip{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));min-width:64px;min-height:44px;padding:0 16px;font:600 18px 'Pixelify Sans',var(--display,monospace),monospace;color:#fff;background:rgba(18,9,28,.72);border:2px solid rgba(255,255,255,.55);border-radius:10px;cursor:pointer;touch-action:manipulation}.xo-skip:focus-visible{outline:3px solid #ffd95a;outline-offset:2px}
.xo-place{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));top:calc(10px + env(safe-area-inset-top,0px));max-width:calc(100% - 120px - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px));box-sizing:border-box;min-height:44px;display:flex;align-items:center;padding:6px 14px;background:rgba(18,9,28,.82);border-left:5px solid #52dd72;border-radius:6px;font-weight:600;font-size:clamp(15px,2.3vmin + 6px,22px);line-height:1.2;pointer-events:none;animation:xo-in .35s ease-out both}.xo-place[hidden]{display:none}
.xo-dark{position:absolute;inset:0;background:#07040d;opacity:1;transition:opacity .8s linear;pointer-events:none}
@keyframes xo-in{from{opacity:0;transform:translateY(14px)}}
@media (prefers-reduced-motion:reduce){.xo-title,.xo-place{animation:none}}`;

function play(o) {
  o = o || {}; if (running) running.stop(); const D = document, host = o.host || D.body, box = D.createElement('div'), css = D.createElement('style'), mk = (t, c) => { const e = D.createElement(t); if (c) e.className = c; box.appendChild(e); return e; }, back = D.activeElement;
  let S = null, X = null, ended = false, last = 0, sayT = 0, titT = 0, plT = 0, watch = 0; const me = { stop: () => finish('skipped') }; running = me;
  css.textContent = CSS; D.head.appendChild(css); box.className = 'xo' + (host === D.body ? ' xo-top' : ''); box.style.cssText = 'background:#07040d;inset:0;position:' + (host === D.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'The Last Lap: the opening'); host.appendChild(box);
  const pic = mk('div', 'xo-pic'), say = mk('div', 'xo-say'), title = mk('div', 'xo-title'), place = mk('div', 'xo-place'), dark = mk('div', 'xo-dark'), skip = mk('button', 'xo-skip'); skip.type = 'button'; skip.textContent = 'Skip'; say.setAttribute('aria-live', 'polite'); say.hidden = title.hidden = place.hidden = true; dark.style.zIndex = 1; skip.style.zIndex = 3;
  const ui = {
    say(who, text, secs) { say.textContent = ''; const b = D.createElement('b'); b.textContent = who + ':'; say.append(b, text); say.hidden = false; sayT = S.t + secs; },
    title(t, secs, big) { title.hidden = true; title.className = 'xo-title' + (big ? ' big' : ''); title.textContent = t; void title.offsetWidth; title.hidden = false; titT = S.t + secs; },
    place(t, secs) { place.hidden = true; place.textContent = t; void place.offsetWidth; place.hidden = false; plT = S.t + secs; }, dark(v) { dark.style.opacity = v; }
  };
  const key = (e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish('skipped'); } else if (/^(Enter| |Arrow.*)$/.test(e.key)) { if (e.target !== skip) { e.stopPropagation(); e.preventDefault(); } } }, vis = () => { if (D.hidden) SND.hush1(); last = 0; };
  function finish(how) {
    if (ended) return; ended = true; clearInterval(watch); clearTimeout(slow); window.removeEventListener('keydown', key, true); D.removeEventListener('visibilitychange', vis); try { SND.end(); } catch (e) { /* silent already */ } if (S) S.dead = true; try { if (X) X.end(); } catch (e) { /* the page is going anyway */ } S = null; box.remove(); css.remove(); if (running === me) running = null;
    try { if (back && back.focus && back.isConnected) back.focus({ preventScroll: true }); } catch (e) { /* fine */ } if (o.onDone) o.onDone(how);
  }
  const fail = (e) => { if (window.console && !ended) console.warn('LastLapOpening: ' + (e && e.stack || e)); finish('failed'); }, slow = setTimeout(() => { if (!X) fail('too slow to start'); }, 15000);
  window.addEventListener('keydown', key, true); D.addEventListener('visibilitychange', vis); skip.addEventListener('click', (e) => { e.stopPropagation(); finish('skipped'); });
  for (const n of ['pointerdown', 'pointerup', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) box.addEventListener(n, (e) => { e.stopPropagation(); if ((n === 'touchmove' || n === 'contextmenu') && e.cancelable) e.preventDefault(); }, { passive: false });
  const nap = (ms) => new Promise((r) => setTimeout(r, ms));
  Promise.resolve(o.lap).then(async (lap) => {
    if (ended) return; if (!lap || !lap.kit) { finish('failed'); return; } SND.wake(o.audio, o.sound !== false);
    const clips = Object.keys(LINES).map((k) => SND.load(k, (o.clip && o.clip(LINES[k][0], LINES[k][1])) || 'audio/talk/' + LINES[k][3] + '.mp3').catch(() => { /* this one gets mumbled */ })); await nap(20); if (ended) return;
    const A = { kit: lap.kit, S1: lap.S1, pics: o.pics || lap.pics }; if (o.car) lap.carSet(o.car); S = makeStage(A, ui); theFilm(A, S, () => finish('done')); await nap(0); if (ended) return;
    /* everything is drawn once behind the curtain, so nothing is left to prepare in the middle of the film */
    const hid = []; S.sc.traverse((q) => { if (!q.visible && !q.isLight) { q.visible = true; hid.push(q); } }); let first = 2, ready = false;
    X = lap.kit.P.view(pic, S.st, (d0, clock, w, h) => {
      if (ended || !S) return; try {
        const now = performance.now(), dt = last && ready && !box.__xo.hold ? Math.min(0.4, (now - last) / 1000) : 0; last = now;
        if (first > 0) { S.look(w, h); if (--first === 0) hid.forEach((q) => { q.visible = false; }); return; }
        if (!ready) { S.look(w, h); return; } for (let left = dt; left > 0.0005; left -= 0.05) { S.step(Math.min(left, 0.05)); if (ended || !S) return; }   /* a slow phone keeps up with the voices */
        if (!say.hidden && S.t > sayT) say.hidden = true; if (!title.hidden && S.t > titT) title.hidden = true; if (!place.hidden && S.t > plT) place.hidden = true; S.look(w, h);
      } catch (e) { fail(e); }
    }, S.view); if (!X) { fail('no picture'); return; }
    watch = setInterval(() => { if (!pic.querySelector('canvas')) fail('the picture is gone'); }, 700);
    await Promise.race([Promise.all(clips), nap(3500)]); while (!ended && first > 0) await nap(40); if (ended) return; clearTimeout(slow); last = 0; ready = true; dark.style.opacity = 0; if (o.onStart) o.onStart();
  }).catch(fail);
  box.__xo = { get S() { return S; }, to(t) { while (S && S.t < t) S.step(1 / 30); } }; return me;
}
window.LastLapOpening = { play, prepare: () => Promise.resolve(true), LINES, get playing() { return !!running; } };

})();
