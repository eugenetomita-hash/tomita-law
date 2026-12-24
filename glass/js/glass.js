/* The glass. 64 thin panes, and each one is a real page of this site (TL.index in search.js).
   They stand in a different formation on each page and glide from one to the next. */
window.GLASS = (function () {
  const N = 64, K = {}, TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, mix = (a, b, p) => a + (b - a) * p, smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let gl, scene, cam, mesh, cv, W = 0, H = 0, dpr = 1, raf = 0, last = 0, now = 0, drift = .2, ok = false, form = null, opt = {}, slotEl = null, slot = { x: 0, y: 0, w: 1, h: 1 }, goal = slot, t0 = -9, camNow = null, camFrom = null, slow = 0, dirty = true, born = false;
  const FIELDS = ['x', 'y', 'z', 'ry', 'rx', 'rz', 'w', 'h', 'd', 'a', 'red', 'lit', 'bc', 'bw', 'bs'], blank = () => ({ x: 0, y: 0, z: 0, ry: 0, rx: 0, rz: 0, w: 1, h: 1, d: .05, a: 0, red: 0, lit: 0, bc: 0, bw: 0, bs: 0 });
  const cur = Array.from({ length: N }, blank), from = Array.from({ length: N }, blank), soft = Array.from({ length: N }, () => ({ up: 0, red: 0, lit: 0, dim: 0, hov: 0 })), want = { best: -1, set: null }, ptr = { x: 0, y: 0, sx: 0, sy: 0 }, pulses = [];
  let hover = -1;

  /* one plate with rounded corners and polished edges. It is in the geometry twice: first the inside of the far faces, then the near faces. */
  function plate() {
    const m = 4, c = .011, ring = [], P = [], D = [], Nn = [], Kd = [], In = [], I = []; const sx = [1, -1, -1, 1], sy = [1, 1, -1, -1];
    for (let q = 0; q < 4; q++) for (let j = 0; j <= m; j++) { const a = (q + j / m) * Math.PI / 2; ring.push([sx[q], sy[q], Math.cos(a), Math.sin(a)]); }
    const v = (r, z, inset, zin, n, kind, inn) => { P.push(r[0], r[1], z); D.push(r[2], r[3], inset, zin); Nn.push(...n.map(k => inn ? -k : k)); Kd.push(kind); In.push(inn); return P.length / 3 - 1; }, tri = (a, b, d, inn) => inn ? I.push(a, d, b) : I.push(a, b, d), R = ring.length, hf = Math.SQRT1_2;
    const band = (z1, i1, zi1, z2, i2, zi2, nz, kind, inn) => { const A = [], B = []; for (const r of ring) { const n = nz ? [r[2] * hf, r[3] * hf, nz * hf] : [r[2], r[3], 0]; A.push(v(r, z1, i1, zi1, n, kind, inn)); B.push(v(r, z2, i2, zi2, n, kind, inn)); } for (let i = 0; i < R; i++) { const j = (i + 1) % R; tri(A[i], B[i], A[j], inn); tri(A[j], B[i], B[j], inn); } };
    const cap = (z, inn) => { const o = v([0, 0, 0, 0], z, 0, 0, [0, 0, z], 0, inn), A = ring.map(r => v(r, z, c, 0, [0, 0, z], 0, inn)); for (let i = 0; i < R; i++) { const j = (i + 1) % R; z > 0 ? tri(o, A[i], A[j], inn) : tri(o, A[j], A[i], inn); } };
    for (const inn of [1, 0]) { cap(-1, inn); cap(1, inn); band(1, 0, c, -1, 0, c, 0, 2, inn); band(1, c, 0, 1, 0, c, 1, 1, inn); band(-1, 0, c, -1, c, 0, -1, 1, inn); }
    const g = new THREE.BufferGeometry(), f = (n, a, s) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, s)); f('position', P, 3); f('aDir', D, 4); f('normal', Nn, 3); f('aKind', Kd, 1); f('aIn', In, 1); g.setIndex(I);
    for (const [n, s] of [['aSize', 3], ['aFx', 3], ['aBand', 3]]) { const a = new THREE.InstancedBufferAttribute(new Float32Array(N * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); } return g;
  }
  const VS = `attribute vec4 aDir;attribute float aKind,aIn;attribute vec3 aSize,aFx;attribute vec3 aBand;varying vec3 vL,vN,vW,vS,vF;varying vec3 vB;varying float vK,vI;
  void main(){vec2 h=aSize.xy*.5;float r=min(.035,min(h.x,h.y)*.5);vec3 p;p.xy=position.xy*(h-r)+aDir.xy*(r-aDir.z);p.z=position.z*(aSize.z*.5-aDir.w);vL=p;vS=aSize;vF=aFx;vB=aBand;vK=aKind;vI=aIn;
  vN=mat3(instanceMatrix)*normal;vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
  const FS = `precision highp float;varying vec3 vL,vN,vW,vS,vF;varying vec3 vB;varying float vK,vI;
  /* a photo studio made of numbers: one large light above, a window on the left, a thin strip on the right */
  float studio(vec3 r){float a=smoothstep(.35,.95,r.y)*.55;float b=smoothstep(.16,.02,abs(r.x+.62-.18*r.y))*smoothstep(-.35,.25,r.y);float c=smoothstep(.055,.01,abs(r.x-.46+.10*r.y));return a+b*.75+c*.9;}
  void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW),R=reflect(-V,N);float f=pow(1.-abs(dot(N,V)),3.),red=vF.y,lit=vF.z,s=studio(R);vec2 h=vS.xy*.5;vec3 col;float a;
  float g=clamp(.5+vL.y/vS.y,0.,1.),k=clamp(.5+vL.x/vS.x,0.,1.);
  vec3 pale=mix(vec3(.870,.950,1.),vec3(1.,.885,.870),red),mid=mix(vec3(.520,.775,.985),vec3(1.,.600,.560),red),deep=mix(vec3(.050,.330,.900),vec3(.930,.230,.170),red),dark=mix(vec3(.010,.130,.620),vec3(.720,.090,.060),red);
  if(vK<.5){float e=min(h.x-abs(vL.x),h.y-abs(vL.y)),rim=exp(-e*15.),sheet=smoothstep(.0,1.,g*.75+k*.35-.05);
    col=mix(mid,pale,sheet);col=mix(col,deep,rim*.34);float diag=smoothstep(.16,.0,abs(k*.75+g*.5-.78+.35*N.x));col=mix(col,vec3(1.),diag*.30*(1.-lit*.5));
    a=.25+.26*rim+.34*f+.10*(1.-sheet)+.20*lit+.24*red;
    if(vB.y>.001){float d=abs(vL.y-vB.x-vB.z*vL.x),q=smoothstep(vB.y,vB.y-.012,d);col=mix(col,mix(vec3(1.,.50,.46),vec3(1.,.76,.73),g),q*.88);a=mix(a,.62,q);float ln=smoothstep(.018,.004,abs(d-vB.y));col=mix(col,vec3(1.),ln*.75);a=max(a,ln*.6);}
    if(vI>.5){a*=.42;}else{col=mix(col,vec3(1.),s*.40);a=clamp(a+s*.16,0.,1.);}
  }else if(vK>1.5){float along=abs(N.y)>.7?k:g;float w=.5+.5*sin(along*5.2+N.x*3.4+vW.x*.9+vW.z*.6);col=mix(deep,dark,smoothstep(.35,1.,w)*.85);col=mix(col,mix(vec3(.38,.74,1.),vec3(1.,.55,.5),red),smoothstep(.55,.0,w)*.75);
    float up=smoothstep(.5,1.,N.y);col=mix(col,mix(vec3(.62,.86,1.),vec3(1.,.72,.68),red),up*.55);a=.93;if(vI>.5){col=mix(col,mid,.55);a=.34;}else col=mix(col,vec3(1.),s*.35);
  }else{col=mix(mix(deep,mid,.4),vec3(1.),clamp(s*1.1+.18,0.,1.));a=.85;if(vI>.5)a=.22;}
  a*=vF.x;gl_FragColor=vec4(col*a,a);}`;

  /* ---- formations. Each gives the size it needs, the camera, and where pane i stands. ---- */
  const wrap = i => (i / N + drift) % 1, ends = u => smooth(0, .035, u) * smooth(1, .955, u);
  const live = (i, o) => { const s = soft[i]; o.red = s.red; o.lit = Math.max(s.lit, s.hov); o.a *= 1 - .62 * s.dim * (1 - s.red); return s; };
  const ripple = u => { let v = 0; for (const p of pulses) { const x = (u - (now - p) * 1.15) * 11; v += Math.exp(-x * x); } return v; };
  let path = null;
  const curvePath = () => { if (path) return path; const pts = [[-3.75, 8.1], [-1.2, 6.55], [1.5, 4.9], [3.1, 3.05], [2.75, .85], [.7, -.9], [-1.6, -2.7], [-2.75, -4.9], [-1.55, -7.1], [1.1, -8.75], [4.1, -10.1]].map(p => new THREE.Vector3(p[0], 0, p[1])); const c = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); c.arcLengthDivisions = 600; const n = 400, T = []; let prev = null; for (let i = 0; i <= n; i++) { const u = i / n, p = c.getPointAt(u), t = c.getTangentAt(u); let a = Math.atan2(t.x, t.z); if (prev !== null) { while (a - prev > Math.PI) a -= TAU; while (a - prev < -Math.PI) a += TAU; } prev = a; T.push([p.x, p.z, a]); } return path = u => { const f = clamp(u) * n, i = Math.min(n - 1, f | 0), k = f - i, A = T[i], B = T[i + 1]; return [mix(A[0], B[0], k), mix(A[1], B[1], k), mix(A[2], B[2], k)]; }; };
  const F = {
    /* 1: the S curve */
    curve: { span: [9.1, 12.9], cam: [0, .60], at: [0, .1], index: true, broad: 1.34, put(i, o, c) { const u = wrap(i), p = curvePath()(u), s = live(i, o), r = ripple(u), q = c.broad, a = Math.atan2(q * Math.sin(p[2]), Math.cos(p[2])); o.x = p[0] * q; o.z = p[1]; o.ry = p[2] + Math.atan2(Math.sin(a - p[2]), Math.cos(a - p[2])) + .05 * Math.sin(now * .7 - u * 14) + r * .22; o.w = 1.42; o.h = 1.86; o.d = .072; o.y = .05 * Math.sin(now * .9 - u * 18) + s.up * 1.05 + s.hov * .3 + r * .22; o.a = ends(u) * (1 - .62 * s.dim * (1 - s.red)); } },
    /* 2: two streams that run into the search box. One unit is 100 pixels, so they meet the box exactly. */
    flow: { px: true, cam: [0, 0], index: true, put(i, o, c) { const side = i % 2 ? 1 : -1, u = (Math.floor(i / 2) / (N / 2) + drift * 1.6) % 1, k = 1 - u, x1 = c.sw / 2 / c.unit - .03, x0 = c.W / 2 / c.unit + 1.1, big = c.H / c.unit, s = live(i, o), r = ripple(k);
      /* how far out, how tall, and the line the red thread follows */
      const X = k => x1 + (x0 - x1) * Math.pow(k, 1.55), Y = k => big * .115 * Math.pow(k, 1.5) * (1 + .16 * Math.sin(now * .55 - k * 3)); const m = Math.pow(k, 1.7), alt = (i >> 1) % 2 ? 1 : -1;
      o.w = .13 + 1.55 * Math.pow(k, 1.25); o.h = .10 + big * .50 * m; o.d = .03; o.x = side * X(k); o.y = Y(k) * .35 + alt * big * .075 * m + s.up * .5 * m + s.hov * .12; o.z = -k * .5 + (alt > 0 ? .02 : 0); o.ry = side * -.62 + r * .2;
      const e = .01, sl = (Y(k + e) - Y(Math.max(0, k - e))) / (X(k + e) - X(Math.max(0, k - e)) || 1); o.bs = side * sl * Math.cos(.62); o.bc = Y(k) - o.y; o.bw = .012 + big * .032 * m; o.a = smooth(0, .06, u) * smooth(1, .95, u) * (1 - .45 * s.dim * (1 - s.red)); } },
    /* 3: a long twisting band */
    wave: { span: [15.6, 5.15], wide: true, cam: [.0, .16], at: [0, 0], index: true, put(i, o, c) { const u = wrap(i), s = live(i, o), r = ripple(u), L = c.half * 2 + 2.4, x = (u - .5) * L, v = u * TAU * .92; o.x = x; o.y = 1.02 * Math.cos(v + .35) + .05 * Math.sin(now * .8 - u * 12) + s.up * .75 + s.hov * .2; o.z = 1.1 * Math.sin(v); o.ry = mix(1.0, 2.05, u) + .04 * Math.sin(now * .7 - u * 12) + r * .2; o.rx = -Math.PI * smooth(.06, .84, u); o.rz = .10 * Math.sin(v); o.w = 1.30; o.h = 2.35; o.d = .055; o.a = smooth(0, .02, u) * smooth(1, .98, u) * (1 - .62 * s.dim * (1 - s.red)); } },
    /* search: a card index. Matches stand up out of the row. */
    drawer: { span: [10.4, 9], cam: [-.74, .46], at: [.35, .3], index: true, put(i, o) { const s = live(i, o), r = ripple(i / N), z = (N / 2 - i) * .163; o.z = z; o.x = 0; o.y = s.up * 1.25 + s.hov * .35 + r * .15; o.ry = .03 * Math.sin(now * .7 - i * .22); o.w = 2.9; o.h = 1.9; o.d = .05; o.a = 1 - .55 * s.dim * (1 - s.red); } },
    /* visa page: one pane is one year */
    years: { span: [9.4, 5.2], cam: [-.62, .36], at: [0, 0], put(i, o) { const g = opt.years || [3], tot = g.reduce((a, b) => a + b, 0), gap = .62, st = Math.min(.62, 7.2 / (tot + g.length)), len = tot * st + (g.length - 1) * gap; let k = 0, b = 0, x = -len / 2; while (b < g.length && i >= k + g[b]) { k += g[b]; b++; } if (b >= g.length) { o.a = 0; o.x = len / 2; o.w = 1.6; o.h = 2.6; o.ry = Math.PI / 2; return; } x += i * st + b * gap; o.x = x; o.ry = Math.PI / 2 + .04 * Math.sin(now * .8 - i * .4); o.w = 2.5; o.h = 2.9; o.d = .085; o.y = .05 * Math.sin(now * .9 - i * .45); o.lit = b ? 0 : .85; o.red = i === 0 ? 1 : 0; o.a = opt.open ? smooth(tot + .5, tot * .45, i) : 1; } },
    /* document list: one pane is one document; ticked ones turn into line */
    docs: { span: [7.4, 7.7], cam: [-.72, .44], at: [0, .1], put(i, o) { const n = opt.n || 10, st = Math.min(.55, 7.2 / n), s = soft[i], on = s.lit; o.z = ((n - 1) / 2 - i) * st; o.w = 2.6; o.h = 3.2; o.d = .07; if (i >= n) { o.a = 0; return; } o.ry = mix(.62, 0, on) + .03 * Math.sin(now * .7 - i * .5) * (1 - on); o.y = mix(-.18, 0, on) + s.up * .5; o.lit = on * .9; o.red = s.red; o.a = mix(.62, 1, on); } },
    /* five steps */
    five: { span: [8.4, 5.8], cam: [-.52, .34], at: [0, .1], put(i, o) { const s = soft[i]; o.x = (i - 2) * 1.5; o.w = 2.7; o.h = 3; o.d = .11; if (i > 4) { o.a = 0; o.x = 3; return; } o.ry = Math.PI / 2 + .12 + .03 * Math.sin(now * .8 - i * .8); o.y = s.up * .75 + .04 * Math.sin(now * .9 - i); o.red = s.red; o.lit = s.lit; o.a = mix(.7, 1, Math.max(s.red, s.lit)); } },
    /* the two conditions: ten panes are the shares, twelve are the months */
    two: { span: [8.2, 7], cam: [-.42, .40], at: [0, 0], put(i, o) { const s = soft[i], up = i < 10, k = up ? i : i - 10, n = up ? 10 : 12; o.w = 1.5; o.h = 1.7; o.d = .075; if (i > 21) { o.a = 0; return; } o.x = (k - (n - 1) / 2) * .6; o.y = up ? 1.45 : -1.45; o.ry = Math.PI / 2 + .16 + .03 * Math.sin(now * .8 - k * .4); o.lit = s.lit; o.red = s.red; o.y += s.lit * .16; o.a = mix(.42, 1, Math.max(s.lit, s.red)); } },
    /* quiet pages */
    fan: { span: [9.6, 5.2], cam: [.15, .52], at: [0, -.4], put(i, o) { const n = 34, a = mix(.25, 2.95, i / (n - 1)) + .03 * Math.sin(now * .4); o.w = 1.7; o.h = 1.9; o.d = .06; if (i >= n) { o.a = 0; o.ry = -2.95; o.x = -3.4; return; } o.x = Math.cos(a) * 3.5; o.z = -Math.sin(a) * 3.5 + 2; o.ry = -a + .04 * Math.sin(now * .8 - i * .35); o.y = .06 * Math.sin(now * .9 - i * .3); o.red = i === 9 ? 1 : 0; } },
  };

  const tmpO = blank(), M = typeof THREE !== 'undefined' && { e: new THREE.Euler(0, 0, 0, 'YXZ'), q: new THREE.Quaternion(), p: new THREE.Vector3(), s: new THREE.Vector3(1, 1, 1), m: new THREE.Matrix4(), v: new THREE.Vector3() }, order = Array.from({ length: N }, (_, i) => i), depth = new Float32Array(N);
  const FOV = 13, TAN = Math.tan(FOV * Math.PI / 360);
  function camOf() { const f = F[form]; let per; const c = { W, H, sw: slot.w, sh: slot.h }; if (f.px) { c.unit = Math.max(70, Math.min(W / 14.4, 170)); per = 1 / c.unit; } else per = f.wide ? f.span[1] / slot.h : Math.max(f.span[0] * (c.broad = f.broad ? clamp(slot.w / slot.h / (f.span[0] / f.span[1]) * .94, 1, f.broad) : 1) / slot.w, f.span[1] / slot.h); c.half = W * per / 2; return { c, az: f.cam[0], el: f.cam[1], per, cx: slot.x + slot.w / 2 - (f.at ? f.at[0] / per : 0), cy: slot.y + slot.h / 2 + (f.at ? f.at[1] / per : 0) }; }
  function frame(ms) {
    raf = 0; const t = ms / 1000, dt = Math.min(.05, last ? t - last : .016); last = t; if (!form || document.hidden) return;
    if (!calm) { now += dt; if (hover < 0) drift = (drift + dt * .0085) % 1; } if (pulses.length && now - pulses[0] > 1.6) pulses.shift();
    const age = now - t0, k = calm ? 1 : 1 - Math.exp(-dt * 7.5), info = F[form].index;
    if (info) for (let i = 0; i < N; i++) { const s = soft[i], hit = want.set ? want.set.has(i) : false, best = i === want.best; s.up += ((want.set && hit ? best ? 1 : .55 : 0) - s.up) * k; s.red += ((best ? 1 : 0) - s.red) * k; s.lit += ((hit && !best ? .9 : 0) - s.lit) * k; s.dim += ((want.set && want.set.size && !hit ? 1 : 0) - s.dim) * k; s.hov += ((i === hover ? 1 : 0) - s.hov) * k * 1.4; }
    else for (let i = 0; i < N; i++) { const s = soft[i], g = opt.state && opt.state[i] || {}; s.up += ((g.up || 0) - s.up) * k; s.red += ((g.red || 0) - s.red) * k; s.lit += ((g.lit || 0) - s.lit) * k; s.dim = s.hov = 0; }
    if (slot.y !== goal.y || slot.h !== goal.h || slot.x !== goal.x || slot.w !== goal.w) for (const q of ['x', 'y', 'w', 'h']) slot[q] = Math.abs(goal[q] - slot[q]) < .3 ? goal[q] : slot[q] + (goal[q] - slot[q]) * k;
    const C = camOf(), pc = calm ? 1 : ease(clamp(age / 1.15)); ptr.sx += (ptr.x - ptr.sx) * k * .4; ptr.sy += (ptr.y - ptr.sy) * k * .4;
    const v = camNow = camFrom && pc < 1 ? { az: mix(camFrom.az, C.az, pc), el: mix(camFrom.el, C.el, pc), per: Math.exp(mix(Math.log(camFrom.per), Math.log(C.per), pc)), cx: mix(camFrom.cx, C.cx, pc), cy: mix(camFrom.cy, C.cy, pc) } : { az: C.az, el: C.el, per: C.per, cx: C.cx, cy: C.cy };
    const still = F[form].px ? .25 : 1, az = v.az + ptr.sx * .07 * still, el = v.el - ptr.sy * .045 * still, dist = v.per * H / (2 * TAN); cam.position.set(Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0); cam.near = Math.max(.5, dist - 40); cam.far = dist + 60; cam.aspect = W / H; cam.setViewOffset(W, H, W / 2 - v.cx, H / 2 - v.cy, W, H); cam.updateMatrixWorld();
    const g = mesh.geometry, S = g.attributes.aSize, X = g.attributes.aFx, B = g.attributes.aBand;
    for (let i = 0; i < N; i++) { const o = tmpO, c = cur[i]; o.x = o.y = o.z = o.ry = o.rx = o.rz = o.red = o.lit = o.bc = o.bw = o.bs = 0; o.a = 1; F[form].put(i, o, C.c); const p = calm ? 1 : ease(clamp((age - i / N * .38) / 1.05)); if (p >= 1) for (const q of FIELDS) c[q] = o[q]; else for (const q of FIELDS) c[q] = mix(from[i][q], o[q], p); M.v.set(c.x, c.y, c.z).applyMatrix4(cam.matrixWorldInverse); depth[i] = M.v.z; }
    order.sort((a, b) => depth[a] - depth[b]);
    order.forEach((i, j) => { const c = cur[i]; M.e.set(c.rx, c.ry, c.rz, 'YXZ'); M.q.setFromEuler(M.e); M.p.set(c.x, c.y, c.z); M.m.compose(M.p, M.q, M.s); mesh.setMatrixAt(j, M.m); S.setXYZ(j, c.w, c.h, c.d); X.setXYZ(j, c.a, c.red, c.lit); B.setXYZ(j, c.bc, c.bw, c.bs); }); mesh.instanceMatrix.needsUpdate = S.needsUpdate = X.needsUpdate = B.needsUpdate = true;
    gl.render(scene, cam); if (K.onframe) K.onframe();
    /* a slower computer gets fewer pixels rather than a slower picture */
    if (!calm && age > 2) { slow = slow * .97 + (dt > .03 ? .03 : 0); if (slow > .7 && dpr > .8) { dpr = Math.max(.75, dpr * .75); slow = 0; size(); } }
    const settle = calm ? 0 : 1; if (settle || dirty) { dirty = false; ask(); }
  }
  const seen = () => !cv.classList.contains('page') || scrollY < H; const ask = () => { if (!raf && ok && form && seen() && !document.hidden) raf = requestAnimationFrame(frame); };
  const wake = () => { last = 0; dirty = true; ask(); };
  function size() { if (!ok) return; gl.setPixelRatio(dpr); gl.setSize(W, H, false); cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
  K.measure = soft1 => { soft1 = soft1 === true; if (!ok || !slotEl || !slotEl.isConnected) return; const page = cv.classList.contains('page'), r = slotEl.getBoundingClientRect(), oy = page ? scrollY : 0, w = document.documentElement.clientWidth, h = page ? Math.round(Math.max(innerHeight, r.bottom + oy + 40)) : innerHeight; goal = { x: r.left, y: r.top + oy, w: Math.max(1, r.width), h: Math.max(1, r.height) }; if (!soft1 || calm) slot = { ...goal }; if (w !== W || h !== H) { W = w; H = h; size(); } wake(); };
  /* name = formation, el = the empty box in the page where it stands */
  K.show = (name, el, o = {}) => { if (!ok) return; const same = form === name && slotEl === el; opt = o; slotEl = el; hover = -1; if (!name) { form = null; gl.clear(); cv.style.visibility = 'hidden'; return; } cv.style.visibility = ''; cv.classList.toggle('page', !o.fixed); if (!same) { for (let i = 0; i < N; i++) Object.assign(from[i], cur[i]); camFrom = born ? camNow : null; t0 = now; form = name; if (!born) { born = true; K.measure(); const C = camOf(); for (let i = 0; i < N; i++) { F[name].put(i, Object.assign(tmpO, blank(), { a: 1 }), C.c); Object.assign(from[i], tmpO, { a: 0, w: tmpO.w * .9, y: tmpO.y - .9, ry: tmpO.ry + .9 }); } } } K.measure(); };
  K.state = s => { opt.state = s; wake(); };
  K.match = (best, set) => { want.best = best ?? -1; want.set = set || null; wake(); };
  K.pulse = () => { if (!calm && (!pulses.length || now - pulses[pulses.length - 1] > .09)) { pulses.push(now); if (pulses.length > 6) pulses.shift(); } };
  K.form = () => form; K.hovering = () => hover;
  const ray = typeof THREE !== 'undefined' && { r: new THREE.Raycaster(), v: new THREE.Vector2(), o: new THREE.Vector3(), d: new THREE.Vector3(), n: new THREE.Vector3() };
  K.pick = (x, y) => { if (!ok || !form || !F[form].index || now - t0 < 1.5) return -1; const oy = cv.classList.contains('page') ? scrollY : 0; ray.v.set(x / W * 2 - 1, 1 - (y + oy) / H * 2); ray.r.setFromCamera(ray.v, cam); for (let j = N - 1; j >= 0; j--) { const i = order[j], c = cur[i]; if (c.a < .3) continue; M.e.set(c.rx, c.ry, c.rz, 'YXZ'); M.q.setFromEuler(M.e).invert(); ray.o.copy(ray.r.ray.origin).sub(M.p.set(c.x, c.y, c.z)).applyQuaternion(M.q); ray.d.copy(ray.r.ray.direction).applyQuaternion(M.q); if (Math.abs(ray.d.z) < 1e-4) continue; const t = -ray.o.z / ray.d.z, px = ray.o.x + t * ray.d.x, py = ray.o.y + t * ray.d.y; if (t > 0 && Math.abs(px) < c.w / 2 + .03 && Math.abs(py) < c.h / 2) return i; } return -1; };
  K.hover = i => { if (i !== hover) { hover = i; wake(); } };
  K.where = i => { const c = cur[i]; M.v.set(c.x, c.y + c.h / 2, c.z).project(cam); return [(M.v.x + 1) / 2 * W, (1 - M.v.y) / 2 * H - (cv.classList.contains('page') ? scrollY : 0)]; };
  K.start = el => { cv = el; try { if (typeof THREE === 'undefined') throw 0; gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { document.documentElement.classList.add('noglass'); cv.remove(); return; }
    gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.setClearColor(0xffffff, 0); dpr = Math.min(2, devicePixelRatio || 1); if (dpr < 1.5 && innerWidth * innerHeight < 4.2e6) dpr = 1.5; scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(FOV, 1, 1, 200);
    mesh = new THREE.InstancedMesh(plate(), new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor }), N); mesh.frustumCulled = false; scene.add(mesh); ok = true;
    addEventListener('resize', K.measure); addEventListener('scroll', () => { if (!raf) { last = 0; ask(); } }, { passive: true }); document.addEventListener('visibilitychange', wake); addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; }); cv.addEventListener('webglcontextrestored', () => { ok = true; size(); wake(); }); if (window.ResizeObserver) new ResizeObserver(() => K.measure()).observe(document.body); };
  K.N = N; return K;
})();
