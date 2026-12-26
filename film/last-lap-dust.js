/* ============================================================================
   THE LAST LAP, chapter 2: "The Dust Devil", about 45 seconds on the road home from the badlands, after race 6. Made like the opening
   (film/last-lap-opening.js: the same stage, people and curtain) out of the kit of the races, so his car is the car as he has built it.

     LastLapDust.play({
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
  u1: ['KINAN', "Dad? There are lights behind us.", 3.05, '2abc7b65'],
  u2: ['DAD', "That's just the wind, bud.", 1.78, '48911a83'],
  devil: ['DAD', "What... was... THAT?", 2.83, '111cfa8d'],
  u3: ['GRANDPA', "That's no wind. That's the Dust Devil. Forty rallies. Never beaten. And nobody has ever seen who is under that helmet.", 12.17, '4045c984'],
  u4: ['KINAN', "Somebody dropped a sandwich.", 2.02, '7c96a5e2'],
  u5: ['DAD', "...It's still warm.", 1.22, '775afc54']
};
const WORDS = { place: 'The badlands, on the way home', first: 'The Dust Devil', last: 'WHO WAS THAT?' };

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
   THE ROAD HOME: the cars stand still and the country goes past, so the camera can stay with them
   ============================================================ */
function road(A, S) {
  const { K, W } = A.kit, S1 = A.S1, S2 = A.S2, { T, seed } = K, G = S.sc, r = seed(12), R = { off: 0, v: 0, L: [] };
  const sand = K.canvas(512, 512, (c) => { c.fillStyle = '#c9683a'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 4200; i++) { c.fillStyle = ['#d37a48', '#bd5d32', '#dc8a58', '#b1562e'][r() * 4 | 0]; c.fillRect((r() * 256 | 0) * 2, (r() * 256 | 0) * 2, 2 + (r() * 3 | 0) * 2, 2); } }), tar = K.canvas(256, 128, (c) => { c.fillStyle = '#8b6f5e'; c.fillRect(0, 0, 256, 128); for (let i = 0; i < 1500; i++) { c.fillStyle = r() < 0.5 ? 'rgba(255,230,200,.08)' : 'rgba(40,20,20,.1)'; c.fillRect((r() * 128 | 0) * 2, (r() * 64 | 0) * 2, 4, 2); } c.fillStyle = '#c98a5e'; c.fillRect(0, 0, 256, 7); c.fillRect(0, 121, 256, 7); c.fillStyle = '#f4e2b8'; c.fillRect(20, 60, 120, 8); c.fillStyle = 'rgba(70,45,40,.25)'; c.fillRect(0, 26, 256, 9); c.fillRect(0, 92, 256, 9); });
  const lay = (cv, w, d, tw, td, y) => { const t = K.texOf(cv); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w / tw, d / td); const m = new T.Mesh(new T.PlaneGeometry(w, d), K.paper({ map: t, grain: 0.25 })); m.rotation.x = -PI / 2; m.position.y = y; m.receiveShadow = true; G.add(m); R.L.push([t, tw]); return m; }; lay(sand, 9000, 9000, 420, 420, 0); lay(tar, 9000, 132, 250, 132, 0.6);
  const put = (n, span, z, f, s0 = 1, s1 = 1, cast = true) => { for (let k = 0; k < n; k++) { const m = W.single((b) => { b.at(0, 0, 0, r() * 6, s0 + r() * (s1 - s0)); f(b, r, k); b.up(); }, { cast }), q = { m, x: span * (k + r() * 0.6) / n, z: typeof z === 'function' ? z(k) : z, span }; m.position.set(0, 0, q.z); m.frustumCulled = false; G.add(m); (R.things = R.things || []).push(q); } };
  put(13, 7600, (k) => -900 - (k % 3) * 520 - r() * 160, (b) => S2.butte(b, r, 330 + r() * 150, 200 + r() * 190), 1, 1.25, false); put(9, 7000, () => 1500 + r() * 700, (b) => S2.butte(b, r, 330, 220), 1, 1.2, false); put(10, 3800, () => -260 - r() * 240, S2.hoodoos, 1.3, 2.1); put(12, 3000, () => -130 - r() * 70, S2.sage, 1.3, 2.4); put(9, 3000, () => 104 + r() * 60, S2.sage, 1, 1.7); put(6, 3200, () => 380 + r() * 200, S2.hoodoos, 1.4, 2);
  for (let k = 0; k < 9; k++) { const m = W.single((b) => { b.at(0, 0, 0, 0, 1.5); S1.pole(b); b.up(); }); m.position.z = -104; m.frustumCulled = false; G.add(m); R.things.push({ m, x: k * 330, z: -104, span: 2970 }); }
  const sun = new T.Mesh(new T.CircleGeometry(300, 40), K.lit('#ffe9a8', { p: 1.5, fog: false })); sun.position.set(900, 250, -4600); G.add(sun); for (const [q, a] of [[2000, 0.5], [4600, 0.3]]) { const h = K.glow('#ff9a50', q, a); h.material.fog = false; h.position.set(900, 250, -4580); G.add(h); } W.clouds(G, S.st, 2600, 13, '#ffd6bc', 560, '#e08a78');
  S.tick((dt) => { R.off += R.v * dt; for (const [t, w] of R.L) t.offset.x = R.off / w % 1; for (const q of R.things) { let x = (q.x - R.off) % q.span; if (x < -q.span / 2) x += q.span; if (x > q.span / 2) x -= q.span; q.m.position.x = x; } }); return R;
}
const EVE = { sky: ['#3f3a9a', '#ff8f70', '#ffd08a'], fog: ['#f2a37c', 1700, 6400], hemi: ['#ffdcc8', '#9a5638', 1.15], sun: ['#ffa45c', 3.7], from: [0.5, 0.3, -0.55], reach: 420, eye: 1.1, fill: 0.85 };
const DUSTY = { sky: ['#8a6a48', '#c9975a', '#d9ac6a'], fog: ['#c9975a', 260, 1300], hemi: ['#ffe2b0', '#8a5a34', 1.2], sun: ['#ffc880', 1.5], from: [0.5, 0.4, -0.5], reach: 420, eye: 1.0, fill: 0.7 };
const AFTER = { sky: ['#4a3f92', '#f2a070', '#ffd9a0'], fog: ['#e8b080', 700, 4200], hemi: ['#ffe2c8', '#a0603c', 1.25], sun: ['#ffb870', 3.2], from: [0.45, 0.34, 0.5], reach: 420, eye: 1.05, fill: 0.85 };

