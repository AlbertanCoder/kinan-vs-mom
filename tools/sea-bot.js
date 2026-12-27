/* THE SEA ROBOT (World 12, docs/BAHAMAS-KIT.md): it plays a level with the real keys (the keydown and keyup events the game listens to) and steps the real game
   frame by frame. In a page with ?devtools=1: const R = window.seaBot(); then a route of these, one after the other (columns and rows as in the level file):
     R.walk(col, { hop: [cols], max })   on land: runs to the middle of col, jumps when it passes a col of hop, and whenever something stops it
     R.jump(dir, { hold, run })          on land: runs `run` frames first (0), JUMP held for `hold` frames (24), dir held until he stands again
     R.swim(col, row, { max, near })     in the water: straight to that cell (▲ ▼ ◀ ▶, sharing the way like a player with a cross)
     R.leap(dir, { max })                from the surface (it comes up first) JUMP and hold dir (-1, 0, 1) until he stands
     R.breach(col, dir)                  dives four blocks at col, KICKs up and flies out as high as he can, then holds dir until he stands
     R.kick(dx, dy)                      one dolphin kick (or a kick on land with 0, 0)
     R.air(col)                          up to the surface or the air pocket over col, until he has breathed
     R.wait(n), R.hold({ right: 1 }, n), R.until(f, max, keys), R.say(text) a note in the log
   It throws an Error that says where he is when it cannot go on. R.log keeps what it did; R.t the frames. */
