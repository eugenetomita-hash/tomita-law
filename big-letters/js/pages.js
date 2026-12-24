/* What each page contains. Facts and wording come from content.js, visas.js and library.js. */
(function () {
  const { c, L, T } = TL, V = TL.visa, out = 'target="_blank" rel="noopener"', map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('11835 W Olympic Blvd Suite 540E, Los Angeles, CA 90064');
  /* the inks. a: paper, t: words, k: fine lines, k2: the letter, b / bt: button. From the red of a Japanese passport to the green of a green card. */
  const I = TL.inks = {
    red: { a: '#a3142e', t: '#fff1ea', k: '#d0545f', k2: '#ffc2b0', b: '#ffc2b0', bt: '#4a0715' }, pink: { a: '#ffc9b8', t: '#430816', k: '#e88f80', k2: '#a3142e', b: '#a3142e', bt: '#fff1ea' },
    forest: { a: '#0f4537', t: '#eaf6e6', k: '#3f8068', k2: '#ffb63e', b: '#ffb63e', bt: '#2b1602' }, gold: { a: '#ffb63e', t: '#381402', k: '#dd8a1c', k2: '#a3142e', b: '#a3142e', bt: '#fff1ea' },
    mint: { a: '#bfe3c6', t: '#0b3328', k: '#7dbb92', k2: '#0f4537', b: '#0f4537', bt: '#eaf6e6' }, plum: { a: '#3a0f22', t: '#ffe7dd', k: '#7e3a4e', k2: '#ff9d86', b: '#ff9d86', bt: '#3a0f22' },
    leaf: { a: '#dff0b4', t: '#143a22', k: '#9cc56d', k2: '#19633f', b: '#19633f', bt: '#f3fbdc' }, sheet: { a: '#dde8d6', t: '#24101a', k: '#b3c9ac', k2: '#a3142e', b: '#a3142e', bt: '#fff1ea' },
  };
  TL.feeOf = id => c.fee[id] || { 'l-blanket': ['弁護士料(会社の請願 + ご本人のビザ)', 'Attorney fee, company petition + employee visa', '$3,000 + $3,250'], 'b-work': ['弁護士料', 'Attorney fee', '$2,750'], 'b-training': ['弁護士料', 'Attorney fee', '$2,750'] }[id];
  const INK = { e: 'forest', l: 'pink', 'l-blanket': 'pink', h: 'gold', j: 'mint', b: 'plum', 'b-work': 'plum', 'b-training': 'plum', g: 'leaf' };
  const LET = { e: 'E', l: 'L', 'l-blanket': 'L', h: 'H', j: 'J', b: 'B', 'b-work': 'B', 'b-training': 'B', g: 'EB' };
  const ways = [['l', 'アメリカの拠点へ転勤します', 'transferring to our US office'], ['e', '日系の米国法人で働きます', 'joining a Japanese-owned US company'], ['h', '専門職として米国で採用されます', 'being hired in the US as a specialist'], ['j', 'アメリカで業務研修を受けます', 'training at a company in the US'], ['b', 'アメリカへ出張します', 'going to the US on business'], ['g', '管理職として永住権を取ります', 'getting a green card as a manager']];
  const lines = a => { const one = (l, arr) => `<span lang="${l}">${arr.map((x, n) => `<span class="ln"><span style="--n:${n}">${x}</span></span>`).join(l === 'en' ? ' ' : '')}</span>`; return one('ja', a[0]) + one('en', a[1]); };
  const btn = (href, ja, en, cls = '') => `<a class="btn ${cls}" href="${href}"${/^http/.test(href) ? ' ' + out : ''}>${L(ja, en)}</a>`, tel = cls => `<a class="btn ${cls}" href="tel:${c.tel}">${c.phone}</a>`;
  const poster = (ink, art, cls, body, id = '') => { const k = I[ink]; return `<section class="poster ${cls}"${id ? ` id="${id}"` : ''} data-ink="${ink}" data-art="${art}" style="--a:${k.a};--t:${k.t};--k:${k.k};--k2:${k.k2};--b:${k.b};--bt:${k.bt}"><canvas aria-hidden="true"></canvas><div class="pt">${body}</div></section>`; };
  const name = `<a class="firm" href="#/"><b>${L('冨田法律事務所', 'Tomita Law Office')}</b><small>${L('デザイン案', 'Design mock-up')}</small></a>`;
  const hero = (ink, art, ja, en, body, cls = '') => poster(ink, art, 'hero ' + cls, `${name}<div class="say"><h1>${lines([ja, en])}</h1>${body}</div>`), p = (x, cls = '') => `<p class="soon ${cls}">${x}</p>`;
  const sheet = (id, h, body, cls = '') => `<section class="sheet ${cls}"${id ? ` id="${id}"` : ''}><h2>${h}</h2><div>${body}</div></section>`;
  const newsRow = n => `<li><a href="#/news/${n.id}"><time>${n.date}</time><span>${T(n.t)}</span></a></li>`;
  const end = (contact = true) => `${contact ? poster('red', 'O', 'last', `<div class="say"><h2>${L(c.contact.title.ja.join('<br>'), c.contact.title.en.join('<br>'))}</h2><a class="tel" href="tel:${c.tel}">${c.phone}</a><p>${L(c.hours.ja, c.hours.en)}</p>${btn('#/contact', 'ご相談・お問い合わせ', 'Contact us')}</div>`) : ''}
    <footer class="foot"><div><b>${L(c.firm.ja, c.firm.en)}</b><br>${c.address.join('<br>')}<br>Tel ${c.phone}<br>Fax ${c.fax}</div><nav>${[...c.nav, ...c.menuExtra].map(n => `<a href="${n[0]}">${L(n[1], n[2])}</a>`).join('')}</nav><div><p>${L(c.disclaimer.ja, c.disclaimer.en)}</p><p>${L('これはデザイン案です。公式サイトは', 'This is a design mock-up. The official site is ')}<a class="u" href="https://www.tomitalaw.com/">tomitalaw.com</a>${L('です。', '.')}</p></div></footer>`;

  const ticks = (key, groups) => `<div class="docs">${groups.map((g, gi) => `<div><h3>${T(g.t)}</h3><ul>${g.items.map((d, i) => `<li><label><input type="checkbox" data-tick="${key}-${gi}-${i}"><i></i><span>${T(d)}</span></label></li>`).join('')}</ul></div>`).join('')}</div><p class="tally" aria-live="polite" data-tally></p>`;
  const bindTicks = v => {
    let st = {}; try { st = JSON.parse(TL.store.get('bl-ticks') || '{}'); } catch {} const all = [...v.querySelectorAll('[data-tick]')], el = v.querySelector('[data-tally]'); if (!el) return;
    const tally = () => { const n = all.filter(x => x.checked).length; el.innerHTML = n ? L(`${all.length}点のうち${n}点が揃いました。このブラウザに保存されます。`, `${n} of ${all.length} ready. Saved in this browser.`) : L('揃ったものにチェックを付けておけます。', 'Tick each item as you collect it.'); };
    all.forEach(x => { x.checked = !!st[x.dataset.tick]; x.addEventListener('change', () => { x.checked ? st[x.dataset.tick] = 1 : delete st[x.dataset.tick]; TL.store.set('bl-ticks', JSON.stringify(st)); tally(); }); }); tally();
  };
  const cond = v => v.cond[0].t ? v.cond.map(g => `<h3>${T(g.t)}</h3><ul class="points">${g.items.map(x => `<li>${T(x)}</li>`).join('')}</ul>`).join('') : `<ul class="points">${v.cond.map(x => `<li>${T(x)}</li>`).join('')}</ul>`;
  const track = (s, v) => `<ol class="segs${s.open ? ' open' : ''}" style="--cols:${s.segs.map(x => `minmax(0,${x.w}fr)`).join(' ')};--frac:${s.frac || 1}">${s.segs.map(x => `<li><span>${T(x.l)}</span><b>${T(x.n)}</b><i></i></li>`).join('')}</ol><p class="total">${T(s.total)}</p>${s.note || v.snote ? `<p class="fine">${T(s.note || v.snote)}</p>` : ''}`;
  const fees = v => v.fees.map(g => `<table class="fee${g.cols ? ' two' : ''}"><caption>${T(g.t)}</caption>${g.cols ? `<thead><tr><td></td>${g.cols.map(x => `<th scope="col">${T(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${g.rows.map(r => `<tr><th scope="row">${T(r)}</th>${r.slice(2).map(a => `<td>${a.replace(/ (\(.*\))/, ' <span class="nb">$1</span>')}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('') + `<div class="fine">${v.fnote.map(n => `<p>${T(n)}</p>`).join('')}</div>`;
  const count = v => (v.flow.length > 1 && v === V.e ? v.flow.slice(0, 1) : v.flow).reduce((n, g) => n + g.s.length, 0);
  const stops = S => `<ol class="stops">${S.map((s, i) => `<li class="${s.who}"><b>${i + 1}</b><h4>${T(s.t)}</h4>${s.d ? `<p>${T(s.d)}</p>` : ''}<div><span class="by">${s.by || T(TL.WHO[s.who])}</span>${s.time ? `<span class="tm">${T(s.time)}</span>` : ''}</div></li>`).join('')}</ol>`;
  const flow = v => v.flow.map(g => `${g.t ? `<h3>${T(g.t)}</h3>` : ''}${stops(g.s)}`).join('') + (v.flownote ? `<p class="fine">${T(v.flownote)}</p>` : '');
  const five = () => stops(c.steps.map((s, i) => ({ who: ['you', 'you', 'us', 'us', 'you'][i], by: i === 4 ? L('ご本人と大使館・領事館', 'You and the embassy') : '', t: [s.ja, s.en], d: [s.dja, s.den] })));
  const code = v => T(v.code), split = s => s.replace(/(します|きます|されます|受けます|取ります)$/, '<wbr>$1');
  /* one visa, one poster: the situation, the visa, our fee, one button */
  const offer = ([id, ja, en]) => { const v = V[id], f = c.fee[id]; return poster(INK[id], LET[id], 'offer', `<p class="pre">${L('社員が、', 'Our employee is')}</p><h2>${L(ja + '。', en + '.')}</h2><div class="deal"><div><small>${T(v.name)}</small><b>${code(v)}</b></div><div><small>${L(f[0], f[1])}</small><b>${f[2]}</b></div></div><a class="btn all" href="#/visa/${id}">${L(`${v.nav}を見る`, `See the ${v.nav}`)}</a>`); };

  TL.pages = {
    home: () => ({ html: `${hero('red', 'T', ['お手続きは、', 'シンプルです。'], ['Working', 'with us', 'is simple.'], `${p(L(c.lead.ja, c.lead.en), 'lead')}<div class="soon acts">${btn('#/visas', 'ビザを探す', 'Find your visa')}${tel('line')}</div>`, 'front')}
      <nav class="codes" aria-label="Visas">${ways.map(([id]) => `<a href="#/visa/${id}" style="--a:${I[INK[id]].a};--t:${I[INK[id]].t}">${V[id].nav}</a>`).join('')}</nav>
      <div class="reel">${ways.map(offer).join('')}</div>
      ${sheet('', L('お手続きの流れ', 'How it works'), `${five()}<p class="fine">${L(c.stepsNote.ja, c.stepsNote.en)}</p>${btn('#/process', 'お手続きの流れを見る', 'See the process')}`, 'five')}
      ${sheet('', L(c.greeting.title.ja.join('<br>'), c.greeting.title.en.join('<br>')), `<p class="big">${L(c.greeting.body.ja, c.greeting.body.en)}</p><div class="faces">${c.people.map(x => `<a href="#/about/${x.id}"><img src="img/${x.id}.jpg" alt="" width="360" height="360"><span><b>${L(x.ja.join(' '), x.en)}</b>${L(x.rja, x.ren)}</span></a>`).join('')}</div>`, 'tint')}
      ${sheet('', L('ニュース', 'News'), `<ul class="rows news">${TL.news.slice(0, 4).map(newsRow).join('')}</ul>${btn('#/news', 'ニュース一覧', 'All news')}`)}${end()}` }),

    visas: () => ({ title: ['取扱いビザ', 'Visas'], html: `<header class="plain">${name}<h1>${L('取扱いビザ', 'Visas we handle')}</h1></header>
      <ul class="wall">${Object.keys(INK).map(id => { const v = V[id], f = TL.feeOf(id), k = I[INK[id]], [x, X, y, Y] = TL.letters.size[LET[id]]; return `<li><a href="#/visa/${id}" style="--a:${k.a};--t:${k.t};--k2:${k.k2}"><svg viewBox="${x} ${y} ${X - x} ${Y - y}" aria-hidden="true"><path d="${TL.letters.d[LET[id]]}" fill="currentColor"/></svg><b${id === 'l-blanket' ? ' class="sm"' : ''}>${code(v)}</b><span>${T(v.name)}</span><p><small>${L(f[0], f[1])}</small><strong>${f[2]}</strong></p></a></li>`; }).join('')}</ul>
      <p class="also">${L(`<b>${c.compliance.ja}</b> ${c.compliance.dja}`, `<b>${c.compliance.en}</b> ${c.compliance.den}`)} <a class="u" href="#/contact">${L('お問い合わせ', 'Contact us')}</a></p>${end()}` }),

    visa: id => {
      const v = Object.hasOwn(V, id) ? V[id] : null; if (!v) return null; const base = `#/visa/${id}/`, [ja, en] = typeof v.code === 'string' ? [v.code, v.code] : v.code, f = TL.feeOf(id), s0 = v.span[0], k = I[INK[id]];
      const J = [['who', '条件', 'Who can apply'], ['time', '期間', 'How long'], ['steps', '流れ', 'Steps'], ['cost', '料金', 'Fees'], ['docs', '書類', 'Documents']];
      return { title: [ja + ' ' + v.name[0], en + ' ' + v.name[1]], html: `<div class="visa" style="--a:${k.a};--t:${k.t};--k2:${k.k2};--b:${k.b};--bt:${k.bt}">${hero(INK[id], LET[id], [ja], [en], `<p class="soon nm">${T(v.name)}</p>${p(T(v.lead))}<dl class="soon deal"><div><dt>${L(f[0], f[1])}</dt><dd>${f[2]}</dd></div><div><dt>${L(`期間(${TL.plain(s0.name[0])})`, `Length, ${TL.plain(s0.name[1]).toLowerCase()}`)}</dt><dd>${T(s0.total)}</dd></div></dl><div class="soon acts">${btn('#/contact', 'このビザを相談する', 'Ask about this visa')}${tel('line')}</div>`, ja.length > 6 ? 'long' : 'code')}
        <nav class="tabsbar" aria-label="${v.nav}">${J.map(j => `<a href="${base + j[0]}">${L(j[1], j[2])}</a>`).join('')}</nav>
        ${v.sibs ? `<nav class="sibs">${v.sibs.map(s => `<a href="#/visa/${s[0]}"${s[0] === id ? ' aria-current="page"' : ''}>${L(s[1], s[2])}</a>`).join('')}</nav>` : ''}
        ${sheet('who', L('申請できる方', 'Who can apply'), cond(v) + (v.cnote ? `<p class="fine">${T(v.cnote)}</p>` : ''))}
        ${sheet('time', L('有効期間', 'How long it lasts'), `${v.span.length > 1 ? `<div class="tabs" role="group">${v.span.map((s, i) => `<button type="button" data-track="${i}" aria-pressed="${!i}">${T(s.name)}</button>`).join('')}</div>` : ''}<div class="track">${track(v.span[0], v)}</div>`, 'color')}
        ${sheet('steps', L('お手続きの流れ', 'Steps'), flow(v))}
        ${sheet('cost', L('料金', 'Fees'), (v.news ? `<p class="note"><a href="#/news/${v.news[0]}">${L(v.news[1], v.news[2])}</a></p>` : '') + fees(v), 'tint')}
        ${sheet('docs', L('必要書類', 'Documents'), ticks(id, v.docs))}
        <nav class="codes" aria-label="Other visas">${ways.filter(([x]) => x !== id && x !== v.of).map(([x]) => `<a href="#/visa/${x}" style="--a:${I[INK[x]].a};--t:${I[INK[x]].t}">${V[x].nav}</a>`).join('')}</nav></div>${end()}`,
        ready(el) { const tr = el.querySelector('.track'); bindTicks(el); el.querySelectorAll('[data-track]').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('[data-track]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); tr.innerHTML = track(v.span[+b.dataset.track], v); })); } };
    },

    process: () => ({ title: ['お手続きの流れ', 'Process'], html: `${hero('gold', '5', ['5つの', 'ステップ。'], ['Five', 'steps.'], p(L(c.stepsNote.ja, c.stepsNote.en), 'lead'))}
      ${sheet('', L('お手続きの流れ', 'How it works'), five(), 'five')}
      ${sheet('needs', L('ご用意いただくもの', 'What you need'), ticks('p', [TL.needs.worker, TL.needs.family, TL.needs.some]) + `<p class="fine">${L('ビザの種類によって、このほかの書類も必要です。各ビザのページをご覧ください。', 'Each visa needs a few more documents. See its page.')} <a class="u" href="#/visas">${L('取扱いビザ', 'Visas')}</a></p>`, 'tint')}
      ${sheet('ask', L('先にご相談ください', 'Tell us first if'), `<ul class="points">${TL.askfirst.map(x => `<li>${T(x)}</li>`).join('')}</ul><p class="fine">${L('手続きの進め方や必要書類が変わることがあります。', 'The steps and documents can be different.')}</p>`)}${end()}`, ready: bindTicks }),

    fees: () => {
      const rows = [['e', 'E-1 / E-2', '$3,500', '$315'], ['l', ['L-1A(管理職)', 'L-1A, manager'], '$4,000 + $1,000', '$1,385 + $205'], ['l', ['L-1B(スペシャリスト)', 'L-1B, specialist'], '$5,000 + $1,000', '$1,385 + $205'], ['l-blanket', ['ブランケットL', 'Blanket L'], '$3,000 + $3,250', '$1,385 + $205'], ['h', 'H-1B', '$1,500 + $3,000–4,000 + $1,000', '$215 + $780 + $205'], ['j', 'J-1', '$2,500–3,000 + $1,000', '$185'], ['b', ['B-1 出張', 'B-1, business trips'], '$2,500', '$185'], ['b-work', ['B-1 短期就労・研修', 'B-1, short work or training'], '$2,750', '$185'], ['g', ['EB-1(3) 永住権', 'EB-1(3), green card'], '$8,000', '$715 + $1,440']];
      return { title: ['料金', 'Fees'], html: `${hero('forest', '$', ['弁護士料は、', '先にお伝え', 'します。'], ['You know', 'our fee from', 'the start.'], p(L('ご本人1名が新しく申請する場合の、おもな料金です。', 'The main fees for one person applying for the first time.'), 'lead'), 'half')}
      <section class="sheet wide"><table class="sum"><thead><tr><th scope="col">${L('ビザ', 'Visa')}</th><th scope="col">${L('弁護士料', 'Attorney fees')}</th><th scope="col">${L('政府に支払う申請料', 'Government filing fees')}</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><a href="#/visa/${r[0]}/cost">${T(r[1])}</a></th><td><small>${L('弁護士料', 'Attorney fees')}</small>${r[2]}</td><td><small>${L('政府に支払う申請料', 'Government filing fees')}</small>${r[3]}</td></tr>`).join('')}</tbody></table><p class="fine">${L('ビザの名前を押すと、ご家族の分や更新の料金、必要書類まで確認できます。', 'Choose a visa to see family, renewal and all other fees.')}</p></section>
      ${sheet('', L('足し算の見方', 'Reading the sums'), `<p>${L('「+」のあるものは、手続きが2回以上に分かれます。L-1とH-1Bは、移民局への請願と大使館でのビザ申請。ブランケットLは、会社の請願とご本人のビザ申請。H-1Bの最初の金額は、抽選の登録です。', 'A plus sign means there is more than one filing. For L-1 and H-1B, that is the USCIS petition and then the visa at the embassy. For blanket L, it is the company petition and then the employee’s visa. The first amount for H-1B is the lottery registration.')}</p><p>${L('このほか、Asylum Program Fee、詐欺防止調査料、特急審査料などがかかる場合があります。J-1では、認可団体への費用が別に必要です。', 'Other government fees can apply, such as the Asylum Program Fee, the fraud prevention fee and premium processing. J-1 also has sponsor fees.')}</p>`, 'tint')}
      ${sheet('', L('お支払い', 'How to pay'), `<p>${L('弁護士料は、小切手、クレジットカード、電子送金でお支払いいただけます。ビザの種類によって、使える方法が異なります。', 'You can pay attorney fees by check, credit card or electronic transfer. Some visas accept only certain methods.')}</p><p>${L('翻訳、FedEx、コピーなどの費用は、実費またはお見積もりです。', 'Translation, FedEx and copying are charged at cost or quoted.')}</p>`)}${end()}` };
    },

    about: () => ({ title: ['弁護士紹介', 'Attorneys'], html: `${hero('plum', '冨', c.policy.title.ja, ['Careful in', 'Japanese,', 'precise in', 'English.'], p(L(c.policy.body.ja, c.policy.body.en)), 'mid tight')}
      ${c.people.map((x, i) => `<section class="sheet bio${i ? ' tint' : ''}" id="${x.id}"><img src="img/${x.id}.jpg" alt="${x.en}" width="720" height="720"><div><h2>${L(x.ja.join(' '), x.en)}</h2><p class="role">${L(`${x.en}、${x.rja}`, `${x.ja.join(' ')}, ${x.ren.toLowerCase()}`)}</p><dl>${x.years.map(y => `<div><dt>${L(y[0], y[3] || y[0])}</dt><dd>${L(y[1], y[2])}</dd></div>`).join('')}</dl><p>${T(x.more)}</p><p><a class="u" href="mailto:${x.mail}">${x.mail}</a></p></div></section>`).join('')}
      ${sheet('', L(c.greeting.title.ja.join('<br>'), c.greeting.title.en.join('<br>')), `<p class="big">${L(c.greeting.body.ja, c.greeting.body.en)}</p><p>${L('2001年の設立以来、お客様との長いお付き合いを大切にしています。', 'We have valued long relationships with our clients since we opened in 2001.')}</p>`)}${end()}` }),

    news: id => {
      if (!id) return { title: ['ニュース', 'News'], html: `${hero('pink', 'N', ['ニュース'], ['News'], '', 'half')}<section class="sheet wide"><ul class="rows news">${TL.news.map(newsRow).join('')}</ul><p class="fine"><a class="u" href="${TL.site}/news" ${out}>${L('2025年までのニュースは、現在のサイトで読めます', 'Older news is on the current site')}</a></p></section>${end()}` };
      const n = TL.news.find(x => x.id === id); if (!n) return null;
      return { title: n.t, html: `<article class="story">${name}<p class="up"><a class="u" href="#/news">${L('ニュース一覧', 'All news')}</a></p><time>${n.date}</time><h1>${T(n.t)}</h1>${n.hold ? `<p class="note">${T(n.hold)}</p>` : ''}<p class="big">${T(n.key)}</p>${n.see ? `<p class="note"><a href="#/news/${n.see[0]}">${L(n.see[1], n.see[2])}</a></p>` : ''}${n.b.map(b => `<h2>${T(b.h)}</h2><ul class="points">${b.p.map(x => `<li>${T(x)}</li>`).join('')}</ul>`).join('')}
        <p class="acts">${n.link ? btn(n.link[0], n.link[1], n.link[2]) : ''}${btn(n.url, '現在のサイトで全文を読む', 'Read the full text on the current site', 'line')}</p><p class="fine">${L('この記事は一般的な情報です。ご自身の状況については、ご相談ください。', 'This is general information. Please contact us about your own case.')}</p></article>${end()}` };
    },

    access: () => ({ title: ['アクセス', 'Finding us'], html: `${hero('mint', '田', ['アクセス'], ['Finding us'], `${p(c.address.join('<br>'), 'lead')}<div class="soon acts">${btn(map, 'Googleマップで開く', 'Open in Google Maps')}</div>`)}
      ${sheet('car', L('お車で', 'By car'), `<ol class="ways3">${c.access.car.map((a, i) => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>${i + 1}</b>${L(a[1], a[2])}</p></li>`).join('')}</ol>`)}
      ${sheet('foot', L('徒歩で', 'On foot'), `<ol class="ways3">${c.access.foot.map(a => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p>${L(a[1], a[2])}</p></li>`).join('')}</ol>`, 'tint')}${end()}` }),

    clients: () => ({ title: ['お手続き中のお客様へ', 'Current clients'], html: `${hero('leaf', 'T', ['お手続き中の', 'お客様へ'], ['Current', 'clients'], p(L('よくある操作と手続きを、順番にまとめました。', 'The things you may need to do during your case, step by step.'), 'lead'), 'half')}
      <section class="sheet wide guides">${TL.guides.map(g => `<details id="${g.id}"><summary><h2>${T(g.t)}</h2><b aria-hidden="true"></b></summary><div>${stops(g.s.map(t => ({ who: 'none', by: ' ', t })))}${g.k ? `<dl>${g.k.map(k => `<div><dt>${k[0]}</dt><dd>${L(k[1], k[2])}</dd></div>`).join('')}</dl>` : ''}${g.n ? `<p class="fine">${T(g.n)}</p>` : ''}${g.link ? btn(...g.link) : ''}</div></details>`).join('')}</section>${end()}` }),

    contact: () => ({ title: ['ご相談・お問い合わせ', 'Contact'], html: `${hero('red', 'O', c.contact.title.ja, c.contact.title.en, `${p(L(c.contact.body.ja, c.contact.body.en))}<a class="tel soon" href="tel:${c.tel}">${c.phone}</a><p class="soon hrs">${L(c.hours.ja, c.hours.en)}</p>
        <dl class="clocks soon"><div><dt>${L('ロサンゼルス', 'Los Angeles')}</dt><dd data-tz="America/Los_Angeles"></dd></div><div><dt>${L('東京', 'Tokyo')}</dt><dd data-tz="Asia/Tokyo"></dd></div></dl>`, 'mid')}
      ${sheet('', L('メール', 'Email'), `<ul class="rows mails">${c.people.map(x => `<li><a href="mailto:${x.mail}"><b>${L(x.ja.join(' '), x.en)}</b><span>${x.mail}</span></a></li>`).join('')}</ul>`)}
      ${sheet('', L('所在地', 'Address'), `<p class="big">${c.address.join('<br>')}</p><p>Tel ${c.phone}<br>Fax ${c.fax}</p><p class="acts">${btn('#/access', '行き方を見る', 'How to get here')}${btn(map, 'Googleマップで開く', 'Open in Google Maps', 'line')}</p>`, 'tint')}${end(false)}` }),

    glossary: () => ({ title: ['用語集', 'Glossary'], html: `${hero('gold', 'A', ['用語集'], ['Glossary'], `${p(L('説明は、現在のサイト(tomitalaw.com)で開きます。', 'Each entry opens on the current site, tomitalaw.com, in Japanese.'))}<label class="find soon"><span>${L('用語をさがす', 'Find a term')}</span><input type="search" autocomplete="off" spellcheck="false"></label>`, 'half')}
      <section class="sheet wide"><p class="tally" aria-live="polite"></p><ul class="terms">${TL.glossary.map(g => `<li><a href="${g[2]}" ${out}>${L(g[0], g[1])}</a></li>`).join('')}</ul></section>${end()}`,
      ready(v) {
        const box = v.querySelector('input'), li = [...v.querySelectorAll('.terms li')], el = v.querySelector('.tally'), nf = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐ー()]/g, '');
        const run = () => { const k = nf(box.value); let n = 0; li.forEach((x, i) => { const on = !k || nf(TL.glossary[i][0] + ' ' + TL.glossary[i][1]).includes(k); x.hidden = !on; n += on; }); el.innerHTML = n ? L(`${n}語`, `${n} ${n === 1 ? 'term' : 'terms'}`) : L('見つかりませんでした。別の言葉で試すか、お電話でお尋ねください。', 'Nothing matches. Try another word, or call and ask us.'); };
        box.addEventListener('input', run); run();
      } }),

    blog: () => ({ title: ['ブログと動画', 'Blog and video'], html: `${hero('forest', '▶', ['ブログと', '動画'], ['Blog', 'and video'], p(L('記事と動画は、現在のサイト(tomitalaw.com)で開きます。', 'Articles and the video open on the current site, tomitalaw.com, in Japanese.')), 'half')}
      ${sheet('video', L('動画', 'Video'), `<ul class="rows"><li><a href="${TL.video[2]}" ${out}><span>${L(TL.video[0], TL.video[1])}</span></a></li></ul>`)}
      ${sheet('posts', L('ブログ', 'Blog'), `<ul class="rows">${TL.blog.map(b => `<li><a href="${b[2]}" ${out}><span>${L(b[0], b[1])}</span></a></li>`).join('')}</ul>`, 'tint')}${end()}` }),

    none: () => ({ title: ['ページが見つかりません', 'Page not found'], html: `${hero('plum', 'O', ['ページが', '見つかりません'], ['Page', 'not found'], `${p(L('アドレスが変わったか、入力に誤りがあるようです。', 'The address may have changed or been mistyped.'))}<div class="soon acts">${btn('#/', 'トップページへ', 'Go to the home page')}</div>`, 'mid')}${end(false)}` }),
  };
})();