/* ============================================================
   THE FILM, second by second
   ============================================================ */
function theFilm(A, S, over) {
  const { K, W, P } = A.kit, { T } = K, G = S.sc, R = road(A, S), Q = (s, f) => S.after(t0 + s, f), pics = A.pics || {}; let t0 = 0; S.light(EVE);
  /* his car, Dad's pickup with Grandpa on his lawn chair in the back, and the one nobody knows */
  const mkRide = (who, k) => { const o = P.ride(who, who === 'lapcar'), g = new T.Group(); g.add(o.g); g.scale.setScalar(k / o.g.scale.x); G.add(g); return { o, g, x: 0, z: 0, k, yaw: 0, wob: 0 }; }, car = mkRide('lapcar', 2.15), dev = mkRide('lapdust', 2.3); dev.x = -5200; dev.z = -34; car.z = 30;
  const tr = { g: new T.Group(), x: 236, z: 30, yaw: 0, wob: 0 }; { const m = W.single((b) => S1T(b)); tr.m = m; tr.g.add(m); tr.g.scale.setScalar(1.75); G.add(tr.g); } function S1T(b) { A.S1.pickup(b); }
  const gp = new T.Group(); if (pics.grandpa) { const m = K.cut('film2gpa', pics.grandpa, {}); m.scale.setScalar(1.18); gp.add(m); gp.userData.m = m; } gp.position.set(-20, 23, 0); tr.g.add(gp); S.folk.GRANDPA = { talk: 0 }; const gpS = { spin: 0, lift: 0 };
  const dad = puppet(A, S, 'robin', 0, 0, 2.45), kin = puppet(A, S, 'kinan', 0, 0, 2.1); dad.g.visible = false; car.o.man.visible = dev.o.man.visible = false;
  /* Kinan sits in it, all round; so does whoever that is: a helmet, a dark visor, a long red scarf */
  let ridesOn = true; const seat = car.o.man.position; kin.g.scale.setScalar(1.95); S.tick(() => { if (!ridesOn) return; const a = car.g.rotation.y, d = -5 * car.k; kin.g.position.set(car.g.position.x + Math.cos(a) * d, car.g.position.y + (seat.y || 8) * car.k - 12, car.g.position.z - Math.sin(a) * d); kin.g.rotation.y = a + PI / 2 + look.k; }); const look = { k: 0, d: 0, nod: 0 };
  const who = new T.Group(), head = new T.Group(); who.add(W.single((b) => { b.grain(1, 0.06).box(0, 0, 0, 9, 10, 12, '#7a4a34').box(4.6, 1, 0, 0.6, 8, 2, '#d9b36a').box(5, 4, 6, 9, 3, 3, '#7a4a34').box(5, 4, -6, 9, 3, 3, '#7a4a34').box(0.4, 9.4, 0, 8, 2.6, 9, '#d8283c'); }, { rim: 1 })); head.add(W.single((b) => { b.grain(1.4, 0.06).ball(0, 7, 0, 7.6, ['#d8b27a', '#c9a066', '#e2c08c'], 14, 1).box(5.4, 5, 0, 4.4, 5.6, 11.4, '#17141d').box(7.7, 8, 2.4, 0.4, 1.6, 4, '#9fd8ff').box(-1, 14, 0, 9, 1.2, 2.6, '#c2414f'); }, { rim: 1 })); head.position.y = 11; who.add(head); who.position.set(-3, 9.4, 0); who.scale.setScalar(0.82); dev.g.add(who); const scarf = [0, 1, 2, 3, 4].map((k) => { const m = W.single((b) => { b.thin = 1; b.grain(0, 0).box(-3, 0, 0, 6.6, 0.9, 5 - k * 0.5, k % 2 ? '#d8283c' : '#ef4358'); }, { rim: 0 }); who.add(m); return m; });
  S.tick((dt, t) => { let x = -4, y = 11; scarf.forEach((m, k) => { const a = Math.sin(t * 15 - k * 1.1) * 0.5; m.position.set(x, y, 2); m.rotation.z = a; x -= Math.cos(a) * 6; y -= Math.sin(a) * 6; }); head.rotation.y = look.d; head.rotation.z = look.nod; });
  S.tick((dt, t) => { const v = R.v / 420; for (const q of [car, dev]) { q.g.position.set(q.x, Math.abs(Math.sin(t * 17 + q.k)) * 0.9 * v, q.z); q.g.rotation.set(0, q.yaw + Math.sin(t * 1.3 + q.k) * 0.015 * v, 0); q.wob *= Math.exp(-1.6 * dt); q.g.rotation.x = Math.sin(t * 19) * 0.09 * q.wob; for (const w of q.o.wheels) w.k.rotation.z -= dt * (q === dev ? 34 : R.v / 9); }
    tr.wob *= Math.exp(-1.3 * dt); tr.g.position.set(tr.x, Math.abs(Math.sin(t * 13)) * 1.3 * v, tr.z); tr.g.rotation.set(Math.sin(t * 15) * 0.1 * tr.wob, tr.yaw + Math.sin(t * 1.1) * 0.02 * v, 0); const c = S.cam.position, wp = Math.atan2(c.x - tr.x, c.z - tr.z); gp.rotation.y = wp * 0.75 + gpS.spin; gp.rotation.z = Math.sin(t * (S.folk.GRANDPA.talk > t ? 9 : 1.6)) * 0.05; gp.position.y = 23 + gpS.lift; });
  /* THE DUST: a wall of folded card that boils along behind him */
  const N = 420, puff = K.flock(G, N, new T.IcosahedronGeometry(1, 2), K.paper({ grain: 0.12, emissive: '#a87c48' })), cols = ['#b08850', '#a98048', '#b99258', '#a07842', '#c09a62'], pf = Array.from({ length: N }, (q, k) => ({ u: (k * 0.618) % 1, s: k % 2 ? 1 : -1, w: rnd(), h: Math.pow(rnd(), 0.8), a: rnd(6), c: cols[k % 5], z: rnd(0.6, 1.25) })), wall = { on: 1, k: 1 };
  S.tick((dt, t) => { puff.begin(); if (dev.x > -4000 && dev.x < 3400 && wall.on) for (const p of pf) { const u = (p.u + t * 0.16) % 1, back = 30 + u * 640, open = Math.min(1, u * 3.2), hgt = (14 + 235 * open) * p.h * (0.85 + 0.15 * Math.sin(t * 3 + p.a)), wide = 26 + 40 * open + p.w * (60 + 260 * open), s = p.z * (7 + 34 * open) * (1 - Math.pow(u, 6)) * wall.k; const px = dev.x - back + Math.sin(t * 4 + p.a) * 10, pz = dev.z + p.s * (u > 0.4 ? wide * (p.w + 0.05) : wide), cm = S.cam.position; if (Math.hypot(px - cm.x, hgt - cm.y, pz - cm.z) < 190 + s) continue; puff.put(px, hgt, pz, s, p.a + t * 1.5, p.a * 2 + t, 0, p.c); } puff.end(); });
  const glows = (cars, y, z, c, s) => [-1, 1].map((q) => { const m = K.glow(c, s, 0); m.position.set(cars, y, q * z); m.material.depthTest = false; m.renderOrder = 9; dev.g.add(m); const k = new T.Mesh(new T.CircleGeometry(1.9, 14), K.lit(c, { p: 1.6, fog: false, m: { depthTest: false, transparent: true, side: T.DoubleSide } })); k.position.copy(m.position); k.rotation.y = cars > 0 ? PI / 2 : -PI / 2; k.renderOrder = 10; dev.g.add(k); S.tick(() => { k.visible = m.material.opacity > 0.6; }); return m; }), eyes = glows(27, 7, 6.4, '#fff0b0', 20), tails = glows(-28.6, 9, 7, '#ff2438', 20);
  /* things that would also rather be somewhere else */
  const fly = (f, z, y, s) => { const m = W.single(f, { rim: 1 }); m.scale.setScalar(s); m.visible = false; G.add(m); return { m, z, y }; }, r0 = K.seed(4), weed = [0, 1, 2].map((k) => fly((b) => { b.grain(1, 0.1); for (let j = 0; j < 10; j++) { b.at(0, 0, 0, r0() * 6, 1, r0() * 6, r0() * 6); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; b.at(Math.cos(a) * 9, Math.sin(a) * 9, 0, 0, 1, 0, a + PI / 2).box(0, 0, 0, 7, 0.8, 0.8, ['#a8823f', '#c9a35a', '#8a6a34'][j % 3]).up(); } b.up(); } }, [96, 74, -20][k], 16, 1.8)), goat = fly((b) => { b.grain(1, 0.05).ball(0, 9, 0, 7, ['#f4f1e8', '#e6e0d0'], 9, 0.9).ball(8, 16, 0, 4.4, '#f4f1e8', 8).box(12, 14, 0, 4, 3.4, 4, '#e0d6c0'); for (const s of [-1, 1]) { b.box(7, 19.6, s * 2, 1.4, 4, 1.4, '#8a7a5a').ball(11, 17, s * 3, 1.2, '#1b1220', 6); for (const x of [-4, 4]) b.box(x, 0, s * 3.4, 2, 5, 2, '#e0d6c0'); } }, 108, 0, 1.9);
  const pass = (q, d, roll, hopy = 10) => { q.m.visible = true; const y0 = q.y; S.anim(d, (k) => { q.m.position.set(lerp(-420, 620, k), y0 + Math.abs(Math.sin(k * 17)) * hopy, q.z); if (roll) q.m.rotation.z = -k * 40; }, () => { q.m.visible = false; }); };
  const meep = (v = 1) => { for (const [at, l, f] of [[0, 0.13, 392], [0.2, 0.13, 392], [0.42, 0.6, 523]]) for (const m of [1, 1.26, 1.5]) SND.tone(f * m, l, 0.15 * v, 'square', at, f * m * 0.98); };

  /* 1: sundown. Two small cars on a long road */
  R.v = 330; SND.mv = 0.46; SND.lv = 1; SND.music('valley', 100);
  S.shot({ x: 190, y: 130, z: -120, w: 1050, h: 460, pw: 520, yaw: 0.22, pyaw: 0.3, pitch: 0.07, sub: 0.03, lx: 100, lz: 0 }); Q(0.05, () => S.shot({ x: 140, y: 62, z: 0, w: 560, h: 260, pw: 400, yaw: 0.1, pyaw: 0.5, pitch: 0.08, sub: 0.03, lx: 100, lz: 0 }, 4.6)); Q(0.4, () => S.ui.place(WORDS.place, 3.2)); Q(0.9, () => S.ui.title(WORDS.first, 2.8));
  Q(3.1, () => { S.anim(2.6, (k) => { SND.mv = lerp(0.46, 0.2, k); }); });
  /* 2: what is in the mirror */
  t0 = 4.8; Q(0, () => { dev.x = -2600; tr.g.visible = S.w >= S.h; S.light(Object.assign({}, EVE, { fog: ['#f2a37c', 1500, 9000] })); eyes.forEach((q) => { q.material.opacity = 0.95; }); S.anim(3.4, (k) => { eyes.forEach((q) => q.scale.setScalar(lerp(110, 34, k))); }); S.shot({ x: 6, y: 40, z: 26, w: 190, h: 100, pw: 120, yaw: 1.3, pyaw: 1.36, pitch: 0.07, sub: -0.02, lx: 0, lz: 0 }); S.shot({ x: 0, y: 44, z: 20, w: 160, h: 88, pw: 104, yaw: 1.36, pyaw: 1.4, pitch: 0.07, sub: -0.02, lx: 0, lz: 0 }, 2.8); });
  S.anims.push({ t: -4.8, d: 6.4, f: (k) => { if (k > 0) dev.x = lerp(-2600, -900, k); } }); Q(0.35, () => S.say('u1')); Q(0.2, () => { SND.burst(6, 180, 0.5, 'lowpass'); SND.tone(46, 6, 0.3, 'sawtooth', 0, 74); });
  t0 = 7.7; Q(0, () => { tr.g.visible = true; S.shot({ x: 226, y: 52, z: 30, w: 190, h: 104, pw: 128, yaw: 0.34, pyaw: 0.3, pitch: 0.07, sub: 0.04, lx: 200, lz: 0 }); }); Q(0.55, () => S.say('u2')); Q(0.9, () => { pass(weed[0], 1.5, 1); SND.pluck(2); }); Q(1.5, () => { pass(weed[1], 1.2, 1, 22); SND.pluck(4); }); Q(2.0, () => { pass(goat, 1.5, 0, 16); SND.pluck(9); });
  Q(2.6, () => { S.anim(0.5, (k) => { gpS.lift = Math.sin(k * PI) * 6 + 3 * k; }); SND.hush(true); SND.gasp(); S.shot({ x: 200, y: 66, z: 30, w: 92, h: 54, pw: 66, yaw: 0.12, pitch: 0.03, sub: 0.02, lx: 200, lz: 0 }, 0.7); });
  /* 3: the wall */
  t0 = 11.4; Q(0, () => { dev.x = -1000; S.light(DUSTY); eyes.forEach((q) => { q.material.opacity = 1; q.scale.setScalar(26); }); S.shot({ x: -30, y: 84, z: 10, w: 330, h: 190, pw: 200, yaw: 1.18, pyaw: 1.24, pitch: 0.02, sub: 0.0, lx: -60, lz: 0 }); SND.boom(0.9); SND.burst(3.6, 320, 0.8, 'lowpass'); S.anim(2.2, (k) => { dev.x = lerp(-1000, -190, k * k * 0.5 + k * 0.5); S.shake = 0.25 + k * 0.5; }); }); Q(0.7, () => { car.wob = 1; });
  Q(2.2, () => {   /* side by side, for as long as it takes to look at each other */
    R.v = 520; eyes.forEach((q) => { q.material.opacity = 0.5; q.scale.setScalar(18); }); S.shot({ x: 6, y: 36, z: 0, w: 215, h: 116, pw: 176, yaw: -0.1, pyaw: -0.42, pitch: 0.24, sub: 0.02, lx: 0, lz: 0 }); S.shake = 0.6; car.z = -36; car.x = 26; dev.z = 32; S.anim(0.5, (k) => { look.k = -0.75 * k; }); S.after(0.9, () => { S.anim(0.4, (k) => { look.d = 0.9 * smooth(k); }, () => { S.after(0.7, () => S.anim(0.2, (k) => { look.d = 0.9 * (1 - k); })); }); }); SND.burst(2.6, 900, 0.5); S.anim(2.4, (k) => { dev.x = k < 0.32 ? lerp(-190, -26, smooth(k / 0.32)) : k < 0.8 ? -26 + Math.sin((k - 0.32) * 9) * 5 : lerp(-26, 150, Math.pow((k - 0.8) / 0.2, 2)); }); }); Q(3.35, () => { meep(); dev.wob = 0.5; S.anim(0.5, (k) => { look.nod = -Math.sin(k * PI) * 0.3; }); });
  Q(4.6, () => { car.wob = 1.6; look.k = 0; eyes.forEach((q) => { q.material.opacity = 0; }); SND.whoosh(); S.shake = 1; S.anim(1.3, (k) => { dev.x = lerp(150, 700, k); }); S.shot({ x: 120, y: 60, z: 0, w: 330, h: 180, pw: 210, yaw: -1.12, pyaw: -1.18, pitch: 0.1, sub: 0, lx: 80, lz: 0 }, 0.35); tails.forEach((q) => { q.material.opacity = 1; q.scale.setScalar(17); }); });
  Q(5.3, () => { tr.wob = 2; S.anim(1.6, (k) => { gpS.spin = smooth(k) * TAU * 3; gpS.lift = 3 + Math.sin(k * PI) * 16; }); SND.whistle(true); });
  /* 4: gone. Only the tail lights */
  t0 = 17.3; Q(0, () => { SND.boom(0.5); R.v = 60; car.z = 30; car.x = 0; S.shot({ x: 700, y: 78, z: 0, w: 420, h: 220, pw: 260, yaw: -1.42, pyaw: -1.45, pitch: 0.05, sub: 0.03, lx: 200, lz: 0 }); S.light(Object.assign({}, DUSTY, { fog: ['#d9a868', 500, 3600] })); dev.z = 0; tails.forEach((q) => { q.scale.setScalar(21); }); S.anim(2.3, (k) => { dev.x = lerp(560, 3300, k * k); }); S.anim(2.2, (k) => { R.v = lerp(60, 0, k); }); S.shake = 0.3; });
  Q(1.5, () => meep(0.35));
  t0 = 19.8; Q(0, () => {   /* everything is brown now, and very quiet */
    R.v = 0; wall.on = 0; for (const q of R.things) if (q.z > 300 && q.z < 900) q.m.visible = false; dev.g.visible = false; S.light(AFTER); tr.yaw = 0.5; tr.x = 190; tr.z = 6; car.yaw = -0.3; car.x = -16; car.z = 26; gpS.spin = 0; gpS.lift = 0; dad.g.position.set(112, 0, 66); dad.g.visible = true; dad.turn(-0.3, 0.01); ridesOn = false; kin.g.scale.setScalar(2.1); kin.g.position.set(48, 0, 70); kin.turn(0.7, 0.01); S.shot({ x: 92, y: 48, z: 30, w: 330, h: 170, pw: 250, yaw: 0.06, pyaw: 0.1, pitch: 0.09, sub: 0.03, lx: 80, lz: 0 }); S.shot({ x: 104, y: 42, z: 40, w: 240, h: 126, pw: 220, yaw: 0.04, pyaw: 0.08, pitch: 0.07, sub: 0.04, lx: 80, lz: 0 }, 2.6); for (let k = 0; k < 5; k++) S.after(k * 0.5, () => S.bits(rnd(-60, 240), 130, rnd(-30, 70), 22, cols, { v: 40, up: 6, g: 34, life: 3.6, r: 120, s: 3 })); SND.chirp(); });
  Q(0.7, () => { kin.hop(4); S.bits(48, 40, 74, 12, cols, { v: 40, up: 40, s: 2.4 }); SND.poof(); }); Q(1.0, () => S.say('devil')); Q(3.0, () => SND.chirp());
  Q(3.9, () => { SND.hush(false); SND.mv = 0.26; SND.lv = 0; SND.music('sneak', 92); S.shot({ x: 160, y: 58, z: 20, w: 124, h: 70, pw: 84, yaw: 0.1, pitch: 0.04, sub: 0.04, lx: 140, lz: 0 }); S.shot({ x: 158, y: 60, z: 20, w: 92, h: 52, pw: 66, yaw: 0.06, pitch: 0.03, sub: 0.04, lx: 140, lz: 0 }, 6.4); S.say('u3'); dad.at(180, 10, 0.4); });
  Q(8.6, () => {   /* far down the road, two red lights that do not hurry */
    dev.g.visible = true; dev.x = 1300; dev.z = 0; dev.yaw = 0; wall.on = 1; wall.k = 0.8; tails.forEach((q) => { q.scale.setScalar(40); }); S.anim(5, (k) => { dev.x = 1300 + k * 1500; }); dad.g.position.set(150, 0, 30); kin.g.position.set(150, 0, -26); dad.turn(PI / 2, 0.01); kin.turn(PI / 2, 0.01); tr.g.visible = false; S.shot({ x: 170, y: 44, z: 0, w: 210, h: 112, pw: 120, yaw: -1.5, pyaw: -1.5, pitch: 0.06, sub: -0.06, lx: 160, lz: 0 }); });
  Q(12.0, () => { wall.on = 0; dev.g.visible = false; tr.g.visible = true; dad.g.position.set(150, 0, 96); S.shot({ x: 158, y: 60, z: 20, w: 84, h: 48, pw: 62, yaw: 0.04, pitch: 0.03, sub: 0.04, lx: 140, lz: 0 }); S.shot({ x: 157, y: 61, z: 20, w: 70, h: 40, pw: 54, yaw: 0.04, pitch: 0.03, sub: 0.04, lx: 140, lz: 0 }, 3.6); });
  /* 5: a clue, and nobody notices that it is one */
  t0 = 36.3; const sw = W.single((b) => { b.thin = 1; b.grain(1.2, 0.05).box(0, 0, 0, 22, 1, 15, '#f4f1e8').box(0, 1, 0, 14, 2.4, 9, '#e2b06a').box(0, 3.4, 0, 14.6, 1, 9.6, '#5bb04a').box(0, 4.4, 0, 14.2, 1.4, 9.2, '#e8545a').box(0, 5.8, 0, 14.6, 0.9, 9.6, '#ffd95a').box(0, 6.7, 0, 14, 2.8, 9, '#e2b06a'); for (let i = 0; i < 4; i++) b.box(-9 + i * 6, 0.4, 7.7, 3, 1, 0.4, '#e8364b'); b.at(9.4, 0.8, 0, 0, 1, 0, 0.7).box(0, 0, 0, 6, 0.8, 15, '#ffffff').up(); }, { rim: 1 }); sw.visible = false; G.add(sw);
  Q(0, () => { sw.visible = true; sw.scale.setScalar(1.5); sw.position.set(70, 0.6, 92); sw.rotation.y = -0.3; kin.g.position.set(38, 0, 74); kin.turn(0.5, 0.01); dad.g.position.set(112, 0, 70); dad.turn(-0.5, 0.01); S.shot({ x: 74, y: 24, z: 82, w: 132, h: 70, pw: 134, yaw: 0, pitch: 0.12, sub: 0.05, lx: 70, lz: 40 }); SND.music(null); SND.hush(true); }); for (let k = 0; k < 14; k++) Q(0.2 + k * 0.42, () => S.bits(70, 18, 92, 1, ['#ffffff', '#fff0dc'], { v: 5, up: 26, g: -16, life: 1.5, s: 2 }));
  Q(0.4, () => S.say('u4')); Q(2.4, () => { dad.at(70, 100, 0.3); S.shot({ x: 76, y: 25, z: 82, w: 118, h: 62, pw: 122, yaw: -0.04, pitch: 0.1, sub: 0.05, lx: 70, lz: 40 }, 0.7); }); Q(3.0, () => S.say('u5')); Q(4.6, () => { dad.turn(0); kin.turn(0); dad.hop(3); }); Q(4.9, () => { meep(0.22); });
  Q(5.5, () => { for (const u of [kin, dad]) u.at(400, 40, 0.3); S.shot({ x: 86, y: 70, z: 20, w: 340, h: 176, pw: 250, yaw: 0.02, pitch: 0.05, sub: -0.02, lx: 80, lz: 0 }, 1.5); }); Q(6.2, () => { S.ui.title(WORDS.last, 9, true); SND.hush(false); SND.lv = 3; SND.mv = 0.6; SND.fanfare(); }); Q(9.0, () => S.ui.dark(1)); Q(9.9, over); S.length = t0 + 9.9;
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
  css.textContent = CSS; D.head.appendChild(css); box.className = 'xo' + (host === D.body ? ' xo-top' : ''); box.style.cssText = 'background:#07040d;inset:0;position:' + (host === D.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'The Last Lap: the Dust Devil'); host.appendChild(box);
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
  const fail = (e) => { if (window.console && !ended) console.warn('LastLapDust: ' + (e && e.stack || e)); finish('failed'); }, slow = setTimeout(() => { if (!X) fail('too slow to start'); }, 15000);
  window.addEventListener('keydown', key, true); D.addEventListener('visibilitychange', vis); skip.addEventListener('click', (e) => { e.stopPropagation(); finish('skipped'); });
  for (const n of ['pointerdown', 'pointerup', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) box.addEventListener(n, (e) => { e.stopPropagation(); if ((n === 'touchmove' || n === 'contextmenu') && e.cancelable) e.preventDefault(); }, { passive: false });
  const nap = (ms) => new Promise((r) => setTimeout(r, ms));
  Promise.resolve(o.lap).then(async (lap) => {
    if (ended) return; if (!lap || !lap.kit) { finish('failed'); return; } SND.wake(o.audio, o.sound !== false);
    const clips = Object.keys(LINES).map((k) => SND.load(k, (o.clip && o.clip(LINES[k][0], LINES[k][1])) || 'audio/talk/' + LINES[k][3] + '.mp3').catch(() => { /* this one gets mumbled */ })); await nap(20); if (ended) return;
    const A = { kit: lap.kit, S1: lap.S1, S2: lap.S2, pics: o.pics || lap.pics }; if (o.car) lap.carSet(o.car); S = makeStage(A, ui); theFilm(A, S, () => finish('done')); await nap(0); if (ended) return;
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
window.LastLapDust = { play, prepare: () => Promise.resolve(true), LINES, get playing() { return !!running; } };

})();