window.seaBot = () => {
  const K = window.__k11, T = 16, held = {}, CODE = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', jump: 'Space', kick: 'KeyX' };
  const key = (k, on) => { const code = CODE[k]; if (!!held[k] === !!on) return; held[k] = !!on; window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code: code, key: code === 'Space' ? ' ' : code === 'KeyX' ? 'x' : code, bubbles: true, cancelable: true })); };
  const R = { t: 0, log: [], trace: [] }, P = () => K.probe(), S = () => K.sea() || {}, X = () => P().x + 5, Y = () => P().y + 9, at = () => (X() / T).toFixed(1) + ',' + ((P().y + 18) / T).toFixed(1);
  const say = (s) => R.log.push('t' + R.t + ' ' + s + ' at ' + at()), fail = (s) => { free(); throw new Error(s + ' at ' + at() + ' | ' + JSON.stringify(S()).slice(0, 420) + ' | ' + R.log.slice(-6).join(' ; ')); };
  const free = () => { for (const k in CODE) key(k, false); };
  const frame = (keys) => { if (keys) for (const k of ['left', 'right', 'up', 'down', 'jump', 'kick']) key(k, !!keys[k]); K.step(1); R.t++; if (R.each) R.each(R.t); };
  const toX = (col) => col * T + 8;
  R.done = () => { const i = K.levelInfo(); return !!(i && i.cleared); };
  R.wait = (n) => { free(); for (let i = 0; i < n; i++) frame(); return R; };
  R.hold = (keys, n) => { for (let i = 0; i < (n || 1); i++) frame(keys); free(); return R; };
  R.until = (f, max, keys) => { for (let i = 0; i < (max || 600); i++) { if (f()) { free(); return R; } frame(keys); } return fail('until: ' + f); };
  R.walk = (col, o) => {
    o = o || {}; const x = toX(col), hops = (o.hop || []).map(toX); let still = 0, jump = 0, lx = X(); const xs = []; say('walk ' + col);
    for (let i = 0; i < (o.max || 1500); i++) {
      if (R.done()) return R; const d = x - X(); if (Math.abs(d) < 6 && (P().onGround || o.any)) { free(); return R; } if (S().in && !o.wet) return fail('walk ' + col + ': he fell into the water');
      const dir = Math.sign(d), h = hops.findIndex((q) => (dir > 0 ? X() >= q && lx < q + 1 : X() <= q && lx > q - 1)); still = Math.abs(X() - (xs[i - 7] == null ? 1e9 : xs[i - 7])) < 2 ? still + 1 : 0; lx = X(); xs.push(lx);   /* (pushing against a wall he moves to and fro by a pixel) */
      if (P().onGround && !jump && (h >= 0 || still > 5)) { jump = 18; still = 0; if (h >= 0) hops.splice(h, 1); } if (jump > 0) jump--;
      frame({ right: dir > 0 && Math.abs(d) > 3, left: dir < 0 && Math.abs(d) > 3, jump: jump > 0 });
    } return fail('walk ' + col + ': not there');
  };
  R.jump = (dir, o) => { o = o || {}; const keys = { right: dir > 0, left: dir < 0 }; say('jump ' + dir); R.until(() => P().onGround, 60); for (let i = 0; i < (o.run || 0); i++) frame(keys); for (let i = 0; i < 200; i++) { frame(Object.assign({ jump: i < (o.hold || 24) }, keys)); if (i > 4 && (P().onGround || S().in)) { free(); return R; } } return fail('jump: he never came down'); };
  R.swim = (col, row, o) => {
    o = o || {}; const x = toX(col), y = row * T + 8, near = o.near || 9; say('swim ' + col + ',' + row); let lx = 0, ly = 0, still = 0;
    for (let i = 0; i < (o.max || 1500); i++) {
      if (R.done()) return R; const dx = x - X(), dy = y - Y(), s = S(); if (Math.abs(dx) < near && Math.abs(dy) < near) { free(); return R; } if (s.ride) return fail('swim ' + col + ',' + row + ': out of breath');
      still = Math.abs(X() - lx) + Math.abs(Y() - ly) < 0.15 ? still + 1 : 0; lx = X(); ly = Y(); if (still > 150) return fail('swim ' + col + ',' + row + ': stuck');
      const ax = Math.abs(dx) > near * 0.6, ay = Math.abs(dy) > near * 0.6; frame({ right: ax && dx > 0, left: ax && dx < 0, down: ay && dy > 0 && s.in, up: ay && dy < 0 && Math.abs(dy) > 5 });
    } return fail('swim ' + col + ',' + row + ': not there');
  };
  R.air = (col) => { const x = toX(col == null ? X() / T - 0.5 : col); say('air'); for (let i = 0; i < 900; i++) { const s = S(); if (!s.in || (s.d < 9 && s.breath >= 1)) { free(); return R; } const dx = x - X(); frame({ up: true, right: dx > 6, left: dx < -6 }); } return fail('air: none'); };
  R.leap = (dir, o) => { o = o || {}; const keys = { right: dir > 0, left: dir < 0 }; say('leap ' + dir); R.air(); R.wait(8); frame(Object.assign({ jump: true }, keys)); for (let i = 0; i < (o.max || 160); i++) { frame(Object.assign({ jump: i < 24 }, keys)); if (P().onGround && !S().in) { free(); return R; } if (i > 30 && S().in) return fail('leap: back in the water'); } return fail('leap: he never stood'); };
  R.kick = (dx, dy) => { const keys = { right: dx > 0, left: dx < 0, down: dy > 0, up: dy < 0 }; for (let i = 0; i < 60 && (S().cd > 0 || S().dash > 0); i++) frame(keys); frame(Object.assign({ kick: true }, keys)); for (let i = 0; i < 16; i++) frame(keys); free(); return R; };
  R.breach = (col, dir) => { say('breach ' + dir); R.swim(col, 4); for (let i = 0; i < 60 && S().cd > 0; i++) frame(); const keys = { up: true, right: dir > 0, left: dir < 0 }; frame({ up: true, kick: true }); for (let i = 0; i < 200; i++) { const out = !S().in; frame(out ? keys : { up: true }); if (P().onGround && !S().in) { free(); return R; } if (i > 90 && S().in) return fail('breach: back in the water'); } return fail('breach: he never stood'); };
  R.free = free; R.frame = frame; R.S = S; R.P = P; R.at = at; R.say = say; R.fail = fail; return R;
};
