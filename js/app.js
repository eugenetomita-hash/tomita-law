/* Language, header, menu and moving between pages. Pages live after the # in the address, so the 3D line never has to stop. */
(function () {
  const q = new URLSearchParams(location.search), root = document.documentElement, c = TL.c, $ = s => document.querySelector(s);
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  TL.store = store;
  const L = TL.L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en ?? ja}</span>`;
  TL.T = a => typeof a === 'string' ? a : L(a[0], a[1]);
  TL.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hooks = { lang: [], page: [], shape: [] };
  TL.on = (k, f) => hooks[k].push(f); TL.fire = (k, ...a) => hooks[k].forEach(f => f(...a));

  /* headline split into characters (Japanese) or words (English) that rise into place */
  TL.lines = o => {
    const part = (arr, lang) => { let i = 0; return `<span lang="${lang}" class="rise">` + arr.map(line => `<span class="ln" aria-label="${line}">` + (lang === 'ja' ? [...line] : line.split(' ')).map(b => `<i aria-hidden="true"><b style="--i:${i++}">${b}</b></i>`).join(lang === 'ja' ? '' : ' ') + '</span>').join('') + '</span>'; };
    return part(o.ja, 'ja') + part(o.en, 'en');
  };

  /* language */
  TL.lang = (q.get('lang') || store.get('tl-lang') || 'ja') === 'en' ? 'en' : 'ja';
  root.lang = root.dataset.lang = TL.lang;
  function setLang(l) { TL.lang = l; root.lang = root.dataset.lang = l; store.set('tl-lang', l); title(); TL.fire('lang', l); }
  TL.setLang = setLang;

  /* small maths kit */
  TL.m = {
    clamp: (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp: (a, b, t) => a + (b - a) * t,
    io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, damp: (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt)),
  };
  TL.sleep = ms => new Promise(r => setTimeout(r, ms));
  TL.pointer = { x: 0, y: 0 };
  addEventListener('pointermove', e => { TL.pointer.x = e.clientX / innerWidth * 2 - 1; TL.pointer.y = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* the parts that stay on every page */
  $('.jump').innerHTML = L('本文へ', 'Skip to content');
  $('.mockbar').innerHTML = L('デザイン案です。公式サイト:', 'Design mock-up. Official site: ') + '<a href="https://www.tomitalaw.com/">tomitalaw.com</a>';
  $('.skip').innerHTML = L('スキップ', 'Skip intro');
  $('#intro .say').innerHTML = TL.lines({ ja: ['人が動けば、', '会社が動く。'], en: ['When people move,', 'companies move.'] });
  const links = c.nav.map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join('');
  $('.top').innerHTML = `<a class="brand" href="#/" aria-label="Tomita Law Office">${TL.logo.svg()}<span class="wm" aria-hidden="true">Tomita<br>Law<br>Office</span></a><nav>${links}</nav>
    <div class="r"><button class="langbtn" type="button" data-lang-toggle aria-label="日本語 / English"><span class="on-ja">日本語</span><span class="on-en">EN</span></button><a class="cta" href="#/contact" data-contact>${L(...c.cta)}</a>
    <button class="menubtn" type="button" data-menu aria-expanded="false" aria-controls="menu"><i></i><i></i><span>${L('メニュー', 'Menu')}</span></button></div>`;
  const menu = $('#menu');
  menu.innerHTML = `<div class="menu-in"><nav class="menu-main">${links}<a href="#/contact" data-contact>${L(...c.cta)}</a></nav><div class="menu-side"><nav>${Object.entries(TL.visa).filter(([, v]) => !v.of).map(([k, v]) => `<a href="#/visa/${k}">${v.nav}</a>`).join('')}</nav><nav>${c.menuExtra.map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join('')}</nav><p>${c.address.join('<br>')}<br><a href="tel:${c.tel}">${c.phone}</a></p></div></div>`;
  function toggleMenu(v) {
    const open = v ?? !root.classList.contains('menu-open'); root.classList.toggle('menu-open', open); menu.inert = !open; menu.setAttribute('aria-hidden', String(!open)); $('[data-menu]').setAttribute('aria-expanded', String(open));
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
  addEventListener('scroll', () => root.classList.toggle('scrolled', scrollY > 30), { passive: true });

  /* where are we: #/visa/l/fees = page visa, id l, section fees */
  const parse = () => { const p = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean); return { page: p[0] || 'home', id: p[1] || '', sec: p[2] || '' }; };
  function resolve() {
    let { page, id, sec } = parse();
    if (page === 'visas' || page === 'contact') return { key: 'home', page: 'home', sec: page, ...TL.pages.home() };
    if (page === 'clients') return { key: page, page, sec: id, ...TL.pages.clients() };
    const f = Object.hasOwn(TL.pages, page) ? TL.pages[page](id) : null;
    return f ? { key: page + '/' + id, page, sec, ...f } : { key: 'none', page: '', sec: '', ...TL.pages.none() };
  }

  const view = $('#view'), seen = new Map(); let cur = null, last = location.hash, clicked = false, turn = 0;
  const top = el => el.getBoundingClientRect().top + scrollY - (parseFloat(el.dataset.off) || 0);
  function jump(sec, smooth) {
    const el = sec && document.getElementById(sec); if (el && el.matches('details')) el.open = true;
    scrollTo({ top: el ? top(el) : 0, behavior: smooth && !TL.reduced ? 'smooth' : 'instant' });
  }
  function title() { if (cur) document.title = (cur.title ? (TL.lang === 'ja' ? cur.title[0] : cur.title[1]).replace(/<[^>]+>/g, '') + ' | ' : '') + 'Tomita Law Office (mock-up)'; }
  async function show(first) {
    const mine = ++turn, r = resolve(), back = !clicked && !first; clicked = false; toggleMenu(false);
    if (cur && r.key === cur.key) { cur = r; last = location.hash; back && seen.has(last) ? scrollTo(0, seen.get(last)) : jump(r.sec, true); return; }
    if (!first) { root.classList.add('leaving'); await TL.sleep(TL.reduced ? 0 : 240); if (mine !== turn) return; }
    cur = r; last = location.hash; view.innerHTML = r.html; title();
    document.querySelectorAll('.top nav a,.menu-main a').forEach(a => { const on = a.getAttribute('href') === '#/' + (r.page === 'visa' ? 'visas' : r.page); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    watch(); clock(); r.ready && r.ready(view);
    if (back && seen.has(last)) scrollTo(0, seen.get(last)); else jump(r.sec, false);
    root.classList.toggle('scrolled', scrollY > 30); root.classList.remove('leaving');
    TL.fire('page', r); if (!first) { view.focus({ preventScroll: true }); requestAnimationFrame(() => requestAnimationFrame(() => view.querySelectorAll('.hero .rise').forEach(e => e.classList.add('in')))); }
  }
  addEventListener('hashchange', () => show());
  let t = 0; addEventListener('scroll', () => { clearTimeout(t); const h = location.hash; t = setTimeout(() => { if (h === last && !root.classList.contains('leaving')) seen.set(h, scrollY); }, 80); }, { passive: true });

  addEventListener('click', e => {
    const a = e.target.closest('[data-menu],[data-lang-toggle],[data-replay],[data-contact],[data-jump],a[href^="#/"]'); if (!a) return;
    if ('menu' in a.dataset) toggleMenu();
    else if ('langToggle' in a.dataset) setLang(TL.lang === 'ja' ? 'en' : 'ja');
    else if ('jump' in a.dataset) { e.preventDefault(); view.focus(); }
    else if ('contact' in a.dataset) { e.preventDefault(); toggleMenu(false); jump('contact', true); }
    else if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { clicked = true; if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#/' && !location.hash)) { clicked = false; toggleMenu(false); jump(cur.sec, true); } }
  });

  /* headlines further down rise when they come on screen */
  let io; function watch() { io && io.disconnect(); io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25, rootMargin: '0px 0px -8% 0px' }); view.querySelectorAll('[data-in]').forEach(el => io.observe(el)); }
  /* Los Angeles and Tokyo time: head offices in Japan need to know when the office is open */
  const f = tz => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit' }).format(new Date());
  function clock() { document.querySelectorAll('[data-tz]').forEach(e => { e.textContent = f(e.dataset.tz); }); } setInterval(clock, 15000);

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const p0 = parse(); TL.noIntro = q.has('nointro') || TL.reduced || p0.page !== 'home';
  if (!TL.noIntro) root.classList.add('intro-on'); // before anything is drawn, so the header never flashes
  const early = () => { TL.noIntro = true; root.classList.remove('intro-on'); view.querySelectorAll('.hero .rise').forEach(e => e.classList.add('in')); }; // works even while the 3D part is still loading
  $('.skip').addEventListener('click', early); addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('intro-on')) early(); });
  TL.start = () => { show(true); TL.scene(); TL.cursor(); };
})();
