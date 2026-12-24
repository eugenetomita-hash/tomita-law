/* The engraving. Passports and visas are printed with fine wavy lines that are hard to copy; here those lines rise up to form a letter.
   One small WebGL program draws every poster. Only posters on the screen are drawn, 30 times a second, and only once when the visitor prefers less motion.
   The lines always stop before the words begin, so the words sit on one flat colour. */
(function () {
  const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;out vec4 o;
uniform vec2 uR,uC;uniform float uS,uT,uMode,uPx;uniform vec3 uBg,uK,uK2;uniform vec3 uF;uniform vec4 uW;uniform sampler2D uM;
float ln(float f,float w){float d=abs(fract(f)-.5)*2.,a=fwidth(f)*1.6;return (1.-smoothstep(w-a,w+a,d))*(1.-smoothstep(.55,1.1,a));}
float edge(float f,float g,float w){float d=abs(fract(f)-.5)*2.,a=min(fwidth(f),fwidth(g))*1.6;return (1.-smoothstep(w-a,w+a,d))*(1.-smoothstep(.7,1.6,a));}
float ros(float r,float t,float t2,float r0,float r1,float n,float k,float ph,float w){float v=(r-r0)/(r1-r0)*2.-1.;if(abs(v)>=.999)return 0.;float s=asin(v),K=k/6.2831853;
  return max(edge((s-n*t+ph)*K,(s-n*t2+ph)*K,w),edge((3.14159265-s-n*t+ph)*K,(3.14159265-s-n*t2+ph)*K,w));}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);float un=uPx*760.;vec2 q=p/un;vec3 c=uBg;
  float f=uF.x<.5?smoothstep(uF.y,uF.z,p.x/uR.x):1.-smoothstep(uF.y,uF.z,p.y/uR.y);
  if(uMode<.5){
    vec2 l=(p-uC)/uS+.5;vec2 m=l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.?texture(uM,l).rg:vec2(0.);float s=smoothstep(.42,.58,m.r),h=m.g;
    float ca=cos(uW.w),sa=sin(uW.w);vec2 r=mat2(ca,-sa,sa,ca)*q;
    float wave=.030*uW.z*(sin(r.x*uW.y+uT)+.55*sin(r.x*uW.y*2.3-uT*.7+r.y*3.));
    float a=ln((r.y+wave-h*.075)*uW.x,mix(.13,.70,s));
    float b=ln((r.y-wave*1.5+.35*r.x+h*.05)*uW.x*.8,.10)*(1.-s);
    c=mix(c,uK,max(a*(1.-s),b*.75)*f);c=mix(c,uK2,a*s*f);
  }else{
    /* a rosette, the woven flower on certificates: two families of crossing curves between an outer and an inner edge */
    vec2 v=(p-uC)/uS;float r=length(v)*2.,t=atan(v.y,v.x),t2=atan(-v.y,-v.x)+3.14159265;
    float lobe=1.+.055*cos(t*14.+uT*.25);
    float outer=ros(r/lobe,t,t2,.60,.99,14.,9.,uT*.25,.20),mid=ros(r/lobe,t,t2,.30,.78,7.,14.,-uT*.2,.26),core=ros(r,t,t2,.03,.40,5.,12.,uT*.3,.24);
    c=mix(c,uK,outer*f);c=mix(c,uK2,max(mid,core)*f);
  }
  o=vec4(c,1.);}`;
  const gc = document.createElement('canvas'), gl = gc.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' }); let U = null;
  if (gl) {
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); U = new Proxy({}, { get: (o, k) => o[k] ??= gl.getUniformLocation(pr, k) }); }
  }
  /* each letter becomes a small height map: red = the shape, green = the same shape, softened, for the raised edge */
  const N = 384, maps = new Map();
  const fit = k => { const [x, X, y, Y] = TL.letters.size[k], m = Math.max(X - x, Y - y) * 1.16; return { m, x: (x + X) / 2 - m / 2, y: (y + Y) / 2 - m / 2 }; };
  const map = k => {
    if (maps.has(k)) return maps.get(k); const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d', { willReadFrequently: true }), { m, x, y } = fit(k); g.scale(N / m, N / m); g.translate(-x, -y); g.fill(new Path2D(TL.letters.d[k]));
    const im = g.getImageData(0, 0, N, N), s = new Float32Array(N * N); for (let i = 0; i < s.length; i++) s[i] = im.data[i * 4 + 3];
    let a = s.slice(), b = new Float32Array(N * N); const R = 7; for (let pass = 0; pass < 3; pass++) for (const [dx, dy] of [[1, N], [N, 1]]) { for (let j = 0; j < N; j++) { let sum = 0; for (let i = -R; i < N; i++) { if (i + R < N) sum += a[j * dy + (i + R) * dx]; if (i - R - 1 >= 0) sum -= a[j * dy + (i - R - 1) * dx]; if (i >= 0) b[j * dy + i * dx] = sum / (2 * R + 1); } } [a, b] = [b, a]; }
    const px = new Uint8Array(N * N * 4); for (let i = 0; i < s.length; i++) { px[i * 4] = s[i]; px[i * 4 + 1] = a[i]; px[i * 4 + 3] = 255; }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v); maps.set(k, t); return t;
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  /* every poster has its own waves, like every banknote */
  const WAVES = { L: [58, 7, 1, -.12], E: [58, 5, 1.2, .1], H: [62, 9, .8, .5], J: [56, 6, 1.3, -.35], B: [60, 8, 1, .22], EB: [62, 5, 1.1, -.2], '5': [56, 6, 1.2, .3], $: [60, 8, 1, -.3], '冨': [66, 6, .9, .12], '田': [60, 7, 1, .4], N: [58, 7, 1, .25], T: [58, 6, 1.1, -.2], A: [58, 6, 1, .3], '▶': [58, 6, 1.1, -.15] };

  const TALL = matchMedia('(max-width:899px),(max-aspect-ratio:19/20)'); // the same line as in site.css
  const all = new Set(); let raf = 0, last = 0;
  const seen = new IntersectionObserver(es => { es.forEach(e => { const s = [...all].find(x => x.el === e.target); if (s) { s.on = e.isIntersecting; if (s.on) s.draw(performance.now()); } }); wake(); }, { rootMargin: '80px' });
  const tick = now => { raf = 0; let live = false; const go = now - last > 31; all.forEach(s => { if (s.on) { live = true; go && s.draw(now); } }); if (go) last = now; if (live && !TL.still && !document.hidden) raf = requestAnimationFrame(tick); };
  const wake = () => { if (!raf && !TL.still) raf = requestAnimationFrame(tick); }; document.addEventListener('visibilitychange', wake);
  TL.engrave = (el, art, th, place) => {
    const cv = el.querySelector('canvas'), g = cv.getContext('2d', { alpha: false }), s = { el, on: false }; let W = 0, H = 0, w = 0, h = 0, dpr = 1;
    const box = () => { const tall = !place && TALL.matches, o = place || (tall ? { cx: .52 * W, cy: .5 * W, S: W * (art === 'O' ? .68 : .74), f: [1, .835 * W / H, .9 * W / H] } : { cx: .765 * W, cy: .5 * H, S: Math.min(H, W * .62) * (art === 'O' ? 1.12 : 1.1), f: [0, .47, .56] }); return o; };
    s.draw = now => {
      if (!w) return; const b = box(), t = TL.still ? 8 : now / 1000 * .32 + 4;
      if (!U) { g.fillStyle = th.a; g.fillRect(0, 0, w, h); if (art !== 'O') { const f = fit(art); g.save(); g.scale(dpr, dpr); g.translate(b.cx - b.S / 2, b.cy - b.S / 2); g.scale(b.S / f.m, b.S / f.m); g.translate(-f.x, -f.y); g.fillStyle = th.k2; g.fill(new Path2D(TL.letters.d[art])); g.restore(); } return; }
      if (gc.width < w || gc.height < h) { gc.width = Math.max(gc.width, w); gc.height = Math.max(gc.height, h); }
      gl.viewport(0, 0, w, h); gl.uniform2f(U.uR, w, h); gl.uniform2f(U.uC, b.cx * dpr, b.cy * dpr); gl.uniform1f(U.uS, b.S * dpr); gl.uniform1f(U.uT, t); gl.uniform1f(U.uPx, dpr * Math.max(.62, Math.min(1.25, Math.max(W * .55, H) / 800))); gl.uniform1f(U.uMode, art === 'O' ? 1 : 0); gl.uniform3fv(U.uBg, rgb(th.a)); gl.uniform3fv(U.uK, rgb(th.k)); gl.uniform3fv(U.uK2, rgb(th.k2)); gl.uniform3f(U.uF, ...b.f); gl.uniform4f(U.uW, ...(WAVES[art] || [140, 0, 0, 0])); if (art !== 'O') gl.bindTexture(gl.TEXTURE_2D, map(art));
      gl.drawArrays(gl.TRIANGLES, 0, 3); g.drawImage(gc, 0, gc.height - h, w, h, 0, 0, w, h);
    };
    const size = () => { W = el.clientWidth; H = el.clientHeight; dpr = Math.min(devicePixelRatio || 1, 1.75); w = Math.round(W * dpr); h = Math.round(H * dpr); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } s.draw(performance.now()); };
    s.box = () => { const b = box(), f = fit(art); return { k: b.S / f.m, x: b.cx - b.S / 2 - f.x * b.S / f.m, y: b.cy - b.S / 2 - f.y * b.S / f.m }; }; // where the letter is drawn; the opening lands on it
    s.flat = () => { const b = box(); return b.f[0] ? { axis: 'y', from: b.f[2] * H } : { axis: 'x', to: b.f[1] * W }; }; // where words may go; used by the reading check
    const ro = new ResizeObserver(size); ro.observe(el); all.add(s); seen.observe(el); s.end = () => { all.delete(s); seen.unobserve(el); ro.disconnect(); }; size(); return s;
  };
  TL.posters = all; TL.artBox = (el) => [...all].find(x => x.el === el)?.box();
})();
