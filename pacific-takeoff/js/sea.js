/* The living sea of the big picture. The picture (img/pacific.webp) shows still, empty water; this file adds, on a canvas of its own:
   the little waves, the edge of the water, the light under it, the boats with their reflections and wakes, the whales, and a school of bluefin tuna, which really do swim from Japan to California.
   Every position is worked out from the time alone, so the sea can be stopped at any moment and drawn once as a still. */
(function () {
  const PI = Math.PI, LEVEL = -6, FRONT = 34, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mod = (a, n) => ((a % n) + n) % n;
  /* the same camera that took the picture (tools/shots.js): angle, distance, height it looks at, width and height of the view. gap: how much wider the ocean is.
     ship, sail, sail2, whales, far: where they travel (from, to, speed, place at the start) */
  const VIEW = {
    home: { e: 7, D: 990, y: 25, w: 421, h: 190, gap: 0, box: [.17, .43, .83, .95], waves: 96, ship: [-62, 66, 1.7, -36], sail: [-58, 70, 3.1, 34], sail2: [-46, 68, 2.4, 6], whales: [-96, 104, 2.3, 16], far: [-40, 58, .9, 12], tuna: [-112, 112, 4.2, -62] },
    strip: { e: 6, D: 2200, y: 40, w: 790, h: 180, gap: 175, box: [.09, .5, .91, .99], waves: 170, ship: [-232, 236, 2.6, -120], sail: [-120, 226, 4, 60], sail2: [-210, 150, 3.4, 128], whales: [-262, 262, 3.4, 30], far: [-150, 190, 1.4, -20], tuna: [-282, 282, 6, -110] },
  };
  /* the cut-out pictures (tools/film.js): size, sharpness, frames, columns, the point on the water line, how far away */
  const THING = { ship: [455, 180, 1.5, 1, 1, 220, 166.5, -34], sail: [76, 128, 1.5, 13, 13, 38, 116.6, -12], sail2: [74, 120, 1.5, 13, 13, 37, 109.7, -78], whales: [522, 127, 1, 48, 6, 357, 33.4, FRONT + 5], tuna: [51, 30, 3, 12, 6, 28, 15.9, FRONT + 3] };
  const FLOOR = [[-129, -3.6], [-129, -12], [-123.5, -12.8], [-121.5, -17.5], [-112, -19.5], [-109, -26], [-98, -28.5], [-94, -35.5], [-82, -38], [-77, -44], [-62, -46], [-55, -49.5], [-38, -50.5], [-29, -48], [-21, -47.5], [-14, -43], [-6, -41.5], [1, -44], [7, -44.5], [13, -49], [31, -51], [46, -49.5], [53, -46.5], [66, -46], [72, -40.5], [82, -38], [87, -30], [96, -27], [101, -19.5], [108, -16.5], [113, -10.5], [120, -7.5], [126, -4.9], [131, -4.1], [137, -3.6]];
  const load = {}, pic = n => load[n] || (load[n] = (() => { const i = new Image(); i.decoding = 'async'; i.src = `img/${n}.webp`; return i; })()), ok = i => i.complete && i.naturalWidth;
  /* one soft beam of light, used for all of them */
  let ray; const beam = () => { if (ray) return ray; ray = document.createElement('canvas'); ray.width = 64; ray.height = 128; const g = ray.getContext('2d'), a = g.createLinearGradient(0, 0, 64, 0), b = g.createLinearGradient(0, 0, 0, 128); for (const [p, o] of [[0, 0], [.25, .35], [.5, 1], [.75, .35], [1, 0]]) a.addColorStop(p, `rgba(255,255,255,${o})`); g.fillStyle = a; g.fillRect(0, 0, 64, 128); g.globalCompositeOperation = 'destination-in'; b.addColorStop(0, 'rgba(0,0,0,1)'); b.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = b; g.fillRect(0, 0, 64, 128); return ray; };
  const swell = (x, t) => .46 * Math.sin(x * .24 - t * .62) + .27 * Math.sin(x * .57 + 1 - t * 1.05) + .11 * Math.sin(x * 1.13 + 2 - t * 1.7);
  const shore = z => (z > 20 ? 0 : Math.pow(Math.max(0, -z - 60), 1.5) * .012 + 2.4 * Math.sin(z * .06 + .7) + 1.2 * Math.sin(z * .15) - Math.min(1, (20 - z) / 30) * 1.4);

  TL.Sea = class {
    constructor(cv, kind, redraw) {
      const v = this.v = VIEW[kind], [x0, y0, x1, y1] = v.box, a = v.e * PI / 180; Object.assign(this, { cv, g: cv.getContext('2d'), s: Math.sin(a), c: Math.cos(a), t: 0 });
      cv.sea = this; Object.assign(cv.style, { left: x0 * 100 + '%', top: y0 * 100 + '%', width: (x1 - x0) * 100 + '%', height: (y1 - y0) * 100 + '%', right: 'auto', bottom: 'auto' });
      for (const k in THING) { const i = pic(k); if (!ok(i)) i.addEventListener('load', redraw, { once: true }); }
      /* the little waves: each has its place, its length and its own time to come and go */
      let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) rnd(); this.waves = Array.from({ length: v.waves }, () => { const z = FRONT - 3 - Math.pow(rnd(), 1.5) * 330, wide = (z > -28 ? 104 : 70) + v.gap; return { x: (rnd() * 2 - 1) * wide, z, l: (3 + rnd() * 7) * (1 - z / 300), b: .5 + rnd() * 1.1, p: rnd() * 9, d: 4.5 + rnd() * 5, c: rnd() < .4 ? '#ffffff' : rnd() < .5 ? '#86addf' : '#5585c8', w: .8 + rnd() * .55 }; });
      /* the school: a long, loose oval, nobody on top of anybody else */
      this.fish = []; for (let i = 0; i < 900 && this.fish.length < 24; i++) { const a = rnd() * 2 * PI, q = Math.sqrt(rnd()), x = Math.cos(a) * q * 18.5, y = Math.sin(a) * q * 4.6; if (this.fish.every(f => Math.hypot((f.x - x) * .42, f.y - y) > 1.8)) this.fish.push({ x, y, p: rnd() * 9, s: .8 + rnd() * .35 }); }
    }
    size(W, H, d) { const [x0, y0, x1, y1] = this.v.box, w = Math.round((x1 - x0) * W), h = Math.round((y1 - y0) * H); this.W = W; this.H = H; this.k = Math.max(W, 900 * d) / 2560; if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; } }
    X(x) { const G = this.v.gap; return x + (x < -40 ? -G : x > 40 ? G : x / 40 * G); }
    /* a point of the sea on the screen */
    at(x, y, z) { const v = this.v, h = y - v.y, d = (v.D - h * this.s - z * this.c) / v.D; return [(.5 + x / d / v.w) * this.W, (.5 - (h * this.c - z * this.s) / d / v.h) * this.H, 1 / d]; }
    path(P) { const g = this.g; g.beginPath(); P.forEach((p, i) => { const q = this.at(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); }
    draw(t) {
      const { g, v, W, H, k } = this; if (!W) return; const [x0, y0] = v.box; this.t = t; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.translate(-Math.round(x0 * W), -Math.round(y0 * H)); g.lineCap = 'round'; g.lineJoin = 'round'; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      const boats = this.boats(t); g.save(); g.beginPath(); g.rect(0, 0, W, this.at(0, LEVEL, FRONT - .5)[1]); g.clip(); boats.forEach(b => this.mirror(b)); g.restore();
      this.ripples(t); boats.forEach(b => { this.wake(b); this.boat(b); }); this.surf(t); this.under(t); this.edge(t); g.globalAlpha = 1;
    }
    /* ---- where everything is at time t ---- */
    boats(t) {
      const v = this.v, out = [], once = (n, k, o) => { const [a, b, s, at] = v[n], T = (b - a) / s + 5, u = mod((k > 0 ? at - a : b - at) / s + t, T), E = (b - a) / s, x = q => k > 0 ? a + s * q : b - s * q; return u > E ? null : { x: x(u), s, dir: k, alpha: smooth(0, 8, u) * smooth(E, E - 9, u), back: q => u - q < 0 ? null : x(u - q), ...o }; };
      const tack = (n, o) => { const [a, b, s, at] = v[n], L = (b - a) / s, R = 3.4, T = 2 * (L + R), pos = q => { q = mod(q, T); if (q < L) return [a + s * q, 0]; if (q < L + R) { const u = (q - L) / R; return [b + s * R / PI * Math.sin(PI * u), u]; } if (q < 2 * L + R) return [b - s * (q - L - R), 1]; const u = (q - 2 * L - R) / R; return [a - s * R / PI * Math.sin(PI * u), 1 - u]; }, t0 = (at - a) / s + t, p = pos(t0); return { x: p[0], turn: p[1], s, dir: p[1] < .5 ? 1 : -1, alpha: 1, back: q => pos(t0 - q)[0], ...o }; };
      const far = once('far', -1, { n: 'ship', z: -250, scale: .34, haze: .42, roll: 0, bob: 0, len: 0 }); if (far) out.push(far);
      out.push(tack('sail2', { n: 'sail2', scale: 1, roll: .022 * Math.sin(t * .9 + 1), bob: .22 * Math.sin(t * 1.1), len: 3.6 }));
      const ship = once('ship', 1, { n: 'ship', scale: 1, roll: .0035 * Math.sin(t * .55), bob: .14 * Math.sin(t * .6), len: 23.5 }); if (ship) out.push(ship);
      out.push(tack('sail', { n: 'sail', scale: 1, roll: .026 * Math.sin(t * .8), bob: .26 * Math.sin(t * 1.05 + 2), len: 3.6 }));
      return out;
    }
    /* ---- boats ---- */
    spot(b) { const T = THING[b.n], im = pic(b.n); if (!ok(im)) return null; const [w, h, k, n, cols, ox, oy, z] = T, p = this.at(b.x, LEVEL + b.bob, b.z ?? z), home = VIEW.home, d = 990 / (990 + 31 * Math.sin(7 * PI / 180) - z * Math.cos(7 * PI / 180)), m = (this.W / this.v.w * p[2]) / (3840 / home.w * d) * b.scale, f = Math.round(smooth(0, 1, b.turn || 0) * (n - 1)); return { im, w, h, k, ox, oy, m, x: p[0], y: p[1], sx: f % cols * w * k, sy: Math.floor(f / cols) * h * k, a: b.alpha * (b.haze || 1), flip: b.n === 'ship' && b.dir < 0 }; }
    boat(b) { const s = this.spot(b), g = this.g; if (!s || s.a < .01) return; g.save(); g.globalAlpha = s.a; g.translate(s.x, s.y); if (s.flip) g.scale(-1, 1); g.rotate(b.roll); g.drawImage(s.im, s.sx, s.sy, s.w * s.k, s.h * s.k, -s.ox * s.m, -s.oy * s.m, s.w * s.m, s.h * s.m); g.restore(); }
    /* the picture of the boat upside down in the water, broken up by the waves */
    mirror(b) {
      const s = this.spot(b), g = this.g; if (!s || b.haze) return; const L = s.oy * s.m * .66, step = Math.max(2, Math.round(2.4 * this.k)), n = Math.floor(L / step), src = s.oy * s.k / n, y0 = Math.round(s.y); if (n < 3) return;
      for (let i = 0; i < n; i++) { const a = i / n, dx = (Math.sin(this.t * 1.7 + i * .85) * .8 + Math.sin(this.t * 2.6 - i * 1.9) * .5) * this.k * (1 + 5 * a); g.globalAlpha = s.a * .4 * Math.pow(1 - a, 1.3); g.drawImage(s.im, s.sx, s.sy + s.oy * s.k - src * (i + 1), s.w * s.k, src, s.x - s.ox * s.m + dx, y0 + i * step, s.w * s.m, step); }
    }
    /* foam stays where the boat left it, spreads and fades. A few short lines run along the hull */
    wake(b) {
      if (b.haze || !b.len) return; const { g, k } = this, z = THING[b.n][7], big = b.len > 9, A = big ? 15 : 5, gap = big ? .55 : .4, n = Math.floor(A / gap);
      for (let j = 0; j < n; j++) { const age = mod(this.t, gap) + j * gap, id = Math.floor(this.t / gap) - j, x = b.back(age), r = mod(id * 7.31, 1), q = mod(id * 3.77, 1); if (x === null) continue; const f = age / A, sx = x - b.dir * b.len, w = (big ? 1.4 : .4) + age * (big ? .42 : .34), l = (big ? 2.6 : .9) * (.6 + r) * (1 + f); for (const e of [1, -1]) { if (e < 0 && r > .75) continue; g.globalAlpha = b.alpha * (1 - f) * (1 - f) * (e > 0 ? .95 : .7); this.path([[sx - l, LEVEL, z + e * w * (.7 + .5 * q)], [sx, LEVEL, z + e * w * (.7 + .5 * q) + .5], [sx + l, LEVEL, z + e * w * (.7 + .5 * q)]]); g.lineWidth = (big ? 1.9 : 1.4) * k * (1 - f * .5); g.strokeStyle = id % 3 ? '#ffffff' : '#7ba5dd'; g.stroke(); } }
      if (big) { for (let j = 0; j < 9; j++) { const u = mod(j / 9 - this.t * .05, 1), x = b.x + b.len * (1.9 * u - .95), l = 1.6 + 1.3 * Math.sin(j * 2.3); g.globalAlpha = b.alpha * .9 * Math.sin(PI * u); this.path([[x - l, LEVEL, z + 5], [x + l, LEVEL, z + 5.4]]); g.lineWidth = 1.7 * k; g.strokeStyle = '#ffffff'; g.stroke(); } /* the bow wave */ for (let j = 0; j < 3; j++) { const u = mod(this.t * .3 + j / 3, 1), x = b.x + b.len - 1 - 9 * u; g.globalAlpha = b.alpha * (1 - u) * .95; this.path([[x + 2.2, LEVEL, z + 3.4 + 5 * u], [x, LEVEL + .25 * (1 - u), z + 5 + 7 * u], [x - 3.4, LEVEL, z + 6 + 9 * u]]); g.lineWidth = 2 * k; g.strokeStyle = '#ffffff'; g.stroke(); } }
    }
    /* ---- water ---- */
    ripples(t) { const { g, k } = this; for (const w of this.waves) { const u = mod(t / w.d + w.p, 1), n = Math.floor(t / w.d + w.p), x = w.x + mod(n * 5.3, 9) - 4.5 + u * w.d * .55, a = Math.sin(PI * u), l = w.l * (.72 + .28 * a) / 2, y = LEVEL + .06; g.globalAlpha = a * a * clamp(1 + w.z / 330, .12, 1); const p = this.at(x - l, y, w.z), q = this.at(x, y + w.b * .22, w.z - w.b * 1.4), r = this.at(x + l, y, w.z); g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(q[0], q[1], r[0], r[1]); g.lineWidth = w.w * 1.25 * k; g.strokeStyle = w.c; g.stroke(); } }
    /* small waves running up the beach */
    surf(t) { const { g, k, v } = this; for (const [a, b] of [[30, -26], [-176, -262]]) for (let j = 0; j < 3; j++) { const u = mod(t / 7.5 + j / 3, 1), off = 6.5 * Math.pow(1 - u, 1.4) - .4, P = []; for (let z = a; z >= b; z -= 3) P.push([v.gap + 123 + shore(z) - off - .5 * Math.sin(z * .32 + j * 2), LEVEL + .1, z]); g.globalAlpha = Math.sin(PI * Math.pow(u, .8)) * (a > 0 ? .95 : .6); this.path(P); g.lineWidth = 2 * k; g.strokeStyle = '#ffffff'; g.stroke(); } }
    /* everything below the edge: light and whales, never outside the cut */
    under(t) {
      const { g, v, W, H } = this; g.save(); this.path([[this.X(-129), LEVEL - .6, FRONT], ...FLOOR.slice(1, -3).map(([x, y]) => [this.X(x), y, FRONT]), [this.X(123), LEVEL - .6, FRONT]]); g.closePath(); g.clip();
      const top = this.at(0, LEVEL, FRONT)[1], low = this.at(0, -52, FRONT)[1], u = W / v.w, n = v.gap ? 9 : 6, span = 2 * (112 + v.gap); for (let i = 0; i < n; i++) { const x = -span / 2 + span * (i + .5) / n + 7 * Math.sin(t * .07 + i * 2.1), w = (15 + 9 * Math.sin(i * 1.9 + 1)) * (1 + .15 * Math.sin(t * .19 + i)), a = .2 + .15 * Math.sin(t * .23 + i * 1.7); g.save(); g.globalAlpha = a; g.transform(1, 0, -.3, 1, W / 2 + x * u, top); g.drawImage(beam(), -w * u / 2, 0, w * u, (low - top) * (.8 + .2 * Math.sin(i * 3))); g.restore(); }
      const T = THING.whales, im = pic('whales'); if (ok(im)) { const [w, h, , n, cols, ox, oy, z] = T, [a, b, s, at] = v.whales, E = (b - a) / s, q = mod((at - a) / s + t, E + 6), x = a + s * q, p = this.at(x, -25 + 1.5 * Math.sin(t * .21), z), m = (W / v.w * p[2]) / (3840 / 421 * 990 / (990 + 50 * Math.sin(7 * PI / 180) - z * Math.cos(7 * PI / 180))), f = Math.floor(t * 9) % n; if (q < E) { g.save(); g.globalAlpha = smooth(0, 13, q) * smooth(E, E - 13, q); g.translate(p[0], p[1]); g.rotate(-.026 * Math.cos(t * .21)); g.drawImage(im, f % cols * w, Math.floor(f / cols) * h, w, h, -ox * m, -oy * m, w * m, h * m); g.restore(); } }
      { const im = pic('tuna'); if (ok(im)) { const [w, h, r, n, cols, ox, oy, z] = THING.tuna, [a, b, s, at] = v.tuna, E = (b - a) / s, q = mod((at - a) / s + t, E + 9), m0 = (W / v.w) / (3840 / 421); if (q < E) for (const f of this.fish) { const x = a + s * q + f.x + 1.3 * Math.sin(t * .37 + f.p * 3), c = -15.5 + 1.6 * Math.sin(t * .16 + f.x * .05), y = c + f.y + .5 * Math.sin(t * .55 + f.p * 5), p = this.at(x, y, z), m = m0 * f.s, i = Math.floor(t * 13 + f.p * 9) % n; g.save(); g.globalAlpha = .92 * smooth(a - 6, a + 22, x) * smooth(b + 6, b - 22, x); g.translate(p[0], p[1]); g.rotate(-.05 * Math.cos(t * .55 + f.p * 5)); g.drawImage(im, i % cols * w * r, Math.floor(i / cols) * h * r, w * r, h * r, -ox * m, -oy * m, w * m, h * m); g.restore(); } } }
      g.restore();
    }
    /* the edge of the water, where the sea is cut open */
    edge(t) {
      const { g, k } = this, a = this.X(-128.8), b = this.X(123.2), n = Math.round((b - a) / .7), P = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; P.push([x, LEVEL + swell(x, t) * smooth(b, b - 9, x), FRONT]); }
      const y0 = this.at(0, LEVEL - 1.3, FRONT)[1], y1 = this.at(0, LEVEL - 4.6, FRONT)[1], gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(208,234,254,1)'); gr.addColorStop(1, 'rgba(208,234,254,0)'); g.globalAlpha = 1; this.path([...P, [this.X(117), LEVEL - 4.6, FRONT], [a, LEVEL - 4.6, FRONT]]); g.closePath(); g.fillStyle = gr; g.fill();
      this.path(P.map(p => [p[0], p[1] - .55, p[2]])); g.lineWidth = 2 * k; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke(); this.path(P); g.lineWidth = 1.8 * k; g.strokeStyle = '#3f70b8'; g.stroke();
    }
  };

  /* the water at the end of the page: its edge, the light, the whales and the floor */
  TL.Deep = class {
    constructor(el) { this.el = el; this.cv = el.querySelector('canvas'); this.g = this.cv.getContext('2d'); this.t = 0; TL.motion.all.add(this); new ResizeObserver(() => this.fit()).observe(el); new IntersectionObserver(e => { this.on = e[0].isIntersecting; this.kick(); }, { rootMargin: '60px' }).observe(el); const i = pic('whales'); if (!ok(i)) i.addEventListener('load', () => this.draw(), { once: true }); }
    fit() { const b = this.el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!b.width) return; this.d = d; this.cv.width = Math.round(b.width * d); this.cv.height = Math.round(b.height * d); this.draw(); }
    moved() { TL.motion.on ? this.kick() : this.draw(); }
    kick() { if (this.run || !this.on || !TL.motion.on) return; this.run = true; let last = performance.now(); const f = n => { if (!this.on || !TL.motion.on || !this.el.isConnected) { this.run = false; if (!this.el.isConnected) TL.motion.all.delete(this); return; } this.t += Math.min(.05, (n - last) / 1000); last = n; this.draw(); requestAnimationFrame(f); }; requestAnimationFrame(f); }
    draw() {
      const { g, t, d } = this, W = this.cv.width, H = this.cv.height, k = Math.max(W, 900 * d) / 2560, u = Math.max(W / 421, 3.1 * d), n = W / u; if (!W) return; g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round';
      for (let i = 0; i < 6; i++) { const x = W * (i + .5) / 6 + 40 * k * Math.sin(t * .07 + i * 2.1), w = (190 + 110 * Math.sin(i * 1.9 + 1)) * k; g.save(); g.globalAlpha = .3 + .18 * Math.sin(t * .23 + i * 1.7); g.transform(1, 0, -.3, 1, x + H * .12, 0); g.drawImage(beam(), -w / 2, 0, w, H * (.8 + .15 * Math.sin(i * 3))); g.restore(); }
      const P = []; for (let x = 0; x <= n + 1; x += .8) P.push([x * u, 16 * k + swell(x * .62, t * .8) * u * 1.25]); const line = dy => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1] + dy) : g.moveTo(p[0], p[1] + dy)); };
      line(0); g.lineTo(W, 0); g.lineTo(0, 0); g.closePath(); g.globalAlpha = 1; g.fillStyle = '#fff'; g.fill(); line(3.2 * k); g.lineWidth = 2.6 * k; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); line(0); g.lineWidth = 2.4 * k; g.strokeStyle = '#3f70b8'; g.stroke();
      /* the whales, low, where there are no words */
      const floor = Math.min(78 * k + 26 * d, H * .16), im = pic('whales'); if (ok(im)) { const [w, h, , nf, cols, ox, oy] = THING.whales, m = Math.max(W / 3840 * 1.45, .56 * d), len = W + w * m * 1.5, q = mod(t * 21 * k + len * .74, len) - w * m * .4, y = H - floor - 104 * m + 9 * k * Math.sin(t * .21), f = Math.floor(t * 9) % nf; g.save(); g.translate(q, y); g.rotate(-.026 * Math.cos(t * .21)); g.drawImage(im, f % cols * w, Math.floor(f / cols) * h, w, h, -ox * m, -oy * m, w * m, h * m); g.restore(); }
      /* the floor, cut like the coast in the big picture */
      const F = [[0, .72], [.05, .6], [.085, .62], [.12, .4], [.2, .36], [.235, .2], [.31, .16], [.36, .3], [.42, .34], [.47, .55], [.53, .58], [.58, .42], [.66, .38], [.7, .2], [.78, .17], [.83, .33], [.89, .37], [.93, .58], [1, .66]]; g.beginPath(); g.moveTo(-9, H + 9); F.forEach(([x, y]) => g.lineTo(x === 0 ? -9 : x === 1 ? W + 9 : x * W, H - floor * (.2 + .9 * y))); g.lineTo(W + 9, H + 9); g.closePath(); g.fillStyle = '#e6edf9'; g.fill(); g.lineWidth = 2.4 * k; g.strokeStyle = '#153e80'; g.stroke();
    }
  };
})();
