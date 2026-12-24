/* Find us: a flat street map with one red line for each way of coming. The streets are in map.js.
   The earlier picture of the building is kept: open the page with ?find=building to see it instead. */
(function () {
  const { L, T, c } = TL, M = TL.map, w = TL.w.way, pc = (x, y) => `left:${(x / M.w * 100).toFixed(2)}%;top:${(y / M.h * 100).toFixed(2)}%`;
  /* each way: the line outdoors, the dotted line indoors, and where the numbers stand (map units) */
  const WAY = {
    car: { fx: .7, out: 'M1262 108L1236 126L1223 137L1202 150L1166 168L1111 196L1081 208L1054 219L1008 234L987 241L963 248L942 254L909 261L776 291L767 266L760 257', in: 'M760 257L742 224L738 168L826 178', at: [[776, 291], [738, 168], null] },
    train: { fx: .575, out: 'M592 478L559 444L526 411L491 376L468 346L541 324L603 311L678 295L715 287L772 275L793 258L807 238', in: 'M807 238L816 214L826 190', at: [[592, 478], [468, 346], [807, 238]] },
    free: { fx: .66, out: 'M900 -40L833 5L744 68L748 90', in: 'M748 90L770 140L826 178', at: [[744, 68], null] },
  }, PIN = [826, 176];
  const street = (t, x, y, a, cls = '') => `<span class="st1 ${cls}" style="${pc(x, y)};rotate:${a}deg">${t}</span>`;
  const icon = { car: '<path d="M4 16V12L6 7.200Q6.400 6 7.700 6H16.300Q17.600 6 18 7.200L20 12V16.500H4ZM4 12H20M5.500 16.500V18.500M18.500 16.500V18.500"/><circle cx="7.300" cy="14.200" r=".6"/><circle cx="16.700" cy="14.200" r=".6"/>', train: '<rect x="6" y="3.500" width="12" height="13.500" rx="3"/><path d="M6 11H18M9 20.500L10.500 17M15 20.500L13.500 17"/><circle cx="9.200" cy="14" r=".6"/><circle cx="14.800" cy="14" r=".6"/>', free: '<circle cx="10" cy="4.300" r="1.700"/><path d="M10 7.500V13H15L17.500 18.500L19.500 17.800M10 10H14.500M8 11.200A5 5 0 1 0 14.300 17"/>' };

  TL.way = () => `<div class="way"><div class="map"><div class="mapin">
    <svg viewBox="0 0 ${M.w} ${M.h}" role="img" data-al="${w.alt.join('|')}"><rect class="ld" width="${M.w}" height="${M.h}"/><path class="s1" d="${M.lane}"/><path class="s2" d="${M.small}"/><path class="s3" d="${M.mid}"/><path class="s4" d="${M.big}"/><path class="bl" d="${M.b}"/><path class="pf" d="${M.plat}"/><path class="r1" d="${M.rail}"/><path class="r2" d="${M.rail}"/><path class="us" d="${M.here}"/><g data-line></g></svg>
    <div aria-hidden="true">${street('W Olympic Blvd.', 905, 283, -12)}${street('S Bundy Dr.', 507, 422, 45)}${street('Mississippi Ave.', 556, 196, -35)}${street('Granville Ave.', 1149, 268, 52.7)}<span class="stn" style="${pc(604, 521)}"><i>E</i>Expo/Bundy</span><span data-dots></span>
    <span class="pin" style="${pc(...PIN)}"><svg viewBox="0 0 40 50"><path d="M20 48.500C20 48.500 37.500 31 37.500 19A17.500 17.500 0 1 0 2.500 19C2.500 31 20 48.500 20 48.500Z"/><path class="t" d="M12.500 13.500H27.500V18.500H22.600V29H17.400V18.500H12.500Z"/></svg><b>${L('冨田法律事務所', 'Tomita Law Office')}<small>${L('Westside Towers East<br class="ph"> 5階 540E', 'Westside Towers East,<br class="ph"> 5th floor, 540E')}</small></b></span></div>
    </div><a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>
    <div class="wcard"><address>${c.address.map((a, i) => i ? a : `<b>${a}</b>`).join('<br>')}</address>
    <p class="two1"><a class="btn" href="${TL.mapurl}" target="_blank" rel="noopener">${T(w.google)}</a><button class="btn line" type="button" data-copy>${T(w.copy)}</button></p><p class="sr" role="status" data-said></p>
    <div class="tabs" role="group" data-al="${w.how.join('|')}">${w.by.map((b, i) => `<button type="button" data-way="${b.id}" aria-pressed="${!i}"><svg viewBox="0 0 24 24" aria-hidden="true">${icon[b.id]}</svg>${T(b.t)}</button>`).join('')}</div>
    <div data-steps></div></div></div>`;

  TL.bindWay = v => { const el = v.querySelector('.way'); if (!el) return; const q = s => el.querySelector(s);
    const show = id => { const b = w.by.find(x => x.id === id), y = WAY[id]; q('.map').style.setProperty('--fx', y.fx); q('.map').dataset.on = id; el.querySelectorAll('[data-way]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.way === id)));
      q('[data-steps]').innerHTML = `<ol class="path">${b.s.map((s, i) => `<li><b>${i + 1}</b><span>${T(s)}</span></li>`).join('')}</ol>${b.n ? `<p class="fine">${T(b.n)}</p>` : ''}`;
      q('[data-line]').innerHTML = `<path class="w0" pathLength="1" d="${y.out}"/><path class="w1" pathLength="1" d="${y.out}"/><path class="w2" d="${y.in}"/>`; q('[data-dots]').innerHTML = y.at.map((a, i) => a ? `<i class="dt" style="${pc(...a)}">${i + 1}</i>` : '').join(''); };
    el.addEventListener('click', async e => { const b = e.target.closest('[data-way],[data-copy]'); if (!b) return; if (b.dataset.way) return show(b.dataset.way);
      const t = c.address.join(', '); let ok = true; try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); b.focus(); }
      b.innerHTML = ok ? T(w.copied) : T(w.copy); q('[data-said]').innerHTML = ok ? T(w.copied) : t; setTimeout(() => { b.innerHTML = T(w.copy); q('[data-said]').innerHTML = ''; }, 2600); });
    show('car'); };
})();
