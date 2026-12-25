/* All sound is made here except the family's voices, which are the game's own recordings (audio/). */
const SND = {
  on: true, ac: null, buf: {}, 
  wake() {
    if (this.ac) { if (this.ac.state !== 'running') try { const p = this.ac.resume(); if (p && p.catch) p.catch(() => { /* the next touch tries again */ }); } catch (e) { /* the next touch tries again */ } return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    try {
      const ac = this.ac = new A(); this.out = ac.createGain(); this.out.gain.value = this.on ? 0.9 : 0;
      const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; this.out.connect(c); /* Mom talks past the echo, so she sounds here exactly as she does in the game */ this.mom = ac.createGain(); this.mom.gain.value = this.out.gain.value; this.mom.connect(c); /* the loudest moments stay clean on a small speaker */ const lim = ac.createDynamicsCompressor(), post = ac.createGain(); lim.threshold.value = -5; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.12; post.gain.value = 0.74; c.connect(lim); lim.connect(post); /* and whatever still gets past is rounded off, never cut */ const top = ac.createWaveShaper(), cv = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i - 1024) / 1024 * 2, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.26 * Math.tanh((a - 0.6) / 0.26)); } top.curve = cv; const half = ac.createGain(); half.gain.value = 0.5; post.connect(half); half.connect(top); top.connect(ac.destination);
      /* the room itself: a short warm echo, so nothing sounds as if it came out of a tin */
      try { const ir = ac.createBuffer(2, ac.sampleRate * 0.9 | 0, ac.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < q.length; i++) { const t = i / ac.sampleRate; lp += ((Math.random() * 2 - 1) - lp) * (0.5 - 0.4 * Math.min(1, t * 1.6)); q[i] = t < 0.012 ? 0 : lp * Math.exp(-t * 6.2); } } const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = 0.2; this.out.connect(cv); cv.connect(wet); wet.connect(c); } catch (e) { /* dry, then */ }
      this.mus = ac.createGain(); this.mus.gain.value = 0.3; this.mus.connect(this.out); this.fx = ac.createGain(); this.fx.connect(this.out);
      const n = this.noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      /* tearing paper: thousands of fibres snapping. One layer is fine and hissy, one is coarse and crackly, and both flutter the way a real tear does */
      const mk = (secs, f) => { const b = ac.createBuffer(1, ac.sampleRate * secs, ac.sampleRate), q = b.getChannelData(0); f(q, ac.sampleRate); let m = 0; for (const v of q) m = Math.max(m, Math.abs(v)); for (let i = 0; i < q.length; i++) q[i] *= 0.9 / m; return b; };
      const tear = (rate, dec) => (q, sr) => { let e = 0, fl = 1, to = 1; for (let i = 0; i < q.length; i++) { if (i % 420 === 0) to = 0.35 + Math.random() * Math.random() * 1.6; fl += (to - fl) * 0.004; if (Math.random() < rate / sr) e = Math.max(e, Math.pow(Math.random(), 2.4) + 0.08); e *= Math.exp(-1 / (dec * sr)); q[i] = (Math.random() * 2 - 1) * e * fl; } };
      const fine = mk(3, tear(2600, 0.0011)), coarse = mk(3, tear(420, 0.0048));
      /* tape: the glue sticks and slips a hundred-odd times a second, and each slip rings */
      const tapeB = mk(2, (q, sr) => { let nx = 0; for (let i = 0; i < q.length; i++) if (i >= nx) { nx = i + sr / (165 * (0.8 + Math.random() * 0.4)); const a = 0.4 + Math.random() * 0.6, f1 = 2300 + Math.random() * 500, f2 = 4300 + Math.random() * 900; for (let k = 0; k < sr * 0.006 && i + k < q.length; k++) { const t = k / sr; q[i + k] += a * Math.exp(-t * 900) * ((Math.random() * 2 - 1) * 0.8 + Math.sin(TAU * f1 * t) * 0.6 + Math.sin(TAU * f2 * t) * 0.35); } } });
      const loop = (buf, chain) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.loop = true; g.gain.value = 0; let n = s; for (const [ty, fr, ga, Q] of chain) { const b = ac.createBiquadFilter(); b.type = ty; b.frequency.value = fr; if (ga) b.gain.value = ga; if (Q) b.Q.value = Q; n.connect(b); n = b; } n.connect(g); let p = null; if (ac.createStereoPanner) { p = ac.createStereoPanner(); g.connect(p); p.connect(this.fx); } else g.connect(this.fx); s.start(0, Math.random()); return { s, g, p }; };
      this.rf = loop(fine, [['highpass', 1500], ['peaking', 5200, 7, 0.7]]); this.rc = loop(coarse, [['highpass', 420], ['peaking', 1500, 6, 0.8], ['peaking', 3400, 5, 1]]); this.tl = loop(tapeB, [['highpass', 700], ['peaking', 3000, 5, 1]]);
      if (this.song) this.music(...this.song);
    } catch (e) { this.ac = null; }
  },
  mute(m) { this.on = !m; if (this.out) for (const o of [this.out, this.mom]) o.gain.setTargetAtTime(m ? 0 : 0.9, this.ac.currentTime, 0.03); },
  /* paper and tape sound where the finger is. x: 0 left edge of the screen, 1 right edge */
  side(x) { if (!this.ac) return; const v = clamp((x - 0.5) * 1.3, -0.65, 0.65); for (const l of [this.rf, this.rc, this.tl]) if (l && l.p) l.p.pan.setTargetAtTime(v, this.ac.currentTime, 0.03); },
  /* fingers taking hold of paper */
  crinkle() { for (let i = 0; i < 4; i++) this.burst(0.018, 2600 + rnd(3200), 0.1 + rnd(0.12), 'bandpass', i * 0.016 + rnd(0.01)); this.burst(0.06, 620, 0.16, 'bandpass'); },
  /* one more in a row: a little note that climbs, in tune with the music */
  climb(n) { const P = [0, 2, 4, 7, 9], k = Math.min(n, 14), m = 72 + P[k % 5] + 12 * (k / 5 | 0), f = 440 * Math.pow(2, (m - 69) / 12); this.tone(f, 0.22, 0.1, 'triangle'); this.tone(f * 2, 0.12, 0.04, 'sine', 0.01); },
  rip(speed) {
    if (!this.ac) return; const t = this.ac.currentTime, v = clamp(speed / 8, 0, 1), go = (l, g, r) => { l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(g, t, 0.006); l.g.gain.setTargetAtTime(0, t + 0.045, 0.02); l.s.playbackRate.setTargetAtTime(r * (this.big || 1), t, 0.025); };
    go(this.rf, 0.12 + v * 0.62, 0.8 + v * 0.55); go(this.rc, 0.5 + v * 0.35, 0.62 + v * 0.7);
  },
  ripEnd() { if (!this.ac) return; this.burst(0.16, 1800, 0.7, 'highpass'); this.burst(0.07, 500, 0.5, 'lowpass'); },
  tape(v) { if (!this.ac) return; const t = this.ac.currentTime, l = this.tl; l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0.4 + v * 0.7, t, 0.006); l.g.gain.setTargetAtTime(0, t + 0.05, 0.02); l.s.playbackRate.setTargetAtTime(0.65 + v * 1.5, t, 0.03); },
  /* phones that can buzz, buzz (Android does, iPhones don't) */
  buzz(ms, gap = 0) { const n = Date.now(); if (!this.on || n < (this.bz || 0)) return; this.bz = n + gap * 1000; try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* no buzzer */ } },
  /* 16-bit mumbling for lines nobody recorded */
  babble(who, text) {
    if (!this.ac) return 0; const b = { MOM: 330, DAD: 130, SHAD: 165, CHENOA: 370, ANNIE: 350, KINAN: 440, GLITCHY: 620, 'THE BLIZZARD WIZARD': 110 }[who] || 260, l = text.replace(/[^a-z!?]/gi, ' ').split(''); let at = 0.02;
    for (let i = 0; i < l.length && at < 2.6; i += 2) { const c = l[i]; if (c === ' ') { at += 0.045; continue; } const k = (c.toLowerCase().charCodeAt(0) * 7) % 9; this.tone(b * (1 + (k - 4) * 0.045 + (/[A-Z!]/.test(c) ? 0.14 : 0)), 0.062, 0.13, 'square', at); at += 0.068; }
    this.duck(at); return at;
  },
  duck(s) { if (!this.ac) return; const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.hs ? 0 : 0.13, t, 0.05); g.setTargetAtTime(this.hs ? 0 : 0.3, t + s, 0.3); const x = this.fx.gain; x.cancelScheduledValues(t); x.setTargetAtTime(0.62, t, 0.05); x.setTargetAtTime(1, t + s, 0.2); },
  hush(on) { this.hs = on; if (this.ac) { const g = this.mus.gain, t = this.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? 0 : 0.3, t, 0.2); } },
  burp() { const ac = this.ac; if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), f = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(118, t); o.frequency.linearRampToValueAtTime(150, t + 0.12); o.frequency.exponentialRampToValueAtTime(62, t + 0.75); l.frequency.value = 27; lg.gain.value = 26; l.connect(lg); lg.connect(o.frequency); f.type = 'bandpass'; f.frequency.setValueAtTime(420, t); f.frequency.linearRampToValueAtTime(760, t + 0.18); f.frequency.linearRampToValueAtTime(330, t + 0.75); f.Q.value = 2.4; f2.type = 'lowpass'; f2.frequency.value = 1500; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1.7, t + 0.05); g.gain.setValueAtTime(1.7, t + 0.45); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); o.connect(f); f.connect(f2); f2.connect(g); g.connect(this.fx); o.start(t); l.start(t); o.stop(t + 0.85); l.stop(t + 0.85); },
  coo(k = 1) { this.tone(420 * k, 0.16, 0.3, 'sine', 0, 640 * k); this.tone(640 * k, 0.22, 0.26, 'sine', 0.15, 500 * k); },
  whistle(up) { this.tone(up ? 500 : 2100, 0.7, 0.16, 'sine', 0, up ? 2100 : 500); },
  drum(n = 12, d = 0.07) { for (let i = 0; i < n; i++) this.burst(0.05, 240, 0.35 + i / n * 0.5, 'lowpass', i * d); },
  cheer() { for (let i = 0; i < 34; i++) this.burst(0.03, 1100 + rnd(1300), 0.16 + rnd(0.2), 'bandpass', rnd(1.7)); for (const f of [330, 392, 494, 587]) this.tone(f * rnd(0.97, 1.03), 0.7, 0.07, 'sawtooth', rnd(0.12), f * 1.35); },
  tapeOff() { if (!this.ac) return; this.burst(0.22, 2600, 0.9, 'bandpass'); this.tone(520, 0.09, 0.25, 'triangle', 0, 1040); },
  jing(at, v) { for (const f of [6200, 8900]) this.burst(0.055, f, v, 'bandpass', Math.max(0, at), this.mus); },
  burst(len, f, v, type = 'bandpass', at = 0, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = this.noise; b.type = type; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + len); s.connect(b); b.connect(g); g.connect(dest || this.fx); s.start(t, Math.random()); s.stop(t + len + 0.02); },
  tone(f, len, v, type = 'sine', at = 0, to, dest) { const ac = this.ac; if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + len); o.connect(g); g.connect(dest || this.fx); o.start(t); o.stop(t + len + 0.02); },
  thud(k = 1) { this.tone(130 * (this.big || 1), 0.22, 0.6 * k, 'sine', 0, 45); this.burst(0.05, 700, 0.25 * k, 'lowpass'); },
  rattle() { for (let i = 0; i < 4; i++) this.burst(0.03, 1500 + rnd(900), 0.22, 'bandpass', 0.03 + i * 0.045); },
  pop() { this.tone(260, 0.12, 0.6, 'sine', 0, 900); this.burst(0.05, 2400, 0.5); },
  boom() { this.tone(110, 0.7, 0.9, 'sine', 0, 32); this.burst(0.6, 260, 0.9, 'lowpass'); },
  bell(f = 1318, at = 0, v = 0.22) { this.tone(f, 1.1, v, 'sine', at); this.tone(f * 2.76, 0.5, v * 0.35, 'sine', at); },
  sparkle() { [1568, 1976, 2349, 3136].forEach((f, i) => this.bell(f, i * 0.06, 0.12)); },
  crack() { this.burst(0.09, 3800, 0.8, 'highpass'); this.tone(1900, 0.07, 0.3, 'square', 0, 300); this.burst(0.2, 900, 0.4); },
  boing() { this.tone(200, 0.28, 0.4, 'triangle', 0, 620); },
  purr() { for (let i = 0; i < 12; i++) this.burst(0.05, 160, 0.5, 'lowpass', i * 0.055); },
  meow() { this.tone(560, 0.22, 0.22, 'sawtooth', 0, 900); this.tone(900, 0.3, 0.18, 'sawtooth', 0.2, 480); },
  bark() { for (const a of [0, 0.17]) { this.tone(420, 0.09, 0.4, 'sawtooth', a, 190); this.burst(0.05, 900, 0.3, 'bandpass', a); } },
  horn() { for (const f of [233, 294, 349]) this.tone(f, 0.9, 0.18, 'sawtooth'); },
  fanfare() { [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.54], [1047, 0.66]].forEach(([f, a], i) => { const l = i > 4 ? 1.3 : 0.2; this.tone(f, l, 0.22, 'triangle', a); this.tone(f / 2, l, 0.14, 'square', a); this.tone(f * 1.5, l, 0.08, 'triangle', a); }); },
  async voice(name) {
    if (!this.ac) return 0;
    try { const b = this.buf[name] || (this.buf[name] = await this.ac.decodeAudioData(await (await fetch('audio/' + name + '.mp3')).arrayBuffer())); if (this.vs) try { this.vs.stop(); } catch (e) { /* already over */ } const s = this.vs = this.ac.createBufferSource(), g = this.ac.createGain(); g.gain.value = 1.5; s.buffer = b; s.connect(g); g.connect(/^m(om)?_/.test(name) ? this.mom : this.out); s.start(); this.duck(b.duration); return b.duration; } catch (e) { return 0; }
  },
  /* three old tunes that belong to everybody. m: [note, beats], h: [chord, beats], up: beats before the first full bar, bar: beats in a bar */
  songs: (() => {
    const n = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [+a, +(b || 1)]; }), h = (t) => t.split(' ').map((x) => { const [a, b] = x.split(':'); return [a, +(b || 1)]; });
    const dA = '67:1.5 65:.5 64 62 60 62 64 60 62:.5 64:.5 65:.5 62:.5 64:1.5 62:.5 60 59 60:2', dB = '62:1.5 64:.5 65 62 64:1.5 65:.5 67 62 64:.5 66:.5 67 69:.5 71:.5 72 71 69 67:2', dC = '67:1.5 65:.5 64 62 60 62 64 60 69:.5 69:.5 69:.5 69:.5 67:1.5 65:.5 64 62 60:2';
    const jA = '64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 64 62 62 64 62:2 67:2', jB = '64 64 64:2 64 64 64:2 64 67 60:1.5 62:.5 64:4 65 65 65:1.5 65:.5 65 64 64 64:.5 64:.5 67 67 65 62 60:4';
    return {
      deck: { bar: 4, up: 0, m: n([dA, dA, dB, dC].join(' ')), h: h('C:4 C:4 G:2 C:2 C G C:2 C:4 C:4 G:2 C:2 C G C:2 G:4 C:2 G:2 D G D Am G D G:2 C:4 C:4 F:2 C:2 C G C:2') },
      jingle: { bar: 4, up: 0, m: n(jA + ' ' + jB), h: h('C:4 C:4 C:4 C:4 F:4 C:4 D:4 G:4 C:4 C:4 C:4 C:4 F:4 C:4 G:4 C:4') },
      wish: { bar: 3, up: 1, m: n('60 65 65:.5 67:.5 65:.5 64:.5 62 62 62 67 67:.5 69:.5 67:.5 65:.5 64 60 60 69 69:.5 70:.5 69:.5 67:.5 65 62 60:.5 60:.5 62 67 64 65:2 60 65 65 65 64:2 64 65 64 62 60:2 67 69 67 65 72 60 60:.5 60:.5 62 67 64 65:2'), h: h('- F:3 Bb:3 G:3 C:3 A:3 Dm:3 Bb C:2 F:3 F:3 C:3 G:3 C:3 F:3 C:3 Bb C:2 F:2') }
    };
  })(),
  chords: { C: [36, 0, 4, 7], G: [43, 0, 4, 7], F: [41, 0, 4, 7], D: [38, 0, 4, 7], A: [45, 0, 4, 7], Bb: [34, 0, 4, 7], Am: [45, 0, 3, 7], Dm: [38, 0, 3, 7], Em: [40, 0, 3, 7] },
  lv: 0,
  music(song, bpm = 110, kind = 'bell') {
    this.song = [song, bpm, kind]; clearInterval(this.mt); this.hs = false; if (!this.ac || !song) return;
    /* a tune that has been on for a while hands over to the next one */
    const list = song === 'deck' && kind === 'bell' ? ['deck', 'jingle', 'wish'] : [song], f = (n) => 440 * Math.pow(2, (n - 69) / 12), M = this.mus; let li = 0, S, ev, i = 0, at = this.ac.currentTime + 0.2;
    const load = () => { S = this.songs[list[li % list.length]] || this.songs.deck; if (Array.isArray(S)) S = { bar: 4, up: 0, m: S, h: [] }; ev = []; let t = 0; for (const [n, l] of S.m) { ev.push([t, 'm', n, l]); t += l; } S.len = t; t = 0; for (const [c, l] of S.h) { ev.push([t, 'h', c, l]); t += l; } for (let k = S.up; k < S.len; k++) ev.push([k, 'b', (k - S.up) % S.bar]); ev.sort((a, c) => a[0] - c[0]); i = 0; }; load();
    this.mt = setInterval(() => {
      if (document.hidden) { at = Math.max(at, this.ac.currentTime + 0.2); return; }
      const lv = this.lv, b = 60 / bpm / (kind === 'bell' ? 1 + 0.025 * lv : 1);
      for (;;) {
        const e = ev[i], when = at + e[0] * b, t = when - this.ac.currentTime; if (t > 0.4) break;
        const [, ty, n, l] = e;
        if (kind === 'bell') {
          /* a music box, a low string under it, and a hand that picks through the chord. Sleigh bells and a soft drum join in as the layers come off */
          if (ty === 'm') { this.tone(f(n + 12), 1.1, 0.46, 'sine', t, 0, M); this.tone(f(n + 24) * 1.003, 0.5, 0.14, 'sine', t, 0, M); this.tone(f(n + 12) * 5.4, 0.07, 0.06, 'sine', t, 0, M); }
          if (ty === 'h' && this.chords[n]) { const [r, ...c] = this.chords[n]; this.tone(f(r + 12), Math.max(0.5, l * b * 0.95), 0.34, 'triangle', t, 0, M); if (l > 2) this.tone(f(r + 19), b * 1.4, 0.2, 'triangle', t + 2 * b, 0, M); const up = c.map((x) => r + 24 + x); for (let k = 0; k < l * 2; k++) this.tone(f(up[[0, 1, 2, 1][k % 4]] + (k % 8 > 3 ? 12 : 0)), 0.34, 0.1 + 0.015 * lv, 'triangle', t + k * b / 2, 0, M); }
          if (ty === 'b') { if (lv > 1) { this.jing(t, n ? 0.1 : 0.17); this.jing(t + b / 2, 0.06); } if (lv > 2) { if (n % 2 === 0) this.tone(105, 0.16, 0.55, 'sine', t, 45, M); else this.burst(0.05, 1900, 0.1, 'bandpass', t, M); } }
        }
        if (kind === 'chip') { if (ty === 'm') { this.tone(f(n + 12), l * b * 0.8, 0.22, 'square', t, 0, M); this.tone(f(i % 2 ? 48 : 43), 0.16, 0.5, 'triangle', t, 0, M); } }
        if (kind === 'party') { if (ty === 'm') { this.tone(f(n + 12), l * b * 0.7, 0.24, 'sawtooth', t, 0, M); for (let k = 0; k < l; k += 0.5) this.tone(k % 1 ? f(36) * 1.5 : 150, 0.14, 1.3, k % 1 ? 'sawtooth' : 'sine', t + k * b, k % 1 ? 0 : 42, M); } }
        if (kind === 'space' && ty === 'm') { this.tone(f(n), l * b * 1.8, 0.35, 'sine', t, 0, M); this.tone(f(n + 7), l * b * 1.8, 0.16, 'triangle', t + 0.1, 0, M); }
        if (++i >= ev.length) { at += S.len * b; li++; load(); }
      }
    }, 120);
  }
};
