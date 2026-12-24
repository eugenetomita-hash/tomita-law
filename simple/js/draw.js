/* Every picture on the site, drawn as thin lines. Colors live in css/site.css:
   l = navy line, f = quiet line, r = red line, w/s/p/k/n/o = white, wash, pale blue, light red, navy and red fills. */
(function () {
  const D = window.DRAW = {}, n = v => +v.toFixed(1);
  const p = (d, c) => `<path d="${d}" class="${c}"/>`, rect = (x, y, w, h, c, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" class="${c}"${r ? ` rx="${r}"` : ''}/>`, circ = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" class="${c}"/>`;
  const at = (x, y, s, k = 1) => `<g transform="translate(${n(x)} ${n(y)})${k === 1 ? '' : ` scale(${k})`}">${s}</g>`;
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const svg = (w, h, body, cls = '', y = 0) => `<svg class="pic ${cls}" viewBox="0 ${y} ${w} ${h}" aria-hidden="true">${body}</svg>`;

  /* ---------- small parts ---------- */
  const pole = (h, flag) => p(`M0 0V${-h}`, 'l') + circ(0, -h, 3, 'n') + at(1, -h + 4, flag);
  const cloth = 'M0 0Q14 -6 28 0T56 0V36Q42 42 28 36T0 36Z';
  const JP = p(cloth, 'l w') + circ(28, 18, 9.5, 'o');
  const US = p(cloth, 'w') + [3, 14, 25].map(y => p(`M0 ${y}Q14 ${y - 6} 28 ${y}T56 ${y}V${y + 6}Q42 ${y + 12} 28 ${y + 6}T0 ${y + 6}Z`, 'o')).join('') + p('M0 0Q13 -6 26 -.6V19Q13 14 0 20Z', 'n') + [[6, 4], [13, 3], [20, 4], [6, 12], [13, 11], [20, 12]].map(a => circ(a[0], a[1], 1.4, 'w')).join('') + p(cloth, 'l');
  D.flag = (c, h = 90) => pole(h, c === 'jp' ? JP : US);
  const palm = (h, lean = 6) => { const f = [[-34, 8, -20, -12], [-30, -8, -16, -18], [-14, -22, -8, -18], [14, -22, 6, -18], [30, -8, 16, -18], [34, 8, 20, -12]]; return p(`M0 0Q${lean * .2} ${-h * .5} ${lean} ${-h}`, 'l') + at(lean, -h, f.map(a => p(`M0 0Q${a[2]} ${a[3]} ${a[0]} ${a[1]}Q${a[2] * .8} ${a[3] * .35} 0 0Z`, 'l p')).join('')); };
  const block = (x, g, w, h, kind, c = 'f s') => { let o = rect(x, g - h, w, h, c), k = c.includes('l') ? 'f' : 'f'; const pad = 6; if (kind === 'v') for (let i = x + pad + 2; i < x + w - pad; i += 7) o += p(`M${n(i)} ${g - h + 9}V${g}`, k); if (kind === 'h') for (let y = g - h + 10; y < g - 4; y += 9) o += p(`M${x + pad} ${n(y)}H${x + w - pad}`, k); return o; };
  const windows = (x, y, w, h, cols, rows, lit = []) => { let o = ''; const cw = w / cols, rh = h / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o += rect(x + c * cw + cw * .2, y + r * rh + rh * .2, cw * .6, rh * .6, lit.includes(r * cols + c) ? 'f k' : 'f w'); return o; };
  /* a person, 92 tall, feet at 0,0 */
  const person = (o = {}) => { const c = o.c || 'n'; return p(`M-7 -36V-1M7 -36V-1`, 'leg') + p('M-15 -34V-55Q-15 -68 0 -68Q15 -68 15 -55V-34Z', 'l ' + c) + (o.arm ? p(o.arm, 'arm ' + (c === 'n' ? '' : 'thin')) : '') + circ(0, -81, 10.5, 'l w') + (o.hat ? p('M-13 -83Q-12 -97 0 -97Q12 -97 13 -83Z', 'l k') + p('M-16 -83H17', 'l') : ''); };
  const bag = rect(-13, -34, 26, 32, 'l k', 3) + p('M-6 -34V-46H6V-34M-5 -26V-10M5 -26V-10', 'l') + circ(-8, -1, 2.4, 'n') + circ(8, -1, 2.4, 'n');
  const tokyoTower = h => { const k = h / 170; return `<g transform="scale(${k})">` + p('M-2.5 -170H2.5L4 -128H-4Z', 'r k') + p('M-6 -128H6L9 -100H-9Z', 'r k') + rect(-12, -100, 24, 9, 'r w') + p('M-9 -91H9Q12 -56 22 -38H-22Q-12 -56 -9 -91Z', 'r k') + rect(-26, -44, 52, 8, 'r w') + p('M-22 -36H22Q28 -14 38 0H26Q18 -20 0 -20Q-18 -20 -26 0H-38Q-28 -14 -22 -36Z', 'r k') + p('M-9 -91L15 -64M9 -91L-15 -64M-13 -66L20 -44M13 -66L-20 -44M-22 -36L4 -20M22 -36L-4 -20M-6 -128L8 -112M6 -128L-8 -112', 'r thin') + '</g>'; };
  const fuji = p('M-150 0Q-70 -40 -28 -118H26Q70 -40 150 0Z', 'f s') + p('M-28 -118H26L42 -88L28 -78L16 -90L2 -74L-12 -90L-26 -76L-42 -90Z', 'f w');
  const skytree = p('M-11 0L-4 -150H4L11 0Z', 'f s') + rect(-9, -112, 18, 9, 'f w') + rect(-7, -138, 14, 6, 'f w') + p('M0 -150V-196', 'f') + p('M-8 -40H8M-6.500 -76H6.500', 'f');
  const cityHall = rect(-62, -34, 124, 34, 'l w') + rect(-40, -56, 80, 22, 'l w') + rect(-23, -136, 46, 80, 'l s') + rect(-17, -152, 34, 16, 'l w') + p('M-17 -152L0 -176L17 -152Z', 'l p') + p('M0 -176V-190', 'l') + [-14, -5, 4, 13].map(x => p(`M${x} -130V-60`, 'f')).join('') + [-52, -40, -28, -16, 16, 28, 40, 52].map(x => p(`M${x} -28V-8`, 'f')).join('') + p('M-7 0V-18H7V0', 'l w') + [-30, -10, 10, 30].map(x => p(`M${x} -50V-40`, 'f')).join('');
  const plane = p('M-14 3L-27 20H-17L10 4Z', 'n') + p('M-33 -2L-43 -21H-33L-18 -5Z', 'n') + p('M-38 0Q-36 -7 -20 -7.500H18Q34 -6 40 1.500Q35 7 18 7.500H-22Q-36 7 -38 0Z', 'n') + p('M-20 -1.500H20', 'win') + p('M27 -4.500Q32 -3 35 0H27Z', 'w');
  const ship = p('M-62 -16H58L48 6H-52Z', 'l w') + p('M-59 -8H54', 'l') + rect(-56, -44, 18, 28, 'l w') + rect(-52, -40, 10, 6, 'p') + p('M-47 -44V-54', 'l') + [[-32, 'k'], [-12, 'p'], [8, 'w'], [28, 'p']].map(a => rect(a[0], -27, 18, 11, 'l ' + a[1])).join('') + [[-22, 'w'], [-2, 'p'], [18, 'k']].map(a => rect(a[0], -38, 18, 11, 'l ' + a[1])).join('');

  /* ---------- Japan to America: two cities, the sea floor between them, one route ----------
     The floor is the real Pacific in outline: the trench beside Japan, Hawaii in the middle, the slope up to California. */
  const FLOOR = [[0, 0], [.007, 8], [.014, 32], [.036, 50], [.048, 92], [.066, 146], [.08, 212], [.098, 226], [.114, 190], [.142, 162], [.19, 154], [.247, 148], [.282, 130], [.306, 104], [.324, 104], [.342, 138], [.395, 146], [.433, 141], [.47, 110], [.49, 52], [.506, 14], [.513, -4], [.525, -17], [.538, -6], [.551, 6], [.57, 44], [.592, 102], [.628, 142], [.705, 152], [.753, 144], [.778, 124], [.792, 142], [.85, 148], [.9, 134], [.928, 102], [.95, 62], [.976, 34], [.992, 10], [1, 0]];
  const G = 330, SEA = 338;
  D.arc = (o, t) => ({ x: o.a + (o.b - o.a) * t, y: G - 4 * o.h * t * (1 - t) });
  D.big = { W: 1600, a: 276, b: 1392, h: 108, cl: 285, cr: 1315, xs: [330, 575, 820, 1065, 1310], top: 0, H: 600 };
  D.small = { W: 640, a: 140, b: 520, h: 74, cl: 160, cr: 488, xs: [150, 239, 327, 416, 504], top: 128, H: 320 };
  D.band = { W: 1600, a: 276, b: 1396, h: 66, cl: 285, cr: 1315, top: 150, H: 222 };
  D.scene = (o, id, cut) => {
    const { W, cl, cr } = o, r = rnd(41 + W), end = o.top + o.H, sm = W < 900, k = sm ? .72 : 1;
    const floor = FLOOR.map(f => [cl + (cr - cl) * f[0], G + f[1] * (sm ? .5 : 1)]), earth = `M-4 ${G}H${cl}${floor.map(f => `L${n(f[0])} ${n(f[1])}`).join('')}H${W + 4}V${end + 4}H-4Z`;
    let ha = ''; for (let i = 0; i < (sm ? 60 : 170); i++) { const x = r() * W, y = G + 16 + r() * (end - G - 20), l = 26 + r() * 60; ha += `M${n(x)} ${n(y)}h${n(l)}`; }
    let wa = ''; for (let i = 0; i < (sm ? 12 : 36); i++) { const x = cl + 30 + r() * (cr - cl - 130), y = SEA + 14 + r() * (sm ? 50 : 100), l = 20 + r() * 50; wa += `M${n(x)} ${n(y)}h${n(l)}`; }
    const jp = at(64, G, fuji) + block(6, G, 24, 44, 'h') + block(34, G, 30, 66, 'v') + block(68, G, 22, 92, 'h') + block(94, G, 26, 58, 'v') + at(236, G, skytree, .86) + block(188, G, 26, 72, 'h') + block(250, G, 20, 50, 'v') + block(214, G, 18, 96, 'v') + at(150, G, tokyoTower(168)) + at(270, G, D.flag('jp', 96));
    const la = p(`M${W - 196} ${G}Q${W - 150} ${G - 60} ${W - 100} ${G - 44}T${W + 10} ${G - 78}V${G}Z`, 'f s') + block(W - 62, G, 26, 118, 'v') + p(`M${W - 164} ${G}V${G - 128}Q${W - 164} ${G - 146} ${W - 151} ${G - 146}Q${W - 138} ${G - 146} ${W - 138} ${G - 128}V${G}`, 'f s') + block(W - 30, G, 28, 84, 'h') + at(W - 80, G, cityHall, .88) + at(W - 12, G, palm(74, -6), .9) + at(W - 198, G, D.flag('us', 104));
    const hawaii = at(cl + (cr - cl) * .527, G - 15, palm(22, 3), .8), A = `M${o.a} ${G}Q${(o.a + o.b) / 2} ${G - 2 * o.h} ${o.b} ${G}`;
    const nodes = (o.xs || []).map((x, i) => { const y = D.arc(o, (x - o.a) / (o.b - o.a)).y; return `<circle class="node" data-node="${i}" cx="${x}" cy="${n(y)}" r="${sm ? 6 : 6.5}"/>`; }).join('');
    return `<svg class="pic scene ${cut || ''}" viewBox="0 ${o.top} ${W} ${o.H}" aria-hidden="true"><defs><clipPath id="${id}"><path d="${earth}"/></clipPath></defs>
      ${rect(cl, SEA, cr - cl, end - SEA, 'p')}${p(wa, 'wave')}${p(`M${cl} ${SEA}H${cr}`, 'sea')}
      ${sm ? at(-92, 0, jp) : jp}${sm ? at(92, 0, la) : la}
      ${p(earth, 's')}<g clip-path="url(#${id})">${p(ha, 'hatch')}</g>${p(`M-4 ${G}H${cl}${floor.map(f => `L${n(f[0])} ${n(f[1])}`).join('')}H${W + 4}`, 'l')}
      ${hawaii}${at(cl + (cr - cl) * (sm ? .24 : .757), SEA, ship, k)}
      <path class="route" d="${A}"/><path class="done" d="${A}" pathLength="1"/>${nodes}<g class="plane">${plane}</g></svg>`;
  };
  /* fly the plane to t (0 to 1) */
  D.fly = (el, o, to, ms = 1500, from) => {
    const done = el.querySelector('.done'), pl = el.querySelector('.plane'), nodes = [...el.querySelectorAll('.node')]; cancelAnimationFrame(el._f); const a = from ?? el._t ?? 0, t0 = performance.now(), sm = o.W < 900 ? .74 : 1;
    const put = t => { el._t = t; const q = D.arc(o, t), s = Math.atan2(-4 * o.h * (1 - 2 * t), o.b - o.a) * 57.3 * .55; pl.setAttribute('transform', `translate(${n(q.x)} ${n(q.y - 17 * sm)}) rotate(${n(s)}) scale(${sm})`); done.setAttribute('stroke-dasharray', `${D.part(o, t)} 2`); nodes.forEach((c, i) => c.classList.toggle('on', D.arc(o, t).x >= o.xs[i] - 1)); };
    if (ms <= 0 || matchMedia('(prefers-reduced-motion:reduce)').matches) return put(to);
    const step = now => { const u = Math.min(1, Math.max(0, (now - t0) / ms)), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; put(a + (to - a) * e); if (u < 1 && el.isConnected) el._f = requestAnimationFrame(step); }; put(a); el._f = requestAnimationFrame(step);
  };
  /* share of the curve's length covered at t */
  D.part = (o, t) => { const len = T => { let s = 0, q = D.arc(o, 0); for (let i = 1; i <= 40; i++) { const m = D.arc(o, T * i / 40); s += Math.hypot(m.x - q.x, m.y - q.y); q = m; } return s; }; return +(len(t) / (o.len ??= len(1))).toFixed(4); };

  /* ---------- one picture for each visa: 480 wide, standing on the same ground line ---------- */
  const g = 230, stage = (body, under = '') => svg(480, 262, rect(-2, g, 484, 34, 's') + under + p('M12 246h40M150 252h54M300 245h38M410 253h44', 'hatch') + body + p(`M-2 ${g}H482`, 'ground'));
  const V = D.visa = {};
  V.l = stage(rect(40, 92, 104, 138, 'l w') + windows(48, 100, 88, 96, 4, 4, [5]) + p('M80 230V206H104V230M92 206V230', 'l w') + at(60, 92, D.flag('jp', 58), .78)
    + rect(336, 66, 112, 164, 'l w') + windows(344, 74, 96, 122, 4, 5, [6, 13]) + p('M380 230V206H404V230M392 206V230', 'l w') + at(356, 66, D.flag('us', 58), .78)
    + p('M156 128Q240 62 318 116', 'r dash') + p('M306 104L320 117L303 121', 'r') + at(222, g, person({ arm: 'M8 -58Q20 -46 25 -38' })) + at(254, g, bag, .9));
  V.e = stage(p('M250 230V74M330 230V74M250 150H330M250 230L330 150M330 230L250 150', 'l') + p('M118 74H372V84H118Z', 'l w') + p('M290 74V44L130 74M290 44L366 74', 'l') + rect(272, 84, 30, 20, 'l p') + p('M170 84V120M206 84V120', 'l') + rect(158, 120, 62, 26, 'r k') + p('M170 120V146M182 120V146M194 120V146M206 120V146', 'r thin')
    + at(112, 224, `<g transform="scale(1.560)">${ship}</g>`) + rect(350, 204, 58, 26, 'l p') + rect(410, 204, 58, 26, 'l w') + rect(380, 178, 58, 26, 'l k') + p('M364 204V230M378 204V230M394 204V230M424 204V230M438 204V230M454 204V230M394 178V204M408 178V204M424 178V204', 'f'), rect(-2, g, 236, 34, 'p'));
  V.h = stage(rect(48, 60, 104, 76, 'l w') + rect(56, 68, 88, 60, 'f w') + p('M74 84H126M68 96H132M78 107H110', 'f') + circ(128, 114, 9, 'r k') + p('M123 121L120 138L128 133L136 138L133 121', 'r k') + rect(318, 44, 128, 92, 'l w') + p('M332 118V60M332 118H432', 'f') + p('M336 112Q366 108 382 84T430 62', 'r') + p('M350 118V104M372 118V92M394 118V78M416 118V68', 'f')
    + at(212, g, person({ arm: 'M9 -58Q22 -52 34 -50' })) + p('M196 230', 'l') + rect(232, 168, 132, 8, 'l w') + p('M244 176V230M352 176V230', 'l') + rect(262, 112, 74, 46, 'l p', 3) + p('M299 158V168M284 168H314', 'l') + p('M272 124H300M272 133H318M272 142H308', 'l thin') + rect(338, 152, 12, 16, 'l k'));
  V.j = stage(p('M88 230L112 150M232 230L208 150', 'l') + rect(56, 50, 208, 112, 'l w') + p([...Array(8)].map((_, i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `M${n(120 + 25 * c)} ${n(106 + 25 * s)}L${n(120 + 35 * c)} ${n(106 + 35 * s)}`; }).join(''), 'cog') + circ(120, 106, 26, 'l p') + circ(120, 106, 10, 'l w') + p('M176 80H242M176 98H226M176 116H236M176 134H214', 'f') + p('M120 106L170 80', 'r thin')
    + at(286, g, person({ arm: 'M-9 -58Q-28 -70 -44 -88' })) + at(366, g, person({ c: 'p', hat: 1 }), .96) + at(424, g, person({ c: 'k', hat: 1 }), .92));
  V.b = stage(rect(56, 48, 168, 128, 'l w', 5) + p('M56 78H224', 'l') + rect(57.300, 49.300, 165.400, 28, 'n', 4) + p('M92 40V58M188 40V58', 'l') + [0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => circ(74 + c * 22, 94 + r * 21, 2.600, 'cal')).join('')).join('') + p('M118 104.500H184', 'none') + rect(107, 105, 88, 20, 'r', 10) + p('M84 176V230M196 176V230', 'l')
    + at(290, g, person({ arm: 'M8 -58Q20 -46 26 -40' })) + at(322, g, bag, .95) + rect(384, 110, 70, 120, 'l w') + windows(389, 116, 60, 80, 3, 4, [4]) + p('M410 230V206H428V230', 'l w') + at(419, 110, D.flag('us', 50), .7));
  V.g = stage(p('M214 230V142L296 82L378 142V230Z', 'l w') + p('M200 152L296 80L392 152', 'l') + rect(346, 88, 16, 32, 'l w') + rect(276, 178, 38, 52, 'l k') + circ(306, 205, 2.500, 'n') + rect(232, 164, 28, 28, 'l p') + rect(332, 164, 28, 28, 'l p') + p('M246 164V192M232 178H260M346 164V192M332 178H360', 'l thin')
    + p('M432 230V166', 'l') + circ(432, 146, 28, 'l p') + p('M432 196L444 182M432 184L422 172', 'l') + rect(34, 48, 138, 86, 'l w', 7) + rect(46, 70, 34, 44, 'f p') + circ(63, 85, 7, 'l w') + p('M50 114Q50 97 63 97Q76 97 76 114Z', 'l n') + p('M46 60H112', 'l') + p('M92 76H156M92 88H142M92 100H150', 'f') + circ(152, 116, 13, 'r k') + p('M146 116L151 121L159 111', 'r')
    + at(82, g, person(), .9) + at(118, g, person({ c: 'p' }), .84) + at(150, g, person({ c: 'k' }), .56));
  V.c = stage(rect(150, 70, 180, 118, 'l w', 5) + p('M210 188V214H270V188M180 230H300V214H180Z', 'l w') + [96, 122, 148].map((y, i) => rect(172, y - 8, 16, 16, i < 2 ? 'r k' : 'l w', 3) + p(`M200 ${y}H${300 - i * 18}`, 'f')).join('') + p('M176 96L180 100L186 91M176 122L180 126L186 117', 'r') + at(104, g, person()) + at(384, g, person({ c: 'p' })));
  V['l-blanket'] = stage([[34, 112, 5], [140, 82, 7], [346, 96, 6]].map(([x, h, r], i) => rect(x, g - h, 78, h, 'l w') + windows(x + 6, g - h + 6, 66, h - 34, 3, r - 3, [i + 1]) + p(`M${x + 30} 230V212H${x + 48}V230`, 'l w')).join('') + at(56, 118, D.flag('jp', 46), .7) + at(368, 134, D.flag('us', 46), .7) + rect(246, 116, 74, 94, 'l w') + p('M258 134H308M258 146H300M258 158H304M258 170H290', 'f') + circ(302, 192, 12, 'r k') + p('M296 192L301 197L308 187', 'r') + p('M283 116V60H74V66M283 60H386V82M180 60V142', 'r dash'));
  V['b-work'] = V.h; V['b-training'] = V.j;

  /* ---------- the office building, cut open ---------- */
  D.office = (t = {}) => { const g = 330, fl = 46, x = 470, w = 330, top = g - 6 * fl, shaft = 640; let b = '';
    b += rect(-2, g, 1204, 150, 's') + p('M30 372h70M180 420h46M60 446h90M300 456h60M1010 410h60M940 448h100M1110 380h50M900 450h30', 'hatch');
    b += block(40, g, 54, 86, 'h') + block(100, g, 40, 124, 'v') + block(1040, g, 60, 110, 'v') + block(1106, g, 50, 74, 'h') + block(985, g, 44, 190, 'v') + at(208, g, palm(96, 7)) + at(384, g, palm(82, -6)) + at(900, g, palm(90, 6)) + at(1172, g, palm(80, -6));
    b += rect(x, top, w, 6 * fl, 'l w'); for (let i = 0; i < 6; i++) { const y = g - (i + 1) * fl; b += i === 4 ? rect(x, y, w, fl, 'l k') : p(`M${x} ${y}H${x + w}`, 'l'); if (i && i !== 4) for (let q = 0; q < 6; q++) { const wx = x + 14 + q * 52; if (Math.abs(wx + 17 - shaft - 20) > 34) b += rect(wx, y + 11, 34, 22, 'f s'); } }
    const y5 = g - 5 * fl; b += at(x + 252, y5 + fl, person(), .4) + at(x + 288, y5 + fl, person({ c: 'p' }), .4) + p(`M${x + 262} ${y5 + fl - 14}H${x + 279}M${x + 270} ${y5 + fl - 14}V${y5 + fl}`, 'l');
    b += rect(x - 150, g, w + 150, 66, 'l w') + p(`M${x - 250} ${g}L${x - 150} ${g + 66}V${g}Z`, 'w') + p(`M${x - 250} ${g}L${x - 150} ${g + 66}`, 'l') + p(`M${x - 40} ${g + 66}V${g + 34}M${x + 40} ${g + 66}V${g + 34}M${x + 120} ${g + 66}V${g + 34}M${x + 250} ${g + 66}V${g + 34}`, 'f');
    const car = c => p('M-30 -3V-12Q-30 -16 -24 -17L-14 -27H10L21 -17Q30 -16 30 -11V-3Z', 'l ' + c) + p('M-15 -17L-9 -24H-1V-17ZM4 -17V-24H8L14 -17Z', 'w') + circ(-16, -3, 5.500, 'l w') + circ(16, -3, 5.500, 'l w');
    b += at(x + 82, g + 66, car('n')) + at(x + 272, g + 66, car('p'));
    b += rect(shaft, top, 40, 6 * fl + 66, 'l p') + p(`M${shaft + 20} ${top}V${y5 + 8}`, 'f') + rect(shaft + 5, y5 + 8, 30, 36, 'l w') + p(`M${shaft + 20} ${y5 + 8}V${y5 + 44}`, 'l');
    b += p(`M-2 ${g}H${x - 250}M${x - 150} ${g}H1202`, 'ground') + p(`M${x} ${g}V${g - 34}H${x + 30}V${g}`, 'l w') + rect(x - 12, g - 44, 54, 7, 'n');
    b += p(`M120 ${g - 5}H${x - 246}L${x - 147} ${g + 58}H${shaft + 20}V${y5 + 40}H${x + 236}`, 'r big') + p(`M${x + 15} ${g - 6}H${shaft + 20}`, 'r big dash');
    const pin = (px, py, k) => `<g class="pin">${circ(px, py, 13, 'n')}<text x="${px}" y="${py + 5}">${k}</text></g>`;
    b += pin(170, g - 5, 1) + pin(x + 20, g + 40, 2) + pin(shaft + 20, g - 2 * fl, 3) + pin(x + 15, g - 18, 'A');
    const tx = (px, py, k, a = 'start', c = '') => k ? `<text class="lab ${c}" x="${px}" y="${py}" text-anchor="${a}">${k}</text>` : '';
    return svg(1200, 420, b + tx(x + w + 14, y5 + 29, '5F  Suite 540E', 'start', 'hi') + tx(x + w + 14, g + 42, 'B1  Visitors') + tx(36, g + 34, 'Olympic Blvd.') + tx(x + w / 2, top - 12, '11835 East Tower', 'middle'), 'cutaway', 18); };

  /* ---------- papers ---------- */
  const ic = b => `<svg class="ic" viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`, sheet = b => ic(p('M13 5H41L52 16V59H13Z', 'l w') + p('M41 5V16H52', 'l') + b), lines = (y0, k) => p([...Array(k)].map((_, i) => `M20 ${y0 + i * 7}H${i === k - 1 ? 36 : 45}`).join(''), 'f');
  const I = { passport: ic(rect(13, 5, 38, 54, 'l p', 4) + circ(32, 27, 9, 'l w') + p('M23 27H41M32 18Q26 27 32 36M32 18Q38 27 32 36M24 47H40', 'l thin')), photo: ic(rect(12, 7, 40, 50, 'l w', 2) + circ(32, 26, 8, 'l p') + p('M18 57Q18 38 32 38Q46 38 46 57', 'l p')), diploma: ic(rect(5, 11, 54, 38, 'l w', 2) + p('M16 21H48M13 29H51M18 37H36', 'f') + circ(46, 43, 7, 'r k') + p('M42 49L40 59L46 55L52 59L50 49', 'r k')),
    org: ic(rect(23, 7, 18, 13, 'l k', 2) + p('M32 20V32M12 44V32H52V44M32 32V44', 'l') + rect(4, 44, 16, 12, 'l w', 2) + rect(24, 44, 16, 12, 'l w', 2) + rect(44, 44, 16, 12, 'l w', 2)), money: sheet(p('M20 47V38M28 47V31M36 47V35M44 47V26', 'bar') + p('M20 16H34', 'f')), form: sheet([22, 33, 44].map(y => rect(19, y, 6, 6, y < 40 ? 'r k' : 'l w', 1) + p(`M30 ${y + 3}H45`, 'f')).join('')), sign: sheet(lines(23, 3) + p('M20 51Q24 41 27 49T34 47T45 48', 'r')), folder: ic(p('M6 15H25L30 21H58V53H6Z', 'l p') + p('M6 27H58', 'l')),
    list: sheet([22, 31, 40, 49].map(y => circ(21, y, 2, 'n') + p(`M27 ${y}H45`, 'f')).join('')), card: ic(rect(5, 14, 54, 36, 'l w', 4) + rect(11, 22, 14, 18, 'f p') + p('M31 25H52M31 32H47M31 39H52', 'f')), family: ic(circ(20, 18, 7, 'l w') + circ(44, 18, 7, 'l w') + p('M8 54V38Q8 28 20 28Q32 28 32 38V54Z', 'l p') + p('M32 54V38Q32 28 44 28Q56 28 56 38V54Z', 'l k')), health: sheet(p('M32 25V41M24 33H40', 'r big')), building: ic(rect(14, 8, 36, 50, 'l w') + windows(18, 12, 28, 32, 3, 4, [4]) + p('M27 58V48H37V58', 'l')), doc: sheet(lines(23, 5)) };
  D.paper = s => I[[[/ワークシート/, 'form'], [/写真ページ|パスポート/, 'passport'], [/健康/, 'health'], [/オフィスや商品|証明写真|デジタル写真|写真/, 'photo'], [/卒業|OPTカード/, 'diploma'], [/組織図/, 'org'], [/戸籍|結婚/, 'family'], [/I-94|I-797|ビザスタンプ|在留カード|過去の米国ビザ/, 'card'], [/給与|源泉|決算|納税|残高|送金|941|請求書/, 'money'], [/クリアファイル/, 'folder'], [/リスト|予定|内容/, 'list'], [/契約|推薦|株券/, 'sign'], [/会社案内|会社概要|登記|ライセンス|アニュアル/, 'building']].find(a => a[0].test(s))?.[1] || 'doc'];
})();
