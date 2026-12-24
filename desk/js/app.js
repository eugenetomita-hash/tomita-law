/* Language, header, menu and moving between pages. Pages live after the # in the address. */
(function () {
  const q = new URLSearchParams(location.search), root = document.documentElement, c = TL.c, $ = s => document.querySelector(s);
  const store = TL.store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const L = TL.L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en ?? ja}</span>`, T = TL.T = a => typeof a === 'string' ? a : L(a[0], a[1]);
  TL.plain = s => String(s).replace(/<[^>]+>/g, '');
  TL.lang = (q.get('lang') || store.get('tl-lang') || 'ja') === 'en' ? 'en' : 'ja'; root.lang = root.dataset.lang = TL.lang;
  let cur = null, last = location.hash, clicked = false; const view = $('#view'), seen = new Map();
  const title = () => { if (cur) document.title = (cur.title ? TL.plain(cur.title[TL.lang === 'ja' ? 0 : 1]) + ' | ' : '') + '冨田法律事務所 Tomita Law Office (mock-up)'; };
  const setLang = l => { TL.lang = l; root.lang = root.dataset.lang = l; store.set('tl-lang', l); title(); document.querySelectorAll('[data-setlang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setlang === l))); TL.wire(); DESK.words(); cur && cur.words && cur.words(); };

  $('.jump').innerHTML = L('本文へ', 'Skip to content');
  const nav = [['#/visas', 'ビザ', 'Visas'], ['#/list', '必要書類', 'Documents'], ['#/process', '流れ', 'Steps'], ['#/ask', '質問', 'Questions'], ['#/fees', '料金', 'Fees'], ['#/about', '弁護士', 'Attorneys']], more = [['#/find', 'ビザを探す', 'Find your visa'], ['#/compare', 'EとLを比べる', 'Compare E and L'], ['#/office', '行き方', 'Find us'], ['#/news', 'ニュース', 'News'], ['#/clients', 'お手続き中のお客様へ', 'Current clients'], ['#/glossary', '用語集', 'Glossary'], ['#/blog', 'ブログと動画', 'Blog and video']];
  const link = n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`, langs = '<span class="langs"><button type="button" data-setlang="ja" aria-label="日本語">JP</button><button type="button" data-setlang="en" aria-label="English">EN</button></span>';
  $('.top').innerHTML = `<a class="logo" href="#/">${LOGO}</a><nav>${nav.map(link).join('')}</nav><div class="r">${langs}<a class="tel" href="tel:${c.tel}">${c.phone}</a><button class="menubtn" type="button" data-menu aria-expanded="false" aria-controls="menu">${L('メニュー', 'Menu')}</button></div>`;
  $('#menu').innerHTML = `<nav>${[...nav, ...more, ['#/contact', 'お問い合わせ', 'Contact us']].map(link).join('')}</nav>`;
  $('#foot').innerHTML = `<div class="w ft"><div><p class="nm">${L(c.firm.ja, c.firm.en)}</p><p>${c.address.join('<br>')}</p><p>Tel <a href="tel:${c.tel}">${c.phone}</a><br>Fax ${c.fax}</p></div><nav>${nav.map(link).join('')}</nav><nav>${more.map(link).join('')}</nav><div class="small"><p>${L(c.disclaimer.ja, c.disclaimer.en)}</p><p>${L('これはデザイン案です。公式サイトは', 'This is a design mock-up. The official site is ')}<a href="https://www.tomitalaw.com/">tomitalaw.com</a>${L('です。', '.')}</p></div></div>`;
  const menu = o => { $('#menu').classList.toggle('open', o); $('#menu').inert = !o; root.classList.toggle('held', o); $('[data-menu]').setAttribute('aria-expanded', String(o)); }; menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { menu(false); $('[data-menu]').focus(); } });

  const parse = () => { const p = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean); return { page: p[0] || 'home', id: p[1] || '', sec: p[2] || '' }; };
  function resolve() {
    let { page, id, sec } = parse(); if (page === 'access') page = 'office'; if (page === 'visas') return { key: 'home', page, sec: 'visas', ...TL.pages.home() }; if (page === 'clients') return { key: page, page, sec: id, ...TL.pages.clients() };
    const f = Object.hasOwn(TL.pages, page) ? TL.pages[page](id, sec) : null; return f ? { key: page === 'home' ? 'home' : `${page}/${id}${page === 'find' ? '/' + sec : ''}`, page, sec: page === 'find' ? '' : sec, ...f } : { key: 'none', page: '', sec: '', ...TL.pages.none() };
  }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const jump = (sec, smooth) => { const el = sec && document.getElementById(sec); if (el && el.matches('details')) el.open = true; scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - ($('#stage').dataset.mode && $('#stage').dataset.mode !== 'home' && innerWidth <= 900 ? $('#stage').offsetHeight : 0) : 0, behavior: smooth && !still ? 'smooth' : 'instant' }); };
  function show(first) {
    const r = resolve(), back = !clicked && !first; clicked = false; menu(false);
    if (cur && r.key === cur.key) { cur = r; last = location.hash; back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, true); DESK.show(r.stage || ''); mark(r); return; }
    cur = r; last = location.hash; view.innerHTML = r.html; view.dataset.page = r.page; title(); mark(r); TL.wire(); DESK.show(r.stage || ''); root.classList.toggle('tooling', !!r.stage && r.stage !== 'home'); r.ready && r.ready(view); back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, false); if (!first) view.focus({ preventScroll: true });
  }
  const mark = r => document.querySelectorAll('.top nav a,#menu a').forEach(a => a.getAttribute('href') === '#/' + (r.page === 'visa' ? 'visas' : r.page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

  /* the red line through the lanes of a visa page: it is measured, so it fits any text size */
  const grow = window.ResizeObserver && new ResizeObserver(() => TL.wire());
  TL.wire = () => view.querySelectorAll('.lanes').forEach(b => {
    if (grow && !b._seen) { b._seen = true; grow.observe(b); }
    const s = b.querySelector('svg.wire'), box = b.getBoundingClientRect(), pt = [...b.querySelectorAll('.dot')].map(d => { const q = d.getBoundingClientRect(); return [q.left - box.left + q.width / 2, q.top - box.top + q.height / 2]; }); if (!box.width || !pt.length) return;
    s.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); const d = pt.map((a, i) => i ? `H${a[0].toFixed(1)}V${a[1].toFixed(1)}` : `M${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join(''); s.innerHTML = `<path d="${d}"/>`;
  });
  let rz = 0; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(TL.wire); }); document.fonts?.ready.then(() => TL.wire());

  addEventListener('hashchange', () => show());
  let t = 0; addEventListener('scroll', () => { clearTimeout(t); const h = location.hash; t = setTimeout(() => { if (h === last) seen.set(h, scrollY); }, 80); }, { passive: true });
  addEventListener('click', e => {
    const a = e.target.closest('[data-menu],[data-setlang],[data-jump],a[href^="#/"]'); if (!a) return;
    if ('menu' in a.dataset) menu(!$('#menu').classList.contains('open')); else if (a.dataset.setlang) setLang(a.dataset.setlang); else if ('jump' in a.dataset) { e.preventDefault(); view.focus(); }
    else if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { clicked = true; if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#/' && !location.hash)) { clicked = false; menu(false); jump(cur.sec, true); } }
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  TL.go = h => { clicked = true; location.hash = h; };
  TL.start = () => { DESK.start(); setLang(TL.lang); show(true); };
})();
