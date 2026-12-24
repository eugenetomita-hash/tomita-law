/* The drawing engine: real 3D shapes, shown as white paper with clean navy lines and a light blue shadow.
   Lines are measured in screen pixels, so they stay equally thin near and far. Nothing is redrawn unless something moves. */
(function () {
  const T = THREE, I = window.INK = {}; T.ColorManagement.enabled = false;
  const C = I.C = { line: '#1b4584', soft: '#8fb2df', white: '#ffffff', pale: '#dbeafb', sky: '#bcd8f6', blue: '#2f6fc4', navy: '#1b4584', coral: '#f0806b', blush: '#fbd3ca', desk: '#f7fbff', wall: '#e4f0fc' };
  const res = { value: new T.Vector2(1, 1) }, px = { value: 1 };

  /* pull a shape apart: smooth normals inside a surface, crisp ones at an edge, and the list of edges to draw */
  const prep = (g, crease = 32) => {
    g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, n = p.count, N = [], key = i => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`, at = new Map(), cs = Math.cos(crease * Math.PI / 180), a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), K = [];
    for (let i = 0; i < n; i++) K.push(key(i));
    for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); const f = b.clone().sub(a).cross(c.clone().sub(a)), ar = f.length(); f.normalize(); f.a = ar; for (let k = 0; k < 3; k++) { N.push(f); if (ar > 1e-9) { const q = K[i + k]; at.has(q) ? at.get(q).push(f) : at.set(q, [f]); } } }
    const nor = new Float32Array(n * 3), hul = new Float32Array(n * 3), v = new T.Vector3();
    for (let i = 0; i < n; i++) { const L = at.get(K[i]) || [N[i]]; v.set(0, 0, 0); for (const f of L) if (f.dot(N[i]) > cs) v.addScaledVector(f, f.a); v.normalize(); v.toArray(nor, i * 3); v.set(0, 0, 0); const seen = []; for (const f of L) if (!seen.some(s => s.dot(f) > .98)) { seen.push(f); v.add(f); } v.normalize(); v.toArray(hul, i * 3); }
    g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('hull', new T.BufferAttribute(hul, 3)); return g;
  };
  I.prep = prep;

  /* lines of equal thickness: every segment is a small rectangle turned to face the screen */
  const quad = new T.BufferGeometry(); quad.setAttribute('position', new T.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
  const lineMat = (color, w, o = 1) => new T.ShaderMaterial({ uniforms: { res, px, w: { value: w }, c: { value: new T.Color(color) }, o: { value: o } }, transparent: o < 1, side: T.DoubleSide,
    vertexShader: `attribute vec3 a,b;uniform vec2 res;uniform float w,px;void main(){vec4 A=projectionMatrix*modelViewMatrix*vec4(a,1.),B=projectionMatrix*modelViewMatrix*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*res;float l=length(d);d=l>.0001?d/l:vec2(1.,0.);vec4 P=mix(A,B,position.x);vec2 n=vec2(-d.y,d.x);P.xy+=(n*position.y*w*px+d*(position.x*2.-1.)*w*px*.42)/res*P.w;P.z-=.00055*P.w;gl_Position=P;}`,
    fragmentShader: 'uniform vec3 c;uniform float o;void main(){gl_FragColor=vec4(c,o);}' });
  const mats = new Map(), lm = (c, w, o) => { const k = c + w + o; if (!mats.has(k)) mats.set(k, lineMat(c, w, o)); return mats.get(k); };
  I.segs = (list, color = C.line, w = 1.9, o = 1) => { const f = list instanceof Float32Array ? list : new Float32Array(list), g = new T.InstancedBufferGeometry(); g.index = quad.index; g.attributes.position = quad.attributes.position; const b = new T.InstancedInterleavedBuffer(f, 6, 1); g.setAttribute('a', new T.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('b', new T.InterleavedBufferAttribute(b, 3, 3)); g.instanceCount = f.length / 6; const m = new T.Mesh(g, lm(color, w, o)); m.frustumCulled = false; m.renderOrder = 2; m.raycast = () => {}; m.userData.buf = b; return m; };
  I.path = (pts, color, w, o, close) => { const s = []; for (let i = 0; i < pts.length - (close ? 0 : 1); i++) s.push(...pts[i], ...pts[(i + 1) % pts.length]); return I.segs(s, color, w, o); };
  const hullMats = new Map(), hm = (color, w) => { const k = color + w; if (!hullMats.has(k)) hullMats.set(k, new T.ShaderMaterial({ side: T.BackSide, uniforms: { res, px, w: { value: w }, c: { value: new T.Color(color) } }, vertexShader: `attribute vec3 hull;uniform vec2 res;uniform float w,px;void main(){vec4 P=projectionMatrix*modelViewMatrix*vec4(position,1.);vec4 Q=projectionMatrix*modelViewMatrix*vec4(position+hull*.01,1.);vec2 d=(Q.xy/Q.w-P.xy/P.w)*res;float l=length(d);if(l>.00001)P.xy+=d/l*w*2.*px/res*P.w;gl_Position=P;}`, fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}' })); return hullMats.get(k); };

  /* paper-like surface. The light is tinted so that white in shadow becomes light blue, never grey */
  const sm = new Map(); I.mat = (color, map) => { const k = map ? null : color; if (k && sm.has(k)) return sm.get(k); const m = new T.MeshLambertMaterial({ color, map: map || null, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: map ? T.DoubleSide : T.FrontSide }); if (color === C.coral || color === C.blush) m.emissive.set(color).multiplyScalar(.07); if (k) sm.set(k, m); return m; };
  I.solid = (geo, o = {}) => {
    const g = new T.Group(), geom = prep(geo, o.crease), m = new T.Mesh(geom, o.mat || I.mat(o.color || C.white, o.map)); m.castShadow = o.cast !== false; m.receiveShadow = true; g.add(m); g.face = m;
    if (o.edges !== false) { const e = new T.EdgesGeometry(geom, o.angle || 32).attributes.position.array; if (e.length) g.add(g.edge = I.segs(e, o.line || C.line, o.w || 1.7)); }
    if (o.hull !== false) { const h = new T.Mesh(geom, hm(o.line || C.line, o.hw || 1.1)); h.raycast = () => {}; g.add(h); } return g;
  };

  /* shapes. y is up; every shape stands on y = 0 */
  I.box = (w, h, d, o) => I.solid(new T.BoxGeometry(w, h, d).translate(0, h / 2, 0), o);
  const rr = I.rr = (w, d, r) => { const s = new T.Shape(), x = w / 2, y = d / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; };
  I.lay = (shape, h, seg = 10) => new T.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: seg }).rotateX(-Math.PI / 2); /* shape lies flat, seen from above, h thick */
  I.slab = (w, h, d, r, o) => I.solid(I.lay(rr(w, d, r), h), o);
  I.cyl = (r1, r2, h, o = {}) => I.solid(new T.CylinderGeometry(r1, r2, h, o.seg || 56, 1, o.open).translate(0, h / 2, 0), o);
  I.lathe = (pts, o = {}) => I.solid(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), o.seg || 64), o);
  I.merge = list => { let n = 0; list = list.map(g => g.index ? g.toNonIndexed() : g); list.forEach(g => n += g.attributes.position.count); const p = new Float32Array(n * 3); let i = 0; list.forEach(g => { p.set(g.attributes.position.array, i); i += g.attributes.position.array.length; }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); return g; };
  I.put = (g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) => { g.position.set(x, y, z); g.rotation.set(rx, ry, rz); return g; };
  I.group = (...a) => { const g = new T.Group(); a.forEach(x => x && g.add(x)); return g; };

  /* pictures and words printed on paper: a canvas used as the surface */
  I.print = (w, h, draw, k = 40) => { const cv = document.createElement('canvas'); cv.width = Math.round(w * k); cv.height = Math.round(h * k); const x = cv.getContext('2d'), t = new T.CanvasTexture(cv); t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.redraw = (f = draw) => { x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h); x.lineCap = x.lineJoin = 'round'; f(x, w, h); t.needsUpdate = true; }; t.redraw(); return t; };
  I.sheet = (w, d, o = {}) => { const g = new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m = new T.Mesh(g, I.mat(o.color || '#ffffff', o.map || null)); if (!o.map) { m.material = m.material.clone(); m.material.side = T.DoubleSide; } m.castShadow = o.cast !== false; m.receiveShadow = true; const s = new T.Group(); s.add(m); s.face = m; if (o.w !== 0) s.add(I.path([[-w / 2, 0, -d / 2], [w / 2, 0, -d / 2], [w / 2, 0, d / 2], [-w / 2, 0, d / 2]], o.line || C.line, o.w || 1.5, 1, true)); return s; };

  /* the stage */
  I.stage = (canvas, o = {}) => {
    const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: !!o.alpha, preserveDrawingBuffer: !!o.keep }); r.outputColorSpace = T.LinearSRGBColorSpace; r.toneMapping = T.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.shadowMap.autoUpdate = false;
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(20, 1, 20, 1400); if (!o.alpha) scene.background = new T.Color(C.wall);
    scene.add(new T.AmbientLight(new T.Color(.765, .875, .985), Math.PI)); const sun = new T.DirectionalLight(new T.Color(.30, .160, .02), Math.PI); sun.position.set(-70, 130, 62); sun.castShadow = true; const s = o.span || 120; Object.assign(sun.shadow.camera, { left: -s, right: s, top: s * .75, bottom: -s * .75, near: 10, far: 420 }); sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = .12; sun.shadow.radius = 3; scene.add(sun, sun.target);
    const st = { r, scene, cam, sun, w: 1, h: 1, view: { x: 0, y: 0, z: 0, az: 0, el: 30, dist: 300, sx: 0, sy: 0 }, sway: { x: 0, y: 0 } }, tw = new Set(); let raf = 0, dirty = true, shadow = true, on = false;
    st.size = (w, h) => { if (!w || !h) return; st.w = w; st.h = h; const d = Math.min(devicePixelRatio || 1, 2) * (o.super || (devicePixelRatio > 1.4 ? 1 : 1.5)); r.setPixelRatio(d); r.setSize(w, h, false); res.value.set(w * d, h * d); px.value = d * (o.pen || Math.max(.82, Math.min(1.25, h / 1000))); cam.aspect = w / h; st.touch(); };
    st.look = () => { const v = st.view, az = (v.az + st.sway.x) * Math.PI / 180, el = (v.el + st.sway.y) * Math.PI / 180; cam.position.set(v.x + v.dist * Math.sin(az) * Math.cos(el), v.y + v.dist * Math.sin(el), v.z + v.dist * Math.cos(az) * Math.cos(el)); cam.lookAt(v.x, v.y, v.z); cam.setViewOffset(st.w, st.h, -v.sx * st.w, -v.sy * st.h, st.w, st.h); cam.updateMatrixWorld(); };
    const frame = now => { raf = 0; if (!on) return; for (const t of [...tw]) { const u = Math.max(0, Math.min(1, (now - t.t0) / t.ms)); if (now < t.t0) continue; t.f(t.e(u), u); dirty = true; shadow = shadow || t.sh; if (u >= 1) { tw.delete(t); t.done && t.done(); } } if (st.before && st.before(now)) dirty = true; if (dirty || tw.size) { st.look(); if (shadow) { r.shadowMap.needsUpdate = true; shadow = false; } r.render(scene, cam); st.after && st.after(); dirty = false; } if (tw.size || dirty) raf = requestAnimationFrame(frame); };
    st.touch = sh => { dirty = true; if (sh !== false) shadow = true; if (on && !raf) raf = requestAnimationFrame(frame); };
    st.run = v => { on = v; if (v) st.touch(); };
    st.now = () => { const k = on; on = true; [...tw].forEach(t => { t.f(1, 1); tw.delete(t); t.done && t.done(); }); shadow = dirty = true; frame(performance.now()); on = k; };
    const ease = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    st.play = (ms, f, p = {}) => { const t = { ms: still ? 1 : Math.max(1, ms), f, e: p.ease || ease, t0: performance.now() + (still ? 0 : p.wait || 0), done: p.done, sh: p.shadow !== false }; if (p.key) { for (const q of tw) if (q.key === p.key) tw.delete(q); t.key = p.key; } tw.add(t); st.touch(); return t; };
    st.goto = (v, ms = 1100) => { const a = { ...st.view }, b = { ...a, ...v }; if (!ms) { Object.assign(st.view, b); return st.touch(); } st.play(ms, u => { for (const k in b) st.view[k] = a[k] + (b[k] - a[k]) * u; }, { key: 'cam', shadow: false }); };
    st.project = p => { const v = new T.Vector3(...p).project(cam); return [(v.x + 1) / 2 * st.w, (1 - v.y) / 2 * st.h]; };
    return st;
  };
})();
