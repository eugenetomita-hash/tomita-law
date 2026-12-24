/* The big picture and everything that moves in it: the plane on its route, the wheel, the flags, the train, the whales, the crane.
   The picture itself is a still. Each moving part is a small window of the same picture, photographed many times (tools/). */
(function () {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, load = {}, img = n => load[n] || (load[n] = (() => { const i = new Image(); i.decoding = 'async'; i.src = `img/${n}.webp`; return i; })()), ok = i => i.complete && i.naturalWidth;
  const NAVY = '#143a7b', RED = '#e8552f', ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  /* x, y in units of the model: 0,0 is the ground in the middle of the ocean */
  const VIEW = TL.view = {
    home: { src: 'pacific', w: 3840, h: 1733, uw: 421, x: u => .5 + u / 421, y: v => .6306 - v * .005224, half: 138, top: 60, pow: 2.1, stops: [-118.4, -66.6, -14.8, 37, 88.8], size: .118,
      parts: { jp: [552, 876, 124, 92, 24, 8, 13], us: [3272, 872, 128, 96, 24, 8, 13], wheel: [2700, 838, 196, 206, 40, 8, 11], crane: [1076, 868, 190, 144, 40, 8, 9], whale: [1680, 1290, 570, 190, 48, 6, 11], train: [0, 934, 560, 84, 40, 4, 26] } },
    strip: { src: 'strip', w: 3840, h: 875, uw: 790, x: u => .5 + u / 790, y: v => .7212 - v * .005515, half: 313, top: 66, pow: 2.3, stops: [-236, -118, 0, 118, 236], size: .078, parts: {} },
  };
  /* height on the route, 0 to 1: it leaves the ground and comes back to it level, the way a plane does */
  const rise = TL.rise = (v, u) => { const a = Math.max(0, 1 - Math.pow(Math.abs(u) / v.half, v.pow)); return a * a * 1.14 / (a + .14); };
  const P = [720, 400, 5, 25]; /* plane sheet: width, height, columns, frames */

  TL.Pano = class {
    constructor(el, kind, o = {}) {
      Object.assign(this, { el, v: VIEW[kind], o, t: o.from ?? -.01, goal: o.from ?? -.01, turn: 0, vel: 0, on: false, hold: 0, cam: null, clock: 0, last: 0, seen: false, fade: 1, rest: 0 });
      this.box = el.querySelector('.view'); this.cv = [...el.querySelectorAll('canvas')]; this.g = this.cv.map(c => c.getContext('2d')); this.plate = img(this.v.src); this.air = img('plane'); for (const k in this.v.parts) img(k);
      this.size = new ResizeObserver(() => this.fit()); this.size.observe(this.box); this.eye = new IntersectionObserver(e => { this.on = e[0].isIntersecting; if (this.on) this.kick(); }, { rootMargin: '80px' }); this.eye.observe(el); for (const i of [this.plate, this.air]) i.addEventListener('load', () => this.fit()); this.fit();
    }
    pt(t) { const v = this.v, u = -v.half + 2 * v.half * t, y = 1 + v.top * rise(v, u); return [v.x(u) * this.W, v.y(y) * this.H]; }
    stop(i) { const v = this.v; return i < 0 ? -.02 : i > 4 ? 1.02 : (v.stops[i] + v.half) / (2 * v.half); }
    fit() {
      const b = this.box.getBoundingClientRect(); if (!b.width) return; const d = Math.min(devicePixelRatio || 1, 3840 / b.width); this.W = Math.round(b.width * d); this.H = Math.round(b.height * d); this.d = d; for (const c of this.cv) if (c.width !== this.W || c.height !== this.H) { c.width = this.W; c.height = this.H; } for (const g of this.g) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; }
      if (ok(this.plate)) { this.g[0].drawImage(this.plate, 0, 0, this.W, this.H); this.drawn = {}; } this.paint(); this.kick();
    }
    /* go to a point of the route */
    fly(t, slow) { this.goal = t; this.slow = slow || 1; if (still) { this.t = t; this.turn = 0; this.paint(); this.follow(true); return; } this.kick(); }
    /* fly the whole route, land, and start again */
    loop(on = true) { if (still) return this.fly(1); this.round = on; if (on) this.fly(1.045, .38); }
    kick() { if (this.run || !this.on) return; this.run = true; this.last = performance.now(); requestAnimationFrame(n => this.step(n)); }
    step(now) {
      if (!this.on || !this.el.isConnected) { this.run = false; if (!this.el.isConnected) { this.size.disconnect(); this.eye.disconnect(); } return; }
      const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.clock += dt; const gap = this.goal - this.t, far = Math.abs(gap) > .004 && !(gap < 0 && gap > -.06 && this.turn < .5), want = far && gap < 0 ? 1 : 0; if (far) this.hold = .7; else this.hold -= dt;
      /* turn first, then fly */
      const to = far ? want : this.hold > 0 ? (this.turn > .5 ? 1 : 0) : 0; this.turn += Math.max(-dt / .95, Math.min(dt / .95, to - this.turn)); const face = 1 - 2 * ease(this.turn), good = far ? Math.max(0, face * Math.sign(gap)) : 1;
      const top = .24 * (this.slow || 1), aim = far ? Math.sign(gap) * Math.min(top, Math.abs(gap) + .012) * good : 0; this.vel += (aim - this.vel) * Math.min(1, dt * (this.t < .06 ? 1.6 : 4.2)); this.t += this.vel * dt; if (!far && Math.abs(this.vel) < .02) this.t += gap * Math.min(1, dt * 3);
      if (this.round && this.t > 1.01) { this.rest += dt; this.fade = Math.max(0, 1 - Math.max(0, this.rest - .2) * 1.3); if (this.rest > 2.8) { this.t = -.01; this.vel = 0; this.fade = 0; this.rest = 0; } } else this.fade = Math.min(1, this.fade + dt * 1.6);
      this.paint(); this.follow(); this.parts(); this.o.tick && this.o.tick(this.t); if (!still) requestAnimationFrame(n => this.step(n)); else this.run = false;
    }
    parts() { if (still || !ok(this.plate) || !this.drawn) return; const s = this.W / this.v.w, g = this.g[0]; for (const k in this.v.parts) { const [x, y, w, h, n, cols, fps] = this.v.parts[k], im = img(k); if (!ok(im)) continue; let f; if (k === 'train') { const a = n / fps, c = this.clock % 19; f = c < 9 ? n - 1 : c < 9 + a ? n - 1 - Math.floor((c - 9) * fps) : c < 19 - a ? 0 : Math.floor((c - 19 + a) * fps); f = Math.max(0, Math.min(n - 1, f)); } else f = Math.floor(this.clock * fps) % n; if (this.drawn[k] === f) continue; if (this.drawn[k] === undefined && k === 'train' && f === n - 1) continue; this.drawn[k] = f; const m = 2; g.drawImage(im, f % cols * w + m, Math.floor(f / cols) * h + m, w - 2 * m, h - 2 * m, (x + m) * s, (y + m) * s, (w - 2 * m) * s, (h - 2 * m) * s); } }
    paint() {
      const g = this.g[1], { W, H, v } = this; if (!W) return; g.clearRect(0, 0, W, H); const k = Math.max(W, 900 * this.d) / 2560, t = Math.max(0, Math.min(1, this.t)), N = 150, line = (a, b) => { g.beginPath(); for (let i = 0; i <= N; i++) { const p = this.pt(a + (b - a) * i / N); i ? g.lineTo(...p) : g.moveTo(...p); } };
      g.lineCap = 'round'; g.lineJoin = 'round'; line(t, 1); g.setLineDash([.1 * k, 12 * k]); g.lineWidth = 3.4 * k; g.strokeStyle = '#5a82bf'; g.stroke(); g.setLineDash([]); const old = this.t > .9 ? Math.min(1, Math.max(0, 2.8 - this.rest) * 1.6) : 1; g.globalAlpha = this.round ? old : 1; if (t > .001) { line(0, t); g.lineWidth = 7 * k; g.strokeStyle = RED; g.stroke(); } g.globalAlpha = 1;
      v.stops.forEach((_, i) => { const s = this.stop(i), [x, y] = this.pt(s), on = this.round ? this.t < .97 && this.t >= s - .02 && this.t < (i < 4 ? this.stop(i + 1) - .02 : 9) : this.o.now === i, r = (on ? 13.5 : 10.5) * k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = (on ? 6 : 4.6) * k; g.strokeStyle = on ? RED : NAVY; g.stroke(); });
      if (!ok(this.air)) return; const p = this.pt(this.t), q = this.pt(this.t + .004), a = Math.atan2(q[1] - p[1], q[0] - p[0]), f = Math.max(0, Math.min(P[3] - 1, Math.round(ease(this.turn) * (P[3] - 1)))), up = rise(v, -v.half + 2 * v.half * Math.max(0, Math.min(1, this.t))), w = Math.max(W * v.size, 122 * this.d) * (.66 + .34 * Math.min(1, up * 1.8)), h = w * P[1] / P[0], bob = still ? 0 : Math.sin(this.clock * 1.25) * 3.2 * k * Math.min(1, up * 3), right = this.turn < .5, tilt = a * ((a < 0) === right ? .8 : .22), flat = Math.abs(1 - 2 * this.turn);
      g.save(); g.globalAlpha = this.round ? this.fade : 1; g.translate(p[0], p[1] - h * (.06 + .13 * (1 - Math.min(1, up * 4))) + bob); g.rotate(tilt * flat); g.drawImage(this.air, f % P[2] * P[0], Math.floor(f / P[2]) * P[1], P[0], P[1], -w / 2, -h / 2, w, h); g.restore();
    }
    /* on a phone the picture is wider than the screen, and the camera stays with the plane */
    follow(now) { const over = this.box.offsetWidth - this.el.clientWidth; if (over < 2) { if (this.cam !== 0) { this.box.style.transform = ''; this.cam = 0; } return; } const x = this.pt(this.t)[0] / this.d, to = Math.max(0, Math.min(over, x - this.el.clientWidth * .5)); this.cam = this.cam === null || now ? to : this.cam + (to - this.cam) * .09; this.box.style.transform = `translate3d(${-this.cam.toFixed(2)}px,0,0)`; }
  };
  TL.pano = (kind, inner = '', cls = '') => `<div class="pano ${kind} ${cls}"><div class="view"><img src="img/${VIEW[kind].src}.webp" width="${VIEW[kind].w}" height="${VIEW[kind].h}" alt="" fetchpriority="high"><canvas aria-hidden="true"></canvas>${inner}<canvas class="air" aria-hidden="true"></canvas></div></div>`;
})();
