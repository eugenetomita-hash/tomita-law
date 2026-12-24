/* Information pages. They open as a sheet over the home page: #/visa/l, #/news, #/access ... All facts come from content.js, visas.js and library.js. */
(function () {
  const { c } = TL, V = TL.visa, $ = (s, r = document) => r.querySelector(s), L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en}</span>`, T = a => L(a[0], a[1]), two = a => Array.isArray(a) ? a : [a, a];
  const out = 'target="_blank" rel="noopener"', map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('11835 W Olympic Blvd Suite 540E, Los Angeles, CA 90064');
  const feeOf = id => c.fee[id] || { 'l-blanket': ['弁護士料(会社の請願 + ご本人のビザ)', 'Attorney fee, company petition + employee visa', '$3,000 + $3,250'], 'b-work': ['弁護士料', 'Attorney fee', '$2,750'], 'b-training': ['弁護士料', 'Attorney fee', '$2,750'] }[id];
  const btn = (h, ja, en) => `<a class="pill" href="${h}"${/^http/.test(h) ? ' ' + out : ''}>${L(ja, en)}</a>`, part = (h, b) => `<section><h2>${h}</h2><div>${b}</div></section>`, list = a => `<ul class="list">${a.map(x => `<li>${T(x)}</li>`).join('')}</ul>`, head = (h, p = '', k = '') => `<div class="head">${k ? `<p class="kick">${k}</p>` : ''}<h1 tabindex="-1">${h}</h1>${p ? `<p class="lead">${p}</p>` : ''}</div>`;
  const links = a => `<ul class="rows">${a.map(x => `<li><a href="${x[0]}"${/^http/.test(x[0]) ? ' ' + out : ''}>${x[2] ? `<small>${x[2]}</small>` : ''}<span>${x[1]}</span></a></li>`).join('')}</ul>`;
  const stops = S => `<ol class="stops">${S.map(s => `<li><div><h3>${T(s.t)}</h3>${s.d ? `<p>${T(s.d)}</p>` : ''}</div><small>${s.who ? T(TL.WHO[s.who]) : ''}${s.time ? `<br><b>${T(s.time)}</b>` : ''}</small></li>`).join('')}</ol>`;
  const fees = v => v.fees.map(g => `<table><caption>${T(g.t)}</caption>${g.cols ? `<thead><tr><td></td>${g.cols.map(x => `<th scope="col">${T(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${g.rows.map(r => `<tr><th scope="row">${T(r)}</th>${r.slice(2).map(a => `<td>${a.replace(/ (\(.*\))/, ' <span class="nb">$1</span>')}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('') + `<div class="fine">${v.fnote.map(n => `<p>${T(n)}</p>`).join('')}</div>`;
  const newsRow = n => ['#/news/' + n.id, T(n.t), n.date];

  const P = {
    visa(id) {
      const v = Object.hasOwn(V, id) && V[id]; if (!v) return null; const f = feeOf(id);
      return [two(v.code), `${head(T(two(v.code)), T(v.lead), T(v.name))}${v.sibs ? `<nav class="sibs">${v.sibs.map(s => `<a class="pill" href="#/visa/${s[0]}"${s[0] === id ? ' aria-current="page"' : ''}>${L(s[1], s[2])}</a>`).join('')}</nav>` : ''}
        <dl class="facts"><div><dt>${L(f[0], f[1])}</dt><dd>${f[2]}</dd></div><div><dt>${L(`期間(${v.span[0].name[0]})`, `How long, ${v.span[0].name[1].replace(/^[A-Z](?=[a-z])/, x => x.toLowerCase())}`)}</dt><dd>${T(v.span[0].total)}</dd></div></dl>${v.news ? `<p class="note"><a href="#/news/${v.news[0]}">${L(v.news[1], v.news[2])}</a></p>` : ''}
        ${part(L('申請できる方', 'Who can apply'), (v.cond[0].t ? v.cond.map(g => `<h3>${T(g.t)}</h3>${list(g.items)}`).join('') : list(v.cond)) + (v.cnote ? `<p class="fine">${T(v.cnote)}</p>` : ''))}
        ${part(L('期間', 'How long it lasts'), `<dl class="spans">${v.span.map(s => `<div><dt>${T(s.name)}</dt><dd>${T(s.total)}<i>${s.segs.map(x => `<b style="flex:${x.w}">${T(x.n)}</b>`).join('')}</i>${s.note ? `<small>${T(s.note)}</small>` : ''}</dd></div>`).join('')}</dl>${v.snote ? `<p class="fine">${T(v.snote)}</p>` : ''}`)}
        ${part(L('流れ', 'Steps'), v.flow.map(g => (g.t ? `<h3>${T(g.t)}</h3>` : '') + stops(g.s)).join('') + (v.flownote ? `<p class="fine">${T(v.flownote)}</p>` : ''))}
        ${part(L('料金', 'Fees'), fees(v))}${part(L('必要書類', 'Documents'), v.docs.map(g => `<details><summary>${T(g.t)}<small>${g.items.length}</small></summary>${list(g.items)}</details>`).join(''))}
        <p class="acts"><a class="pill solid" href="#/contact">${L('このビザを相談する', 'Ask about this visa')}</a></p>`];
    },
    about(id) {
      const x = c.people.find(p => p.id === id) || c.people[0], o = c.people.find(p => p !== x);
      return [[x.ja.join(' '), x.en], `<div class="bio"><img src="img/${x.id}.jpg" alt="${x.en}" width="480" height="600"><div>${head(L(x.ja.join(' '), x.en), T(x.more), L(x.rja, x.ren))}<dl class="years">${x.years.map(y => `<div><dt>${L(y[0], y[3] || y[0])}</dt><dd>${L(y[1], y[2])}</dd></div>`).join('')}</dl><p class="acts"><a class="pill" href="mailto:${x.mail}">${x.mail}</a><a class="pill" href="#/about/${o.id}">${L(o.ja.join(' '), o.en)}</a></p></div></div>`];
    },
    news(id) {
      if (!id) return [['ニュース', 'News'], head(L('ニュース', 'News')) + links(TL.news.map(newsRow)) + `<p class="acts">${btn(TL.site + '/news', 'これより前のニュース', 'Older news')}</p>`];
      const n = TL.news.find(x => x.id === id); if (!n) return null;
      return [n.t, `${head(T(n.t), T(n.key), n.date)}${n.hold ? `<p class="note">${T(n.hold)}</p>` : ''}${n.see ? `<p class="note"><a href="#/news/${n.see[0]}">${L(n.see[1], n.see[2])}</a></p>` : ''}${n.b.map(b => part(T(b.h), list(b.p))).join('')}<p class="acts">${n.link ? btn(n.link[0].replace(/^(#\/visa\/[\w-]+)\/.*/, '$1'), n.link[1], n.link[2]) : ''}${btn(n.url, '現在のサイトで全文を読む', 'Read the full text')}${btn('#/news', 'ニュース一覧', 'All news')}</p><p class="fine">${L('この記事は一般的な情報です。ご自身の状況については、ご相談ください。', 'This is general information. Please contact us about your own case.')}</p>`];
    },
    access: () => [['アクセス', 'Finding us'], `${head(L('アクセス', 'Finding us'), c.address.join('<br>'))}<p class="acts">${btn(map, 'Googleマップで開く', 'Open in Google Maps')}</p>${part(L('お車で', 'By car'), `<div class="pics">${c.access.car.map(a => `<figure><img src="img/${a[0]}.jpg" alt="" loading="lazy" width="480" height="480"><figcaption>${L(a[1], a[2])}</figcaption></figure>`).join('')}</div>`)}${part(L('徒歩で', 'On foot'), `<div class="pics">${c.access.foot.map(a => `<figure><img src="img/${a[0]}.jpg" alt="" loading="lazy" width="480" height="480"><figcaption>${L(a[1], a[2])}</figcaption></figure>`).join('')}</div>`)}`],
    clients: () => [['お手続き中のお客様へ', 'Current clients'], `${head(L('お手続き中の<wbr>お客様へ', 'Current clients'), L('よくある操作と手続きを、順番にまとめました。', 'What you may need to do during your case, step by step.'))}${part(L('手順', 'Guides'), TL.guides.map(g => `<details><summary>${T(g.t)}</summary>${stops(g.s.map(t => ({ t })))}${g.k ? `<dl class="years">${g.k.map(k => `<div><dt>${k[0]}</dt><dd>${L(k[1], k[2])}</dd></div>`).join('')}</dl>` : ''}${g.n ? `<p class="fine">${T(g.n)}</p>` : ''}${g.link ? btn(...g.link) : ''}</details>`).join(''))}${part(L('ご用意いただくもの', 'What you need'), Object.values(TL.needs).map(g => `<h3>${T(g.t)}</h3>${list(g.items)}`).join(''))}`],
    glossary: () => [['用語集', 'Glossary'], `${head(L('用語集', 'Glossary'), L('説明は、現在のサイト(tomitalaw.com)で開きます。', 'Each entry opens on tomitalaw.com, in Japanese.'))}<label class="find"><span>${L('用語をさがす', 'Find a term')}</span><input type="search" autocomplete="off" spellcheck="false"></label><p class="fine tally" aria-live="polite"></p>${links(TL.glossary.map(g => [g[2], L(g[0], g[1])]))}`, el => {
      const box = $('input', el), li = [...el.querySelectorAll('.rows li')], t = $('.tally', el), nf = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐ー()]/g, ''), run = () => { const k = nf(box.value); let n = 0; li.forEach((x, i) => { const on = !k || nf(TL.glossary[i][0] + TL.glossary[i][1]).includes(k); x.hidden = !on; n += on; }); t.innerHTML = n ? L(`${n}語`, `${n} ${n === 1 ? 'term' : 'terms'}`) : L('見つかりませんでした。別の言葉でお試しください。', 'Nothing matches. Try another word.'); }; box.oninput = run; run();
    }],
    blog: () => [['ブログと動画', 'Blog and video'], `${head(L('ブログと動画', 'Blog and video'), L('現在のサイト(tomitalaw.com)で開きます。', 'These open on tomitalaw.com, in Japanese.'))}${links([[TL.video[2], L(TL.video[0], TL.video[1]), L('動画', 'Video')], ...TL.blog.map(b => [b[2], L(b[0], b[1]), L('ブログ', 'Blog')])])}`],
    index: () => [['一覧', 'Index'], `<div class="index"><div>${head(L('ビザ', 'Visas'))}${links(['e', 'l', 'l-blanket', 'h', 'j', 'b', 'b-work', 'b-training', 'g'].map(id => ['#/visa/' + id, T(V[id].name), T(two(V[id].code))]))}</div><div>${head(L('ご案内', 'Information'))}${links([['#/about/tomita', L('弁護士 冨田 有吾', 'Yugo Tomita, attorney')], ['#/about/higa', L('弁護士 比嘉 恵理子', 'Eriko Higa, attorney')], ['#/news', L('ニュース', 'News')], ['#/clients', L('お手続き中のお客様へ', 'Current clients')], ['#/access', L('アクセス', 'Finding us')], ['#/glossary', L('用語集', 'Glossary')], ['#/blog', L('ブログと動画', 'Blog and video')], ['#/contact', L('お問い合わせ', 'Contact')]])}</div></div>`],
  };

  const sheet = $('.sheet'), root = document.documentElement, rest = () => document.querySelectorAll('main,.foot,.mock'); let from = null, open = false, moved = false;
  function shut() { if (!open) return; open = false; sheet.classList.remove('open'); sheet.inert = true; root.classList.remove('held'); rest().forEach(x => x.inert = false); document.title = '冨田法律事務所 Tomita Law Office (mock-up)'; if (from && from.isConnected) from.focus({ preventScroll: true }); }
  function route() {
    const [p, id] = decodeURI(location.hash).replace(/^#\/?/, '').split('/');
    if (p === 'contact') { shut(); history.replaceState(null, '', location.pathname + location.search + '#/'); return TL.go && TL.go(25, !moved); }
    const r = p && (Object.hasOwn(P, p) ? P[p](id) : null); if (!p) return shut();
    const [title, html, ready] = r || [['ページが見つかりません', 'Page not found'], head(L('ページが見つかりません', 'Page not found'), L('アドレスをご確認ください。', 'Please check the address.')) + `<p class="acts">${btn('#/index', '一覧へ', 'See the index')}</p>`];
    if (!open) from = document.activeElement; open = true; sheet.innerHTML = `<button type="button" class="x">${L('閉じる', 'Close')}</button><div class="in">${html}</div>`; sheet.scrollTop = 0; sheet.inert = false; sheet.classList.add('open'); sheet.setAttribute('aria-label', title[TL.lang === 'en' ? 1 : 0].replace(/<[^>]+>/g, '')); root.classList.add('held'); rest().forEach(x => x.inert = true);
    document.title = title[TL.lang === 'en' ? 1 : 0].replace(/<[^>]+>/g, '') + ' | 冨田法律事務所 Tomita Law Office (mock-up)'; ready && ready(sheet); $('h1', sheet).focus({ preventScroll: true });
  }
  TL.close = () => { if (open) { history.pushState(null, '', location.pathname + location.search + '#/'); shut(); } };
  sheet.addEventListener('click', e => { if (e.target.closest('.x')) TL.close(); }); addEventListener('keydown', e => { if (e.key === 'Escape') TL.close(); });
  addEventListener('hashchange', () => { moved = true; route(); }); addEventListener('popstate', () => { if (!location.hash.replace(/^#\/?/, '')) shut(); }); addEventListener('DOMContentLoaded', route);
})();
