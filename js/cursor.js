/* The pointer is the loose end of the logo's line. It pulls the line behind it, and the line can only turn at right angles.
   Over something you can click, the line runs round it like the outside of the logo. A click leaves the logo as a visa stamp.
   Only for a mouse or trackpad. Touch screens, reduced motion and slow computers keep the normal pointer. */
TL.cursor = () => {
  if (TL.reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const root = document.documentElement, { clamp, damp } = TL.m, cv = document.createElement('canvas'), g = cv.getContext('2d'); if (!g) return;
  cv.id = 'cur'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const STEP = 24, MAX = 460, T = 6, ARM = 19, RED = [214, 58, 34], WHITE = [255, 255, 255];
  let W = 0, H = 0, D = 1, on = false, inside = false, typing = false, down = false, dead = false;
  let x = 0, y = 0, axis = 'x', corners = [], base = [0, 0], len = 0, lift = 0, dark = 0, inv = 0, small = 0, frames = [], stamps = [], raf = 0, last = 0, idle = 0, slow = 0, recheck = false;
  const size = () => { D = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = Math.round(W * D); cv.height = Math.round(H * D); recheck = true; wake(); };
  const isDark = () => root.dataset.wall !== 'white' || root.classList.contains('menu-open');

  /* the line lays itself down in straight pieces. The newest piece always runs dead straight into the pointer;
     once the pointer has drifted a step sideways, the line turns a right angle there */
  function pull(nx, ny) {
    const d = Math.max(Math.abs(nx - x), Math.abs(ny - y)), n = Math.min(80, Math.ceil(d / 5)) || 1, x0 = x, y0 = y;
    len = Math.min(MAX, len + (Math.abs(nx - x) + Math.abs(ny - y)) * .92);
    for (let i = 1; i <= n; i++) {
      x = x0 + (nx - x0) * i / n; y = y0 + (ny - y0) * i / n; let c = corners[corners.length - 1]; const h = axis === 'x'; if (h) c[1] = y; else c[0] = x;
      if (Math.abs(h ? y - base[1] : x - base[0]) <= STEP) continue;
      axis = h ? 'y' : 'x'; base = [x, y];
      if (Math.abs(h ? x - c[0] : y - c[1]) >= STEP * .75) corners.push([x, y]); // long enough: a real corner
      else { if (corners.length > 1) corners.pop(); c = corners[corners.length - 1]; if (h) c[0] = x; else c[1] = y; } // too short to show: fold it back into the piece before
    }
  }
  /* from the pointer back to the tail */
  function trail() {
    const pts = [[x, y]]; for (let i = corners.length - 1; i >= 0; i--) pts.push(corners[i]);
    const out = [pts[0]]; let left = len;
    for (let i = 1; i < pts.length; i++) {
      const a = out[out.length - 1], b = pts[i], l = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (l < .01) continue;
      if (l >= left) { out.push([a[0] + (b[0] - a[0]) * left / l, a[1] + (b[1] - a[1]) * left / l]); if (corners.length > i + 1) corners.splice(0, corners.length - i - 1); return out; }
      left -= l; out.push(b);
    }
    return out;
  }

  /* what is under the pointer */
  function aim(el) {
    typing = !!(el && el.closest && el.closest('.find input')); let t = el && el.closest ? el.closest('a,button,summary,label') : null; if (t && t.matches('.find')) t = null;
    if (t) { const r = t.getBoundingClientRect(); if (r.width > 660 || r.height > 190) t = null; }
    if (!inside) t = null;
    for (const f of frames) f.on = f.el === t; if (t && !frames.some(f => f.el === t)) frames.push({ el: t, on: true, f: 0, r: null, pad: t.matches('label,.visas li button,.rows a,.menu-in a') ? 1 : t.matches('.terms a') ? 5 : 7, full: t.matches('.btn,.cta') || t.getAttribute('aria-pressed') === 'true' || t.getAttribute('aria-current') === 'page' && !!t.closest('.sibs') });
  }
  /* the logo's outer square, with its gap at the lower left */
  function around(f) {
    const p = f.pad - (down && f.on ? Math.min(4, f.pad) : 0), l = f.r.left - p, t = f.r.top - p, r = f.r.right + p, b = f.r.bottom + p, s = Math.min(30, (r - l) * .3), pts = [[l + s, b], [l, b], [l, t], [r, t], [r, b], [l + s + 15, b]];
    let total = 0; for (let i = 1; i < pts.length; i++) total += Math.abs(pts[i][0] - pts[i - 1][0]) + Math.abs(pts[i][1] - pts[i - 1][1]);
    let left = total * (1 - Math.pow(1 - f.f, 3)); const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], q = pts[i], d = Math.abs(q[0] - a[0]) + Math.abs(q[1] - a[1]); if (d >= left) { out.push([a[0] + (q[0] - a[0]) * left / d, a[1] + (q[1] - a[1]) * left / d]); break; } left -= d; out.push(q); }
    return out;
  }

  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
  const px = v => Math.round(v * D) / D; // whole screen pixels keep every edge sharp
  function draw(pts, w, col, dx = 0, dy = 0) { if (pts.length < 2) return; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(px(p[0] + dx), px(p[1] + dy)) : g.moveTo(px(p[0] + dx), px(p[1] + dy))); g.lineWidth = w; g.strokeStyle = col; g.stroke(); }

  function frame(now) {
    raf = 0; const gap = now - last, dt = Math.min(.05, gap / 1000 || .016); last = now;
    if (gap > 45 && gap < 400 && len > 20) { if (++slow > 40) return off(); } else slow = Math.max(0, slow - .25);
    if (recheck) { recheck = false; aim(inside ? document.elementFromPoint(x, y) : null); }
    const was = len; len = Math.max(0, len * Math.exp(-dt * 4) - 60 * dt); lift = damp(lift, clamp(len / 160), 9, dt);
    const dk = isDark() ? 1 : 0; dark = damp(dark, dk, 12, dt); if (Math.abs(dark - dk) < .01) dark = dk;
    const hot = frames.find(f => f.on), iv = hot && (hot.full || root.dataset.wall === 'deep' || root.classList.contains('menu-open')) ? 1 : 0; inv = damp(inv, iv, 20, dt); if (Math.abs(inv - iv) < .02) inv = iv;
    small = damp(small, hot ? 1 : 0, 16, dt);
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = 'miter'; g.miterLimit = 4; g.lineCap = 'butt';
    const main = mix(RED, WHITE, dark), shade = `rgba(53,16,12,${.2 + dark * .24})`;

    for (const s of stamps) {
      s.t += dt; const k = clamp(s.t / .13), a = s.t < .3 ? 1 : 1 - clamp((s.t - .3) / .55), u = 4.4 * (1.5 - .5 * k * k); g.save(); g.globalAlpha = a * (.35 + .55 * k); g.translate(s.x, s.y); g.rotate(s.r); g.scale(u, u); g.translate(-4.75, -4.75);
      g.beginPath(); TL.logo.line.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.lineWidth = 1; g.strokeStyle = s.full ? mix(WHITE, RED, dark) : main; g.stroke(); g.restore();
    }
    stamps = stamps.filter(s => s.t < .85);

    for (const f of frames) { if (!f.el.isConnected) f.on = false; else { const r = f.el.getBoundingClientRect(); if (r.width) f.r = r; } f.f = f.on ? Math.min(1, f.f + dt / .36) : Math.max(0, f.f - dt / .15); }
    frames = frames.filter(f => f.r && (f.on || f.f > 0));
    const lines = frames.map(around), tr = len > 1 ? trail().map(p => [p[0] + T / 2, p[1] + T / 2]) : null, o = 3 + lift * 6; // in line with the pointer's own two arms
    for (const l of lines) draw(l, 4, shade, 4, 5);
    if (tr) draw(tr, T, shade, o, o * 1.25);
    for (const l of lines) draw(l, 4, main);
    if (inside && !typing) { // the corner: its outer tip is the exact spot you point at
      const a = ARM - small * 5 - (down ? 3 : 0), w = small > .5 ? 4 : T, h = w / 2, arm = m => [[x + a + m, y + h], [x + h, y + h], [x + h, y + a + m]], A = dark ? WHITE : RED, B = dark ? RED : WHITE;
      draw(arm(0), w, shade, 3, 4); draw(arm(1), w + 2, mix(dark ? [53, 16, 12] : WHITE, A, inv)); if (tr) draw(tr, T, main); draw(arm(0), w, mix(A, B, inv));
    } else if (tr) draw(tr, T, main);
    const busy = was > .5 || stamps.length || dark !== dk || inv !== iv || Math.abs(small - (hot ? 1 : 0)) > .02 || frames.some(f => f.on ? f.f < 1 : 1) || lift > .02; idle = busy ? 0 : idle + dt; if (idle < .5) wake();
  }
  function wake() { if (on && !raf && !dead) { if (!last || performance.now() - last > 200) last = performance.now() - 16; raf = requestAnimationFrame(frame); } }
  function off() { dead = true; on = inside = false; root.classList.remove('cur'); g.clearRect(0, 0, W, H); cv.remove(); }

  addEventListener('pointermove', e => {
    if (dead || e.pointerType !== 'mouse') return;
    if (!on || !inside) { on = inside = true; root.classList.add('cur'); x = e.clientX; y = e.clientY; corners = [[x, y]]; base = [x, y]; len = 0; }
    pull(e.clientX, e.clientY); aim(e.target); idle = 0; wake();
  }, { passive: true });
  addEventListener('pointerdown', e => { if (dead) return; if (e.pointerType !== 'mouse') { inside = false; root.classList.remove('cur'); wake(); return; } if (!on || typing || e.button) return; down = true; stamps.push({ x: e.clientX, y: e.clientY, t: 0, r: (Math.random() - .5) * .36, full: frames.some(f => f.on && f.full) }); idle = 0; wake(); }, { passive: true });
  addEventListener('pointerup', () => { down = false; idle = 0; wake(); }, { passive: true });
  root.addEventListener('mouseleave', () => { inside = false; aim(null); idle = 0; wake(); });
  addEventListener('scroll', () => { recheck = true; idle = 0; wake(); }, { passive: true });
  addEventListener('resize', size); ['page', 'lang', 'shape'].forEach(k => TL.on(k, () => { recheck = true; idle = 0; wake(); }));
  new MutationObserver(() => { idle = 0; wake(); }).observe(root, { attributes: true, attributeFilter: ['data-wall', 'class'] });
  size();
};
