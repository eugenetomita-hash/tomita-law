/* One desk for the whole site. Every tool is a thing on it; opening a tool moves the camera to that thing. */
(function () {
  const I = INK, D = THINGS, { put } = I, K = window.DESK = { ok: false }, $ = s => document.querySelector(s), ja = () => TL.lang === 'ja', plain = s => TL.plain(s);
  const box = $('#stage'), cv = box.querySelector('canvas'), tags = box.querySelector('.tags'); let st, it, mode = '', on = false, hot = '';
  /* where each thing stands: x, z, turn, scale, and where its label points */
  const SPOT = { find: [-9, 21, -8, 1, [6.8, 1, -11]], list: [-60, 9, 10, 1, [12, 1, -18]], compare: [70, -13, -6, .92, [0, 25, 0]], ask: [33, 17, -5, 1, [-10, 6, -14]], process: [-3, -17, 6, 1, [0, 25, -14]], contact: [-90, -20, 14, 1, [0, 10, -10]] };
  /* the camera for each page: the thing it looks at, then turn, height, distance. sx moves the picture sideways into the free half of the window */
  const VIEW = { find: { x: -9, y: 0, z: 22, az: -14, el: 56, dist: 128 }, list: { x: -60, y: 0, z: 10, az: -6, el: 56, dist: 176 }, compare: { x: 70, y: 7, z: -11, az: -16, el: 27, dist: 224 }, ask: { x: 33, y: 1, z: 17, az: -12, el: 56, dist: 150 }, process: { x: -3, y: 8, z: -18, az: -8, el: 25, dist: 150 }, contact: { x: -90, y: 2, z: -20, az: -6, el: 40, dist: 130 } };
  K.names = [['find', 'ビザを探す', 'Find your visa'], ['list', '必要書類', 'Documents'], ['compare', 'EとLを比べる', 'Compare E and L'], ['ask', 'よくある質問', 'Questions'], ['process', 'お手続きの流れ', 'Steps'], ['contact', '相談する', 'Contact us']];

  const small = () => innerWidth <= 900, home = () => mode === 'home';
  const camera = () => {
    const a = st.w / st.h; if (home()) { if (a < 1) return { x: -4, y: 0, z: 4, az: -10, el: 44, dist: 92 / Math.tan(.1745) / a / 2 * 1.02, sx: 0, sy: .19 }; return { x: -3, y: 4, z: 0, az: -11, el: 31, dist: Math.max(236 / (2 * Math.tan(.1745) * a), 268), sx: 0, sy: .135 }; }
    const v = VIEW[mode]; return small() ? { ...v, dist: v.dist * Math.max(.74, 1.24 / a), sx: 0, sy: mode === 'compare' ? .05 : 0 } : { ...v, dist: v.dist * Math.max(1, (mode === 'list' || mode === 'compare' ? 2.1 : 1.85) / a), sx: .28, sy: mode === 'compare' ? -.03 : 0 };
  };
  const size = () => { st.size(box.clientWidth, box.clientHeight); st.goto(camera(), 0); };

  K.start = () => {
    try { st = K.st = I.stage(cv, { span: 130 }); } catch (e) { box.classList.add('flat'); return; } K.ok = true;
    const add = (g, x, z, r = 0, k = 1) => { put(g, x, 0, z, r * Math.PI / 180); g.scale.setScalar(k); st.scene.add(g); return g; }; st.scene.add(D.desk());
    const models = I.group(put(D.modelE(), -23, 0, 0), put(D.modelL(), 14, 0, 0)); it = K.it = { find: D.passport(), list: D.folder(), compare: models, ask: D.book(), process: D.laptop(), contact: D.phone() }; it.E = models.children[0]; it.L = models.children[1];
    for (const k in SPOT) { const s = SPOT[k]; add(it[k], s[0], s[1], s[2], s[3]); it[k].userData.go = k; }
    add(D.plant(), 32, -27); add(D.mug(), -67, -17, -30); add(D.pen(), 34, 36, 4); add(D.binders(), -138, -20, 8); add(D.plate(), -41, -29, 8);
    it.list.open(0); it.E.share(5); it.L.months(12); K.words();
    box.addEventListener('pointermove', move); box.addEventListener('pointerleave', () => { hover(''); sway(0, 0); }); box.addEventListener('click', e => { const k = pick(e); if (k && home()) TL.go('#/' + k); });
    tags.innerHTML = K.names.map(n => `<a href="#/${n[0]}" data-tag="${n[0]}">${TL.L(n[1], n[2])}</a>`).join(''); tags.querySelectorAll('a').forEach(a => { a.addEventListener('pointerenter', () => hover(a.dataset.tag)); a.addEventListener('focus', () => hover(a.dataset.tag)); a.addEventListener('blur', () => hover('')); });
    st.after = place; new ResizeObserver(() => on && size()).observe(box); document.addEventListener('visibilitychange', () => on && st.run(!document.hidden));
    cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => st.touch());
  };
  /* labels follow their things */
  const place = () => { if (!home() || small()) return; tags.querySelectorAll('a').forEach(a => { const s = SPOT[a.dataset.tag], g = it[a.dataset.tag], v = new THREE.Vector3(...s[4]).applyMatrix4(g.matrixWorld), p = st.project(v.toArray()); a.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-100%)`; }); };
  const ray = new THREE.Raycaster(), P = new THREE.Vector2(); const pick = e => { const b = cv.getBoundingClientRect(); P.set((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2); ray.setFromCamera(P, st.cam); for (const h of ray.intersectObjects(Object.keys(SPOT).map(k => it[k]), true)) { let o = h.object; while (o && !o.userData.go) o = o.parent; if (o) return o.userData.go; } return ''; };
  const move = e => { if (!home() || e.pointerType === 'touch') return; const t = e.target.closest?.('[data-tag]'); hover(t ? t.dataset.tag : pick(e)); sway((e.clientX / innerWidth - .5) * 5, (e.clientY / innerHeight - .5) * -2.4); };
  const sway = (x, y) => { const a = { ...st.sway }; st.play(500, u => { st.sway.x = a.x + (x - a.x) * u; st.sway.y = a.y + (y - a.y) * u; }, { key: 'sway', shadow: false, ease: u => 1 - (1 - u) ** 3 }); };
  const hover = k => { if (k === hot) return; const lift = (n, y) => { const g = it[n], a = g.position.y; st.play(260, u => { g.position.y = a + (y - a) * u; }, { key: 'h' + n }); }; hot && lift(hot, 0); hot = k; hot && lift(hot, 1.8); box.classList.toggle('hot', !!k); tags.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.tag === k)); };

  /* what the things say, in the chosen language */
  let step = 0, qa = null, visa = null, doc = null; K.words = () => { if (!K.ok) return; const w = TL.w.steps.map(s => s.t.map(plain)); it.process.show(step, w, ja()); it.contact.lcd('(310) 324-6890'); const q = qa || TL.faq[0]; it.ask.write(plain(q.q[ja() ? 0 : 1]), plain(q.a[ja() ? 0 : 1]), TL.faq.indexOf(q) + 7); if (visa) it.find.stamp(...visa(ja())); relabel(); st.touch(); };
  const relabel = () => { const d = doc || { code: 'L-1', name: ['企業内転勤者', 'Intracompany transfer'], n: 0, all: 0 }; it.list.label(d.code.replace(/<[^>]+>/g, ''), plain(d.name[ja() ? 0 : 1]), d.all ? `${d.n} / ${d.all}` : ''); };

  /* show the right part of the desk for a page; '' hides it */
  K.show = m => {
    if (!K.ok) { box.hidden = !m; box.dataset.mode = m; return; } const was = mode; mode = m; on = !!m; box.hidden = !on; box.dataset.mode = m; if (hot) hover(''); st.sway.x = st.sway.y = 0; if (!on) return st.run(false); st.run(true);
    const w = box.clientWidth, h = box.clientHeight; if (w !== st.w || h !== st.h) st.size(w, h); st.goto(camera(), was && was !== m ? 1300 : 0);
    if (was !== m) { const f = it.find, o = m === 'find' ? 1 : 0; turn('p', f, o); turn('f', it.list, m === 'list' ? 1 : 0); const l = it.contact, a = l.raised || 0, b = m === 'contact' ? 1 : 0; if (a !== b) st.play(900, u => l.lift(l.raised = a + (b - a) * u), { key: 'lift', wait: b ? 700 : 0 }); if (m !== 'find') f.sticker.visible = false; if (m !== 'list') sheets(false); }
  };
  const turn = (k, g, to) => { const a = g.at || 0; if (a !== to) st.play(1000, u => g.open(g.at = a + (to - a) * u), { key: k, wait: to ? 350 : 0 }); };

  /* passport: the visa comes down onto the page */
  K.stamp = f => { if (!K.ok) return; visa = f; const s = it.find.sticker; if (!f) { s.visible = false; return st.touch(); } it.find.stamp(...f(ja())); const y = .84; st.play(850, u => { s.visible = true; s.position.y = y + (1 - u) * 26; s.rotation.y = (1 - u) * .5; }, { key: 'stamp', wait: 650, ease: u => 1 - (1 - u) ** 3 }); };
  /* folder: ticking a document moves its sheet from the pile into the folder */
  let pile = []; const REST = i => [-11.7, .3 + i * .13, (i % 3) * .15], IN = i => [11.7, .3 + i * .13, (i % 4) * .12];
  const sheets = v => pile.forEach(p => p.g.visible = v);
  K.docs = (d, names, done) => { if (!K.ok) return; pile.forEach(p => { it.list.remove(p.g); p.g.traverse(o => { o.material?.map?.dispose(); o.geometry?.dispose(); }); }); doc = { ...d, n: done.filter(Boolean).length, all: names.length }; let a = 0, b = 0; pile = names.map((n, i) => { const g = D.paper(n), p = { g, i, name: n, in: !!done[i] }; it.list.add(g); return p; }); [...pile].reverse().forEach(p => { const q = p.in ? IN(a++) : REST(b++); p.y = q[1]; p.g.position.set(...q); p.g.rotation.y = tilt(p); }); relabel(); st.touch(); };
  const tilt = p => p.in ? ((p.i * 7) % 5 - 2) * .006 : ((p.i * 5) % 7 - 3) * .008;
  K.tick = (i, v) => { if (!K.ok || !pile[i]) return; const p = pile[i]; p.in = v; const same = pile.filter(q => q !== p && q.in === v).length, to = v ? IN(same) : REST(same), g = p.g, a = g.position.clone(), r = g.rotation.y, R = tilt(p); /* close the gap left behind */ let c = 0; pile.filter(q => q !== p && q.in !== v).sort((m, n) => m.g.position.y - n.g.position.y).forEach(q => { q.g.position.y = (q.in ? IN : REST)(c++)[1]; });
    st.play(720, u => { g.position.set(a.x + (to[0] - a.x) * u, a.y + (to[1] - a.y) * u + Math.sin(u * Math.PI) * 15, a.z + (to[2] - a.z) * u); g.rotation.y = r + (R - r) * u; g.rotation.z = Math.sin(u * Math.PI) * (v ? -.5 : .5); }, { key: 'doc' + i }); doc.n = pile.filter(q => q.in).length; relabel(); };
  /* book: turn a page, then show the answer */
  K.ask = q => { if (!K.ok || q === qa) return; const f = !qa || TL.faq.indexOf(q) >= TL.faq.indexOf(qa); qa = q; let w = false; st.play(900, u => { it.ask.turn(f ? u : 1 - u); if (u > .5 && !w) { w = true; K.words(); } }, { key: 'page', done: () => { if (!w) K.words(); } }); };
  K.step = i => { if (i === step) return; step = i; K.words(); };
  K.share = p => { if (K.ok) { it.E.share(Math.round(p / 10)); st.touch(); } }; K.months = m => { if (K.ok) { it.L.months(m); st.touch(); } };
})();
