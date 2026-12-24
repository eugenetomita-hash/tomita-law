/* The 3D stage: photo cards and the airplane window, drawn directly with WebGL 2. No library. Units are screen pixels, origin in the middle. */
(function () {
  const TL = window.TL = window.TL || {};
  /* ---------- rotations ---------- */
  const Q = TL.Q = {
    x: a => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)], y: a => [0, Math.sin(a / 2), 0, Math.cos(a / 2)], z: a => [0, 0, Math.sin(a / 2), Math.cos(a / 2)],
    mul: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]],
    slerp(a, b, t) {
      let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = 1; if (d < 0) { d = -d; s = -1; }
      let u = 1 - t, v = t; if (d < .9995) { const o = Math.acos(d), k = Math.sin(o); u = Math.sin(u * o) / k; v = Math.sin(t * o) / k; } v *= s;
      const r = [a[0] * u + b[0] * v, a[1] * u + b[1] * v, a[2] * u + b[2] * v, a[3] * u + b[3] * v], l = Math.hypot(...r); return r.map(n => n / l);
    },
    rot(q, p) { const [x, y, z, w] = q, [a, b, c] = p, i = w * a + y * c - z * b, j = w * b + z * a - x * c, k = w * c + x * b - y * a, l = -x * a - y * b - z * c; return [i * w - l * x - j * z + k * y, j * w - l * y - k * x + i * z, k * w - l * z - i * y + j * x]; },
  };
  const mat = (p, q, sx, sy, sz) => { const [x, y, z, w] = q; return [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0, 2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0, 2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, p[0], p[1], p[2], 1]; };

  /* outline of a rounded rectangle; n is the outward direction */
  const outline = (hw, hh, r, k) => { const o = []; for (let c = 0; c < 4; c++) { const cx = [1, -1, -1, 1][c] * (hw - r), cy = [1, 1, -1, -1][c] * (hh - r); for (let i = 0; i <= k; i++) { const a = (c + i / k) * Math.PI / 2, n = [Math.cos(a), Math.sin(a)]; o.push({ p: [cx + r * n[0], cy + r * n[1]], n }); } } return o; };

  function cardMesh() {
    const O = outline(.5, .625, .085, 8), v = [], uv = p => [p[0] + .5, p[1] / 1.25 + .5];
    const put = (p, z, n, t) => v.push(p[0], p[1], z, ...n, ...t);
    O.forEach((a, i) => {
      const b = O[(i + 1) % O.length];
      for (const f of [1, -1]) { const N = [0, 0, f], m = t => f > 0 ? t : [1 - t[0], t[1]]; put([0, 0], f / 2, N, m([.5, .5])); put((f > 0 ? a : b).p, f / 2, N, m(uv((f > 0 ? a : b).p))); put((f > 0 ? b : a).p, f / 2, N, m(uv((f > 0 ? b : a).p))); }
      for (const [c, z] of [[a, .5], [a, -.5], [b, .5], [b, .5], [a, -.5], [b, -.5]]) put(c.p, z, [...c.n, 0], uv(c.p));
    }); return new Float32Array(v);
  }
  /* airplane window: height 1. The opening is HOLE wide, high, corner */
  const HOLE = TL.HOLE = { w: .5, h: .72, r: .22 };
  function frameMesh() {
    const k = 16, A = outline(HOLE.w / 2, HOLE.h / 2, HOLE.r, k), B = outline(.39, .5, .34, k), P = 40, e = .42, v = [], sp = (c, n) => Math.sign(c) * Math.abs(c) ** n;
    const at = (i, j) => { i %= A.length; const t = j / P * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), u = .5 + .5 * sp(c, e), a = A[i], b = B[i], N = [sp(c, 2 - e) / .14, sp(s, 2 - e) / .3], l = Math.hypot(...N) || 1; return [a.p[0] + (b.p[0] - a.p[0]) * u, a.p[1] + (b.p[1] - a.p[1]) * u, .5 * sp(s, e), a.n[0] * N[0] / l, a.n[1] * N[0] / l, N[1] / l, u, 0]; };
    for (let i = 0; i < A.length; i++) for (let j = 0; j < P; j++) for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) v.push(...at(i + x, j + y));
    return new Float32Array(v);
  }

  const VS = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 t; uniform mat4 M; uniform vec3 R; out vec3 vN; out vec2 vT; out vec3 vP; flat out float side;
  void main(){ vec4 w=M*vec4(p,1.); float d=R.z-w.z, a=10., b=R.z*2.4; vN=normalize(mat3(M)*(n/vec3(dot(M[0].xyz,M[0].xyz),dot(M[1].xyz,M[1].xyz),dot(M[2].xyz,M[2].xyz)))); vT=t; vP=w.xyz; side=abs(n.z)<.5?1.:0.;
    gl_Position=vec4(w.x*R.z*2./R.x, w.y*R.z*2./R.y, (d*(b+a)-2.*a*b)/(b-a), d); }`;
  const FC = `#version 300 es
  precision highp float; in vec3 vN; in vec2 vT; in vec3 vP; flat in float side; uniform sampler2D T; uniform float A,G,B; out vec4 o;
  void main(){ vec3 c=texture(T,vT).rgb; float a=A*mix(1.,.9,G);
    if(side>.5){ c=mix(c,vec3(1.),.22+.2*vN.y); a=A; }
    else { vec2 q=abs((vT-.5)*vec2(1.,1.25))-vec2(.5,.625)+.085; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.085; c=mix(c,vec3(1.),smoothstep(-.014,-.002,d)*.5*G); c=mix(c,vec3(1.),G*.10*smoothstep(.1,1.1,vT.y)); }
    if(side<.5) c*=mix(.965,1.,G); c=mix(c,vec3(.955,.965,.972),B); o=vec4(c*a,a); }`;
  const FF = `#version 300 es
  precision highp float; in vec3 vN; in vec2 vT; in vec3 vP; uniform float A; out vec4 o;
  void main(){ vec3 n=normalize(vN), v=vec3(0.,0.,1.), l=normalize(vec3(-.45,.75,.55)); float h=n.y*.5+.5, d=max(dot(n,l),0.), f=pow(1.-abs(n.z),3.), s=pow(max(dot(n,normalize(l+v)),0.),48.);
    vec3 c=mix(vec3(.16,.31,.40),vec3(.44,.68,.79),h*.55+d*.5); c=mix(c,vec3(.93,.97,.99),smoothstep(.72,1.,n.y)*.55); c+=s*.35+f*.05; o=vec4(c*A,A); }`;

  TL.stage = function (canvas) {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' }); if (!gl) return null;
    const prog = fs => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return { p, u: n => gl.getUniformLocation(p, n) }; };
    const mesh = d => { const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 32, o); }); return { a, n: d.length / 8 }; };
    const C = prog(FC), F = prog(FF), card = mesh(cardMesh()), frame = mesh(frameMesh()), cu = { M: C.u('M'), R: C.u('R'), A: C.u('A'), G: C.u('G'), B: C.u('B') }, fu = { M: F.u('M'), R: F.u('R'), A: F.u('A') };
    /* one photo per frame goes to the graphics card, so scrolling never stops for loading */
    let line = Promise.resolve(); const turn = () => line = line.then(() => new Promise(r => { requestAnimationFrame(r); setTimeout(r, 120); }));
    const tex = new Map(), an = gl.getExtension('EXT_texture_filter_anisotropic');
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    let W = 1, H = 1, D = 1;
    const S = {
      size() { const r = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; D = H * 2.2; canvas.width = Math.round(W * r); canvas.height = Math.round(H * r); gl.viewport(0, 0, canvas.width, canvas.height); return [W, H, D]; },
      load(name) {
        if (tex.has(name)) return tex.get(name).done; const e = { t: null, at: 0 }; tex.set(name, e); const im = new Image(); im.src = TL.photos ? TL.photos[name] : 'img/' + name + '.webp';
        return e.done = im.decode().then(turn).then(() => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8); e.t = t; S.dirty = true; }).catch(() => {});
      },
      /* cards: back to front, { p, q, w, a, g, tex, d }  frame: { p, q, h, d, a } */
      draw(cards, fr) {
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.useProgram(C.p); gl.uniform3f(cu.R, W, H, D); gl.bindVertexArray(card.a);
        for (const c of cards) { const e = tex.get(c.tex); if (!e || !e.t || c.a < .004) continue; gl.bindTexture(gl.TEXTURE_2D, e.t); gl.uniformMatrix4fv(cu.M, false, mat(c.p, c.q, c.w, c.w, c.d)); gl.uniform1f(cu.A, c.a); gl.uniform1f(cu.G, c.g); gl.uniform1f(cu.B, c.f || 0); gl.drawArrays(gl.TRIANGLES, 0, card.n); }
        if (fr && fr.a > .004) { gl.useProgram(F.p); gl.uniform3f(fu.R, W, H, D); gl.bindVertexArray(frame.a); gl.uniformMatrix4fv(fu.M, false, mat(fr.p, fr.q, fr.h, fr.h, fr.d)); gl.uniform1f(fu.A, fr.a); gl.drawArrays(gl.TRIANGLES, 0, frame.n); }
      },
      clear() { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    }; return S;
  };
})();
