/* Header, language, search, page changes, and the visa finder on the home page. */
(function () {
  const { c, L, T, Q } = TL, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement, q = new URLSearchParams(location.search), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const store = TL.store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const NAV = [['visas', 'ビザ・料金', 'Visas and fees'], ['process', '流れ', 'Process'], ['about', '弁護士', 'Attorneys'], ['news', 'ニュース', 'News'], ['clients', 'お手続き中の方', 'Current clients'], ['access', 'アクセス', 'Finding us']], nav = NAV.map(n => `<a href="#/${n[0]}" data-nav="${n[0]}">${L(n[1], n[2])}</a>`).join('');
  const lens = '<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l5 5"/></svg>', langs = `<span class="langs" role="group" aria-label="Language"><button type="button" data-setlang="ja" lang="ja-JP">日本語</button><button type="button" data-setlang="en" lang="en-US">EN</button></span>`;
  $('.jump').innerHTML = L('本文へ', 'Skip to content');
  $('.mock').innerHTML = `${L('デザイン案です。公式サイトは', 'Design mock-up. The official site is ')}<a href="https://www.tomitalaw.com/">tomitalaw.com</a>${L('です。', '.')}`;
  $('.top').innerHTML = `<div class="w"><a class="name" href="#/">${L('冨田法律事務所', 'Tomita Law Office')}</a><nav aria-label="Main">${nav}</nav><div class="r">${langs}<button type="button" class="icon" data-find aria-expanded="false">${lens}<span class="sr">${L('検索', 'Search')}</span></button><a class="btn" href="#/contact">${L('お問い合わせ', 'Contact')}</a><button type="button" class="icon burger" data-menu aria-expanded="false"><i></i><span class="sr">${L('メニュー', 'Menu')}</span></button></div></div><div class="drop"><nav aria-label="Menu">${nav}<a href="#/contact">${L('お問い合わせ', 'Contact')}</a></nav><a class="tel" href="tel:${c.tel}">${c.phone}</a>${langs}</div>`;
  $('.foot').innerHTML = `<div class="w"><div><b>${L(c.firm.ja, c.firm.en)}</b><p>${c.address.join('<br>')}<br><a href="tel:${c.tel}">${c.phone}</a><br>Fax ${c.fax}</p></div><nav aria-label="Footer">${nav}<a href="#/glossary">${L('用語集', 'Glossary')}</a><a href="#/blog">${L('ブログと動画', 'Blog and video')}</a><a href="#/contact">${L('お問い合わせ', 'Contact')}</a></nav><p class="fine">${L(c.disclaimer.ja, c.disclaimer.en)}</p></div>`;

  /* ---------- language ---------- */
  function setLang(l) { TL.lang = l; root.lang = root.dataset.lang = l; store.set('bl-lang', l); $$('[data-setlang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setlang === l))); options(); title(); if (!$('.find').hidden) seek(); }
  const options = () => { $$('option[data-ja]').forEach(o => o.textContent = o.dataset[TL.lang]); };

  /* ---------- search ---------- */
  const box = $('.find'), nf = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐ー()・、。]/g, ''); let ix = null, sel = 0;
  box.innerHTML = `<div class="w"><label>${lens}<span class="sr">${L('検索', 'Search')}</span><input type="search" autocomplete="off" spellcheck="false"></label><ul></ul></div>`; const inp = $('input', box), hits = $('ul', box);
  function seek() {
    ix = ix || TL.index().map(x => [...x, nf(x[1].join('|')), nf(x[3])]); const words = inp.value.trim().split(/[\s　]+/).map(nf).filter(Boolean); inp.placeholder = TL.lang === 'ja' ? 'ビザ、料金、書類、用語を検索' : 'Search visas, fees, documents, terms';
    const R = words.length ? ix.map(x => [x, words.every(w => x[4].includes(w)) ? (x[4].startsWith(words[0]) ? 3 : 2) : words.every(w => x[4].includes(w) || x[5].includes(w)) ? 1 : 0]).filter(r => r[1]).sort((a, b) => b[1] - a[1]).slice(0, 8).map(r => r[0]) : ['#/visas', '#/process', '#/visa/e', '#/visa/l', '#/contact'].map(h => ix.find(x => x[0] === h)); sel = 0;
    hits.innerHTML = R.length ? R.map((x, i) => `<li><a href="${x[0]}"${/^http/.test(x[0]) ? ' target="_blank" rel="noopener"' : ''}${i ? '' : ' class="on"'}><span>${T(x[1])}</span><small>${T(x[2])}</small></a></li>`).join('') : `<li class="none">${L('見つかりませんでした。お電話でもお答えします: ', 'Nothing found. You can also call us: ')}<a href="tel:${c.tel}">${c.phone}</a></li>`;
  }
  const find = o => { if (box.hidden !== o) return; box.hidden = !o; $('[data-find]').setAttribute('aria-expanded', String(o)); if (o) { menu(false); inp.value = ''; seek(); inp.focus(); } }, menu = o => { $('.top').classList.toggle('open', o); $('.drop').inert = !o; $('[data-menu]').setAttribute('aria-expanded', String(o)); }; $('.drop').inert = true;
  inp.oninput = seek; inp.onkeydown = e => { const A = $$('a', hits); if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + A.length) % A.length; A.forEach((a, i) => a.classList.toggle('on', i === sel)); } else if (e.key === 'Enter' && A[sel]) { e.preventDefault(); A[sel].click(); } };
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!box.hidden) { find(false); $('[data-find]').focus(); } menu(false); } else if (((e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) || (e.key === 'k' && (e.ctrlKey || e.metaKey)))) { e.preventDefault(); find(true); } });

  /* ---------- pages ---------- */
  const main = $('#main'), seen = new Map(); let cur = null, last = '', clicked = false; TL.pic = n => TL.photos ? TL.photos[n] : 'img/' + n + '.webp';
  const title = () => { document.title = (cur && cur.title ? cur.title[TL.lang === 'ja' ? 0 : 1].replace(/<[^>]+>/g, '') + ' | ' : '') + '冨田法律事務所 Tomita Law Office (mock-up)'; };
  function jump(id) { if (cur && cur.tabs) return tab(id); const el = id && document.getElementById(id); if (el && el.tagName === 'DETAILS') el.open = true; scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - 24 : 0, behavior: 'instant' }); }
  /* visa pages show one section at a time; the page stays where it is unless the tabs have scrolled away */
  let fresh = true;
  function tab(id) {
    const A = $$('.body>section'), on = A.find(s => s.id === id) || A[0]; A.forEach(s => s.classList.toggle('on', s === on)); $$('.side a').forEach(a => a.dataset.sec === on.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    const y = $('.doc').getBoundingClientRect().top + scrollY - $('.top').offsetHeight; if (fresh) scrollTo({ top: id ? y : 0, behavior: 'instant' }); else if (scrollY > y) scrollTo({ top: y, behavior: 'instant' }); fresh = false;
  }
  function route(first) {
    let h = location.hash; try { h = decodeURIComponent(h); } catch {} if (h === '#main') { main.focus(); return; } const [p = '', id = '', sec = ''] = h.replace(/^#\/?/, '').split('/'), back = !clicked && !first; clicked = false; find(false); menu(false); const key = p + '/' + id;
    if (cur && cur.key === key) { last = h; return jump(sec || cur.sec); } if (cur && cur.end) cur.end();
    const r = (Object.hasOwn(TL.pages, p || 'home') && TL.pages[p || 'home'](id)) || TL.pages.none(); cur = { key, ...r }; fresh = true; last = h; main.innerHTML = r.html; options(); title(); if (r.ready) cur.end = r.ready(main);
    const on = p === 'visa' ? 'visas' : p; $$('[data-nav]').forEach(a => a.dataset.nav === on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); back && seen.has(h) ? scrollTo({ top: seen.get(h), behavior: 'instant' }) : jump(sec || r.sec); if (!first) main.focus({ preventScroll: true });
  }
  addEventListener('scroll', () => { seen.set(last, scrollY); }, { passive: true });
  addEventListener('click', e => { const t = e.target, b = t.closest('button'), a = t.closest('a[href^="#"]'); if (a) { clicked = true; if (a.getAttribute('href') === location.hash) { clicked = false; const s = a.hash.split('/')[3]; find(false); menu(false); jump(s); } } if (b && b.dataset.setlang) setLang(b.dataset.setlang); if (b && 'find' in b.dataset) return find(box.hidden); if (b && 'menu' in b.dataset) { find(false); return menu(!$('.top').classList.contains('open')); } if (!t.closest('.find')) find(false); const tr = !a && t.closest('tr[data-href]'); if (tr && !String(getSelection())) { clicked = true; location.hash = tr.dataset.href; } });
  addEventListener('hashchange', () => route());

  /* ---------- the finder: six situations, six photo cards ---------- */
  TL.finder = el => {
    const M = TL.MAIN, facts = $('.facts', el), deck = $('.deck', el), pick = $('.pick', el), cv = $('canvas', el), n = M.length, narrow = matchMedia('(max-width:899px)'); let on = M.indexOf(store.get('bl-pick')); if (on < 0) on = 0; let st = null; try { st = q.has('flat') ? null : TL.stage(cv); } catch (e) { console.warn(e); }
    let W = 0, H = 0, run = false, prev = 0, dead = false, t = still ? 9 : 0, hover = -1; const k = M.map((_, i) => i === on ? 1 : 0), ISO = Q.mul(Q.x(.42), Q.y(-.58)), pos = [];
    const place = () => { if (narrow.matches) $$('li', pick)[on].append(facts); else deck.append(facts); };
    function choose(i, user) { on = i; store.set('bl-pick', M[i]); $$('button', pick).forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); facts.innerHTML = TL.facts(M[i]); place(); if (user && !still) facts.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 180 }); if (!st) $('.cards', el).style.backgroundImage = `url("${TL.pic('v-' + M[i])}")`; wake(); }
    function frame(now) {
      if (dead) return; const dt = Math.min(.05, (now - prev) / 1000); prev = now; let more = false; if (t < 1.1) { t += dt; more = true; }
      k.forEach((v, i) => { const g = i === on ? 1 : 0, d = g - v; if (Math.abs(d) > .002) { k[i] += still ? d : d * (1 - Math.exp(-dt * 11)); more = true; } else k[i] = g; });
      if (st && W) {
        const w = Math.min(H * .56, W * .3), o = 1 - (1 - Math.min(1, t / 1.1)) ** 3, gap = k.map(v => w * (.42 + .42 * v)), total = gap.slice(0, -1).reduce((a, b) => a + b, 0), all = total + w * .84; let x = -all / 2 + w * .42; const rise = Math.min(H * .2, all * .2), C = [];
        for (let i = 0; i < n; i++) { const u = (x + all / 2 - w * .42) / (total || 1); pos[i] = [x * o, (u - .5) * rise * o + k[i] * w * .07 - H * .01, w]; C.push({ p: [pos[i][0], pos[i][1], -i * 1.5], q: ISO, w, d: 4, a: 1, g: .55, f: .3 * (1 - k[i]) * (hover === i ? .35 : 1) * o, tex: 'v-' + M[i] }); x += gap[i]; }
        st.draw(C.reverse());
      } if (st && st.dirty) { st.dirty = false; more = true; } if (more) requestAnimationFrame(frame); else run = false;
    }
    function wake() { if (!run && !dead) { run = true; prev = performance.now(); requestAnimationFrame(frame); } }
    const hit = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left - W / 2, y = H / 2 - (e.clientY - r.top); for (let i = 0; i < n; i++) { if (!pos[i]) continue; const [a, b, w] = pos[i], dx = x - a; if (Math.abs(dx) < w * .42 && Math.abs(y - b + dx * .27) < w * .6) return i; } return -1; };
    const size = () => { if (dead || !cv.clientWidth) return; [W, H] = st ? st.size() : [0, 0]; wake(); }, ro = new ResizeObserver(size); if (st) { M.forEach(id => st.load('v-' + id).then(wake)); ro.observe(cv); size(); cv.onpointermove = e => { const h = hit(e); if (h !== hover) { hover = h; cv.style.cursor = h < 0 ? '' : 'pointer'; wake(); } }; cv.onpointerleave = () => { hover = -1; wake(); }; cv.onclick = e => { const h = hit(e); if (h >= 0) choose(h, true); }; } else deck.classList.add('flat');
    pick.onclick = e => { const b = e.target.closest('[data-pick]'); if (b) choose(M.indexOf(b.dataset.pick), true); }; narrow.addEventListener('change', place); choose(on);
    return () => { dead = true; ro.disconnect(); narrow.removeEventListener('change', place); if (st) st.free(); };
  };

  history.scrollRestoration = 'manual'; TL.lang = 'ja'; setLang((q.get('lang') || store.get('bl-lang') || 'ja') === 'en' ? 'en' : 'ja'); route(true);
})();
