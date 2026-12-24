/* Language, the bar at the bottom, the menu, moving between pages, and the opening. Pages live after the # in the address. */
(function () {
  const q = new URLSearchParams(location.search), root = document.documentElement, c = TL.c, $ = s => document.querySelector(s);
  const store = TL.store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const L = TL.L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en ?? ja}</span>`; TL.T = a => typeof a === 'string' ? a : L(a[0], a[1]);
  TL.still = matchMedia('(prefers-reduced-motion:reduce)').matches; TL.plain = s => String(s).replace(/<[^>]+>/g, '');
  TL.lang = (q.get('lang') || store.get('bl-lang') || 'ja') === 'en' ? 'en' : 'ja'; root.lang = root.dataset.lang = TL.lang;
  const setLang = l => { TL.lang = l; root.lang = root.dataset.lang = l; store.set('bl-lang', l); title(); document.querySelectorAll('[data-setlang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setlang === l))); };

  /* ---------- the parts that stay on every page ---------- */
  $('.jump').innerHTML = L('本文へ', 'Skip to content');
  const nav = c.nav.map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join(''), T = `<svg viewBox="-1 -1 102 102" aria-hidden="true"><path d="${TL.letters.d.T}" fill="currentColor"/></svg>`;
  const langs = `<span class="langs" role="group" aria-label="Language"><button type="button" data-setlang="ja" lang="ja-JP">日本語</button><button type="button" data-setlang="en" lang="en-US">EN</button></span>`;
  $('.dock').innerHTML = `<a class="home" href="#/">${T}<b>${L('冨田法律事務所', 'Tomita Law Office')}</b></a><nav>${nav}</nav><div class="r">${langs}<a class="cta" href="#/contact">${L('お問い合わせ', 'Contact us')}</a><button class="menubtn" type="button" data-menu aria-expanded="false" aria-controls="menu"><i></i><i></i><span class="sr">${L('メニュー', 'Menu')}</span></button></div>`;
  $('#menu').innerHTML = `<nav>${[...c.nav, ...c.menuExtra].map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join('')}</nav><div><a class="telm" href="tel:${c.tel}">${c.phone}</a><p>${L(c.hours.ja, c.hours.en)}</p>${langs}</div>`;
  const menu = o => { $('#menu').classList.toggle('open', o); $('#menu').inert = !o; root.classList.toggle('held', o); $('[data-menu]').setAttribute('aria-expanded', String(o)); }; menu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#menu').classList.contains('open')) { menu(false); $('[data-menu]').focus(); } });
  matchMedia('(min-width:1240px)').addEventListener('change', () => menu(false));

  /* ---------- pages ---------- */
  const parse = () => { let h = location.hash; try { h = decodeURIComponent(h); } catch {} const p = h.replace(/^#\/?/, '').split('/').filter(Boolean); return { page: p[0] || 'home', id: p[1] || '', sec: p[2] || '' }; };
  function resolve() {
    let { page, id, sec } = parse(); if (page === 'clients' || page === 'about') { sec = sec || id; id = ''; }
    const f = Object.hasOwn(TL.pages, page) ? TL.pages[page](id) : null; return f ? { key: page + '/' + id, page, sec, ...f } : { key: 'none', page: '', sec: '', ...TL.pages.none() };
  }
  const view = $('#view'), seen = new Map(); let cur = null, last = location.hash, clicked = false, arts = [];
  const jump = (sec, smooth) => { const el = sec && document.getElementById(sec); if (el && el.matches('details')) el.open = true; const tabs = view.querySelector('.tabsbar'); scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - (tabs ? tabs.offsetHeight + 6 : 12) : 0, behavior: smooth && !TL.still ? 'smooth' : 'instant' }); };
  function title() { if (cur) document.title = (cur.title ? TL.plain(cur.title[TL.lang === 'ja' ? 0 : 1]) + ' | ' : '') + '冨田法律事務所 Tomita Law Office (mock-up)'; }
  function show(first) {
    const r = resolve(), back = !clicked && !first; clicked = false; menu(false);
    if (cur && r.key === cur.key) { cur = r; last = location.hash; back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, true); return; }
    arts.forEach(s => s.end()); cur = r; last = location.hash; view.innerHTML = r.html; title();
    document.querySelectorAll('.dock nav a,#menu nav a,.cta').forEach(a => a.getAttribute('href') === '#/' + (r.page === 'visa' ? 'visas' : r.page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    arts = [...view.querySelectorAll('[data-art]')].map(el => TL.engrave(el, el.dataset.art, TL.inks[el.dataset.ink]));
    const hero = view.querySelector('.hero'), arrive = () => hero && hero.classList.add('shown'), playing = first && root.classList.contains('intro') && r.page === 'home';
    if (playing) opening(hero, arrive); else { root.classList.remove('intro'); requestAnimationFrame(() => requestAnimationFrame(arrive)); setTimeout(arrive, 150); }
    clock(); r.ready && r.ready(view); back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, false); if (!first) view.focus({ preventScroll: true });
  }

  /* ---------- the opening: the name fills like ink, then its T grows into the giant T of the first poster and turns into engraved lines ---------- */
  function opening(hero, arrive) {
    const o = $('#open'), [x, X, y, Y] = TL.letters.size.TOMITA, { T, TOMITA } = TL.letters.d, W = innerWidth, H = innerHeight, tall = H > W, k = W * (tall ? .9 : .88) / (X - x); let over = false;
    const from = `translate(${W / 2 - (x + X) / 2 * k}px,${H / 2 - (y + Y) / 2 * k}px) scale(${k})`, b = hero.getBoundingClientRect(), a = TL.artBox(hero), to = `translate(${b.left + a.x}px,${b.top + a.y}px) scale(${a.k})`;
    o.innerHTML = `<svg><path d="${TOMITA}" class="line" style="transform:${from}"/></svg><svg class="ink"><path d="${TOMITA.startsWith(T) ? TOMITA.slice(T.length) : TOMITA}" class="name" style="transform:${from}"/><path d="${T}" class="t" style="transform:${from}"/></svg>`;
    const at = q => o.querySelector(q), top = H / 2 - (Y - y) / 2 * k, ev = ['pointerdown', 'keydown', 'wheel', 'touchmove'], ease = 'cubic-bezier(.65,0,.15,1)', keep = { fill: 'forwards', easing: ease }, timers = [];
    const end = () => { if (over) return; over = true; timers.forEach(clearTimeout); ev.forEach(n => removeEventListener(n, end, true)); root.classList.remove('intro'); arrive(); o.remove(); };
    ev.forEach(n => addEventListener(n, end, { capture: true, passive: true })); o.classList.add('go');
    at('.ink').animate([{ clipPath: `inset(${H - top}px 0 0 0)` }, { clipPath: `inset(${top}px 0 0 0)` }], { duration: 820, delay: 120, fill: 'both', easing: 'cubic-bezier(.45,.05,.4,1)' });
    timers.push(setTimeout(() => {
      at('.ink').getAnimations().forEach(n => n.cancel()); at('.ink').style.clipPath = 'none'; at('.line').remove(); at('.name').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }); at('.t').animate([{ transform: from }, { transform: to }], { duration: 640, ...keep });
      o.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: `inset(${b.top}px ${W - b.right}px ${Math.max(0, H - b.bottom)}px ${b.left}px round 16px)` }], { duration: 640, ...keep });
    }, 1020), setTimeout(() => { root.classList.remove('intro'); arrive(); }, 1480), setTimeout(() => { o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).onfinish = end; }, 1640));
  }

  addEventListener('hashchange', () => show());
  let t = 0; addEventListener('scroll', () => { clearTimeout(t); const h = location.hash; t = setTimeout(() => { if (h === last) seen.set(h, scrollY); }, 80); }, { passive: true });
  addEventListener('click', e => {
    const a = e.target.closest('[data-menu],[data-setlang],[data-jump],a[href^="#/"]'); if (!a || e.defaultPrevented) return;
    if ('menu' in a.dataset) menu(!$('#menu').classList.contains('open')); else if (a.dataset.setlang) setLang(a.dataset.setlang); else if ('jump' in a.dataset) { e.preventDefault(); view.focus(); }
    else if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { clicked = true; if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#/' && !location.hash)) { clicked = false; menu(false); jump(cur.sec, true); } }
  });
  const time = z => new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit' }).format(new Date()), clock = () => document.querySelectorAll('[data-tz]').forEach(e => { e.textContent = time(e.dataset.tz); }); setInterval(clock, 15000);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  TL.start = () => { setLang(TL.lang); show(true); };
})();
