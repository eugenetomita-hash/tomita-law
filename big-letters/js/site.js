/* The home page: one long scroll. Every scene is a function of the scroll position, measured in screens. */
(function () {
  const { c, Q } = TL, V = TL.visa, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
  const L = TL.L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en}</span>`, T = TL.T = a => L(a[0], a[1]);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } }; TL.store = store;
  const q = new URLSearchParams(location.search), still = TL.still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- words ---------- */
  const NAV = [[0, 'はじめに', 'Intro'], [1.75, 'ビザ', 'Visas'], [10.6, '流れ', 'Process'], [16.35, '事務所', 'Firm'], [18.95, '弁護士', 'Attorneys'], [20.3, '料金', 'Fees'], [25, 'お問い合わせ', 'Contact']], FROM = [0, 1, 7.3, 15.6, 18.1, 19.8, 23.9], END = 25;
  const VIS = [['e', '日系の米国法人で働く', 'Working at a Japanese-owned US company'], ['l', '米国の関連会社へ転勤する', 'Transferring to a US affiliate'], ['h', '専門職として米国で採用される', 'Hired in the US as a specialist'], ['j', '米国の企業で研修を受ける', 'Training at a company in the US'], ['b', '米国へ出張する', 'Traveling to the US on business'], ['g', '管理職として永住権を取る', 'Getting a green card as a manager'], ['', '移民法を守り、雇用を続ける', 'Keeping your company compliant']];
  const VOICE = [
    [['', ''], ['日系企業のための、', '小さな移民法事務所です。'], ['A small immigration law firm', 'for Japanese companies.']],
    [['人事の方へ', 'For HR'], ['社内のビザ部門のように、', 'お手続きを支えます。'], ['Think of us as your', 'in-house visa department.']],
    [['駐在員の方へ', 'For employees'], ['面接の前に、', '弁護士が電話で練習します。'], ['Before your interview, an attorney', 'practices it with you by phone.']],
    [['ご家族へ', 'For families'], ['ご家族のビザも、', '一緒に申請できます。'], ['Your family’s visas', 'can be filed with yours.']],
    [['経営者の方へ', 'For executives'], ['貿易・投資のビザから、', '管理職の永住権まで。'], ['From trade and investment visas', 'to green cards for managers.']],
  ];
  const FEES = ['e', 'l', 'h', 'j', 'b', 'g'], big = (ja, en) => L(ja.join('<br>'), en.join('<br>'));

  $('.top').innerHTML = `<a class="name" href="#/" data-go="0">${L('冨田法律事務所', 'Tomita Law Office')}</a>
    <nav class="strip" aria-label="Sections"><div>${NAV.map((n, i) => `<button type="button" data-go="${n[0]}" data-i="${i}">${L(n[1], n[2])}</button>`).join('')}</div></nav>
    <div class="r"><span class="langs" role="group" aria-label="Language"><button type="button" data-setlang="ja" lang="ja-JP">日本語</button><button type="button" data-setlang="en" lang="en-US">EN</button></span><a href="#/index">${L('一覧', 'Index')}</a></div>`;
  $('.stage').innerHTML = `
    <div class="sky"><div class="panel"><i class="g1"></i><i class="g2"></i><i class="g3"></i><i class="g4"></i></div></div>
    <canvas aria-hidden="true"></canvas><div class="flat" aria-hidden="true"></div>
    <section class="sc intro"><h1>${L('米国移民法。<br>2001年から。', 'Immigration law,<br>since 2001.')}</h1><p class="dim">${L('スクロールしてご覧ください', 'Scroll to explore')}</p></section>
    <section class="sc low visas"><p class="dim"></p><h2><a></a></h2></section>
    <section class="sc low row"><h2>${L('ビザが届くまで', 'From papers to passport')}</h2><p class="dim">${L('書類の準備から面接まで、5つのステップです。<br>書類が揃ってから、1か月半ほどいただいています。', 'Five steps, from first documents to the interview.<br>Allow about six weeks once your documents are complete.')}</p></section>
    <section class="sc low steps"><div class="pills"><span>${L('お手続き', 'Process')}</span><b class="pill num"></b><div class="roll"><ol>${c.steps.map(s => `<li class="pill">${L(s.ja, s.en)}</li>`).join('')}</ol></div></div><p></p></section>
    <section class="sc low turn"><p>${L('本来のお仕事に、集中していただくために。<br>ビザのことは、当事務所がお引き受けします。', 'You came to do your work.<br>We take care of the visa.')}</p></section>
    <section class="sc firm"><div class="dial"><svg viewBox="-100 -100 200 200" aria-hidden="true"><circle class="all" r="96" pathLength="1"/>${[0, 1, 2, 3].map(i => `<path d="M-56 -78A96 96 0 0 1 56 -78" transform="rotate(${i * 90})"/>`).join('')}<circle class="dot" r="1.6" cy="-85"/></svg>
      ${VOICE.slice(1).map((v, i) => `<button type="button" class="d${i}" data-voice="${i + 1}">${T(v[0])}</button>`).join('')}<div class="voice" aria-live="polite">${VOICE.map(v => `<h2>${big(v[1], v[2])}</h2>`).join('')}</div></div></section>
    <section class="sc people"><h2>${L('弁護士は二人。<br class="m">専門はひとつ。', 'Two attorneys.<br class="m"> One field of law.')}</h2><div>${c.people.map(p => `<a href="#/about/${p.id}"><img src="img/${p.id}.jpg" alt="" width="360" height="450" loading="lazy"><b>${L(p.ja.join(' '), p.en)}</b><span>${L(p.rja, p.ren)}</span></a>`).join('')}</div></section>
    <section class="sc fees"><ul>${FEES.map(id => { const v = V[id], f = c.fee[id]; return `<li><a href="#/visa/${id}"><h3>${T([].concat(v.code, v.code).slice(0, 2))}<span>${T(v.name)}</span></h3><p>${f[2]}</p><small>${L(f[0], f[1])}</small><em class="glass">${L('詳しく見る', 'See details')}</em></a></li>`; }).join('')}</ul></section>
    <section class="sc contact"><div class="ask"></div></section>
    <i class="bar"><i></i></i>`;
  $('.foot').innerHTML = `<div class="word" aria-hidden="true"><span>Tomita</span></div><div class="cols"><p><b>${L(c.firm.ja, c.firm.en)}</b><br>${c.address.join('<br>')}<br><a href="tel:${c.tel}">${c.phone}</a></p>
    <nav>${[['#/news', 'ニュース', 'News'], ['#/clients', 'お手続き中のお客様へ', 'Current clients'], ['#/access', 'アクセス', 'Finding us'], ['#/glossary', '用語集', 'Glossary'], ['#/blog', 'ブログと動画', 'Blog and video']].map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join('')}</nav><p class="fine">${L(c.disclaimer.ja, c.disclaimer.en)}<br>${L('これはデザイン案です。公式サイトは', 'This is a design mock-up. The official site is ')}<a href="https://www.tomitalaw.com/">tomitalaw.com</a>${L('です。', '.')}</p></div>`;
  $('.mock').innerHTML = `<b>${L('デザイン案', 'Mock-up')}</b><p>${L('これは公式サイトではありません。', 'This is not the official site.')}</p><button type="button">OK</button>`;
  $('.mock button').onclick = () => { $('.mock').classList.add('small'); store.set('tl-mock', '1'); }; if (store.get('tl-mock')) $('.mock').classList.add('small');

  /* ---------- language ---------- */
  const setLang = l => { TL.lang = l; root.lang = root.dataset.lang = l; store.set('bl-lang', l); $$('[data-setlang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setlang === l))); wake(); requestAnimationFrame(measure); };
  addEventListener('click', e => { const b = e.target.closest('[data-setlang]'); if (b) setLang(b.dataset.setlang); });

  /* ---------- helpers ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, xl = (a, b, t) => a * Math.pow(b / a, t), at = (s, a, b) => clamp((s - a) / (b - a)), io = t => t * t * (3 - 2 * t), out = t => 1 - (1 - t) ** 3, ease = (s, a, b) => io(at(s, a, b)), mod = (a, n) => ((a % n) + n) % n;
  const N = 25, F = 16, DA = Math.PI * 2 / N, ISO = Q.mul(Q.x(.45), Q.y(-.6)), pad = n => String(n).padStart(2, '0'), rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
  const mix = (a, b, t) => t <= 0 ? a : t >= 1 ? b : { p: [lerp(a.p[0], b.p[0], t), lerp(a.p[1], b.p[1], t), lerp(a.p[2], b.p[2], t)], q: Q.slerp(a.q, b.q, t), w: lerp(a.w, b.w, t), a: lerp(a.a, b.a, t), g: lerp(a.g, b.g, t), f: lerp(a.f || 0, b.f || 0, t) };

  const cv = $('.stage canvas'); let st = null; try { st = q.has('flat') ? null : TL.stage(cv); } catch (e) { console.warn(e); }
  if (!st) { root.classList.add('nogl'); $('.flat').innerHTML = [3, 5, 7, 11, 13].map(i => `<img src="img/a${pad(i)}.webp" alt="">`).join(''); }
  let W = 1, H = 1, phone = false, s = 0, I = 0, tilt = [0, 0], aim = [0, 0];
  const IEND = 3.3;

  /* ---------- where every card is ---------- */
  function ringAt(j, s) {
    const R0 = Math.min(H * .355, W * .4), w0 = R0 * .205, w1 = phone ? W * .38 : Math.min(H * .25, W * .17), R1 = w1 * 5.15, z = ease(s, .45, 1.5);
    const k = 3.4 * ease(s, .5, 1.7) + (F - 3.4) * at(s, 1.7, 6.1), R = xl(R0, R1, z), w = xl(w0, w1, z), y = lerp(R0, H * (phone ? .07 : .09), z);
    let d = mod(j - k + N / 2, N) - N / 2; const a = d * DA, near = Math.abs(d) < .5 ? 1 : 0, gone = ease(s, 6.15, 6.6);
    return { p: [R * Math.sin(a), y - R * (1 - Math.cos(a)), 0], q: Q.z(-a), w: w * (1 + .1 * z * Math.max(0, 1 - Math.abs(d))), a: j === F ? 1 : 1 - gone, g: 0, near };
  }
  function introAt(j, t) {
    const R0 = Math.min(H * .355, W * .4), w0 = R0 * .205, m = mod(j + 12, N) - 12, gap = w0 * .95;
    const drop = out(at(t, .1 + rnd(j) * .5, 1.1 + rnd(j) * .5)), b = Math.max(.0005, ease(t, 1.45, 2.5)), f = ease(t, 2.05, IEND), a = m * DA * b, R = gap / (DA * b), k = lerp(1, R0 / (gap / DA), f);
    const p = [R * Math.sin(a) * k, 0, (R * Math.cos(a) - lerp(R, 0, b)) * k], turn = Q.x(-f * Math.PI / 2), roll = Q.z(.35 * Math.sin(f * Math.PI)); let r = Q.rot(roll, Q.rot(turn, p));
    r[1] += (1 - drop) * (rnd(j + 40) - .5) * H * .7;
    return { p: r, q: Q.mul(roll, Q.slerp(Q.y(a), Q.z(-a), f)), w: lerp(w0 * .8, w0, f), a: ease(t, .1 + rnd(j) * .5, .5 + rnd(j) * .5), g: 0 };
  }
  function rowAt(n, s) {
    const w = phone ? W * .5 : Math.min(H * .3, W * .21), gap = w * .66, open = ease(s, 7.05, 8), go = ease(s, 7.7, 9.8) * (N - 1.6);
    const x = (n * open - go) * gap, y = H * (phone ? .06 : .08) + (phone ? (n * open - go) * gap * .3 : 0);
    return { p: [x, y, -n * .6], q: ISO, w, a: n ? ease(s, 7.05, 7.15) : 1, g: 1 };
  }
  const stepOf = s => clamp((s - 10.4) / .58, 0, 4.999);
  function stairAt(n, s) {
    const w = phone ? W * .42 : Math.min(H * .19, W * .13), step = stepOf(s), j = Math.floor(n / 5);
    const on = clamp(1 - Math.abs(step - .5 - j) * 1.6 + .8); let x, y;
    if (phone) { const o = clamp(step * 5 - .5, 0, 24); x = (n - o) * w * .6; y = (n - o) * w * .3 + H * .07; }
    else { const X = Math.min(W * .84, H * 1.75) - w, Y = H * .5; x = (n / 24 - .5) * X; y = (n / 24 - .5) * Y + H * .1; }
    return { p: [x, y + io(on) * w * .22, -n * .6], q: ISO, w, a: 1, g: 1, f: .62 * (1 - io(on)) };
  }
  const SW = () => phone ? W * .3 : H * .16, SP = 2.3;
  function stackAt(n, s) {
    const t = ease(s, 13.75, 14.45), r = Q.mul(Q.x(.45 * (1 - t)), Q.y(lerp(-.6, -Math.PI / 2, t))), z = Q.rot(r, [0, 0, (12 - n) * SP]);
    return { p: [z[0], z[1] + H * .05, z[2]], q: r, w: SW(), a: 1 - at(s, 14.38, 14.45), g: 1 - t };
  }
  function cardsAt(s) {
    const L = []; for (let j = 0; j < N; j++) {
      const n = mod(j - F, N); let o;
      if (s < 7.7) { o = I < IEND ? mix(introAt(j, I), ringAt(j, s), ease(s, .1, .6)) : ringAt(j, s); if (s > 6.75) { const r = rowAt(n, s); if (n) o = r; else o = mix(o, r, ease(s, 6.75, 7.5)); } }
      else if (s < 13) o = mix(rowAt(n, s), stairAt(n, s), ease(s, 9.6, 10.35)); else o = mix(stairAt(n, s), stackAt(n, s), ease(s, 13.05, 13.8));
      o.tex = (s > 6.7 && n) ? 'b' + pad(n) : 'a' + pad(j); if (s > 7.4 && !n) o.tex = 'b00'; o.d = lerp(2, 3.2, o.g); o.n = n; L.push(o);
    } return L.sort((a, b) => b.n - a.n);
  }
  function frameAt(s) {
    if (s < 14.36 || s > 16) return null; const y = lerp(-Math.PI / 2, -Math.PI, ease(s, 14.4, 15.05)), f = at(s, 14.95, 15.85), h0 = SW() * 1.27, full = Math.max(W / TL.HOLE.w, H / TL.HOLE.h) * 1.7, h = xl(h0, full, f * f * (1.6 - .6 * f)), d = 24 * SP * lerp(1, h / h0 * .45, f);
    return { p: [0, H * .05 * (1 - ease(s, 14.95, 15.5)), 0], q: Q.y(y), h, d, a: at(s, 14.36, 14.43), y, f };
  }

  /* ---------- words that follow the scroll ---------- */
  const el = {}; ['intro', 'visas', 'row', 'steps', 'turn', 'firm', 'people', 'fees', 'contact'].forEach(k => el[k] = $('.sc.' + k)); const show = (k, a, y = 0) => { const e = el[k], on = a > .02; e.style.opacity = a; e.style.visibility = on ? 'visible' : 'hidden'; e.inert = a < .5; e.style.setProperty('--y', y + 'px'); };
  const inout = (s, a, b, c, d) => Math.min(at(s, a, b), 1 - at(s, c, d)); let vi = -1, si = -1, vo = -1, ni = -1, dark = null, lis = $$('.fees li'), tops = [], stripX = [], word = $('.word span');
  function measure() {
    tops = lis.map(l => l.offsetTop + l.offsetHeight / 2); stripX = $$('.strip button').map(b => b.offsetLeft + b.offsetWidth / 2); ni = -1;
    word.style.fontSize = '100px'; word.style.fontSize = 100 * $('.word').clientWidth / (word.getBoundingClientRect().width + 5) + 'px'; /* + 5: the last letter reaches past its own box, because letters are set close */
  }
  const swap = (e, html) => { e.innerHTML = html; if (!still) e.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' }); };
  function words(s) {
    show('intro', (I < IEND ? at(I, 2.7, IEND) : 1) * (1 - at(s, .12, .5)));
    show('visas', inout(s, 1.25, 1.6, 6.5, 6.8)); const v = Math.round(clamp((s - 1.75) / .68, 0, 6));
    if (v !== vi) { vi = v; const [id, ja, en] = VIS[v], a = $('.visas a'); swap($('.visas .dim'), L(ja, en)); a.href = id ? '#/visa/' + id : '#/contact'; swap(a, id ? T([].concat(V[id].code, V[id].code).slice(0, 2)) : T([c.compliance.ja, c.compliance.en])); }
    show('row', inout(s, 7.4, 7.8, 9.5, 9.8)); show('steps', inout(s, 10, 10.35, 13.1, 13.35));
    const n = Math.floor(stepOf(s)); if (n !== si) { si = n; const x = c.steps[n]; $('.num').textContent = n + 1; $('.roll ol').style.setProperty('--i', n); $$('.roll li').forEach((l, i) => l.classList.toggle('on', i === n)); swap($('.steps>p'), L(x.dja, x.den)); }
    show('turn', inout(s, 13.45, 13.8, 14.8, 15.05));
    show('firm', inout(s, 15.75, 16.1, 18.05, 18.3)); $('.dial').style.setProperty('--draw', ease(s, 15.75, 16.3)); $('.dial').classList.toggle('cut', s > 16.35); const o = s < 16.65 ? 0 : clamp(1 + Math.floor((s - 16.65) / .36), 1, 4); if (o !== vo) { vo = o; $$('.voice h2').forEach((h, i) => h.classList.toggle('on', i === o)); $$('[data-voice]').forEach((b, i) => b.setAttribute('aria-pressed', String(i + 1 === o))); $('.dial').style.setProperty('--a', o ? (o - 1) * 90 + 'deg' : '0deg'); $('.dial').classList.toggle('picked', !!o); }
    show('people', inout(s, 18.35, 18.75, 19.55, 19.85), (1 - ease(s, 18.3, 18.9)) * 40);
    const f = clamp((s - 20.3) / .58, 0, 5); show('fees', inout(s, 19.9, 20.25, 23.45, 23.8)); if (tops.length) { const i = Math.min(4, Math.floor(f)), y = lerp(tops[i], tops[i + 1], io(f - i)); $('.fees ul').style.transform = `translate3d(0,${H * .47 - y}px,0)`; lis.forEach((l, k) => { l.style.opacity = clamp(1.05 - Math.abs(k - f) * .85, .16); l.classList.toggle('on', Math.abs(k - f) < .5); }); }
    show('contact', at(s, 23.95, 24.4), (1 - ease(s, 23.95, 24.6)) * 30);
    $('.g2').style.opacity = ease(s, 18.05, 18.6); $('.g3').style.opacity = ease(s, 19.6, 20.15); $('.g4').style.opacity = ease(s, 23.5, 24.1);
    const m = FROM.findLastIndex(x => s >= x - .02), dk = s > 19.85 ? 'night' : ''; if (dk !== dark) { dark = dk; root.classList.toggle('night', !!dk); }
    if (m !== ni) { ni = m; $('.strip div').style.setProperty('--x', -(stripX[m] || 0) + 'px'); $$('.strip button').forEach((b, i) => i === m ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
    if (s > .8) $('.mock').classList.add('small'); $('.bar i').style.transform = `scaleY(${clamp(s / END)})`; $('.bar').style.opacity = at(s, .4, .8);
  }
  const sky = $('.sky');
  function paint() {
    words(s); const f = frameAt(s);
    if (st) { if (s < 16) { const cs = s < 14.5 ? cardsAt(s) : [], k = Q.mul(Q.x(tilt[1]), Q.y(tilt[0])), on = 1 - ease(s, 1, 1.6); if (on > 0 && I >= IEND) { const g = Q.slerp([0, 0, 0, 1], k, on); cs.forEach(o => { o.p = Q.rot(g, o.p); o.q = Q.mul(g, o.q); }); } st.draw(cs, f); cv.style.visibility = 'visible'; } else if (cv.style.visibility !== 'hidden') { st.clear(); cv.style.visibility = 'hidden'; } }
    if (s >= 15.85) { sky.style.clipPath = 'none'; }
    else if (f && f.y < -Math.PI / 2 - .02 && st) { const D = H * 2.2, k = D / (D + f.d / 2), c0 = Math.abs(Math.cos(f.y)), w = Math.max(0, (TL.HOLE.w * f.h * c0 - f.d * Math.abs(Math.sin(f.y)) * .5) * k), h = TL.HOLE.h * f.h * k, r = TL.HOLE.r * f.h * k, cy = H / 2 - f.p[1]; sky.style.clipPath = `inset(${cy - h / 2}px ${(W - w) / 2}px ${H - cy - h / 2}px ${(W - w) / 2}px round ${r * c0}px / ${r}px)`; }
    else if (!st && s > 14.9) { sky.style.clipPath = 'none'; sky.style.opacity = at(s, 14.9, 15.7); }
    else sky.style.clipPath = 'inset(50%)';
  }

  /* ---------- clock: draws only while something moves ---------- */
  let last = 0, run = false; const goal = () => clamp(scrollY / H, 0, END);
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const g = goal(), d = g - s; s = Math.abs(d) < .0004 || still ? g : s + d * (1 - Math.exp(-dt * 9)); let more = s !== g;
    if (I < IEND) { I = Math.min(IEND, I + dt * (s > .06 ? 4 : 1)); more = true; }
    for (const i of [0, 1]) { const e = aim[i] - tilt[i]; if (Math.abs(e) > .0005) { tilt[i] += e * (1 - Math.exp(-dt * 5)); more = true; } }
    if (st && st.dirty) { st.dirty = false; more = true; } paint(); if (more) requestAnimationFrame(tick); else run = false;
  }
  function wake() { if (!run) { run = true; last = performance.now(); requestAnimationFrame(tick); } } TL.wake = wake;
  addEventListener('scroll', () => { root.classList.toggle('ended', scrollY > END * H + 24); wake(); }, { passive: true });
  if (matchMedia('(hover:hover)').matches && !still) addEventListener('pointermove', e => { if (s > 1.7) return; aim = [(e.clientX / W - .5) * .32, (e.clientY / H - .5) * .26]; wake(); }, { passive: true });
  function resize() { const keep = s, w = root.clientWidth, h = $('.stage').clientHeight; const same = w === W; W = w; H = h; phone = W < 760; if (st) st.size(); measure(); if (!same && keep) scrollTo({ top: keep * H, behavior: 'instant' }); wake(); }
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 80); });

  /* ---------- jumps: a short fade instead of rushing through every scene ---------- */
  function go(x, fast) { const to = +x, far = Math.abs(to - s) > 1.2; const land = () => { scrollTo({ top: to * H, behavior: 'instant' }); I = to > .1 ? IEND : I; s = to; wake(); }; if (fast) return land(); if (!far) return scrollTo({ top: to * H, behavior: still ? 'instant' : 'smooth' }); root.classList.add('cut'); setTimeout(() => { land(); setTimeout(() => root.classList.remove('cut'), 60); }, 190); }
  TL.go = go;
  addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); TL.close && TL.close(); go(b.dataset.go); } const v = e.target.closest('[data-voice]'); if (v) go(16.65 + (v.dataset.voice - 1) * .36 + .18); });
  $$('.sc').forEach(x => x.inert = true);

  /* ---------- three short questions, then the visitor's own mail app ---------- */
  const ASK = TL.ask = { n: 0, a: ['', '', ''] };
  const KIND = [['ビザの新規申請', 'A new visa'], ['更新・延長', 'A renewal or extension'], ['永住権', 'A green card'], ['コンプライアンス', 'Compliance'], ['その他', 'Something else']];
  function ask(focus) {
    const box = $('.ask'), n = ASK.n, head = `<header><span>${L('ご相談', 'Contact')}</span><span>0${n + 1} / 03</span></header>`, back = n ? `<button type="button" class="back">${L('戻る', 'Back')}</button>` : '<span></span>';
    if (n === 0) box.innerHTML = head + `<h2>${L('どのようなご相談ですか。', 'What can we help with?')}</h2><div class="kinds">${KIND.map((k, i) => `<button type="button" class="glass" data-k="${i}">${T(k)}</button>`).join('')}</div>`;
    else if (n === 1) box.innerHTML = head + `<form><label><h2>${L('お名前と会社名をお聞かせください。', 'Your name and company?')}</h2><input name="v" autocomplete="off" required maxlength="120"></label><footer>${back}<button class="glass">${L('次へ', 'Next')}</button></footer></form>`;
    else { box.innerHTML = head + `<form><label><h2>${L('ご状況を、ひとことで。', 'A line about your situation?')}</h2><input name="v" autocomplete="off" maxlength="400"></label><p class="fine">${L('お使いのメールアプリが開きます。このページからは何も送信されません。', 'Your own mail app will open. Nothing is sent from this page.')}</p><footer>${back}<button class="glass">${L('メールを作成', 'Write the email')}</button></footer></form>`; }
    box.insertAdjacentHTML('beforeend', `<p class="or">${L('お電話でも', 'Or call')} <a href="tel:${c.tel}">${c.phone}</a><br><small>${L(c.hours.ja, c.hours.en)}${L('(ロサンゼルス時間)', ', Los Angeles time')}</small></p>`);
    const f = $('form', box); if (f) { f.v.value = ASK.a[n]; if (focus) f.v.focus({ preventScroll: true }); f.onsubmit = e => { e.preventDefault(); ASK.a[n] = f.v.value.trim(); if (n === 1) { ASK.n = 2; ask(true); } else { const ja = TL.lang === 'ja', k = KIND[ASK.k || 0][ja ? 0 : 1]; location.href = `mailto:${c.people[0].mail}?subject=${encodeURIComponent((ja ? 'ご相談: ' : 'Inquiry: ') + k)}&body=${encodeURIComponent((ja ? `お名前・会社名: ${ASK.a[1]}\nご相談内容: ${k}\n\n${ASK.a[2]}\n` : `Name and company: ${ASK.a[1]}\nAbout: ${k}\n\n${ASK.a[2]}\n`))}`; } }; }
    const b = $('.back', box); if (b) b.onclick = () => { ASK.a[n] = f.v.value; ASK.n--; ask(true); }; $$('[data-k]', box).forEach(b => b.onclick = () => { ASK.k = +b.dataset.k; ASK.n = 1; ask(true); });
    if (focus && !still) [...box.children].forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: i * 40, easing: 'ease-out', fill: 'backwards' }));
  }
  ask(false);

  /* ---------- start ---------- */
  let seen = false; try { seen = !!sessionStorage.getItem('tl-seen'); sessionStorage.setItem('tl-seen', '1'); } catch {}
  history.scrollRestoration = 'manual'; if ((seen && !q.has('intro')) || still || /^#\/./.test(location.hash)) I = IEND;
  root.style.setProperty('--end', END + 1); setLang((q.get('lang') || store.get('bl-lang') || 'ja') === 'en' ? 'en' : 'ja'); resize();
  if (st) { st.draw([], { p: [W * 2, 0, 0], q: Q.y(0), h: 10, d: 2, a: .01 }); const A = [], B = []; for (let i = 0; i < N; i++) { A.push('a' + pad(i)); B.push('b' + pad(i)); } const t0 = I; if (I < IEND) I = 0; Promise.all(A.map(n => st.load(n).then(wake))).then(() => { B.forEach(n => st.load(n).then(wake)); }); }
  if (document.fonts) { const again = () => { measure(); wake(); }; document.fonts.ready.then(again); document.fonts.addEventListener('loadingdone', again); addEventListener('load', again); }
  const at0 = +q.get('at'); if (at0) go(at0, true);
  TL.debug = () => ({ s, I, W, H });
})();
