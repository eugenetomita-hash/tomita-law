/* The big picture and everything that moves in it: the plane on its route, the wheel, the flags, the train, the crane. The sea is in sea.js.
   The picture itself is a still. Each moving part is a small window of the same picture, photographed many times (tools/). */
(function () {
  const load = {}, img = n => load[n] || (load[n] = (() => { const i = new Image(); i.decoding = 'async'; i.src = `img/${n}.webp`; return i; })()), ok = i => i.complete && i.naturalWidth;
  const NAVY = '#143a7b', RED = '#e8552f', ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  /* x, y in units of the model: 0,0 is the ground in the middle of the ocean. land: the runway. sea: the water below the plane */
  const VIEW = TL.view = {
    home: { src: 'pacific', w: 3840, h: 1733, uw: 421, x: u => .5 + u / 421, y: v => .6306 - v * .005224, half: 150, halt: 40, top: 60, pow: 2.2, land: -4.1, sea: -9.6, stops: [-118.4, -66.6, -14.8, 37, 88.8], size: .126,
      parts: { jp: [570, 857, 124, 92, 24, 8, 13], us: [3272, 853, 128, 96, 24, 8, 13], wheel: [2700, 838, 196, 206, 40, 8, 11], crane: [1076, 868, 190, 144, 40, 8, 9], train: [0, 934, 560, 84, 40, 4, 26] } },
    strip: { src: 'strip', w: 3840, h: 875, uw: 790, x: u => .5 + u / 790, y: v => .7212 - v * .005515, half: 325, halt: 20, top: 66, pow: 2.4, land: -3.8, sea: -8.6, stops: [-236, -118, 0, 118, 236], size: .082, parts: {} },
  };
  /* height of the route: it leaves the runway level and comes back to it level, the way a plane does */
  const rise = (v, u) => { const a = Math.max(0, 1 - Math.pow(Math.abs(u) / v.half, v.pow)); return a * a * 1.14 / (a + .14); };
  TL.route = (v, u) => v.land + (v.top + 1 - v.land) * rise(v, u);
  const TURN = [720, 400, 5, 25], GLIDE = [900, 500, 4, 16]; /* sheets of the plane: width, height, columns, frames */

  /* moving pictures can be stopped by anyone, on every page. The choice is kept */
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), kept = TL.store.get('tl-motion'), all = new Set(), M = TL.motion = { all, on: kept ? kept === 'on' : !calm.matches, set(v) { M.on = v; TL.store.set('tl-motion', v ? 'on' : 'off'); mark(); all.forEach(p => p.moved()); } };
  const mark = () => { document.documentElement.classList.toggle('calm', !M.on); document.querySelectorAll('[data-motion]').forEach(b => { b.dataset.motion = M.on ? 'on' : 'off'; b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${M.on ? '<path d="M8 5V19M16 5V19"/>' : '<path class="f" d="M8 5L19 12L8 19Z"/>'}</svg><span class="mt">${M.on ? TL.L('動きを止める', 'Stop motion') : TL.L('動かす', 'Play motion')}</span>`; }); };
  addEventListener('click', e => { if (e.target.closest('[data-motion]')) M.set(!M.on); }); mark();

  TL.Pano = class {
    constructor(el, kind, o = {}) {
      Object.assign(this, { el, v: VIEW[kind], o, t: 0, goal: 0, turn: 0, vel: 0, on: false, hold: 0, cam: null, clock: 0, last: 0, rest: 0, line: 1, puffs: [], rings: [] });
      this.t = this.goal = o.from ?? this.stop(-2); this.box = el.querySelector('.view'); this.cv = [...el.querySelectorAll('canvas:not(.sea)')]; this.sea = new TL.Sea(el.querySelector('.sea'), kind, () => this.sea.draw(this.clock)); this.g = this.cv.map(c => c.getContext('2d')); this.plate = img(this.v.src); this.air = img('plane'); this.low = img('glide'); if (M.on) for (const k in this.v.parts) img(k); all.add(this); mark();
      this.size = new ResizeObserver(() => this.fit()); this.size.observe(this.box); this.eye = new IntersectionObserver(e => { this.on = e[0].isIntersecting; if (this.on) this.kick(); }, { rootMargin: '80px' }); this.eye.observe(el); for (const i of [this.plate, this.air, this.low]) i.addEventListener('load', () => this.fit()); this.fit();
    }
    u(t) { return -this.v.half + 2 * this.v.half * t; }
    at(u) { return (u + this.v.half) / (2 * this.v.half); }
    pt(t) { const v = this.v, u = this.u(t); return [v.x(u) * this.W, v.y(TL.route(v, u)) * this.H]; }
    /* 0 to 4: the five steps. Before them the runway in Tokyo (-1, and -2 further back), after them the runway in Los Angeles */
    stop(i) { const v = this.v; return i < 0 ? this.at(-v.half + 24 * i) : i > 4 ? this.at(v.half + v.halt) : this.at(v.stops[i]); }
    fit() {
      const b = this.box.getBoundingClientRect(); if (!b.width) return; const d = Math.min(devicePixelRatio || 1, 3840 / b.width); this.W = Math.round(b.width * d); this.H = Math.round(b.height * d); this.d = d; for (const c of this.cv) if (c.width !== this.W || c.height !== this.H) { c.width = this.W; c.height = this.H; } this.sea.size(this.W, this.H, d); this.sea.draw(this.clock); for (const g of this.g) { g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; }
      if (ok(this.plate)) { this.g[0].drawImage(this.plate, 0, 0, this.W, this.H); this.drawn = {}; } this.paint(); this.follow(true); this.kick();
    }
    /* go to a point of the route */
    fly(t, slow) { this.goal = t; this.slow = slow || 1; this.line = 1; this.rest = 0; if (this.round) { this.round = false; this.vel = Math.min(this.vel, .12); } if (!M.on) return this.rest0(); this.kick(); }
    /* the whole flight, again and again: roll, take off, land, stop, taxi away */
    loop() { this.round = true; this.goal = 9; this.rest = 0; if (!M.on) return this.rest0(); this.kick(); }
    /* standing still: the plane where it belongs, no movement */
    rest0() { this.t = this.round ? this.at(12) : clamp(this.goal, this.stop(-2), this.stop(9)); this.turn = 0; this.vel = 0; this.line = 1; this.puffs = []; this.rings = []; this.paint(); this.follow(true); this.o.tick && this.o.tick(this.t); }
    moved() { if (M.on) { for (const k in this.v.parts) img(k); this.kick(); } else this.rest0(); }
    kick() { if (this.run || !this.on || !M.on) return; this.run = true; this.last = performance.now(); requestAnimationFrame(n => this.step(n)); }
    step(now) {
      if (!this.on || !M.on || !this.el.isConnected) { this.run = false; if (!this.el.isConnected) { this.size.disconnect(); this.eye.disconnect(); all.delete(this); } return; }
      const dt = Math.min(.05, (now - this.last) / 1000), was = this.t; this.last = now; this.clock += dt;
      if (this.round) this.tour(dt); else this.steer(dt);
      const a = this.v.half, u0 = this.u(was), u1 = this.u(this.t); if (u0 < a - 5 && u1 >= a - 5 && u1 - u0 < 9) for (let i = 0; i < 7; i++) this.puffs.push({ u: u1 - 3 - i * .8, t: this.clock + i * .035, s: .7 + (i * 37 % 10) / 14 }); this.v.stops.forEach((s, i) => { if (u0 < s && u1 >= s && u1 - s < 9) this.rings.push({ i, t: this.clock }); });
      this.sea.draw(this.clock); this.paint(); this.follow(); this.parts(); this.o.tick && this.o.tick(this.t); requestAnimationFrame(n => this.step(n));
    }
    tour(dt) {
      if (this.turn > 0) { this.turn = Math.max(0, this.turn - dt / .95); this.vel = 0; return; }
      const a = this.v.half, u = this.u(this.t), end = a + 40, out = this.v.uw / 2 + 26; let s = 26;
      if (u < -a) s = Math.sqrt(30 + 676 * clamp((u + out) / (out - a))); else if (u > a && u < end && !this.rest) s = Math.sqrt(4 + 640 * clamp((end - u) / (end - a))); else if (u >= end || this.rest) { this.rest += dt; s = this.rest < 3.2 ? 0 : Math.min(15, (this.rest - 3.2) * 5); this.line = clamp((6.4 - this.rest) * 1.2); }
      if (u > out) { this.t = this.at(-out); this.rest = 0; this.line = 0; this.vel = 0; return; } if (u < 0) this.line = 1; this.vel = s / (2 * a); this.t += this.vel * dt;
    }
    steer(dt) {
      const gap = this.goal - this.t, far = Math.abs(gap) > .004 && !(gap < 0 && gap > -.06 && this.turn < .5), want = far && gap < 0 ? 1 : 0; if (far) this.hold = .7; else this.hold -= dt;
      /* turn first, then fly */
      const to = far ? want : this.hold > 0 ? (this.turn > .5 ? 1 : 0) : 0; this.turn += Math.max(-dt / .95, Math.min(dt / .95, to - this.turn)); const face = 1 - 2 * ease(this.turn), good = far ? Math.max(0, face * Math.sign(gap)) : 1;
      const aim = far ? Math.sign(gap) * Math.min(.24 * (this.slow || 1), Math.abs(gap) + .012) * good : 0; this.vel += (aim - this.vel) * Math.min(1, dt * (Math.abs(this.u(this.t)) > this.v.half - 6 ? 1.5 : 4.2)); this.t += this.vel * dt; if (!far && Math.abs(this.vel) < .02) this.t += gap * Math.min(1, dt * 3);
    }
    parts() { if (!ok(this.plate) || !this.drawn) return; const s = this.W / this.v.w, g = this.g[0]; for (const k in this.v.parts) { const [x, y, w, h, n, cols, fps] = this.v.parts[k], im = img(k); if (!ok(im)) continue; let f; if (k === 'train') { const a = n / fps, c = this.clock % 19; f = c < 9 ? n - 1 : c < 9 + a ? n - 1 - Math.floor((c - 9) * fps) : c < 19 - a ? 0 : Math.floor((c - 19 + a) * fps); f = Math.max(0, Math.min(n - 1, f)); } else f = Math.floor(this.clock * fps) % n; if (this.drawn[k] === f) continue; if (this.drawn[k] === undefined && k === 'train' && f === n - 1) continue; this.drawn[k] = f; const m = 2; g.drawImage(im, f % cols * w + m, Math.floor(f / cols) * h + m, w - 2 * m, h - 2 * m, (x + m) * s, (y + m) * s, (w - 2 * m) * s, (h - 2 * m) * s); } }
    paint() {
      const g = this.g[1], { W, H, v } = this; if (!W) return; g.clearRect(0, 0, W, H); const k = Math.max(W, 900 * this.d) / 2560, t = clamp(this.t), N = 150, line = (a, b) => { g.beginPath(); for (let i = 0; i <= N; i++) { const p = this.pt(a + (b - a) * i / N); i ? g.lineTo(...p) : g.moveTo(...p); } };
      /* the route: dots ahead, a red line behind */
      g.lineCap = 'round'; g.lineJoin = 'round'; const done = this.line > 0 && t > .001 ? t : 0; line(this.line < 1 ? 0 : t, 1); g.setLineDash([.1 * k, 12 * k]); g.lineWidth = 3.4 * k; g.strokeStyle = '#5a82bf'; g.stroke(); g.setLineDash([]); if (done) { g.globalAlpha = this.line; line(0, t); g.lineWidth = 7 * k; g.strokeStyle = RED; g.stroke(); g.globalAlpha = 1; }
      const here = this.now = this.round && !M.on ? -1 : this.round ? v.stops.reduce((a, s, i) => t < 1 && this.t >= this.at(s) - .025 ? i : a, -1) : this.o.now ?? -1;
      v.stops.forEach((s, i) => { const [x, y] = this.pt(this.at(s)), on = here === i, r = (on ? 13.5 : 10.5) * k; g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = (on ? 6 : 4.6) * k; g.strokeStyle = on ? RED : NAVY; g.stroke(); });
      this.rings = this.rings.filter(r => { const a = (this.clock - r.t) / 1; if (a > 1) return false; const [x, y] = this.pt(this.at(v.stops[r.i])); g.beginPath(); g.arc(x, y, (12 + 34 * (1 - Math.pow(1 - a, 3))) * k, 0, 7); g.lineWidth = 3.5 * k * (1 - a); g.strokeStyle = RED; g.globalAlpha = 1 - a; g.stroke(); g.globalAlpha = 1; return true; });
      if (!ok(this.air) && !ok(this.low)) return;
      const u = this.u(this.t), up = rise(v, u), p = this.pt(this.t), q = this.pt(this.t + .004), a = Math.atan2(q[1] - p[1], q[0] - p[0]), full = Math.max(W * v.size, 126 * this.d), w = full * (.74 + .26 * smooth(0, .5, up)), h = w / 1.8, low = 1 - smooth(.05, .3, up), gnd = 1 - smooth(0, .09, up), bob = M.on ? Math.sin(this.clock * 1.25) * 3.2 * k * smooth(.1, .4, up) : 0;
      /* its shadow: on the runway, then small and pale on the sea */
      { const land = smooth(v.half - 30, v.half - 14, Math.abs(u)), y = v.y(v.land * land + v.sea * (1 - land)) * H, sw = w * (.43 - .13 * up), sh = Math.max(2 * this.d, w * (.021 - .004 * up)), al = .34 * (1 - up) + .1; g.save(); g.translate(p[0] - w * .02, y); g.scale(1, sh / sw); const gr = g.createRadialGradient(0, 0, 0, 0, 0, sw); gr.addColorStop(0, `rgba(20,58,123,${al})`); gr.addColorStop(.55, `rgba(20,58,123,${al * .75})`); gr.addColorStop(1, 'rgba(20,58,123,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, sw, 0, 7); g.fill(); g.restore(); }
      /* a little smoke when the wheels touch */
      this.puffs = this.puffs.filter(f => { const b = (this.clock - f.t) / 1.15; if (b > 1) return false; if (b < 0) return true; const e = 1 - Math.pow(1 - b, 2); g.beginPath(); g.ellipse(v.x(f.u - 5 * e) * W, v.y(v.land + .5 + 2.6 * e * f.s) * H, w * (.012 + .05 * e * f.s), w * (.009 + .03 * e * f.s), 0, 0, 7); g.fillStyle = `rgba(126,160,210,${.42 * (1 - b)})`; g.fill(); return true; });
      /* nose up when it climbs and just before it lands, level on the ground */
      const right = this.turn < .5, climb = (a < 0) === right, flare = right && u > 0 ? -.075 * smooth(.42, .1, up) * smooth(0, .035, up) : 0, tilt = climb ? a * (.24 * smooth(0, .02, up) + .58 * smooth(.03, .24, up)) : a * .2 * smooth(.1, .5, up) + flare, flat = Math.abs(1 - 2 * this.turn), turned = this.turn > .001 || !ok(this.low);
      g.save(); g.translate(p[0], p[1] - h * (.06 + .101 * gnd + .03 * low * (1 - gnd)) + bob); /* it turns around its main wheels while they are on the ground */ const px = -w * .043 * gnd, py = h * .155 * gnd; g.translate(px, py); g.rotate(tilt * flat); g.translate(-px, -py);
      const [fw, fh, fc, fn] = turned ? TURN : GLIDE, f = Math.round(turned ? ease(this.turn) * (fn - 1) : low * (fn - 1)); g.drawImage(turned ? this.air : this.low, f % fc * fw, Math.floor(f / fc) * fh, fw, fh, -w / 2, -h / 2, w, h);
      g.restore();
    }
    /* on a phone the picture is wider than the screen, and the camera stays with the plane */
    follow(now) { const over = this.box.offsetWidth - this.el.clientWidth; if (over < 2) { if (this.cam !== 0) { this.box.style.transform = ''; this.cam = 0; } return; } const x = this.pt(this.t)[0] / this.d, to = Math.max(0, Math.min(over, x - this.el.clientWidth * .5)); this.cam = this.cam === null || now ? to : this.cam + (to - this.cam) * .09; this.box.style.transform = `translate3d(${-this.cam.toFixed(2)}px,0,0)`; }
  };
  TL.pano = (kind, inner = '', cls = '', button = true) => `<div class="pano ${kind} ${cls}"><div class="view"><img src="img/${VIEW[kind].src}.webp" width="${VIEW[kind].w}" height="${VIEW[kind].h}" alt=""${kind === 'home' ? ' data-alt="絵。飛行機が東京を飛び立ち、太平洋を越えて、ロサンゼルスに着陸します。航路の上に、5つのステップが並んでいます。|Picture: a plane takes off in Tokyo, crosses the Pacific and lands in Los Angeles. The five steps stand along its route."' : ''} fetchpriority="high"><canvas aria-hidden="true"></canvas><canvas class="sea" aria-hidden="true"></canvas>${inner}<canvas class="air" aria-hidden="true"></canvas></div>${button ? '<button class="motion" type="button" data-motion></button>' : ''}</div>`;
})();
