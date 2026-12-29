/* THE ROBOT'S WAY through 12-4 THE FLAMINGO MARCH: it reads what the dance wants next (a move, and how many frames until its beat) and presses the real key on the beat. */
window.seaRoute = (R, K) => {
  const T = () => R.S().toys['inagua-dance'], KEY = { R: 'right', U: 'up', D: 'down', J: 'jump', K: 'kick' };
  R.dance = (o) => {
    o = o || {}; const from = T().di; let last = -99, n = 0;
    for (let i = 0; i < 9000; i++) {
      const s = T(); if (!s.on && s.di > from && (!o.all || s.rise > 0)) { R.free(); return R; }
      if (s.want && s.inn === (o.late || 0) && i - last > 3) { last = i; n++; const m = o.wrong && o.wrong(n, s.want) || s.want; R.frame({ [KEY[m]]: true }); R.frame({ [KEY[m]]: true }); R.frame({}); } else R.frame({});
    } return R.fail('dance: it never ended');
  };
  R.go = () => R.until(() => T().on, 1500, { right: true });   /* into the lake, until the dance begins */
  R.go(); R.dance();
  R.walk(101); R.jump(1); R.swim(115, 6); R.swim(121, 2); R.leap(1); R.walk(140); R.go(); R.dance();
  R.walk(213); R.walk(243); R.go(); R.dance({ all: true });
  R.wait(200); R.walk(361, { max: 4000 }); R.wait(60);
  return T();
};
