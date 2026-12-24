/* What each page contains. */
(function () {
  const { c, w, L, T } = TL, V = TL.visa, D = DRAW, out = 'target="_blank" rel="noopener"', map = 'https://www.google.com/maps/search/?api=1&query=11835%20W%20Olympic%20Blvd%20Suite%20540E%2C%20Los%20Angeles%2C%20CA%2090064';
  const code = v => typeof v.code === 'string' ? v.code : L(v.code[0], v.code[1]), feeOf = id => w.fee[id] || c.fee[id], nb = s => s.replace(/[A-Z]+-[0-9]+/g, '<span class="nb">$&</span>');
  const talk = `<a class="btn" href="#/contact">${L('相談する', 'Contact us')}</a>`;
  const head = (t, p = '', side = '') => `<section class="w hd${side ? ' with' : ''}"><div><h1>${t}</h1>${p ? `<p class="sub">${p}</p>` : ''}</div>${side}</section>`;
  const sec = (id, h, body, cls = '') => `<section class="w sec ${cls}" id="${id}"><h2>${h}</h2>${body}</section>`, half = (id, h, body, cls = '') => sec(id, h, `<div class="bd">${body}</div>`, 'half ' + cls);
  const amount = r => r.slice(2).map(a => `<td>${a}</td>`).join('');

  /* top picture with the five steps standing on it */
  const pct = v => (v * 100).toFixed(2) + '%', B = D.big;
  const crossing = steps => `<section class="cross"><div class="wide">${D.scene(B, 'cb', 'forbig')}<ol>${steps.map((s, i) => `<li data-stop="${i}" style="left:${pct(B.xs[i] / B.W)};height:${pct(D.arc(B, (B.xs[i] - B.a) / (B.b - B.a)).y / B.H)}"><b>${i + 1}</b><h3>${T(s.t)}</h3><p>${T(s.d)}</p></li>`).join('')}</ol></div>
    <div class="narrow">${D.scene(D.small, 'cs', 'forsmall')}<ol class="line">${steps.map((s, i) => `<li><h3><b>${i + 1}</b>${T(s.t)}</h3><p>${T(s.d)}</p></li>`).join('')}</ol></div></section>`;
  const flyCross = v => { const at = (o, i) => (o.xs[i] - o.a) / (o.b - o.a) + .012, big = v.querySelector('.forbig'), small = v.querySelector('.forsmall'); if (!big) return; D.fly(big, B, at(B, 4), 2600, 0); D.fly(small, D.small, at(D.small, 4), 2600, 0);
    v.querySelectorAll('[data-stop]').forEach(li => li.addEventListener('pointerenter', () => D.fly(big, B, at(B, +li.dataset.stop), 700))); v.querySelector('.wide ol').addEventListener('pointerleave', () => D.fly(big, B, at(B, 4), 900)); };

  const photo = p => `<img class="face" src="img/${p.id}.jpg" alt="${p.en}" width="720" height="720">`;
  const newsRow = n => `<li><a href="#/news/${n.id}"><time>${n.date}</time><span>${T(n.t)}</span></a></li>`;
  const route = () => `<div class="route2"><div><h3>${L('お車で', 'By car')}</h3><ol>${c.access.car.map((a, i) => `<li><b>${i + 1}</b>${L(a[1], a[2])}</li>`).join('')}</ol></div><div><h3>${L('徒歩で', 'On foot')}</h3><ol>${c.access.foot.map(a => `<li><b>A</b>${L(a[1], a[2])}</li>`).join('')}</ol></div></div>`;
  const cut = () => `<div class="cutwrap">${D.office()}</div>`;

  const ticks = (key, groups) => `${groups.map((g, gi) => `<h3>${T(g.t)}</h3><ul class="papers">${g.items.map((d, i) => `<li><label><input type="checkbox" data-tick="${key}-${gi}-${i}">${D.paper(d[0])}<span>${T(d)}</span></label></li>`).join('')}</ul>`).join('')}<p class="tally" aria-live="polite" data-tally></p>`;
  const bindTicks = v => {
    const st = JSON.parse(TL.store.get('tl-ticks') || '{}'), all = [...v.querySelectorAll('[data-tick]')], el = v.querySelector('[data-tally]'); if (!el) return;
    const tally = () => { const n = all.filter(x => x.checked).length; el.innerHTML = n ? L(`${all.length}点のうち${n}点が揃いました。このブラウザに保存されます。`, `${n} of ${all.length} ready. Saved in this browser.`) : L('揃ったものを押すと、チェックが付きます。', 'Press each item when you have it.'); };
    all.forEach(x => { x.checked = !!st[x.dataset.tick]; x.addEventListener('change', () => { x.checked ? st[x.dataset.tick] = 1 : delete st[x.dataset.tick]; TL.store.set('tl-ticks', JSON.stringify(st)); tally(); }); }); tally();
  };

  /* who does what: one lane each, and one red line through every step */
  const laneOf = s => s.who === 'you' ? 0 : s.who === 'us' ? 1 : 2;
  const lanes = groups => {
    const S = groups.flatMap((g, i) => g.s.map(s => ({ ...s, g: i }))), third = [...new Set(S.filter(s => laneOf(s) === 2).map(s => s.who))], used = [0, 1, ...(third.length ? [2] : [])], names = [T(TL.WHO.you), T(TL.WHO.us), third.map(t => T(TL.WHO[t])).join('<br>')]; let col = 2;
    return `<div class="lanes" style="--n:${S.length}"><svg class="wire" aria-hidden="true"></svg>${groups.some(g => g.t) ? groups.map(g => { const x = `<p class="grp" style="grid-column:${col}/span ${g.s.length}">${g.t ? T(g.t) : ''}</p>`; col += g.s.length; return x; }).join('') : ''}${used.map(u => `<p class="lane" style="grid-row:${u + 2}"><span>${names[u]}</span></p>`).join('')}
      <ol>${S.map((s, i) => `${groups[s.g].t && (!i || S[i - 1].g !== s.g) ? `<li class="gt">${T(groups[s.g].t)}</li>` : ''}<li class="st" style="grid-column:${i + 2};grid-row:${laneOf(s) + 2}"><i class="dot">${i + 1}</i><div><small>${T(TL.WHO[s.who])}</small><h3>${nb(T(s.t))}</h3>${s.time ? `<p class="tm">${T(s.time)}</p>` : ''}${s.d ? `<p>${T(s.d)}</p>` : ''}</div></li>`).join('')}</ol></div>`;
  };
  const span = v => v.span.map(s => `<div class="term"><h3>${T(s.name)}</h3><ol class="${s.open ? 'open' : ''}" style="--cols:${s.segs.map(x => `minmax(4.500rem,${x.w}fr)`).join(' ')};--frac:${s.frac || 1}">${s.segs.map(x => `<li><b>${T(x.n)}</b><span>${T(x.l)}</span></li>`).join('')}</ol><p>${T(s.total)}</p>${s.note ? `<p class="fine">${T(s.note)}</p>` : ''}</div>`).join('') + (v.snote ? `<p class="fine">${T(v.snote)}</p>` : '');
  const fees = v => v.fees.map(g => `<table class="fee${g.cols ? ' cols2' : ''}"><caption>${T(g.t)}</caption>${g.cols ? `<thead><tr><td></td>${g.cols.map(x => `<th scope="col">${T(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${g.rows.map(r => `<tr><th scope="row">${T(r)}</th>${amount(r)}</tr>`).join('')}</tbody></table>`).join('') + v.fnote.map(n => `<p class="fine">${T(n)}</p>`).join('');
  const cond = v => (v.cond[0].t ? v.cond : [{ items: v.cond }]).map(g => `${g.t ? `<h3>${T(g.t)}</h3>` : ''}<ul class="ok">${g.items.map(x => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.500"/><path d="M7 12.500L10.500 16L17 8.500"/></svg><span>${nb(T(x))}</span></li>`).join('')}</ul>`).join('');

  /* thin picture strip at the top of the finder: the plane shows how far you are */
  const strip = `<div class="strip">${D.scene({ ...D.band, xs: [] }, 'st')}</div>`;
  let far = 0; const flyStrip = to => v => { D.fly(v.querySelector('.strip .scene'), { ...D.band, xs: [] }, to, 1100, far); far = to; };

  TL.pages = {
    home: () => ({
      html: `<section class="w hero"><div><h1>${T(w.h1)}</h1><p class="sub">${T(w.sub)}</p></div><div class="act"><a class="btn" href="#/find">${T(w.go)}</a></div></section>
      ${crossing(w.steps)}
      <section class="wash"><div class="w facts">${w.facts.map(f => `<div><h3>${T(f.t)}</h3><p>${T(f.d)}</p><a href="${f.a[0]}">${L(f.a[1], f.a[2])}</a></div>`).join('')}</div></section>
      <section class="visas" id="visas"><h2 class="w">${T(w.pick)}</h2><ul>${w.ways.map(x => { const f = feeOf(x[0]), v = V[x[0]]; return `<li><a href="#/visa/${x[0]}">${D.visa[x[0]]}<div class="tx"><h3>${L(x[1], x[2])}</h3><p class="cd">${code(v)}</p><dl><div><dt>${L(f[0], f[1])}</dt><dd>${f[2]}</dd></div></dl></div></a></li>`; }).join('')}</ul></section>
      <section class="w folk"><h2>${L('弁護士', 'Attorneys')}</h2><div class="two">${c.people.map(p => `<a href="#/about/-/${p.id}">${photo(p)}<div><h3>${L(p.ja.join(' '), p.en)}</h3><p>${L(p.rja, p.ren)}</p><p>${p.id === 'tomita' ? L('1998年 カリフォルニア州弁護士資格<br>2001年 当事務所を開設', 'California attorney since 1998<br>Opened this office in 2001') : L('ミシガン大学ロースクール卒業<br>米国移民法弁護士協会メンバー', 'University of Michigan Law School<br>Member, American Immigration Lawyers Association')}</p></div></a>`).join('')}</div></section>
      <section class="wash pad" id="where"><div class="w"><h2>${L('事務所への行き方', 'Find us')}</h2>${cut()}${route()}<p class="after">${c.address.join(', ')}　<a href="${map}" ${out}>${L('Googleマップで開く', 'Open in Google Maps')}</a></p></div></section>
      <section class="w duo"><div><h2>${L('ニュース', 'News')}</h2><ul class="rows">${TL.news.slice(0, 4).map(newsRow).join('')}</ul></div><div><h2>${L('お手続き中のお客様へ', 'Current clients')}</h2><ul class="rows">${TL.guides.slice(0, 4).map(g => `<li><a href="#/clients/${g.id}"><span>${T(g.t)}</span></a></li>`).join('')}</ul></div></section>`,
      ready: flyCross }),

    /* one question at a time */
    find: (a, b) => {
      const back = (h, x) => `<p class="back"><a href="${h}">${x}</a></p>`, wrap = (n, body, to) => ({ title: [w.go[0], w.go[1]], html: `${strip}<section class="ask"><p class="count">${n}</p>${body}</section>`, ready: flyStrip(to) });
      if (!a || !w.ask[a]) return wrap('1 / 2', `<h1>${L('米国へ行く目的は?', 'What is the person going to the US to do?')}</h1><ul class="opts">${w.ways.map(x => `<li><a href="#/find/${x[0]}">${L(x[1], x[2])}</a></li>`).join('')}</ul>`, .33);
      const q = w.ask[a]; if (!b) return wrap('2 / 2', `<h1>${T(q.q)}</h1>${q.n ? `<p class="sub">${T(q.n)}</p>` : ''}<ul class="opts">${q.a.map((x, i) => `<li><a href="#/find/${a}/${i + 1}">${T(x[0])}</a></li>`).join('')}</ul>${back('#/find', L('前の質問に戻る', 'Back to the last question'))}`, .66);
      const r = q.a[+b - 1]; if (!r) return null; const id = r[1], again = back('#/find', L('最初からやり直す', 'Start again'));
      if (!id) return wrap('', `<h1>${L('まず、ご相談ください。', 'Please talk to us first.')}</h1><p class="sub">${L('別のビザが合うかもしれません。', 'A different visa may fit.')}</p><p class="go2">${talk}<a class="btn line" href="tel:${c.tel}">${c.phone}</a></p>${again}`, .66);
      const f = feeOf(id), v = V[id]; return wrap('', `<div class="res">${D.visa[id]}</div><h1>${L(`${v.nav}が合いそうです。`, `${v.nav} looks like a fit.`)}</h1><p class="sub">${T(v.name)}</p><dl class="mini"><div><dt>${L(f[0], f[1])}</dt><dd>${f[2]}</dd></div><div><dt>${L('期間', 'How long')}</dt><dd>${T(w.span[id])}</dd></div></dl><p class="go2"><a class="btn" href="#/visa/${id}">${L(`${v.nav}のページへ`, `See ${v.nav}`)}</a><a class="btn line" href="#/contact">${L('相談する', 'Contact us')}</a></p><p class="fine">${L('これは一般的な目安で、法律のアドバイスではありません。ほかにも条件があります。', 'This is a general guide, not legal advice. Other conditions apply.')}</p>${again}`, .93);
    },

    visa: id => {
      const v = Object.hasOwn(V, id) ? V[id] : null; if (!v) return null; const f = feeOf(id), base = `#/visa/${id}/`, two = id === 'e', ja = typeof v.code === 'string' ? v.code : v.code[0], en = typeof v.code === 'string' ? v.code : v.code[1];
      return { title: [ja + ' ' + v.name[0], en + ' ' + v.name[1]],
        html: `${v.sibs ? `<nav class="w sibs">${v.sibs.map(s => `<a href="#/visa/${s[0]}"${s[0] === id ? ' aria-current="page"' : ''}>${L(s[1], s[2])}</a>`).join('')}</nav>` : ''}
        <section class="vhead${v.sibs ? ' hassib' : ''}"><div class="vt"><h1>${code(v)}</h1><p class="nm">${T(v.name)}</p><p class="sub">${T(v.lead)}</p></div>${D.visa[id].replace('M-2 230H482', 'M-1200 230H482')}</section>
        <section class="wash"><div class="w facts big"><div><p>${L(f[0], f[1])}</p><b>${f[2]}</b><a href="${base}cost">${L('料金の内訳', 'All fees')}</a></div><div><p>${L('期間', 'How long')}</p><b>${T(w.span[id])}</b><a href="${base}time">${L('更新と上限', 'Renewals and limits')}</a></div><div><p>${L('必要書類', 'Documents')}</p><b>${L(`${v.docs.reduce((n, g) => n + g.items.length, 0)}点`, `${v.docs.reduce((n, g) => n + g.items.length, 0)} items`)}</b><a href="${base}docs">${L('一覧を見る', 'See the list')}</a></div></div></section>
        ${sec('steps', L('お手続きの流れ', 'Who does what'), `${two ? `<div class="tabs" role="group">${v.flow.map((g, i) => `<button type="button" data-flow="${i}" aria-pressed="${!i}">${T(g.t)}</button>`).join('')}</div>` : ''}<div data-lanes>${lanes(two ? [{ s: v.flow[0].s }] : v.flow)}</div>${v.flownote ? `<p class="fine">${T(v.flownote)}</p>` : ''}`)}
        ${half('who', L('申請できる方', 'Who can apply'), cond(v) + (v.cnote ? `<p class="fine">${T(v.cnote)}</p>` : ''))}
        ${half('time', L('有効期間', 'How long it lasts'), span(v))}
        ${half('cost', L('料金', 'Fees'), (v.news ? `<p class="note"><a href="#/news/${v.news[0]}">${L(v.news[1], v.news[2])}</a></p>` : '') + fees(v))}
        <section class="wash pad" id="docs"><div class="w"><h2>${L('必要書類', 'Documents')}</h2>${ticks(id, v.docs)}</div></section>
        <section class="w others"><h2>${L('ほかのビザ', 'Other visas')}</h2><ul>${Object.entries(V).filter(([k, x]) => !x.of && k !== id && k !== v.of).map(([k, x]) => `<li><a href="#/visa/${k}">${D.visa[k]}<span>${x.nav}</span></a></li>`).join('')}</ul></section>`,
        ready(el) { bindTicks(el); el.querySelectorAll('[data-flow]').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('[data-flow]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); el.querySelector('[data-lanes]').innerHTML = lanes([{ s: v.flow[+b.dataset.flow].s }]); TL.wire(); })); } };
    },

    process: () => ({ title: ['お手続きの流れ', 'Steps'],
      html: `${head(L('お手続きは、5つのステップ。', 'Five steps.'), L(c.stepsNote.ja, c.stepsNote.en))}${crossing(c.steps.map((s, i) => ({ t: [s.ja, s.en], d: w.steps[i].d })))}
      <section class="wash pad"><div class="w"><h2>${L('ご用意いただくもの', 'What you need')}</h2>${ticks('p', [TL.needs.worker, TL.needs.family, TL.needs.some])}<p class="fine">${L('ビザの種類によって、このほかの書類も必要です。', 'Each visa needs a few more documents.')}</p></div></section>
      ${half('ask', L('先にご相談ください', 'Tell us first if'), `<ul class="ok dotted">${TL.askfirst.map(x => `<li><span>${T(x)}</span></li>`).join('')}</ul><p class="fine">${L('手続きの進め方や必要書類が変わることがあります。', 'The steps and documents can be different.')}</p>`)}`, ready(v) { flyCross(v); bindTicks(v); } }),

    fees: () => {
      const rows = [['l', ['L-1A(管理職)', 'L-1A, manager'], '$4,000 + $1,000', '$1,385 + $205'], ['l', ['L-1B(スペシャリスト)', 'L-1B, specialist'], '$5,000 + $1,000', '$1,385 + $205'], ['l-blanket', ['ブランケットL', 'Blanket L'], '$3,000 + $3,250', '$1,385 + $205'], ['e', 'E-1 / E-2', '$3,500', '$315'], ['h', 'H-1B', '$1,500 + $3,000–4,000 + $1,000', '$215 + $780 + $205'], ['j', 'J-1', '$2,500–3,000 + $1,000', '$185'], ['b', ['B-1 出張', 'B-1, business trips'], '$2,500', '$185'], ['b-work', ['B-1 短期就労・研修', 'B-1, short work or training'], '$2,750', '$185'], ['g', ['EB-1(3) 永住権', 'EB-1(3), green card'], '$8,000', '$715 + $1,440']];
      return { title: ['料金', 'Fees'], html: `${head(L('料金', 'Fees'), L('1名が新しく申請する場合の、おもな料金です。', 'The main fees for one person applying for the first time.'))}
      <section class="w"><table class="sum"><thead><tr><th scope="col">${L('ビザ', 'Visa')}</th><th scope="col">${L('弁護士料', 'Attorney fees')}</th><th scope="col">${L('政府に支払う申請料', 'Government filing fees')}</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><a href="#/visa/${r[0]}/cost">${T(r[1])}</a></th><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></section>
      ${half('plus', L('「+」の意味', 'What “+” means'), `<p>${L('手続きが2回以上に分かれます。L-1とH-1Bは、移民局への請願と大使館でのビザ申請。ブランケットLは、会社の請願とご本人のビザ申請。H-1Bの最初の金額は、抽選の登録です。', 'There is more than one filing. For L-1 and H-1B, that is the USCIS petition and then the visa at the embassy. For blanket L, it is the company petition and then the employee’s visa. The first amount for H-1B is the lottery registration.')}</p>`)}
      ${half('else', L('別にかかる料金', 'Other fees'), `<p>${L('ご家族の分、更新、Asylum Program Fee、詐欺防止調査料、特急審査料など。J-1では、認可団体への費用が別に必要です。くわしくは、各ビザのページをご覧ください。', 'Family members, renewals, the Asylum Program Fee, the fraud prevention fee, premium processing and others. J-1 also has sponsor fees. Each visa page lists them all.')}</p>`)}
      ${half('pay', L('お支払い', 'How to pay'), `<p>${L('小切手、クレジットカード、電子送金。ビザの種類によって、使える方法が異なります。', 'Check, credit card or electronic transfer. Some visas accept only certain methods.')}</p><p>${L('翻訳、FedEx、コピーなどの費用は、実費またはお見積もりです。', 'Translation, FedEx and copying are charged at cost or quoted.')}</p>`)}` };
    },

    about: () => ({ title: ['弁護士', 'Attorneys'],
      html: `${head(L('弁護士', 'Attorneys'), L(c.greeting.body.ja, c.greeting.body.en))}${c.people.map(p => `<section class="w bio" id="${p.id}">${photo(p)}<div><h2>${L(p.ja.join(' '), p.en)}</h2><p class="sub">${L(`${p.en}、${p.rja}`, `${p.ja.join(' ')}, ${p.ren.toLowerCase()}`)}</p><dl class="yrs">${p.years.map(y => `<div><dt>${L(y[0], y[3] || y[0])}</dt><dd>${L(y[1], y[2])}</dd></div>`).join('')}</dl><p>${T(p.more)}</p><p><a href="mailto:${p.mail}">${p.mail}</a></p></div></section>`).join('')}` }),

    office: () => ({ title: ['事務所への行き方', 'Find us'],
      html: `${head(L('事務所への行き方', 'Find us'), `${c.address.join(', ')}　<a href="${map}" ${out}>${L('Googleマップで開く', 'Open in Google Maps')}</a>`)}<section class="wash pad first"><div class="w">${cut()}</div></section>
      <section class="w shots"><h2>${L('お車で', 'By car')}</h2><ol>${c.access.car.map((a, i) => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>${i + 1}</b>${L(a[1], a[2])}</p></li>`).join('')}</ol><h2>${L('徒歩で', 'On foot')}</h2><ol>${c.access.foot.map(a => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>A</b>${L(a[1], a[2])}</p></li>`).join('')}</ol></section>` }),

    contact: () => ({ title: ['お問い合わせ', 'Contact us'],
      html: `<section class="w cont"><div><h1>${L('お問い合わせ', 'Contact us')}</h1><p class="sub">${L(c.contact.body.ja, c.contact.body.en)}</p><dl class="yrs"><div><dt>${L('電話', 'Phone')}</dt><dd><a class="bigtel" href="tel:${c.tel}">${c.phone}</a></dd></div><div><dt>${L('時間', 'Hours')}</dt><dd>${L(c.hours.ja, c.hours.en)}</dd></div><div><dt>Fax</dt><dd>${c.fax}</dd></div><div><dt>${L('住所', 'Address')}</dt><dd>${c.address.join('<br>')}<br><a href="#/office">${L('行き方を見る', 'How to get here')}</a></dd></div></dl></div>${D.visa.c}</section>` }),

    news: id => {
      if (!id) return { title: ['ニュース', 'News'], html: `${head(L('ニュース', 'News'))}<section class="w"><ul class="rows wide2">${TL.news.map(newsRow).join('')}</ul><p class="fine"><a href="${TL.site}/news" ${out}>${L('2025年までのニュースは、現在のサイトで読めます', 'Older news is on the current site')}</a></p></section>` };
      const n = TL.news.find(x => x.id === id); if (!n) return null;
      return { title: n.t, html: `<article class="w story"><p class="back"><a href="#/news">${L('ニュース一覧', 'All news')}</a></p><h1>${T(n.t)}</h1><p><time>${n.date}</time></p>${n.hold ? `<p class="note">${T(n.hold)}</p>` : ''}<p class="sub">${T(n.key)}</p>${n.see ? `<p class="note"><a href="#/news/${n.see[0]}">${L(n.see[1], n.see[2])}</a></p>` : ''}${n.b.map(b => `<h2>${T(b.h)}</h2><ul class="ok dotted">${b.p.map(p => `<li><span>${T(p)}</span></li>`).join('')}</ul>`).join('')}<p class="go2">${n.link ? `<a class="btn" href="${n.link[0]}" ${out}>${L(n.link[1], n.link[2])}</a>` : ''}<a class="btn line" href="${n.url}" ${out}>${L('現在のサイトで全文を読む', 'Read the full text on the current site')}</a></p><p class="fine">${L('この記事は一般的な情報です。ご自身の状況については、ご相談ください。', 'This is general information. Please contact us about your own case.')}</p></article>` };
    },

    clients: () => ({ title: ['お手続き中のお客様へ', 'Current clients'],
      html: `${head(L('お手続き中のお客様へ', 'Current clients'), L('よくある操作を、順番にまとめました。', 'Common tasks, step by step.'))}<section class="w guides">${TL.guides.map(g => `<details id="${g.id}"><summary><h2>${T(g.t)}</h2><i></i></summary><div><ol class="line">${g.s.map((s, i) => `<li><h3><b>${i + 1}</b>${T(s)}</h3></li>`).join('')}</ol>${g.k ? `<dl class="yrs">${g.k.map(k => `<div><dt>${k[0]}</dt><dd>${L(k[1], k[2])}</dd></div>`).join('')}</dl>` : ''}${g.n ? `<p class="fine">${T(g.n)}</p>` : ''}${g.link ? `<p><a class="btn line" href="${g.link[0]}" ${out}>${L(g.link[1], g.link[2])}</a></p>` : ''}</div></details>`).join('')}</section>` }),

    glossary: () => ({ title: ['用語集', 'Glossary'],
      html: `${head(L('用語集', 'Glossary'), L('説明は、現在のサイト(tomitalaw.com)で開きます。', 'Each entry opens on the current site, tomitalaw.com, in Japanese.'))}<section class="w"><label class="find"><span>${L('用語をさがす', 'Find a term')}</span><input type="search" autocomplete="off" spellcheck="false"></label><p class="tally" aria-live="polite"></p><ul class="terms">${TL.glossary.map(g => `<li><a href="${g[2]}" ${out}>${L(g[0], g[1])}</a></li>`).join('')}</ul></section>`,
      ready(v) {
        const box = v.querySelector('input'), li = [...v.querySelectorAll('.terms li')], el = v.querySelector('.tally'), nf = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐ー()]/g, '');
        const run = () => { const k = nf(box.value); let n = 0; li.forEach((x, i) => { const on = !k || nf(TL.glossary[i][0] + ' ' + TL.glossary[i][1]).includes(k); x.hidden = !on; n += on; }); el.innerHTML = n ? L(`${n}語`, `${n} ${n === 1 ? 'term' : 'terms'}`) : L('見つかりませんでした。別の言葉で試すか、お電話でお尋ねください。', 'Nothing matches. Try another word, or call and ask us.'); };
        box.addEventListener('input', run); run();
      } }),

    blog: () => ({ title: ['ブログと動画', 'Blog and video'],
      html: `${head(L('ブログと動画', 'Blog and video'), L('現在のサイト(tomitalaw.com)で開きます。', 'These open on the current site, tomitalaw.com, in Japanese.'))}${half('video', L('動画', 'Video'), `<ul class="rows"><li><a href="${TL.video[2]}" ${out}><span>${L(TL.video[0], TL.video[1])}</span></a></li></ul>`)}${half('posts', L('ブログ', 'Blog'), `<ul class="rows">${TL.blog.map(b => `<li><a href="${b[2]}" ${out}><span>${L(b[0], b[1])}</span></a></li>`).join('')}</ul>`)}` }),

    none: () => ({ title: ['ページが見つかりません', 'Page not found'], html: head(L('ページが見つかりません', 'Page not found'), L('アドレスが変わったか、入力に誤りがあるようです。', 'The address may have changed or been mistyped.')) + `<p class="w"><a class="btn" href="#/">${L('トップページへ', 'Go to the home page')}</a></p>` }),
  };
})();
