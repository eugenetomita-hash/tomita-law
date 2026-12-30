/* The header and the footer of every page, and the language. */
(function () {
  const w = TL.w, base = TL.base || '', $ = s => document.querySelector(s);
  const to = h => h[0] === '#' ? (base ? base + 'index.html' + h : h) : !base && h.startsWith('index.html#') ? h.slice(10) : base + h;
  TL.to = to;
  TL.lang = () => { const q = new URLSearchParams(location.search).get('lang'); if (q) { const v = q === 'en' ? 1 : 0; try { localStorage.setItem('tl-lang', v ? 'en' : 'ja'); } catch (e) {} return v; } try { return localStorage.getItem('tl-lang') === 'en' ? 1 : 0; } catch (e) { return 0; } };
  TL.keep = L => { try { localStorage.setItem('tl-lang', L ? 'en' : 'ja'); } catch (e) {} const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); try { history.replaceState(null, '', u); } catch (e) {} } };
  TL.top = L => { const t = p => p[L];
    $('.top').innerHTML = `<div class="in"><a class="logo" href="${base ? base + 'index.html' : '#main'}" aria-label="${t(w.foot.firm)}">${LOGO}</a><nav class="nav" aria-label="${t(w.menu)}">${w.nav.map(n => `<a href="${to(n[0])}"${TL.here && n[0].includes('/' + TL.here + '.') ? ' aria-current="page"' : ''}>${n[L + 1]}</a>`).join('')}<a class="m" href="${to('pages/glossary.html')}">${L ? 'Glossary' : '用語集'}</a><a class="m tel-m" href="${w.tel}">${w.phone}</a></nav>
      <div class="lang" role="group" aria-label="Language">${['JP', 'EN'].map((x, i) => `<button type="button" data-lang="${i}" aria-pressed="${i === L}" aria-label="${i ? 'English' : '日本語'}">${x}</button>`).join('')}</div>
      <a class="btn dark" href="${to('#book')}">${t(w.cta)}</a><button type="button" class="burger" aria-expanded="false" aria-label="${t(w.menu)}"><i></i><i></i></button></div>`; };
  TL.foot = L => { const f = w.foot, t = p => p[L], li = a => `<li><a href="${to(a[0])}">${a[L + 1]}</a></li>`, name = r => Array.isArray(r[1]) ? r[1][L] : r[1];
    $('.foot').innerHTML = `<div class="in"><div class="map"><div class="who"><p><b>${t(f.firm)}</b></p><p>11835 W. Olympic Blvd., Suite 540E<br>Los Angeles, CA 90064</p><p>Tel <a href="${w.tel}">${w.phone}</a><br>Fax ${w.fax}</p></div>
      <div><h2>${t(w.map.h[0])}</h2><ul class="wide2">${w.fees.g.flatMap(g => g[1]).map(r => `<li><a href="${to('pages/' + r[0] + '.html')}">${name(r)} <span>${t(r[2]).replace(/（.*?）/, '')}</span></a></li>`).join('')}</ul></div>
      <div><h2>${t(w.map.h[1])}</h2><ul>${[['pages/clients.html', 'ご案内の一覧', 'All guides'], ['pages/procedure.html', 'ご相談からご契約まで', 'From consultation to agreement'], ['pages/c-work-docs.html', '就労者の必要書類', 'Documents: employees'], ['pages/c-family-docs.html', '同行家族の必要書類', 'Documents: family'], ['pages/c-hr.html', '人事担当者様向け', 'For HR staff'], ['pages/c-status.html', 'ビザ審査状況の確認', 'Visa status check']].map(li).join('')}</ul></div>
      <div><h2>${t(w.map.h[2])}</h2><ul>${w.map.office.map(li).join('')}</ul></div></div>
      <div class="fine"><p><b lang="ja">お断り</b> このサイトは一般情報を提供しておりますが、法律のアドバイスを目的とするものではありません。アドバイスが必要な場合は、当事務所までご連絡ください。</p><p lang="en"><b>Disclaimer</b> The information provided on this website is for general informational purposes only, and does not, and is not intended to, constitute legal advice. Please contact our office if you require legal advice.</p><p>${t(f.mock)}<a href="https://www.tomitalaw.com/">tomitalaw.com</a>${t(f.mock2)}</p></div></div>`; };
  document.addEventListener('click', e => { const b = e.target.closest('.burger, .nav a'); if (!b) return; if (b.classList.contains('burger') || $('.top').classList.contains('open')) { const o = $('.top').classList.toggle('open'); $('.burger').setAttribute('aria-expanded', o); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('.top').classList.contains('open')) { $('.top').classList.remove('open'); $('.burger').setAttribute('aria-expanded', false); $('.burger').focus(); } });
})();
