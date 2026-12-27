/* 12-7 THE GLASS WINDOW in the new look. The level has two sides, and its own file paints both of them for both looks (levels/w12/l07.js); here is only what the
   new look asks for besides: the lip on the rock, the colours under the level and the one behind everything, for the side that is on show */
(window.KV_LOOK12 = window.KV_LOOK12 || {})['12-7'] = function (K, A, base) {
  const G = () => window.KV_SEA.glass, wild = () => !!(G() && G().side());
  return Object.assign({}, base, {
    ground: '#cbad78', top: '#f8e7b8', brick: '#d9c29a',
    caps() { return G() ? G().caps() : ['#f8e7b8', '#fffbe8', '#dcbf86', 5]; },
    floor: { get dry() { return wild() ? '#3f4b56' : '#9c7c5a'; }, get wet() { return wild() ? '#3f4b56' : '#9c7c5a'; } }
  });
};
