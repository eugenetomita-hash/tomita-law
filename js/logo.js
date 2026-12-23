/* The Tomita mark, measured from the logo picture. One unit = the width of the blue line.
   The mark is a single unbroken line, and the white space inside it is a maze with one way in. */
window.TL = window.TL || {};
(function () {
  const line = [[2.25,9.5],[0,9.5],[0,0],[9.5,0],[9.5,9.5],[3.75,9.5],[3.75,4],[2,4],[2,2],[7.5,2],[7.5,4],[5.75,4],[5.75,8]];
  /* the walkable route through the white space: in at the gap, round the T, into its heart */
  const route = [[2.75,17],[2.75,6.7],[1,6.7],[1,1],[8.5,1],[8.5,8.5],[4.75,8.5],[4.75,3]];

  /* outline polygon of a right-angled polyline drawn w units wide */
  function outline(pts, w) {
    const h = w / 2, n = pts.length, L = [], R = [];
    const dir = i => { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0]-a[0], b[1]-a[1]); return [(b[0]-a[0])/l, (b[1]-a[1])/l]; };
    for (let i = 0; i < n; i++) {
      const d0 = dir(Math.max(0, i - 1)), d1 = dir(Math.min(n - 2, i));
      const n0 = [-d0[1], d0[0]], n1 = [-d1[1], d1[0]];
      const same = i === 0 || i === n - 1;
      const m = same ? n1 : [n0[0] + n1[0], n0[1] + n1[1]];
      const nn = i === n - 1 ? n0 : m;
      L.push([pts[i][0] + nn[0]*h, pts[i][1] + nn[1]*h]);
      R.push([pts[i][0] - nn[0]*h, pts[i][1] - nn[1]*h]);
    }
    return L.concat(R.reverse());
  }
  const d = 'M' + line.map(p => p.join(' ')).join('L');
  const svg = (cls = '') => `<svg class="mark ${cls}" viewBox="-0.5 -0.5 10.5 10.5" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="miter" pathLength="100"/></svg>`;
  TL.logo = { line, route, outline, svg, d };
})();
