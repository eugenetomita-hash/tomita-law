/* Inner pages: language, the glossary search, ticks that stay, and printing. */
(function () {
  const $$ = s => [...document.querySelectorAll(s)], root = document.documentElement; let L = TL.lang();
  function draw() { root.lang = L ? 'en' : 'ja'; document.title = TL.title[L]; TL.top(L); TL.foot(L); }
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.lang) { L = +b.dataset.lang; TL.keep(L); draw(); document.querySelector(`[data-lang="${L}"]`).focus({ preventScroll: true }); } else if ('print' in b.dataset) window.print(); });
  draw();
  const ticks = $$('.ck input'), key = 'tl-ticks-' + TL.here; if (ticks.length) { let on = []; try { on = JSON.parse(localStorage.getItem(key)) || []; } catch (e) {} ticks.forEach((x, i) => { x.checked = on.includes(i); x.addEventListener('change', () => { try { localStorage.setItem(key, JSON.stringify(ticks.map((y, j) => y.checked ? j : -1).filter(j => j >= 0))); } catch (e) {} }); }); }
  const f = document.getElementById('find'); if (f) f.addEventListener('input', () => { const n = s => s.normalize('NFKC').toLowerCase().replace(/[\s-]/g, ''), q = n(f.value); let any = 0; $$('.gxt a').forEach(a => { const ok = n(a.textContent).includes(q); a.hidden = !ok; any += ok; }); $$('.gxk').forEach(k => { k.hidden = !k.querySelector('a:not([hidden])'); }); $$('.gxr').forEach(h => { h.hidden = !!q; }); document.querySelector('.none').hidden = !!any; });
  const tabs = $$('.vtabs button'); tabs.forEach(b => b.addEventListener('click', () => { tabs.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); document.querySelector('.vwrap').dataset.f = b.dataset.f; }));
  const toc = $$('.toc a'), secs = toc.map(a => document.getElementById(a.hash.slice(1))); if (toc.length) { const mark = () => { let i = 0; secs.forEach((s, j) => { if (s && s.getBoundingClientRect().top < 160) i = j; }); toc.forEach((a, j) => { if (j === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }; addEventListener('scroll', mark, { passive: true }); mark(); }
})();
