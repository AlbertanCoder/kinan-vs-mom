/* ============================================================================
   THE LAST LAP, chapter 4: "Home", a good minute in the yard and in the barn, after the last race. The car runs, a page comes off a list,
   and one friend is late. Made like the opening (film/last-lap-opening.js: the same yard, people and curtain).

     LastLapHome.play({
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
  y1: ['MOM', "Eleven out of ten.", 1.42, '62dda2d1'],
  y2: ['KINAN', "Grandma. YOU'RE the Dust Devil?", 2.76, '9ca67cb9'],
  y3: ['GRANDMA', "Somebody had to keep the road open, dear. For when you had time.", 5.42, 'e9c430e7'],
  y4: ['DAD', "I always said I'd fix it when I have time.", 2.57, '3b8e5093'],
  y5: ['DAD', "Turns out I had time. I just needed help.", 3.29, 'c56cdb4a'],
  y6: ['KINAN', "Again?", 0.72, '741ccc5b'],
  y7: ['EVERYONE', "AGAIN!", 0.72, '63f1b1e3'],
  y8: ['LAGGY', "I'm here! I'm here to push! ...Where is everybody?", 3.48, '9e4aec8f']
};
const WORDS = { place: 'Home, the same evening', first: 'It Runs', last: 'THE LAST LAP' };

/* the family, pixel for pixel as in the other films */
const PAL = { g: '#4a4f57', w: '#f4f1e8', h: '#4a2c1a', s: '#d9a27a', k: '#1b1220', r: '#c2414f', c: '#ece4d2', m: '#7d1f33', y: '#f6c445', j: '#3f63a8', H: '#2b2126', t: '#b88a3e', d: '#3b2618', p: '#9b2d6b', J: '#2b2f45', b: '#2a5bd7', o: '#ff8a3d', R: '#e8364b', P: '#f39ac0', u: '#7a3f26', E: '#44c55a', G: '#2f6b3a', T: '#c4ad84', V: '#8a8a98', q: '#6b6f7a', Q: '#c9c9cf', F: '#4f7a5a', a: '#9a9aa6', A: '#5e5e6a', n: '#a8692e', L: '#6b3f18', W: '#f0e2c8', Y: '#f3e6a6', S: '#c98d63', l: '#c6f03a', v: '#5b46a8', K: '#b97f57', x: '#43328a', X: '#7a5847', z: '#1f2236', f: '#ecbd98', e: '#2f9a95', i: '#b49ad8' };
const LEG = (c) => ['....jjj..jjj....', '....jjj..jjj....', '...kkkk..kkkk...'].map((r) => r.replace(/j/g, c));
const SPR = {
  kinan: { rows: ['....kkkkkkkk....', '...khhhhhhhhk...', '..khhsssssshhk..', '..khsddssddshk..', '.kSssskssksssSk.', '.kSssssssssssSk.', '.hksssussusssk..', '.dhksssuusssk...', '.hkrrrrrrrrrrk..', 'dkrrrrryyrrrrrk.', 'hkrrrrrwwrrrrrk.', 'Rsrrrrrwwrrrrrsk', 'ksrrrrmmmrrrrrsk', '..kjjjjjjjjjjk..', '..kjjjj..jjjjk..', '....jjj..jjj....', '...JRJJ..JJRJ...', '...wwww..wwww...'] },
  mom: { rows: ['......kkkk......', '.....kHHHHk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '..kHSkSSSSkSHk..', '..kHSSSSSSSSHk..', '..kHSSmwwmSSHk..', '...kHSSSSSSHk...', '..kvvSSSSSSvvk..', '.kvvvvwSSwvvvvk.', '.kvvvvvwwvvvvvk.', 'kSvvvvvvvvvvvvSk', 'kSvvvvvvvvvvvvSk', '..kJJJJJJJJJJk..', '..kJJJ....JJJk..'].concat(LEG('J')) },
  robin: { rows: ['....kkkkkkk.....', '...kqqqqqqqk....', '..kqqqqqqqqqk...', '..kAAAAAAAAAAAk.', '..kaffffffffak..', '..kafkffffkfak..', '..kffffffffffk..', '..kffddddddffk..', '...kffmmmmffk...', '.kJJJJJJJJJJJJk.', 'kJJQJJJJJJJJQJJk', 'kJJQJJJJJJJJQJJk', 'kfQQQQQQQQQQQQfk', 'kfJJJJJJJJJJJJfk', '..kJJJJ..JJJJk..'].concat(LEG('J')) },
  grandpa: { rows: ['....y.y.y.y.....', '....yyyyyyyy....', '...kffffffffk...', '..kwffffffffwk..', '..kwkkkfkkkfwk..', '..kfkwkfkwkffk..', '..kffffffffffk..', '..kfwwwwwwwwfk..', '...kfffddfffk...', '..knnRRRRRRnnk..', '.knnnRwRRwRnnnk.', '.knnnRRRRRRnnnk.', 'kfnnnRRRRRRnnnfk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..'].concat(LEG('q')) },
  grandma: { rows: ['...kwkwkwkwk....', '..kwwwwwwwwwwk..', '.kwwwwwwwwwwwwk.', '.kwwffffffffwwk.', '.kwykyffykyfwwk.', '..kwffffffffwk..', '..kwffPmmPffwk..', '...kwffffffwk...', '..kiiiiLLiiiik..', '.kiiiiLiiLiiiik.', '.kiiikAAkAAkiiik', 'kfiiikAAkAAkiifk', 'kfiiiiiiiiiiiifk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..'].concat(LEG('q')) }
};
const BACK = {
  kinan: { 2: '..khhhhhhhhhhk..', 3: '..khhhdhhdhhhk..', 4: '.kSshhhhhhhhsSk.', 5: '.kSshhdhhdhhsSk.', 6: '.hkhhhhhhhhhhk..', 7: '.dhksshhhhssk...', 9: 'dkrrrrrrrrrrrrk.', 10: 'hkrrrrrrrrrrrrk.', 11: 'Rsrrrrrrrrrrrrsk', 12: 'ksrrrrrrrrrrrrsk' },
  mom: { 2: '...kkHkkkkHkk...', 4: '..kHHHHXHHHHHk..', 5: '..kHHHHHXHHHHk..', 6: '..kHHHHXHHHHHk..', 7: '...kHHHHXHHHk...', 8: '..kvvkHXHHkvvk..', 9: '.kvvvvkHHkvvvvk.', 10: '.kvvvvvvvvvvvvk.', 11: 'kSvvvvvxxvvvvvSk', 12: 'kSvvvvvxxvvvvvSk', 14: '..kJzz....zzJk..' },
  robin: { 3: '..kqqqAAAAqqqkk.', 4: '..kaaakkkkaaak..', 5: '..kaaaaaaaaaak..', 6: '..kfaaaaaaaafk..', 7: '..kffaaaaaaffk..', 8: '...kffffffffk...', 10: 'kJJQQJJJJJJQQJJk', 11: 'kJJJJQQJJQQJJJJk', 14: '..kJzzJ..JzzJk..' },
  grandpa: ['....y.y.y.y.....', '....yyyyyyyy....', '...kffffffffk...', '..kffffffffffk..', '..kwffffffffwk..', '..kwwwwwwwwwwk..', '..kwwwwwwwwwwk..', '..kffffffffffk..', '...kffffffffk...', '..knnnnnnnnnnk..', '.knnnnnnnnnnnnk.', '.knnnnnnnnnnnnk.', 'kfnnnnnnnnnnnnfk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..'],
  grandma: ['...kwkwkwkwk....', '..kwwwwwwwwwwk..', '.kwwQwwwwQwwwwk.', '.kwwwwQwwwwQwwk.', '.kwQwwwwQwwwwwk.', '..kwwwQwwwwQwk..', '..kwQwwwwQwwwk..', '...kwwwwwwwwk...', '..kiiiiffiiiik..', '.kiiiiiiiiiiiik.', '.kiiiiiiiiiiiiik', 'kfiiiiiiiiiiiifk', 'kfiiiiiiiiiiiifk', '..kqqqqqqqqqqk..', '..kqqqq..qqqqk..']
};
const FACE = { mom: { e: [[5, 4], [10, 4]], m: [6, 9, 6], s: '#c98d63' }, robin: { e: [[5, 5], [10, 5]], m: [6, 9, 8], s: '#ecbd98' }, kinan: { e: [[6, 4], [9, 4]], m: [7, 8, 7], s: '#d9a27a' }, grandpa: { e: [[5, 4], [10, 4]], m: [7, 8, 8], s: '#ecbd98' }, grandma: { e: [[4, 4], [9, 4]], m: [7, 8, 6], s: '#ecbd98' } };
const NAMES = { mom: 'MOM', robin: 'DAD', kinan: 'KINAN', grandpa: 'GRANDPA', grandma: 'GRANDMA' };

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

const DUSK = { sky: ['#141a4a', '#5a4a94', '#e08a74'], fog: ['#7a6a98', 1200, 6000], hemi: ['#a8a4e8', '#5a4258', 0.95], sun: ['#ff9a70', 1.5], from: [-0.42, 0.3, 0.6], reach: 420, eye: 1.0, fill: 0.8 };
const EVE = { sky: ['#4a5ab8', '#ffa070', '#ffe098'], fog: ['#ffc898', 1600, 5800], hemi: ['#ffe6cc', '#a8703f', 1.3], sun: ['#ffb060', 3.7], from: [-0.46, 0.36, 0.52], reach: 420, eye: 1.15, fill: 0.85 };
/* ============================================================
   THE FILM, second by second. A page comes off a list, and nobody has to say much
   ============================================================ */
function theFilm(A, S, over) {
  const { K, W, P } = A.kit, { T } = K, G = S.sc, o = outside(A, S), n = inside(A, S), Q = (s, f) => S.after(t0 + s, f), CK = 2.15, pics = A.pics || {}, crew = pics.crew || {}, INK = '#1b1220', CF = ['#ff6fae', '#ffd23f', '#5be37a', '#6fc8ff', '#ffffff', '#ff8a3d']; let t0 = 0; S.light(EVE); n.door.v = 0.5;
  o.g.traverse((m) => { if (m.isMesh && m.geometry.type === 'CircleGeometry' && m.position.z < -3000) { m.position.multiplyScalar(0.82); m.scale.multiplyScalar(0.8); m.material = new T.MeshBasicMaterial({ color: new T.Color(4.2, 3.3, 1.7), fog: false }); } });
  const party = (x, z, k) => { for (let i = 0; i < k; i++) S.after(i * 0.07, () => S.bits(x + rnd(-150, 150), rnd(70, 120), z + rnd(-30, 60), 3, CF, { v: 26, up: 14, g: 34, s: 2.6, life: 2.6 })); };
  /* two cars: the one that was under the tarp, and the one nobody could ever catch */
  const auto = (who, x, z, yaw, k) => { const ride = P.ride(who, true), cg = new T.Group(), c = { ride, cg, x, z, yaw, y: 0, vy: 0, roll: 0, on: 0, v: 0 }; ride.man.visible = false; cg.add(ride.g); cg.scale.setScalar(k / ride.g.scale.x); G.add(cg); S.tick((dt, t) => { c.vy += (-c.y * 260 - c.vy * 9) * dt; c.y += c.vy * dt; c.roll *= Math.exp(-3 * dt); c.x += c.v * dt * Math.cos(c.yaw); c.z -= c.v * dt * Math.sin(c.yaw); cg.position.set(c.x, c.y + (c.on ? Math.sin(t * 46) * 0.45 : 0), c.z); cg.rotation.set(c.roll, c.yaw, 0); for (const w of ride.wheels) w.k.rotation.z -= dt * c.v / 12; }); return c; };
  const car = auto('lapcar', 14, -4, -0.32, CK), dust = auto('lapdust', 176, 34, PI + 0.42, 2.05);
  const lamps = [-1, 1].map((s) => { const q = K.glow('#ffe2a0', 60, 0); G.add(q); S.tick(() => { const c = Math.cos(car.yaw), m = Math.sin(car.yaw), a = 27.4 * CK, b = s * 6.2 * CK; q.position.set(car.x + a * c + b * m, 7.3 * CK + car.y, car.z - a * m + b * c); q.visible = q.material.opacity > 0.02 && car.cg.visible; }); return q; });
  /* everybody */
  const kin = puppet(A, S, 'kinan', -14, 58, 2.1), dad = puppet(A, S, 'robin', 24, 52, 2.45), mom = puppet(A, S, 'mom', -112, 56, 2.3), gpa = puppet(A, S, 'grandpa', 116, 62, 2.35), gma = puppet(A, S, 'grandma', 152, 72, 2.3), all = [kin, dad, mom, gpa, gma], blobT = K.glow('#000', 1, 1).material.map, shade = (g, w, on) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: blobT, color: '#1a1026', transparent: true, opacity: 0.45, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, fog: false })); m.rotation.x = -PI / 2; m.scale.set(w, w * 0.48, 1); G.add(m); S.tick(() => { m.visible = g.visible && on(); m.position.set(g.position.x, 0.5, g.position.z); m.material.opacity = 0.45 * clamp(1 - g.position.y / 60, 0, 1); }); };
  for (const u of all) shade(u.g, u.px * 19, () => !u.inCar);
  /* the rest of the family, and everybody who raced: card, on a stand, as they were cut out for the races */
  const cards = []; const card = (id, x, z, k = 1) => { const c = crew[id]; if (!c || !c.img) return null; const g = new T.Group(), m = K.cut('film4' + id, c.img, {}); m.scale.setScalar(c.h * 1.2 * k / c.img.height); g.add(m); g.position.set(x, 0, z); G.add(g); const q = { g, m, x, z, y: 0, ph: cards.length * 1.7, joy: 0, base: m.position.y }; cards.push(q); shade(g, 44, () => true); S.tick((dt, t) => { const h = q.joy * Math.abs(Math.sin(t * 6.4 + q.ph)) * 9; g.position.set(q.x, q.y + h, q.z); g.rotation.y = Math.atan2(S.cam.position.x - q.x, S.cam.position.z - q.z) * 0.75; g.rotation.z = Math.sin(t * (q.joy ? 6.4 : 1.6) + q.ph) * (q.joy ? 0.09 : 0.02); }); return q; };
  const row = [['shad', -168, 30], ['chenoa', -140, 18], ['wiz', -196, 6], ['tall', -226, 20], ['samurai', -96, -24], ['bronco', 98, -30], ['king', -66, 14], ['fore', -252, 34], ['slug', 72, 2], ['gargoyle', -40, -40], ['frog', -196, 52], ['iguana', 128, -34], ['annie', 220, 6], ['claws', 246, 26], ['octo', 204, -28]]; for (const [id, x, z] of row) { const q = card(id, x, z); if (q) q.joy = 1; }
  const gl = card('glitchy', -60, 40) || {}; if (gl.g) { gl.y = 34; gl.joy = 0; S.tick((dt, t) => { gl.y = (gl.y0 === undefined ? 34 : gl.y0) + Math.sin(t * 2.6) * 2.4; }); }
  /* Mom's card: she gives marks */
  const sign = new T.Group(); { const f = K.canvas(128, 96, (c) => { c.fillStyle = '#fff8e6'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#c2414f'; c.fillRect(5, 5, 118, 4); c.fillRect(5, 87, 118, 4); c.textAlign = 'center'; c.font = 'bold 66px "Pixelify Sans",monospace'; c.fillText('11', 46, 70); c.fillStyle = INK; c.font = 'bold 28px "Pixelify Sans",monospace'; c.fillText('/10', 98, 70); }), m = W.single((b) => b.grain(0, 0).box(0, 0, 0, 30, 23, 1.6, '#f7efdc').box(0, -13, -0.4, 2.4, 14, 1.6, '#8a5a34'), { rim: 1 }), q = new T.Mesh(new T.PlaneGeometry(28.6, 21.4), new T.MeshBasicMaterial({ map: K.texOf(f), color: new T.Color(0.98, 0.95, 0.9) })); q.position.set(0, 11.5, 1.1); sign.add(m, q); } G.add(sign); let up = 0; S.tick((dt, t) => { sign.visible = mom.g.visible && up > 0.02; sign.position.set(mom.g.position.x + 17, mom.g.position.y + lerp(8, 36, smooth(up)), mom.g.position.z + 9); sign.rotation.set(0, 0.1, Math.sin(t * 3) * 0.06); });
  /* the helmet, under her arm */
  const helm = W.single((b) => { b.grain(1.4, 0.06).ball(0, 7, 0, 8.4, ['#d8b27a', '#c9a066', '#e2c08c'], 14, 0.96).box(0, 4.6, 6.2, 12.6, 5.8, 4.4, '#17141d').box(2.6, 7.8, 8.6, 4, 1.6, 0.4, '#9fd8ff').box(0, 14.4, -1, 2.8, 1.2, 9.4, '#c2414f'); }, { rim: 1 }); G.add(helm); S.tick(() => { helm.visible = gma.g.visible; const a = gma.g.rotation.y; helm.position.set(gma.g.position.x + 17 * Math.cos(a) + 5 * Math.sin(a), gma.g.position.y + 9, gma.g.position.z - 17 * Math.sin(a) + 5 * Math.cos(a)); helm.rotation.set(0.1, a, -0.18); helm.scale.setScalar(1.02); });
  /* the tarp. Folded, for once */
  const fold = W.single((b) => { b.grain(1.6, 0.08); for (let k = 0; k < 4; k++) b.box((k % 2) * 0.8, k * 3.1, 0, 42 - k, 2.9, 27 - k * 0.5, ['#6f93a3', '#7b9fae', '#688b9b', '#7597a7'][k]); b.box(12, 12.5, 4, 8, 0.5, 7, '#c2414f').box(-9, 12.5, -5, 7, 0.5, 6, '#e2b64a').box(0, 0.4, 13.9, 3, 12, 0.5, '#f7efdc'); }, { rim: 1 }), fg = new T.Group(); fg.add(fold); n.g.add(fg); fg.position.set(-62, 0, -92); fg.rotation.y = 0.3;
  const fold2 = fold.clone(); fold2.position.set(82, 0, 44); fold2.rotation.y = -0.25; G.add(fold2);
  /* a gopher who has not finished his sandwich */
  const go = new T.Group(); { const c = '#b9834e', m = W.single((b) => { b.grain(1.5, 0.08).ball(0, 6, 0, 5.4, [c, '#a87443'], 9, 1.3).ball(0, 6, 1.6, 4.4, '#e6c79a', 8, 1.25).ball(0, 14, 0.4, 4.6, [c, '#a87443'], 9).ball(0, 12.8, 3.4, 2.4, '#e6c79a', 7).box(0, 13.6, 5.6, 1.6, 1.2, 0.8, INK).box(0, 10.6, 5.2, 1.7, 1.8, 0.6, '#ffffff'); for (const s of [-1, 1]) b.box(s * 2, 15, 4, 1.1, 1.3, 0.8, INK).ball(s * 3.4, 17.6, 0, 1.5, c, 6).ball(s * 3.4, 7.6, 4, 1.4, c, 6).ball(s * 2.8, 0.8, 2, 1.7, c, 6); }, { rim: 1 }), s = W.single((b) => { b.thin = 1; b.grain(1.2, 0.1).box(0, 0, 0, 7, 1.6, 5, '#d9a45c').box(0, 1.6, 0, 7.4, 0.9, 5.4, '#5bb04a').box(0, 2.4, 0, 7, 0.9, 5, '#e8545a').box(0, 3.2, 0, 7, 1.8, 5, '#e2b06a'); }, { rim: 1 }); s.position.set(1, 8, 8); go.add(m, s); } go.scale.setScalar(1.12); go.visible = false; G.add(go);

  /* IN THE BARN: the calendar. Every page has said the same for years */
  const CX = 62, CY = 50, ZW = -146, page = K.canvas(288, 336, (c) => { c.fillStyle = '#fdf6e4'; c.fillRect(0, 0, 288, 336); c.fillStyle = '#c2414f'; c.fillRect(0, 0, 288, 66); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = 'bold 40px "Pixelify Sans",monospace'; c.fillText('TODAY', 144, 47); c.strokeStyle = '#e4d6b8'; c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.moveTo(16, 118 + k * 48); c.lineTo(272, 118 + k * 48); c.stroke(); } c.fillStyle = '#2b3a6a'; c.font = 'bold 54px "Pixelify Sans",monospace'; c.save(); c.translate(144, 186); c.rotate(-0.04); c.fillText('FIX', 0, 0); c.fillText('THE CAR', 0, 56); c.restore(); c.fillStyle = '#9a8a72'; c.font = 'bold 21px "Pixelify Sans",monospace'; c.fillText('(when I have time)', 144, 304); });
  { const m = W.single((b) => { b.grain(2, 0.05).box(0, -2, 0, 45, 53, 2, '#8a5a34'); for (let k = 0; k < 9; k++) b.box(-18 + k * 4.5, 49, 1.6, 1.4, 4, 1.4, '#c3c9d3'); }, { rim: 1 }), q = new T.Mesh(new T.PlaneGeometry(42, 49), new T.MeshBasicMaterial({ map: K.texOf(page), color: new T.Color(0.94, 0.88, 0.78), fog: false })); m.position.set(CX, CY, ZW + 1); q.position.set(CX, CY + 24.5, ZW + 3.2); n.g.add(m, q); }
  const inks = [[-11, 24.6, 22, 0.05], [18, 16.2, -36, -0.03]].map(([x, y, w, r]) => { const h = new T.Group(), m = new T.Mesh(new T.PlaneGeometry(1, 2), new T.MeshBasicMaterial({ color: '#e8364b', fog: false })); m.position.x = 0.5; h.add(m); h.position.set(CX + x, CY + y, ZW + 3.8); h.rotation.z = r; h.scale.set(0.001, 1, 1); if (w < 0) h.rotation.y = PI, m.material.side = T.DoubleSide; n.g.add(h); return { h, w: Math.abs(w) }; });
  const pen = W.single((b) => b.grain(0, 0).box(0, 0, 0, 2, 9, 2, '#e8364b').box(0, -2.2, 0, 1.2, 2.4, 1.2, INK).box(0, 9, 0, 2.2, 2.6, 2.2, '#f7efdc'), { rim: 1 }), pn = { x: 0, y: 0, on: 0 }; n.g.add(pen); S.tick(() => { pen.visible = n.g.visible && pn.on > 0; pen.position.set(pn.x, pn.y, ZW + 7); pen.rotation.set(0.5, 0, -0.5); });
  /* sitting in it, the two of them */
  const inCar = (u, side, s) => { u.inCar = side; u.g.scale.setScalar(s); }; S.tick(() => { for (const u of [kin, dad]) if (u.inCar) { const c = Math.cos(car.yaw), m = Math.sin(car.yaw), a = -5 * CK, b = u.inCar * 5.4 * CK; u.g.position.set(car.x + a * c + b * m, car.y + (car.ride.man.position.y || 8) * CK - 12 + (u.lift || 0) + (u === dad ? 1 : 0), car.z - a * m + b * c); u.g.rotation.y = car.yaw + PI / 2 + (u.look || 0); } });
  const show = (barn) => { o.g.visible = !barn; n.g.visible = barn; car.cg.visible = dust.cg.visible = !barn; fold2.visible = !barn; for (const q of cards) q.g.visible = !barn; for (const u of [mom, gpa, gma]) u.g.visible = !barn; S.light(barn ? Object.assign({}, IN, { hemi: ['#ffe2c0', '#7a5038', 0.95], eye: 1.25 }) : EVE); };

  /* 1: home, and everybody came along */
  SND.mv = 0.5; SND.lv = 3; SND.music('valley', 104); mom.turn(0.2, 0.01); kin.turn(0.1, 0.01); dad.turn(-0.15, 0.01); gpa.turn(0.1, 0.01); gma.turn(-0.25, 0.01); party(0, 40, 60);
  S.shot({ x: -10, y: 130, z: 40, w: 900, h: 420, pw: 470, yaw: -0.24, pyaw: -0.2, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }); Q(0.05, () => S.shot({ x: 0, y: 44, z: 20, w: 440, h: 206, pw: 250, yaw: 0.03, pyaw: 0.03, pitch: 0.11, sub: 0.03, lx: 0, lz: 0 }, 4.2)); Q(0.3, () => { S.ui.place(WORDS.place, 3.4); SND.cheer(); }); Q(0.9, () => S.ui.title(WORDS.first, 2.8)); for (const s of [0.6, 1.5, 2.3, 3.2]) Q(s, () => { kin.hop(11); dad.hop(8); }); Q(1.9, () => { SND.honk(0.6); gpa.hop(4); });
  Q(4.6, () => { S.shot({ x: -100, y: 38, z: 56, w: 142, h: 78, pw: 96, yaw: 0.06, pyaw: 0.06, pitch: 0.04, sub: 0.04, lx: -90, lz: 0 }); SND.lv = 1; }); Q(5.0, () => { S.anim(0.45, (k) => { up = k; }, () => { SND.ting(); }); }); Q(5.4, () => S.say('y1')); Q(6.6, () => mom.hop(6));
  /* 2: the Dust Devil */
  t0 = 8.4; Q(0, () => { SND.mv = 0.32; SND.lv = 0; SND.music('valley', 76); up = 0; kin.g.position.set(112, 0, 84); kin.at(152, 84, 0.01); gma.turn(-0.5, 0.01); gpa.g.position.set(206, 0, 58); gpa.turn(-0.3, 0.01); dad.g.position.set(66, 0, 60); dad.turn(0.4, 0.01); S.shot({ x: 134, y: 33, z: 76, w: 168, h: 90, pw: 104, yaw: 0.02, pyaw: 0.0, pitch: 0.05, sub: 0.05, lx: 120, lz: 0 }); }); Q(0.5, () => S.say('y2')); Q(1.9, () => kin.hop(5));
  Q(3.1, () => { S.shot({ x: 146, y: 35, z: 74, w: 128, h: 70, pw: 88, yaw: 0.1, pyaw: 0.06, pitch: 0.03, sub: 0.06, lx: 130, lz: 0 }, 1.4); }); Q(3.3, () => { S.say('y3'); }); Q(5.8, () => { gma.at(66, 70, 0.4); }); Q(6.4, () => { S.shot({ x: 82, y: 36, z: 62, w: 120, h: 66, pw: 78, yaw: -0.05, pyaw: -0.05, pitch: 0.03, sub: 0.05, lx: 80, lz: 0 }); dad.turn(0.2, 0.01); }); Q(7.6, () => { dad.turn(-0.7, 0.5); }); Q(8.6, () => { dad.go([[20, 44]], 40); });
  /* 3: the page. He has turned it every month for years */
  t0 = 18.4; Q(0, () => { SND.music(null); SND.hush(true); show(true); go.visible = false; kin.g.visible = false; dad.g.visible = true; dad.walk = 0; S.after(0.02, () => { dad.g.position.set(30, 0, -112); dad.turn(PI - 0.5, 0.01); }); for (const u of [dad]) S.anims = S.anims.filter((a) => a !== u.ta); S.shot({ x: 30, y: 50, z: -112, w: 250, h: 122, pw: 138, yaw: -0.16, pyaw: 0.06, pitch: 0.07, sub: 0.02, lx: 40, lz: -60 }); S.shot({ x: 44, y: 52, z: -112, w: 170, h: 98, pw: 104, yaw: -0.1, pyaw: 0.05, pitch: 0.03, sub: 0.02, lx: 40, lz: -60 }, 4.2); for (const s of [0.6, 1.3, 2.0]) S.after(s, () => SND.chirp()); }); 
  Q(1.0, () => { dad.g.position.set(30, 0, -112); dad.turn(PI - 0.5, 0.01); }); Q(2.2, () => { dad.turn(0.35, 0.5); }); Q(2.6, () => S.say('y4'));
  Q(6.2, () => { dad.turn(PI - 0.5, 0.4); S.shot({ x: 58, y: 70, z: -140, w: 92, h: 58, pw: 62, yaw: 0.04, pyaw: 0.02, pitch: 0.0, sub: 0, lx: 40, lz: -60 }, 1.3); });
  Q(7.3, () => { pn.on = 1; const stroke = (i, d, done) => { SND.drag(d); S.anim(d, (k) => { const q = inks[i], e = smooth(k); q.h.scale.x = Math.max(0.001, q.w * e); const s = i ? -1 : 1; pn.x = q.h.position.x + s * q.w * e; pn.y = q.h.position.y + 1.5; }, done); }; stroke(0, 0.55, () => S.after(0.25, () => stroke(1, 0.5, () => { SND.ting(); S.after(0.5, () => { pn.on = 0; }); S.bits(CX, CY + 24, ZW + 9, 18, ['#ffe9a8', '#ffd27a', '#ffffff'], { v: 22, up: 30, g: 20, life: 1.6, s: 1.6 }); }))); });
  Q(9.9, () => { SND.hush(false); SND.mv = 0.34; SND.lv = 1; SND.music('valley', 80); kin.g.visible = true; kin.g.position.set(110, 0, -96); kin.turn(-0.7, 0.01); dad.g.position.set(32, 0, -104); dad.turn(0.55, 0.01); S.shot({ x: 58, y: 48, z: -110, w: 176, h: 96, pw: 116, yaw: -0.02, pyaw: 0.0, pitch: 0.05, sub: 0.03, lx: 50, lz: -60 }); kin.go([[72, -98]], 26, null, { end: -0.55 }); }); Q(11.2, () => S.say('y5'));
  Q(14.6, () => { kin.go([[58, -100]], 40, () => { kin.hop(5); }, { end: -0.3 }); dad.go([[42, -103]], 30, null, { end: 0.35 }); SND.sparkle(); S.shot({ x: 50, y: 40, z: -102, w: 108, h: 60, pw: 78, yaw: 0, pyaw: 0, pitch: 0.03, sub: 0.03, lx: 50, lz: -60 }, 2.2); });
  /* 4: one picture. All of them */
  t0 = 35.6; Q(0, () => { show(false); SND.mv = 0.5; SND.lv = 2; SND.music('valley', 104); car.x = 2; car.z = 18; car.yaw = -0.5; car.y = 0; inCar(kin, 1, 1.95); inCar(dad, -1, 2.1); kin.look = -0.9; dad.look = -0.85; mom.g.position.set(-66, 0, 46); mom.turn(0.12, 0.01); gma.g.position.set(98, 0, 8); gma.turn(-0.1, 0.01); gpa.g.position.set(72, 0, 0); gpa.turn(-0.1, 0.01); dust.x = 156; dust.z = -14; dust.yaw = PI + 0.55; fold2.position.set(86, 0, 50); go.visible = true; go.position.set(88, 14, 50); go.rotation.y = -0.2;
    const pos = { shad: [-98, 40], chenoa: [-124, 30], annie: [-150, 42], wiz: [-172, 14], tall: [-92, -8], samurai: [-124, -18], bronco: [-56, -22], king: [-40, 34], fore: [-200, 30], slug: [132, 42], gargoyle: [36, -40], frog: [-182, 52], iguana: [2, -44], claws: [118, -22], octo: [168, 34], glitchy: [38, 40] }; for (const id in pos) { const q = cards[[...row.map((r) => r[0]), 'glitchy'].filter((k) => crew[k] && crew[k].img).indexOf(id)]; if (q) { q.x = pos[id][0]; q.z = pos[id][1]; q.joy = 0; } } gl.y0 = 52;
    S.shot({ x: -6, y: 48, z: 10, w: 372, h: 178, pw: 236, yaw: 0, pyaw: 0, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }); S.shot({ x: -4, y: 44, z: 12, w: 316, h: 152, pw: 206, yaw: 0, pyaw: 0, pitch: 0.09, sub: 0.03, lx: 0, lz: 0 }, 3.4); });
  Q(1.2, () => SND.tick(1.4)); Q(1.9, () => SND.tick(1.4)); Q(2.6, () => { SND.tick(2); SND.crack(); const h = S.st.hemi, i0 = h.intensity; S.anim(0.7, (k) => { h.intensity = i0 + 7 * (1 - smooth(k)) * (calm ? 0.2 : 1); }, () => { h.intensity = i0; }); });
  Q(3.9, () => { S.shot({ x: 2, y: 47, z: 22, w: 122, h: 68, pw: 84, yaw: 0.06, pyaw: 0.06, pitch: 0.09, sub: 0.03, lx: 0, lz: 0 }); kin.look = -0.6; dad.look = -1.15; }); Q(4.5, () => S.say('y6')); Q(5.6, () => { kin.look = dad.look = -0.9; S.shot({ x: -6, y: 46, z: 12, w: 330, h: 158, pw: 210, yaw: 0, pyaw: 0, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }); }); Q(5.8, () => { S.say('y7'); SND.cheer(); for (const q of cards) q.joy = 1; for (const u of [mom, gpa, gma]) u.hop(12); go.position.y = 14; S.anim(0.4, (k) => { go.position.y = 14 + Math.sin(k * PI) * 16; }); });
  Q(7.0, () => { SND.boom(0.8); car.on = 1; car.vy = 46; S.shake = 0.6; lamps.forEach((q) => S.anim(0.3, (k) => { q.material.opacity = 0.6 * k; })); S.bits(car.x - 54, 12, car.z - 20, 26, ['#8a8494', '#6b6578', '#a8a2b4'], { v: 60, up: 40, g: 6, s: 5, life: 1.6 }); kin.look = dad.look = -0.75; }); Q(7.6, () => { SND.honk(); car.vy = 34; party(0, 30, 50); });
  Q(8.4, () => { SND.whoosh(); SND.lv = 3; SND.mv = 0.62; SND.music('valley', 118); S.shot({ x: 30, y: 52, z: 20, w: 460, h: 220, pw: 270, yaw: -0.05, pyaw: -0.05, pitch: 0.1, sub: 0.03, lx: 0, lz: 0 }, 2.2); S.anim(2.6, (k) => { car.v = 360 * k * k + 26; if (S.t % 0.1 < 0.05) S.bits(car.x - 50, 5, car.z - 14, 3, ['#c9a878', '#d9ba8a', '#b98f5c'], { v: 40, up: 34, s: 4, life: 1.2 }); }); });
  Q(9.2, () => { cards.forEach((q, i) => { const x0 = q.x, z0 = q.z, w = 0.05 * (i % 7); S.after(w, () => S.anim(4.2, (k) => { q.x = x0 + 520 * k * k + 60 * k; q.z = z0 + (70 - z0) * k; })); }); for (const u of [mom, gpa, gma]) u.go([[u.g.position.x + 80, 64], [u.g.position.x + 620, 90]], u === gma ? 190 : u === mom ? 165 : 118); go.position.set(88, 14, 50); }); Q(10.3, () => { dust.v = 0; });
  Q(11.4, () => { S.ui.title(WORDS.last, 8, true); SND.fanfare(); S.shot({ x: 0, y: 60, z: -20, w: 520, h: 250, pw: 300, yaw: 0, pyaw: 0, pitch: 0.06, sub: 0.02, lx: 0, lz: 0 }, 5); }); Q(16.0, () => S.ui.dark(1));
  /* 5: and one more, who is on his way */
  t0 = 53.0; Q(0, () => { SND.music(null); SND.hush(true); S.light(DUSK); lamps.forEach((q) => { q.material.opacity = 0; }); for (const q of cards) q.g.visible = false; for (const q of cards) q.y0 = -900, q.y = -900; for (const u of all) { u.inCar = 0; u.g.visible = false; } car.cg.visible = dust.cg.visible = false; car.on = 0; fold2.position.set(70, 0, 46); go.position.set(72, 14, 46); go.rotation.y = -0.35; S.shot({ x: 14, y: 34, z: 40, w: 210, h: 108, pw: 150, yaw: 0, pyaw: 0, pitch: 0.06, sub: 0.03, lx: 0, lz: 0 }); S.ui.dark(0); for (const s of [0.4, 1.1, 1.9]) S.after(s, () => SND.chirp()); });
  { const c = crew.laggy, g = new T.Group(), L = { x: -260, on: 0, real: -260, k: 0 }; let gh = []; if (c && c.img) { const mk = (tint) => { const m = K.cut('film4laggy', c.img, {}); m.scale.setScalar(c.h * 1.25 / c.img.height); if (tint) { const f = (q) => { const c2 = q.clone(); c2.color && c2.color.set('#4dffa0'); c2.transparent = true; c2.opacity = tint; c2.depthWrite = false; return c2; }; m.material = Array.isArray(m.material) ? m.material.map(f) : f(m.material); m.castShadow = false; } return m; }; g.add(mk()); gh = [1, 2].map((k) => { const m = mk(0.34 / k); g.add(m); return m; }); } G.add(g); g.visible = false; shade(g, 44, () => true); S.folk.LAGGY = L; S.tick((dt, t) => { if (!L.on) return; g.visible = true; if (t > (L.next || 0)) { L.next = t + (Math.random() < 0.3 ? 0.42 : 0.12); L.px = L.x; L.x = L.real; } g.position.set(L.x, Math.abs(Math.sin(L.x * 0.09)) * 5, 48); const tk = (L.talk || 0) > t; g.rotation.set(0, L.face || 0, tk ? Math.round(Math.sin(t * 13) * 2) * 0.03 : 0); gh.forEach((m, k) => { m.position.set(((L.px || L.x) - L.x) * 0.3 * (k + 1) - 2 * k, 0, -2 - k); m.visible = Math.floor(t * 7 + k) % 3 !== 0; }); });
    Q(1.4, () => { L.on = 1; S.anim(2.2, (k) => { L.real = lerp(-190, 6, k); if (Math.random() < 0.12) SND.beep && SND.beep(); }); }); Q(3.7, () => S.say('y8')); Q(5.7, () => { L.face = -0.6; }); Q(6.4, () => { L.face = 0.6; }); }
  Q(7.6, () => { go.rotation.y = -1.0; S.shot({ x: 52, y: 26, z: 46, w: 118, h: 62, pw: 92, yaw: 0, pyaw: 0, pitch: 0.05, sub: 0.03, lx: 30, lz: 0 }, 1.0); }); Q(8.6, () => { go.rotation.y = 0; SND.pluck(3); }); Q(9.1, () => { SND.pluck(9); S.anim(0.3, (k) => { go.position.y = 14 + Math.sin(k * PI) * 4; }); }); Q(10.2, () => { S.ui.title('THE END', 3); SND.ting(); }); Q(12.2, () => S.ui.dark(1)); Q(13.0, over); S.length = t0 + 13;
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
  css.textContent = CSS; D.head.appendChild(css); box.className = 'xo' + (host === D.body ? ' xo-top' : ''); box.style.cssText = 'background:#07040d;inset:0;position:' + (host === D.body ? 'fixed' : 'absolute'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'The Last Lap: home'); host.appendChild(box);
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
  const fail = (e) => { if (window.console && !ended) console.warn('LastLapHome: ' + (e && e.stack || e)); finish('failed'); }, slow = setTimeout(() => { if (!X) fail('too slow to start'); }, 15000);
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
window.LastLapHome = { play, prepare: () => Promise.resolve(true), LINES, get playing() { return !!running; } };

})();
