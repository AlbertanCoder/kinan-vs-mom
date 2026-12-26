/* a rough pool to tune the feel in (not in the game) */
(function () {
  var W = 120, h = []; for (var i = 0; i < W; i++) h.push(i < 60 ? 80 : Math.min(208, 80 + (i - 59) * 16));
  KinanLevels.register({ id: '12-1', world: 12, slot: 1, name: 'LAB', theme: 300, up: 12, treat: 'duff', cols: W, heights: h,
    spawn: { col: 4, row: -3 }, solid: [[0, -2, 14, 4], [60, 6, 60, 13], [96, -2, 119, 13], [40, -3, 52, 1]], tiles: { shelf: [[20, -2], [21, -2], [22, -2], [26, -4], [27, -4], [28, -4]] },
    candles: [[30, 3], [31, 3], [70, 8], [72, 10], [74, 11]], s2checkpoints: [[3, -2]], goal: { col: 110, row: -3 }, secrets: [], foes: [],
    sea: { water: [[15, 0, 95, 14]], air: [[43, 1, 48, 3]], bubbles: [[70, 12, 240]], jelly: [[80, 6, 24]], puffer: [[34, 3]], decks: [[32, -2, 4]], grass: [[62, 66, 13]], fish: [[74, 5, 'yellow'], [28, 2, 'silver']], currents: [[84, 0, 90, 12, 1.6, 0]], folk: [[5, -3, 'zoe', { wave: true }], [7, -3, 'ruth'], [9, -3, 'desmond'], [11, -3, 'sam'], [13, -3, 'nia']] } });
})();
