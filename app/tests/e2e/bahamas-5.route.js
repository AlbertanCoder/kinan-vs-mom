/* THE ROBOT'S WAY through 12-5 THE SLOOP RACE. On the board it does what the captain says: it stands where the wind wants him (the toy tells how far out that is), and ducks when she calls. */
window.seaRoute = (R, K) => {
  const T = () => R.S().toys['sloop-race'];
  /* o.sail(state) may answer with other keys: a bad sailor, or somebody who does nothing at all */
  R.race = (o) => {
    o = o || {}; R.until(() => T().on, 400, { right: true });
    for (let i = 0; i < (o.max || 16000); i++) {
      const s = T(); if (s.st === 'done' && !s.wipe) { R.free(); return s; } const mine = o.sail && o.sail(s, i); if (mine) { R.frame(mine); continue; }
      if (s.st === 'anchor' || s.st === 'hoist' || s.tip || s.hang) { R.frame({ jump: i % 12 < 4 }); continue; }
      if (s.duck) { R.frame({ down: true }); continue; }
      const d = (s.want - s.p) * s.win, far = Math.abs(d) > 0.06; R.frame({ right: far && d > 0, left: far && d < 0 });
    } return R.fail('race: it never ended');
  };
  if (window.sloopOnly) return R;
  R.walk(24, { hop: [15] }); R.walk(28); R.until(() => R.P().x > 503, 400, { right: true }); R.until(() => R.S().toys['sloop-plank'].ok, 200); R.wait(40); R.walk(42, { hop: [33] }); R.jump(1, { run: 6 }); R.walk(57);
  const r = R.race(); R.walk(150, { any: true }); R.walk(166); R.wait(60); return Object.assign({ yard: R.S().toys['sloop-plank'] }, r);
};
