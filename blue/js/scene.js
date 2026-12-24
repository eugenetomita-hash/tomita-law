/* One unbroken 3D line. It starts as the logo, then redraws itself for every section and every page.
   The canvas sits in front of the page and is transparent, so the line throws its shadow onto the type. */
TL.scene = async () => {
  const root = document.documentElement, { lerp, clamp, damp, io } = TL.m, canvas = document.getElementById('c'), view = document.getElementById('view'), $ = s => document.querySelector(s);
  const reveal = () => { root.classList.remove('intro-on'); view.querySelectorAll('.hero .rise').forEach(e => e.classList.add('in')); };
  let W = innerWidth, HH = innerHeight, narrow = W < 860, secs = [];
  const top = e => e.getBoundingClientRect().top;

  /* which section is in charge right now, and what the line should be there */
  function where() {
    let s = secs[0]; for (const e of secs) if (top(e) < HH * (secs[0].classList.contains('plain') && e === secs[1] ? .3 : .5)) s = e; // a short hero keeps its drawing until it has scrolled away
    if (!s) return { k: 'dock', wall: 'white' };
    const k = s.dataset.line, wall = s.dataset.wall;
    if (k === 'visas') { const n = s.querySelectorAll('li').length, i = Math.min(n - 1, Math.floor(clamp(-top(s) / (s.offsetHeight - HH)) * n)); return { k: 'v' + i, i, wall, el: s }; }
    if (k === 'stairs') return { k: narrow ? 'dock' : 'stairs', wall, el: s, t: !s.classList.contains('first') ? clamp(-top(s) / (s.offsetHeight - HH)) : root.classList.contains('gl') ? clamp((performance.now() - (s.t0 ??= performance.now() + (st && st.key !== 'stairs' ? 450 : 0)) - 350) / 2600) : 1 };
    return { k, wall, el: s };
  }
  function paint() {
    const w = where(), at = secs.indexOf(w.el); if (root.dataset.wall !== w.wall) root.dataset.wall = w.wall;
    root.classList.toggle('docked', w.k === 'dock');
    secs.forEach((s, j) => {
      if (s.dataset.line === 'visas') { const li = s.querySelectorAll('li'), now = w.el === s ? w.i : at < j ? 0 : li.length - 1; li.forEach((el, i) => { const on = i === now; if (el.classList.contains('on') !== on) { el.classList.toggle('on', on); el.firstElementChild.setAttribute('aria-expanded', String(on)); } }); }
      if (s.dataset.line === 'stairs') s.querySelectorAll('li').forEach((el, i) => el.classList.toggle('on', narrow || at > j || (w.el === s && w.t > (s.classList.contains('first') ? .07 + i * .185 : .06 + i * .15))));
    });
    return w;
  }
  let onPage = () => {};
  function bind() { secs = [...view.querySelectorAll('[data-line]')]; paint(); onPage(); }
  TL.on('page', bind); bind(); addEventListener('scroll', paint, { passive: true });

  let THREE, RoomEnvironment;
  try { THREE = await import('three'); ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js')); } catch (e) { console.warn('3D could not load', e); reveal(); return; }
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { console.warn('No WebGL', e); reveal(); return; }
  root.classList.add('gl');

  const RED = '#153e80', DEEP = '#0c2347', C = h => new THREE.Color(h);
  renderer.setClearColor(0, 0); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(26, 1, 1, 200); cam.position.z = 40;
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .035).texture; scene.environmentIntensity = .5;
  const sun = new THREE.DirectionalLight('#fff', 1.75); sun.position.set(-9, 14, 20); sun.castShadow = true; sun.shadow.mapSize.setScalar(innerWidth < 860 ? 2048 : 4096);
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 14, bottom: -14, near: 1, far: 60 }); sun.shadow.radius = 7; sun.shadow.normalBias = .03; scene.add(sun);
  scene.add(new THREE.HemisphereLight('#fff', '#ccc', .7));
  const wallMat = new THREE.ShadowMaterial({ opacity: .22 }); const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), wallMat); wall.receiveShadow = true; scene.add(wall);

  /* ---------- the line as geometry ----------
     A folded bar: straight pieces with true mitred corners, one width, all in one plane.
     R points go round the bar (square with cut edges). Every corner has two such rings, one for each piece that meets there. */
  const R = 8, CH = .16, RINGS = 420, ring = [[-1, -1 + CH * 2], [-1, 1 - CH * 2], [-1 + CH * 2, 1], [1 - CH * 2, 1], [1, 1 - CH * 2], [1, -1 + CH * 2], [1 - CH * 2, -1], [-1 + CH * 2, -1]];
  const geo = new THREE.BufferGeometry(), P = new Float32Array(RINGS * R * 3), idx = [];
  for (let i = 0; i < RINGS - 1; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + (j + 1) % R, c = a + R, d = b + R; idx.push(a, c, b, b, c, d); }
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setIndex(idx);
  const mat = new THREE.MeshPhysicalMaterial({ color: RED, roughness: .36, clearcoat: .7, clearcoatRoughness: .22, flatShading: true, side: THREE.DoubleSide });
  const bar = new THREE.Mesh(geo, mat); bar.castShadow = true; bar.receiveShadow = true; bar.frustumCulled = false; const grp = new THREE.Group(); grp.add(bar); scene.add(grp);

  /* ---------- one-line drawings, in the logo's own units (0 to 9.5, line one unit wide) ---------- */
  const DRAW = {
    logo: TL.logo.line,
    v0: [[-1.2, 6.4], [10.7, 6.4], [9, 9.4], [.5, 9.4], [-1.2, 6.4], [1.2, 6.4], [1.2, 3.9], [4, 3.9], [4, 6.4], [4, 1.4], [6.8, 1.4], [6.8, 6.4], [6.8, 3.9], [9.4, 3.9], [9.4, 6.4]],    // cargo ship: trade
    v1: [[-1.2, 9.2], [.4, 9.2], [.4, 3.6], [3.6, 3.6], [3.6, 9.2], [5.7, 9.2], [5.7, .4], [9.1, .4], [9.1, 9.2], [10.7, 9.2]],                                       // two offices, one line: transfer
    v1b: [[-1.6, 9.2], [-.4, 9.2], [-.4, 5.4], [1.9, 5.4], [1.9, 9.2], [3.6, 9.2], [3.6, .2], [5.9, .2], [5.9, 9.2], [7.6, 9.2], [7.6, 3.2], [9.9, 3.2], [9.9, 9.2], [11.1, 9.2]], // three offices: blanket
    v2: [[1.2, 6.9], [1.2, .9], [8.3, .9], [8.3, 6.9], [1.2, 6.9], [-.6, 9.2], [10.1, 9.2], [8.3, 6.9]],                                                          // laptop: specialty work
    v3: [[4.75, 2.6], [-.4, .9], [-.4, 7.7], [4.75, 9.4], [9.9, 7.7], [9.9, .9], [4.75, 2.6], [4.75, 9.4]],    // open book: training
    v4: [[3.1, 2.9], [3.1, .6], [6.4, .6], [6.4, 2.9], [9.8, 2.9], [9.8, 9.2], [-.3, 9.2], [-.3, 2.9], [6.9, 2.9]],                                                // suitcase: business trip
    v4w: [[.1, 9.4], [4.6, 9.4], [2.6, 9.4], [2.6, -.4], [2.6, 1.4], [-.4, 1.4], [10, 1.4], [7.6, 1.4], [7.6, 4.6], [6, 4.6], [6, 7.8], [9.2, 7.8], [9.2, 4.6], [7.6, 4.6]],    // crane: installing equipment
    v4t: [[-.7, 9.2], [-.7, 4.6], [2.3, 2.6], [2.3, 4.9], [5.3, 2.6], [5.3, 4.9], [7.3, 4.9], [7.3, -.2], [9.9, -.2], [9.9, 9.2], [-.7, 9.2]],                         // factory visit: training
    v5: [[3.6, 9.2], [3.6, 5.6], [6.1, 5.6], [6.1, 9.2], [9.5, 9.2], [9.5, 3.8], [4.75, -.6], [0, 3.8], [0, 9.2], [2.1, 9.2]],    // house: permanent residence
    v6: [[2.3, 4.6], [4.2, 6.5], [9, 1.7], [9, 9.4], [.5, 9.4], [.5, .4], [6.2, .4]],    // checked box: compliance
    talk: [[2.4, 7], [-.3, 7], [-.3, .3], [9.8, .3], [9.8, 7], [5.4, 7], [2.4, 9.8], [2.4, 6.5]],                                                                  // speech bubble
    money: [[8.7, 1.9], [1.3, 1.9], [1.3, 4.75], [8.2, 4.75], [8.2, 7.6], [1.3, 7.6], [4.75, 7.6], [4.75, 10], [4.75, -1]],    // dollar sign
    scales: [[-.7, 1.7], [1.3, 1.7], [-.6, 6.2], [3.2, 6.2], [1.3, 1.7], [8.2, 1.7], [6.3, 6.2], [10.1, 6.2], [8.2, 1.7], [10.2, 1.7], [4.75, 1.7], [4.75, 9.4], [2, 9.4], [7.5, 9.4]],    // scales
    horn: [[5.2, 7.7], [5.2, 10], [2.7, 10], [2.7, 6.4], [-.4, 6.4], [-.4, 3], [2.7, 3], [9.4, -.4], [9.4, 9.8], [2.7, 6.4], [2.7, 3]],                              // megaphone: news
    folder: [[-.5, 9.7], [-.5, .8], [3.2, .8], [4.4, 2.5], [8.4, 2.5], [8.4, 4.8], [2.01, 4.8], [-.19, 9.2], [8.2, 9.2], [10.4, 4.8], [8.4, 4.8]],    // open folder
    lens: [[10, 10], [6.6, 6.6], [7.8, 3.9], [6.6, 1.2], [3.9, 0], [1.2, 1.2], [0, 3.9], [1.2, 6.6], [3.9, 7.8], [6.6, 6.6]],                                       // magnifier
    pen: [[2, 5.1], [4.5, 7.6], [3.5, 8.6], [-.2, 9.8], [1, 6.1], [7.1, 0], [9.6, 2.5], [4.5, 7.6]],    // pen
  };
  /* the line never bends from one drawing into the next. It runs: out of the old one, round a corner, along the new one */
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const steps = v => { const l = [0]; for (let i = 1; i < v.length; i++) l.push(l[i - 1] + dist(v[i - 1], v[i])); return l; };
  /* the part of a line between two distances along it */
  function part(v, l, a, b) {
    const pt = d => { let i = 1; while (i < v.length - 1 && l[i] < d) i++; const f = clamp((d - l[i - 1]) / (l[i] - l[i - 1] || 1)); return [lerp(v[i - 1][0], v[i][0], f), lerp(v[i - 1][1], v[i][1], f)]; };
    const o = [pt(a)]; for (let i = 0; i < v.length; i++) if (l[i] > a && l[i] < b) o.push(v[i]); o.push(pt(b)); return o;
  }
  const cut = (v, f) => { if (v.length < 2) return v; const l = steps(v); return part(v, l, 0, l[l.length - 1] * f); };
  /* same drawing in another size or place: it simply glides there */
  const alike = (a, b) => a.length === b.length && a.every((p, i) => { if (!i) return true; const q = a[i - 1], u = b[i], w = b[i - 1], m = dist(p, q) * dist(u, w); return !m || ((p[0] - q[0]) * (u[0] - w[0]) + (p[1] - q[1]) * (u[1] - w[1])) / m > .999; });
  function route(a, b, level) { // level: whose height it crosses the page at ('to' or 'from'); otherwise whichever turns least
    const solid = v => v.length > 1 ? v : [v[0], [v[0][0] + .01, v[0][1]]]; a = solid(a); b = solid(b); // a line that has only just begun still has a direction
    if (alike(a, b)) return { a, b };
    const back = v => [...v].reverse(); let best = null;
    for (const p of [a, back(a)]) for (const q of [b, back(b)]) { const d = dist(p[p.length - 1], q[0]); if (!best || d < best.d - 1e-6) best = { d, p, q }; }
    const { p, q } = best, e = p[p.length - 1], f = q[0], turn = (x, y, z) => ((y[0] - x[0]) * (z[0] - y[0]) + (y[1] - x[1]) * (z[1] - y[1])) / (dist(x, y) * dist(y, z) || 1);
    let mid = []; if (Math.min(Math.abs(e[0] - f[0]), Math.abs(e[1] - f[1])) > .4) mid = level === 'to' ? [[e[0], f[1]]] : level === 'from' ? [[f[0], e[1]]] : [[[f[0], e[1]]], [[e[0], f[1]]]].sort((m, n) => turn(p[p.length - 2], e, n[0]) + turn(n[0], f, q[1]) - turn(p[p.length - 2], e, m[0]) - turn(m[0], f, q[1]))[0];
    const v = [...p, ...mid, ...q], l = steps(v), all = l[l.length - 1], la = steps(p).pop(), lb = steps(q).pop(); return { v, l, all, la, lb, gap: all - la - lb };
  }

  /* ---------- place a drawing on the screen, in pixels. "pin" = the section it scrolls with ---------- */
  const LZ = 1.7, DZ = .12, per = z => 2 * Math.tan(13 * Math.PI / 180) * (40 - z) / HH; let unit = 1;
  const wx = px => (px - W / 2) * unit, wy = py => (HH / 2 - py) * unit;
  function build(k, el) {
    const o = { p: [], w: 1, tilt: 1, key: k, el, z: k === 'dock' ? DZ : LZ, pin: null }; const lift = px => { o.z = clamp(px / 430, .26, 1) * LZ; unit = o.unit = per(o.z); }; unit = o.unit = per(o.z);
    if (k === 'long' || k === 'stairs' || k === 'years') {
      let pts;
      if (k === 'long') { const y = HH * (narrow ? .66 : .74); pts = [[-60, y], [W + 60, y]]; o.w = Math.max(9, W * .0125) * unit; o.tilt = .15; }
      else if (k === 'years') {
        const t0 = top(el), b = [...el.querySelectorAll('.bar')].map(x => x.getBoundingClientRect()), open = !!el.querySelector('.segs.open'); pts = [];
        b.forEach((r, i) => { const y = (r.top + r.bottom) / 2 - t0, h = r.height / 2; pts.push([r.left + (i ? h : 0), y], [i === b.length - 1 ? (open ? W + 80 : r.right) : r.right + h, y]); });
        lift(b[0].height * 16); o.w = b[0].height / 2 * unit; o.tilt = .16; o.pin = el;
      } else { const li = [...el.querySelectorAll('li')], x0 = li[0].getBoundingClientRect().left, cw = li[1].getBoundingClientRect().left - x0, rise = HH * .072, y0 = HH * .62; pts = [[-60, y0]];
        for (let i = 0; i < 5; i++) { const y = y0 - i * rise; if (i) pts.push([x0 + cw * i - 14, y + rise], [x0 + cw * i - 14, y]); } pts.push([W + 60, y0 - 4 * rise]); o.w = 7.5 * unit; o.tilt = .12; o.pin = el.querySelector('.pin'); }
      o.p = pts.map(p => [wx(p[0]), wy(p[1])]); return o;
    }
    let cx, cy, px; const art = el && el.querySelector('.art');
    if (k === 'dock') { const m = $('.brand .mark').getBoundingClientRect(); px = m.width; cx = m.left + px / 2; cy = m.top + px / 2; o.tilt = 0; o.flat = 1; }
    else if (art) { const r = art.getBoundingClientRect(); px = Math.min(r.width, r.height); cx = r.left + r.width / 2; cy = r.top + r.height / 2 - top(el); o.pin = el; }
    else if (k === 'logo') { px = narrow ? W * .62 : Math.min(HH * .66, W * .37); cx = narrow ? W * .56 : W * .755; cy = narrow ? HH * .29 : HH * .5; o.pin = el; }
    else if (k === 'talk') { px = narrow ? W * .27 : Math.min(HH * .5, W * .3); cx = narrow ? 22 + W * .135 : W * .77; cy = narrow ? 128 : HH * .45; if (narrow) o.pin = el; }
    else { px = narrow ? Math.min(W * .5, HH * .27) : Math.min(HH * .6, W * .36); cx = narrow ? W * .5 : W * .735; cy = narrow ? HH * .25 : HH * .52; }
    if (k !== 'dock') lift(px);
    const u = px / 10.5, s = DRAW[k === 'dock' ? 'logo' : k] || DRAW.logo; o.w = u * (k === 'dock' ? .5 : .34) * unit; // slimmer than the logo, so the pictures stay light o.c = [wx(cx), wy(cy)];
    o.p = s.map(p => [wx(cx + (p[0] - 4.75) * u), wy(cy + (p[1] - 4.75) * u)]);
    return o;
  }

  let V = [], way = null, st = null, rise = 0, wNow = 1, wFrom = 1, tiltNow = 1, tFrom = 1, mt = 1, dur = 1, cNow = [0, 0], cFrom = [0, 0], dNow = 1, dFrom = 1, zNow = LZ, zFrom = LZ, off = 0, offFrom = 0;
  const pinned = s => s.pin && s.pin.isConnected ? -top(s.pin) * s.unit : 0;
  /* how much of a drawing shows: all of it, except the stairs, which grow with the scroll (or by themselves on their own page) */
  const share = w => w.k !== 'stairs' ? 1 : clamp(w.el.classList.contains('first') ? .1 + w.t * .93 : .13 + w.t * 1.12);
  let hi = 1;
  function go(k, el, d = 1.7) {
    const s = build(k, el), seen = hi < 1 ? cut(V, hi) : V; s.f = k === 'stairs' ? share(where()) : 1; const aim = s.f < 1 ? cut(s.p, s.f) : s.p;
    if (!st) { if (k === 'stairs') hi = s.f; V = s.p; wNow = s.w; tiltNow = s.tilt; cNow = s.c || [0, 0]; dNow = s.flat ? .5 : 1; zNow = s.z; off = pinned(s); mt = 1; }
    else {
      const pad = (v, n) => [...v, ...Array(Math.max(0, n - v.length)).fill(v[v.length - 1])], stay = /^(years|stairs)$/.test(k) && st.key === k && mt >= 1; // stairs to stairs: the steps slide, a new one grows out of the end
      way = stay ? { a: pad(seen, aim.length), b: pad(aim, seen.length) } : route(tidy(seen, 1e-3), aim, k === 'stairs' ? 'to' : st.key === 'stairs' && k !== 'dock' ? 'from' : ''); hi = 1; // it leaves from what you see and arrives at what you will see, so it never jumps
      wFrom = wNow; tFrom = tiltNow; cFrom = [...cNow]; dFrom = dNow; zFrom = zNow; offFrom = off; mt = 0; dur = d; }
    st = s;
  }

  /* drop corners that sit on top of each other */
  function tidy(v, e) { if (v.length < 2) return v; const o = [v[0]]; for (let i = 1; i < v.length; i++) if (dist(o[o.length - 1], v[i]) > e) o.push(v[i]); else if (i === v.length - 1 && o.length > 1) o[o.length - 1] = v[i]; return o; }
  const SHARP = 2.65;
  function shape() {
    const h = wNow, dep = h * 1.1 * dNow, v = tidy(hi < 1 ? cut(V, hi) : V, h * .02), n = v.length; let k = 0;
    if (n < 2) { geo.setDrawRange(0, 0); return; }
    const L = [], X = [], Y = []; for (let i = 0; i < n - 1; i++) { const l = dist(v[i], v[i + 1]) || 1e-6; L.push(l); X.push((v[i + 1][0] - v[i][0]) / l); Y.push((v[i + 1][1] - v[i][1]) / l); }
    /* one ring at p on piece i; left and right edge can be pushed forward to form the mitre */
  /* a loose end: square, with the same cut edge as the long sides */
    const end = (p, i, dir) => { const e = Math.min(CH * 2 * dep, L[i] * .4) * dir, rows = [j => [ring[j][0], ring[j][1], Math.abs(ring[j][1]) === 1 ? -e : 0], j => [ring[j][0], clamp(ring[j][1], -1 + CH * 2, 1 - CH * 2), 0], () => [0, 0, 0]]; if (dir < 0) rows.reverse();
      for (const row of rows) { for (let j = 0; j < R; j++) { const [a, z, f] = row(j), o = (k * R + j) * 3; P[o] = p[0] + X[i] * f - Y[i] * a * h; P[o + 1] = p[1] + Y[i] * f + X[i] * a * h; P[o + 2] = z * dep; } k++; } };
    const put = (p, i, fl, fr) => { for (let j = 0; j < R; j++) { const a = ring[j][0], f = a > 0 ? a * fl : -a * fr, o = (k * R + j) * 3; P[o] = p[0] + X[i] * f - Y[i] * a * h; P[o + 1] = p[1] + Y[i] * f + X[i] * a * h; P[o + 2] = ring[j][1] * dep; } k++; };
    /* where piece a meets piece b: how far the outer edge runs on and the inner edge stops short. Very sharp corners get a flat tip instead of a spike */
    const joint = (a, b) => {
      const c = clamp(X[a] * X[b] + Y[a] * Y[b], -1, 1), left = X[a] * Y[b] - Y[a] * X[b] > 0, f = Math.acos(c) / 2, short = Math.min(L[a], L[b]), top = lerp(1.45, SHARP, clamp(short / (h * 3))), f0 = Math.acos(1 / top), tan = Math.tan(Math.min(f, 1.5707));
      const out = f <= f0 ? h * tan : h * (lerp(top, 1, (f - f0) / (Math.PI / 2 - f0)) - Math.cos(f)) / Math.sin(f), inn = Math.min(h * tan, short * .5); return left ? [-inn, out] : [out, -inn];
    };
    const closed = n > 3 && hi === 1 && dist(v[0], v[n - 1]) < h * .05;
    if (closed) { const j = joint(n - 2, 0); put(v[0], 0, -j[0], -j[1]); } else end(v[0], 0, -1);
    for (let i = 1; i < n - 1; i++) { const j = joint(i - 1, i); put(v[i], i - 1, j[0], j[1]); put(v[i], i, -j[0], -j[1]); }
    const z = n - 2, q = v[n - 1]; if (closed) { const j = joint(z, 0); put(q, z, j[0], j[1]); } else end(q, z, 1);
    geo.setDrawRange(0, (k - 1) * R * 6); geo.attributes.position.needsUpdate = true;
  }

  const colNow = C(RED), colT = C('#fff'), shNow = C(DEEP); wallMat.color.copy(shNow);
  /* for the checks: both ends of the visible line, in pixels, with its width */
  TL.ends = () => { if (V.length < 2) return null; const v = hi < 1 ? cut(V, hi) : V, p = q => [(q[0]) / unit + W / 2, HH / 2 - (q[1] + off) / unit]; return [p(v[0]), p(v[v.length - 1]), key, mt]; };
  let px = 0, py = 0, last = performance.now(), intro = !TL.noIntro, key = '', quality = 1, slow = 0, frames = 0;
  onPage = () => { if (/^(years|stairs)$/.test(key)) key = ''; else if (st && st.pin && !st.pin.isConnected && where().k === key) { const w = where(); go(key, w.el, .6); } };
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now; requestAnimationFrame(frame);
    if (frames++ > 40 && dt > .03) { if (++slow > 50 && quality > .6) { quality -= .2; slow = 0; size(); } } else slow = Math.max(0, slow - .5);
    const w = key === 'stairs' ? paint() : where();
    if (!intro && !root.classList.contains('leaving') && w.k !== key) { key = w.k; go(key, w.el); }
    px = damp(px, TL.pointer.x, 3, dt); py = damp(py, TL.pointer.y, 3, dt);
    if (mt < 1) {
      mt = Math.min(1, mt + dt / dur); if (TL.hold != null) mt = TL.hold;
      const e = io(mt), k = st.w / wFrom; // much thinner or thicker (the logo in the header): change width only while clear of the small drawing
      if (way.a) V = way.a.map((p, i) => [lerp(p[0], way.b[i][0], e), lerp(p[1], way.b[i][1], e)]);
      else { const head = way.la + (way.all - way.la) * io(clamp((mt - .12) / .88)), tail = Math.min((way.all - way.lb) * io(clamp(mt / .7)), head - Math.max(wNow * 6, way.gap * .6) * (1 - io(clamp((mt - .55) / .45)))); V = part(way.v, way.l, Math.max(0, tail), head); }
      if (mt >= 1) { V = st.p; hi = st.f; } rise = way.a ? 0 : Math.sin(Math.PI * e) * .8 * (st.tilt > .3 ? 1 : .3);
      wNow = lerp(wFrom, st.w, way.a ? e : k < .6 ? io(clamp(mt / .55)) : k > 1.7 ? io(clamp((mt - .45) / .55)) : e); tiltNow = lerp(tFrom, st.tilt, e); const c = st.c || cFrom; cNow = [lerp(cFrom[0], c[0], e), lerp(cFrom[1], c[1], e)]; dNow = lerp(dFrom, st.flat ? .5 : 1, e); zNow = lerp(zFrom, st.z, e);
      off = lerp(offFrom, pinned(st), e);
    } else if (st) off = pinned(st);
    if (!intro && mt >= 1) { const want = share(w); hi = damp(hi, want, 7.5, dt); if (Math.abs(hi - want) < .0006) hi = want; }
    root.classList.toggle('settled', !intro && key === 'dock' && w.k === 'dock' && mt >= 1); // once it lands in the header, the crisp flat logo takes over
    shape();
    /* tilt around the drawing's own centre, following the pointer */
    const ry = (px * .13 + Math.sin(now / 3600) * .03 - .16) * tiltNow, rx = (py * .08 + .05) * tiltNow;
    grp.position.set(cNow[0], cNow[1] + off, zNow + rise); bar.position.set(-cNow[0], -cNow[1], 0); grp.rotation.set(rx, ry, 0);
    const k = 1 - Math.exp(-6 * dt); colNow.lerp(colT.set(w.wall === 'white' || intro ? RED : '#efeeec'), k); mat.color.copy(colNow);
    wallMat.opacity = damp(wallMat.opacity, w.k === 'stairs' ? .07 : w.wall === 'white' ? .16 : .36, 5, dt);
    renderer.render(scene, cam); TL.ready = window.__ready = true;
  }
  function size() {
    W = innerWidth; HH = innerHeight; narrow = W < 860; renderer.setPixelRatio(clamp(devicePixelRatio, narrow ? 1 : 1.75, 2.25) * quality); renderer.setSize(W, HH, false);
    cam.aspect = W / HH; cam.updateProjectionMatrix();
    const a = cam.aspect * 10 + 4; sun.shadow.camera.left = -a; sun.shadow.camera.right = a; sun.shadow.camera.updateProjectionMatrix();
    paint(); if (st) { const { key: k, el } = st; if (intro || where().k === k) { st = null; go(k, el); } else key = ''; }
  }
  addEventListener('resize', size); size();
  /* anything that moves the text also moves the line: language, visa length tabs, late fonts */
  const redraw = (d = .5) => { if (st && !intro) { const w = where(); key = w.k; go(key, w.el, d); } };
  TL.on('lang', () => { paint(); redraw(); }); TL.on('shape', () => redraw(.9)); document.fonts.ready.then(() => { if (st && st.key !== 'logo') redraw(.3); });
  requestAnimationFrame(frame);

  if (TL.noIntro) { intro = false; reveal(); return; }
  scrollTo(0, 0);
  const say = $('#intro .rise') && $('#intro .say'); let done = false;
  const finish = () => { if (done) return; done = true; intro = false; const w = where(); key = w.k; if (!st || st.key !== key) go(key, w.el, .9); else if (mt >= 1) hi = 1; reveal(); };
  $('.skip').addEventListener('click', finish); addEventListener('keydown', e => { if (e.key === 'Escape') finish(); }); TL.on('page', finish);
  const step = async (ms, fn) => { if (done) return; fn && fn(); await TL.sleep(ms); };
  if (document.hidden) await new Promise(r => document.addEventListener('visibilitychange', r, { once: true })); // opened in a background tab: play it when someone is looking
  await Promise.race([document.fonts.ready, TL.sleep(1800)]);
  if (done) return; // skipped while the fonts were still loading
  hi = .001; go('long');
  const t0 = performance.now(); (function run() { if (done) return; const t = clamp((performance.now() - t0) / 2100); hi = Math.max(.001, io(t)); if (t < 1) requestAnimationFrame(run); })();
  await step(500); await step(2100, () => say.classList.add('in'));
  await step(260, () => say.classList.add('out'));
  await step(1500, () => go('logo', secs[0], 1.7));
  finish();
};
