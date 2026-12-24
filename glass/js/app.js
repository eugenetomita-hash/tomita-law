/* Language, header, menu and moving between pages. Pages live after the # in the address. */
(function () {
  const q = new URLSearchParams(location.search), root = document.documentElement, c = TL.c, $ = s => document.querySelector(s);
  const store = TL.store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const { L, T } = TL;
  TL.plain = s => String(s).replace(/<[^>]+>/g, '');
  TL.lang = (q.get('lang') || store.get('tl-lang') || 'ja') === 'en' ? 'en' : 'ja'; root.lang = root.dataset.lang = TL.lang;
  TL.home = +(q.get('home') || store.get('tl-glass') || 1); if (![1, 2, 3, 4, 5, 6].includes(TL.home)) TL.home = 1;
  let cur = null, last = location.hash, clicked = false; const view = $('#view'), seen = new Map(), chip = $('#chip');
  const title = () => { if (cur) document.title = (cur.title ? TL.plain(cur.title[TL.lang === 'ja' ? 0 : 1]) + ' | ' : '') + '冨田法律事務所 Tomita Law Office (mock-up)'; };
  const setLang = l => { TL.lang = l; root.lang = root.dataset.lang = l; store.set('tl-lang', l); title(); document.querySelectorAll('[data-setlang]').forEach(b => { b.textContent = l === 'ja' ? 'EN' : '日本語'; b.setAttribute('aria-label', l === 'ja' ? 'English' : '日本語'); }); TL.wire(); cur && cur.words && cur.words(); GLASS.measure(); };

  $('.jump').innerHTML = L('本文へ', 'Skip to content');
  const nav = [['#/visas', '取扱業務', 'Practice'], ['#/fees', '料金', 'Fees'], ['#/about', '事務所紹介', 'The firm'], ['#/clients', 'お手続き中の方', 'Clients']], more = [['#/list', '必要書類', 'Documents'], ['#/process', 'お手続きの流れ', 'Steps'], ['#/compare', 'EとL-1の比較', 'Compare E and L-1'], ['#/find', 'ビザを探す', 'Find your visa'], ['#/office', '行き方', 'Find us'], ['#/news', 'ニュース', 'News'], ['#/glossary', '用語集', 'Glossary'], ['#/blog', 'ブログと動画', 'Blog and video']];
  const link = n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`, lang = '<button class="lg" type="button" data-setlang></button>';
  $('.strip').innerHTML = `<p>${L('デザイン案です。公式サイトは', 'Design mock-up. The official site is ')}<a href="https://www.tomitalaw.com/">tomitalaw.com</a></p><div role="group" aria-label="home">${L('ホームの案', 'Home page')}${[1, 2, 3, 4, 5, 6].map(n => `<button type="button" data-home="${n}">${n}</button>`).join('')}</div>`;
  $('.top').innerHTML = `<a class="logo" href="#/" aria-label="Tomita Law Office">${LOGO}</a><nav>${nav.map(link).join('')}</nav><div class="r"><a class="sr" href="#/search">${TL.ic('search')}<span class="hid">${L('検索', 'Search')}</span></a>${lang}<button class="menubtn" type="button" data-menu aria-expanded="false" aria-controls="menu"><i></i><span class="hid">${L('メニュー', 'Menu')}</span></button></div>`;
  $('#menu').innerHTML = `<nav>${[...nav, ...more, ['#/contact', 'お問い合わせ', 'Contact us']].map(link).join('')}</nav>`;
  $('#foot').innerHTML = `<div class="w ft"><div><p class="nm">${L(c.firm.ja, c.firm.en)}</p><p>${c.address.join('<br>')}</p><p>Tel <a href="tel:${c.tel}">${c.phone}</a><br>Fax ${c.fax}</p></div><nav>${[...nav, ['#/contact', 'お問い合わせ', 'Contact us']].map(link).join('')}</nav><nav>${more.map(link).join('')}</nav><div class="small"><p>${L(c.disclaimer.ja, c.disclaimer.en)}</p><p class="est">Los Angeles <i>/</i> Est. 2001</p></div></div>`;
  const menu = o => { $('#menu').classList.toggle('open', o); $('#menu').inert = !o; root.classList.toggle('held', o); $('[data-menu]').setAttribute('aria-expanded', String(o)); }; menu(false);
  const marks = () => document.querySelectorAll('[data-home]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.home === TL.home && cur && cur.page === 'home')));

  const parse = () => { const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch { return s; } }); return { page: p[0] || 'home', id: p[1] || '', sec: p[2] || '' }; };
  function resolve() {
    let { page, id, sec } = parse(); if (page === 'access') page = 'office'; if (page === 'ask') page = 'search'; if (page === 'visas' && TL.home === 1) return { key: 'home' + TL.home, page: 'home', sec: 'visas', ...TL.pages.home() }; if (page === 'clients') return { key: page, page, sec: id, ...TL.pages.clients() };
    const f = Object.hasOwn(TL.pages, page) ? TL.pages[page](id, sec) : null; return f ? { key: page === 'home' ? 'home' + TL.home : page === 'search' ? 'search' : `${page}/${id}${page === 'find' ? '/' + sec : ''}`, page, sec: page === 'find' || page === 'search' ? '' : sec, ...f } : { key: 'none', page: '', sec: '', ...TL.pages.none() };
  }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, fixed = r => !!(r.tool || r.pin) && getComputedStyle(view.querySelector('[data-slot]') || view).position === 'fixed';
  const jump = (sec, smooth) => { const el = sec && document.getElementById(sec); if (el && el.matches('details')) el.open = true; const strip = innerWidth <= 1000 && cur.tool ? view.querySelector('[data-slot]')?.offsetHeight || 0 : 0; scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - $('.top').offsetHeight - strip : 0, behavior: smooth && !still ? 'smooth' : 'instant' }); };
  const glass = r => { const el = [...view.querySelectorAll('[data-slot]')].find(e => e.offsetWidth); GLASS.show(el ? r.glass === 'flow' && innerWidth <= 1000 ? 'wave' : r.glass : '', el, { ...(r.opt || {}), fixed: el && fixed(r) }); };
  function show(first) {
    const r = resolve(), back = !clicked && !first; clicked = false; menu(false); chipOff();
    if (cur && r.key === cur.key) { const old = cur; cur = { ...r, words: old.words, again: old.again, again2: old.again2 }; last = location.hash; if (old.again) old.again(parse().id); back && seen.has(last) ? scrollTo(0, seen.get(last)) : r.page === 'search' ? 0 : jump(r.sec, true); mark(r); return; }
    root.dataset.format = TL.home; cur = r; last = location.hash; view.innerHTML = r.html; view.dataset.page = r.page; root.classList.toggle('tooling', !!r.tool); title(); mark(r); TL.wire(); GLASS.match(-1, null); glass(r); r.ready && r.ready(view); back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, false); GLASS.measure(); if (!first && !r.focus) view.focus({ preventScroll: true });
  }
  const mark = r => { marks(); document.querySelectorAll('.top nav a,#menu a').forEach(a => a.getAttribute('href') === '#/' + (r.page === 'visa' || r.sec === 'visas' ? 'visas' : r.page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); };

  /* the line through the lanes of a visa page: it is measured, so it fits any text size */
  const grow = window.ResizeObserver && new ResizeObserver(() => TL.wire());
  TL.wire = () => view.querySelectorAll('.lanes').forEach(b => {
    if (grow && !b._seen) { b._seen = true; grow.observe(b); }
    const s = b.querySelector('svg.wire'), box = b.getBoundingClientRect(), pt = [...b.querySelectorAll('.dot')].map(d => { const q = d.getBoundingClientRect(); return [q.left - box.left + q.width / 2, q.top - box.top + q.height / 2]; }); if (!box.width || !pt.length) return;
    s.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`); const d = pt.map((a, i) => i ? `H${a[0].toFixed(1)}V${a[1].toFixed(1)}` : `M${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join(''); s.innerHTML = `<path d="${d}"/>`;
  });
  let rz = 0, wasFixed = null; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { TL.wire(); if (cur) { const f = fixed(cur); if (cur.again2) cur.again2(); else if (cur.tool ? f !== wasFixed : cur.page === 'home') glass(cur); wasFixed = f; } }); }); document.fonts?.ready.then(() => { TL.wire(); GLASS.measure(); });

  /* every pane is a page: point at one to see which, click to open it */
  let on = -1; const chipOff = () => { on = -1; GLASS.hover(-1); chip.classList.remove('on'); root.classList.remove('point'); };
  const free = e => e.pointerType === 'mouse' && !e.target.closest('a,button,input,label,.panel,.top,.strip,.sheet,#foot,#menu,.pane,h1,.copy>p') && cur && !$('#menu').classList.contains('open');
  addEventListener('pointermove', e => { const i = free(e) ? GLASS.pick(e.clientX, e.clientY) : -1; if (i === on) return; if (i < 0) return chipOff(); on = i; const x = TL.index[i]; GLASS.hover(i); chip.innerHTML = L(TL.plain(x.t[0]), TL.plain(x.t[1])); chip.classList.add('on'); root.classList.add('point'); }, { passive: true });
  GLASS.onframe = () => { if (on < 0) return; const p = GLASS.where(on), w = chip.offsetWidth; chip.style.transform = `translate(${Math.max(12, Math.min(innerWidth - w - 12, p[0] - w / 2)).toFixed(1)}px,${Math.max(8, p[1] - chip.offsetHeight - 14).toFixed(1)}px)`; };
  document.documentElement.addEventListener('pointerleave', chipOff); addEventListener('scroll', () => on >= 0 && chipOff(), { passive: true });

  addEventListener('hashchange', () => show());
  let t = 0; addEventListener('scroll', () => { clearTimeout(t); const h = location.hash; t = setTimeout(() => { if (h === last) seen.set(h, scrollY); }, 80); }, { passive: true });
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { menu(false); $('[data-menu]').focus(); } if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.target.closest('input,textarea')) { e.preventDefault(); const b = view.querySelector('.ask input'); b ? b.focus() : TL.go('#/search'); } });
  addEventListener('click', e => {
    if (on >= 0 && free(Object.assign({ target: e.target, pointerType: 'mouse' }))) { const x = TL.index[on]; chipOff(); return TL.go(x.href); }
    const h = e.target.closest('[data-home]'); if (h) { TL.home = +h.dataset.home; store.set('tl-glass', TL.home); root.dataset.format = TL.home; if (!location.hash || location.hash === '#/') { clicked = true; show(); } else TL.go('#/'); return; }
    const a = e.target.closest('[data-menu],[data-setlang],[data-jump],a[href^="#/"]'); if (!a) return;
    if ('menu' in a.dataset) menu(!$('#menu').classList.contains('open')); else if ('setlang' in a.dataset) setLang(TL.lang === 'ja' ? 'en' : 'ja'); else if ('jump' in a.dataset) { e.preventDefault(); view.focus(); }
    else if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { clicked = true; if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#/' && !location.hash)) { clicked = false; menu(false); jump(cur.sec, true); } }
  });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  TL.go = h => { clicked = true; if (location.hash === h) { show(); clicked = false; } else location.hash = h; };
  TL.start = () => { GLASS.start($('#glass')); setLang(TL.lang); show(true); };
})();
