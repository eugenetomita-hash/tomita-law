/* What each page contains. data-line names what the 3D line should be while that section is on screen; data-wall is the wall colour. */
(function () {
  const { c, L, T, lines } = TL, V = TL.visa, one = (ja, en) => ({ ja: Array.isArray(ja) ? ja : [ja], en: Array.isArray(en) ? en : [en] });
  const visas = [...c.visas, c.compliance], out = 'target="_blank" rel="noopener"';

  const contact = () => `<section class="contact" id="contact" data-wall="deep" data-line="talk">
    <div class="ct" data-in><h2>${lines(c.contact.title)}</h2><p>${L(c.contact.body.ja, c.contact.body.en)}</p>
      <a class="tel" href="tel:${c.tel}">${c.phone}</a><p>${L(c.hours.ja, c.hours.en)}</p>
      <dl class="clocks"><div><dt>${L('ロサンゼルス', 'Los Angeles')}</dt><dd data-tz="America/Los_Angeles"></dd></div><div><dt>${L('東京', 'Tokyo')}</dt><dd data-tz="Asia/Tokyo"></dd></div></dl></div>
    <footer class="foot"><div>${L(c.firm.ja, c.firm.en)}<br><a class="u" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('11835 W Olympic Blvd, Los Angeles, CA 90064')}" ${out}>${c.address.join(', ')}</a><br>Tel ${c.phone}, Fax ${c.fax}</div><p>${L(c.disclaimer.ja, c.disclaimer.en)}</p></footer></section>`;

  /* the five steps, drawn as stairs */
  const stairs = (h = 'h2', hero = '') => `<section class="process ${hero}" id="process" data-wall="white" data-line="stairs"><div class="pin"><div class="ttl"><${h}>${L('お手続きの流れ', 'How it works')}</${h}><p>${L(c.stepsNote.ja, c.stepsNote.en)}</p>${hero ? '' : `<a class="btn" href="#/process">${L('必要書類を見る', 'See what you need')}</a>`}</div>
    <ol>${c.steps.map((s, i) => `<li style="--n:${i}"><span class="num">${i + 1}</span><h3>${L(s.ja, s.en)}</h3><p>${L(s.dja, s.den)}</p></li>`).join('')}</ol></div></section>`;

  const heroPlain = (draw, t, p = '', extra = '') => `<section class="hero page plain" data-wall="white" data-line="${draw}"><div class="art"></div><div class="tx"><h1>${lines(t)}</h1>${p ? `<p>${p}</p>` : ''}${extra}</div></section>`;
  const ticks = (key, groups) => `<div class="docs">${groups.map((g, gi) => `<div><h3>${T(g.t)}</h3><ul>${g.items.map((d, i) => { const id = `${key}-${gi}-${i}`; return `<li><label><input type="checkbox" data-tick="${id}"><i></i><span>${T(d)}</span></label></li>`; }).join('')}</ul></div>`).join('')}</div><p class="tally" aria-live="polite" data-tally></p>`;
  const bindTicks = v => {
    const st = JSON.parse(TL.store.get('tl-ticks') || '{}'), all = [...v.querySelectorAll('[data-tick]')], el = v.querySelector('[data-tally]'); if (!el) return;
    const tally = () => { const n = all.filter(x => x.checked).length; el.innerHTML = n ? L(`${all.length}点のうち${n}点が揃いました。このブラウザに保存されます。`, `${n} of ${all.length} ready. Saved in this browser.`) : L('揃ったものにチェックを付けておけます。', 'Tick each item as you collect it.'); };
    all.forEach(x => { x.checked = !!st[x.dataset.tick]; x.addEventListener('change', () => { x.checked ? st[x.dataset.tick] = 1 : delete st[x.dataset.tick]; TL.store.set('tl-ticks', JSON.stringify(st)); tally(); }); }); tally();
  };

  const wide = s => [...s].reduce((n, ch) => n + (ch > '\u2000' ? 2 : 1), 0); // Japanese characters are twice as wide
  /* how long a visa lasts: each period is one tread, its width is its length */
  const track = (s, v) => `<ol class="segs${s.open ? ' open' : ''}" style="--cols:${s.segs.map(x => x.w + 'fr').join(' ')};--frac:${s.frac || 1};--max:${s.segs.length - 1}">${s.segs.map((x, i) => `<li class="seg" style="--n:${i}"><span>${T(x.l)}</span><b>${T(x.n)}</b><i class="bar"></i></li>`).join('')}</ol><p class="total">${T(s.total)}</p>${s.note || v.snote ? `<p class="sn">${T(s.note || v.snote)}</p>` : ''}`;

  const amount = r => r.slice(2).map(a => `<td>${a}</td>`).join('');
  const fees = v => v.fees.map(g => `<table class="fee${g.cols ? ' two' : ''}"><caption>${T(g.t)}</caption>${g.cols ? `<thead><tr><td></td>${g.cols.map(x => `<th scope="col">${T(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${g.rows.map(r => `<tr><th scope="row">${T(r)}</th>${amount(r)}</tr>`).join('')}</tbody></table>`).join('') + `<div class="fine">${v.fnote.map(n => `<p>${T(n)}</p>`).join('')}</div>`;

  const cond = v => v.cond[0].t ? v.cond.map(g => `<h3>${T(g.t)}</h3><ul>${g.items.map(x => `<li>${T(x)}</li>`).join('')}</ul>`).join('') : `<ul>${v.cond.map(x => `<li>${T(x)}</li>`).join('')}</ul>`;
  const flow = v => v.flow.map(g => `${g.t ? `<h3>${T(g.t)}</h3>` : ''}<ol class="flow">${g.s.map((s, i) => `<li class="${s.who}"><b>${i + 1}</b><div><p>${T(s.t)}</p>${s.d ? `<small>${T(s.d)}</small>` : ''}</div><span class="by">${T(TL.WHO[s.who])}</span><span class="tm">${s.time ? T(s.time) : ''}</span></li>`).join('')}</ol>`).join('') + (v.flownote ? `<p class="fine">${T(v.flownote)}</p>` : '');

  /* a portrait inside the logo's outer line, which draws itself round the photo */
  const photo = p => `<figure class="ph" data-in><img src="img/${p.id}.jpg" alt="${p.en}" width="720" height="720"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 97H3V3H97V97H38" pathLength="100"/></svg></figure>`;
  const split = (id, h, body, cls = '') => `<section class="split ${cls}" id="${id}" data-off="104"><h2>${h}</h2><div>${body}</div></section>`;
  const read = body => `<div class="read" data-wall="white" data-line="dock">${body}</div>`;
  const newsRow = n => `<li><a href="#/news/${n.id}"><time>${n.date}</time><span>${T(n.t)}</span></a></li>`;

  TL.pages = {
    home: () => ({
      html: `<section class="hero home photo" id="top" data-wall="deep" data-line="dock"><img class="bg" src="img/dawn.jpg" alt="" width="1080" height="1320" fetchpriority="high"><h1><span lang="ja" class="v"><span>御社の、</span><span>ビザ部門。</span></span><span lang="en">Your visa department.</span></h1><p class="hl">${L(c.lead.ja, c.lead.en)}</p><a class="btn" href="#/visas">${L('取扱いビザを見る', 'See the visas')}</a></section>
      <section class="simple" data-wall="white" data-line="dock"><div class="paper"><h2><span lang="ja" class="v"><span>お手続きは、</span><span>シンプルです。</span></span><span lang="en">Working with us is simple.</span></h2></div><img src="img/morning.jpg" alt="Westside Towers" width="1080" height="1320"><div class="paper tx"><h3>${L('本来のお仕事に、<br>集中していただくために。', 'So your people can stay focused on the work they came to do.')}</h3><p>${L(c.greeting.body.ja, c.greeting.body.en)}</p><p>${L(c.policy.body.ja, c.policy.body.en)}</p></div></section>
      <section class="visas" id="visas" data-wall="brand" data-line="visas" style="--count:${visas.length}"><div class="pin"><h2>${L('取扱いビザ', 'Visas we handle')}</h2><ul>${visas.map((v, i) => `<li><button type="button" data-visa="${i}" aria-expanded="false"><span class="code">${typeof v.code === 'string' ? v.code : L(v.code.ja, v.code.en)}</span><span class="nm">${L(v.ja, v.en)}</span></button><div class="ds"><div><p>${L(v.dja, v.den)}</p>${c.fee[v.id] ? `<p class="fe"><small>${L(c.fee[v.id][0], c.fee[v.id][1])}</small>${c.fee[v.id][2]}</p>` : ''}${V[v.id] ? `<a class="btn" href="#/visa/${v.id}">${L('条件・流れ・料金を見る', 'Conditions, steps and fees')}</a>` : `<a class="btn" href="#/contact" data-contact>${L('相談する', 'Talk to us')}</a>`}</div></div></li>`).join('')}</ul></div></section>
      ${stairs()}
      ${read(`<section class="people">${c.people.map(p => `<article><a href="#/about/-/${p.id}" tabindex="-1" aria-hidden="true">${photo(p)}</a><h2><a href="#/about/-/${p.id}">${L(p.ja.join(''), p.en)}</a></h2><div><p class="who">${L(`${p.en}、${p.rja}`, `${p.ja.join(' ')}, ${p.ren.toLowerCase()}`)}</p><p>${L(p.dja, p.den)}</p></div></article>`).join('')}</section>
      ${split('news', L('ニュース', 'News'), `<ul class="rows">${TL.news.slice(0, 5).map(newsRow).join('')}</ul>`)}
      <section class="ways" id="access" data-off="104"><h2>${L('事務所への行き方', 'Finding us')}</h2><p>${c.address.join('<br>')}</p><a class="u" href="https://www.google.com/maps/search/?api=1&query=11835%20W%20Olympic%20Blvd%20Suite%20540E%2C%20Los%20Angeles%2C%20CA%2090064" ${out}>${L('Googleマップで開く', 'Open in Google Maps')}</a>
        <div class="wy"><div><h3>${L('お車で', 'By car')}</h3><ol>${c.access.car.map((a, i) => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>${i + 1}</b>${L(a[1], a[2])}</p></li>`).join('')}</ol></div><div><h3>${L('徒歩で', 'On foot')}</h3><ol>${c.access.foot.map(a => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p>${L(a[1], a[2])}</p></li>`).join('')}</ol></div></div></section>
      ${split('clients', L('お手続き中の<br>お客様へ', 'Current clients'), `<ul class="chips">${TL.guides.map(g => `<li><a class="btn" href="#/clients/${g.id}">${T(g.t)}</a></li>`).join('')}</ul>`)}`)}${contact()}`,
      ready(v) {
        const box = v.querySelector('.visas');
        v.querySelectorAll('[data-visa]').forEach(b => b.addEventListener('click', () => {
          const i = +b.dataset.visa; if (b.parentElement.classList.contains('on')) { const a = b.parentElement.querySelector('a.btn'); a.click(); return; }
          scrollTo({ top: box.getBoundingClientRect().top + scrollY + (box.offsetHeight - innerHeight) * ((i + .5) / visas.length), behavior: TL.reduced ? 'instant' : 'smooth' });
        }));
      },
    }),

    visa: id => {
      const v = Object.hasOwn(V, id) ? V[id] : null; if (!v) return null; const base = '#/visa/' + id + '/', ja = typeof v.code === 'string' ? v.code : v.code[0], en = typeof v.code === 'string' ? v.code : v.code[1];
      const jumps = [['who', '条件', 'Who can apply'], ['time', '期間', 'How long'], ['steps', '流れ', 'Steps'], ['cost', '料金', 'Fees'], ['docs', '書類', 'Documents']];
      return { title: [ja + ' ' + v.name[0], en + ' ' + v.name[1]],
        html: `<section class="hero page visa" data-wall="brand" data-line="${v.draw}"><div class="art"></div><div class="tx">
          ${v.sibs ? `<nav class="sibs">${v.sibs.map(s => `<a href="#/visa/${s[0]}"${s[0] === id ? ' aria-current="page"' : ''}>${L(s[1], s[2])}</a>`).join('')}</nav>` : ''}
          <h1 class="${wide(ja) > 8 ? 'long' : wide(ja) > 5 ? 'mid' : ''}">${lines(one(ja, en))}</h1><p class="nm">${T(v.name)}</p><p>${T(v.lead)}</p>
          <nav class="jumps">${jumps.map(j => `<a href="${base + j[0]}">${L(j[1], j[2])}</a>`).join('')}</nav></div></section>
        ${read(split('who', L('申請できる方', 'Who can apply'), cond(v) + (v.cnote ? `<p class="fine">${T(v.cnote)}</p>` : ''), 'cond'))}
        <section class="span" id="time" data-wall="brand" data-line="years"><h2>${L('有効期間', 'How long it lasts')}</h2>${v.span.length > 1 ? `<div class="tabs" role="group">${v.span.map((s, i) => `<button type="button" data-track="${i}" aria-pressed="${!i}">${T(s.name)}</button>`).join('')}</div>` : ''}<div class="track">${track(v.span[0], v)}</div></section>
        ${read(split('steps', L('お手続きの流れ', 'Steps'), flow(v)) + split('cost', L('料金', 'Fees'), (v.news ? `<p class="note"><a href="#/news/${v.news[0]}">${L(v.news[1], v.news[2])}</a></p>` : '') + fees(v)) + split('docs', L('必要書類', 'Documents'), ticks(id, v.docs))
          + `<section class="more"><h2>${L('ほかのビザ', 'Other visas')}</h2><ul>${Object.entries(V).filter(([k, x]) => !x.of && k !== id && k !== v.of).map(([k, x]) => `<li><a href="#/visa/${k}">${x.nav}</a></li>`).join('')}</ul></section>`)}${contact()}`,
        ready(el) {
          const tr = el.querySelector('.track'); bindTicks(el);
          el.querySelectorAll('[data-track]').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('[data-track]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); tr.innerHTML = track(v.span[+b.dataset.track], v); TL.fire('shape'); }));
        } };
    },

    process: () => ({ title: ['お手続きの流れ', 'Process'],
      html: `${stairs('h1', 'first')}${read(`${split('needs', L('ご用意いただくもの', 'What you need'), ticks('p', [TL.needs.worker, TL.needs.family, TL.needs.some]) + `<p class="fine">${L('ビザの種類によって、このほかの書類も必要です。各ビザのページをご覧ください。', 'Each visa needs a few more documents. See its page.')}</p>`)}
        ${split('ask', L('先にご相談ください', 'Tell us first if'), `<ul class="big">${TL.askfirst.map(x => `<li>${T(x)}</li>`).join('')}</ul><p class="fine">${L('手続きの進め方や必要書類が変わることがあります。', 'The steps and documents can be different.')}</p>`)}`)}${contact()}`, ready: bindTicks }),

    fees: () => {
      const rows = [['e', 'E-1 / E-2', '$3,500', '$315'], ['l', ['L-1A(管理職)', 'L-1A, manager'], '$4,000 + $1,000', '$1,385 + $205'], ['l', ['L-1B(スペシャリスト)', 'L-1B, specialist'], '$5,000 + $1,000', '$1,385 + $205'], ['l-blanket', ['ブランケットL', 'Blanket L'], '$3,000 + $3,250', '$1,385 + $205'], ['h', 'H-1B', '$1,500 + $3,000–4,000 + $1,000', '$215 + $780 + $205'], ['j', 'J-1', '$2,500–3,000 + $1,000', '$185'], ['b', ['B-1 出張', 'B-1, business trips'], '$2,500', '$185'], ['b-work', ['B-1 短期就労・研修', 'B-1, short work or training'], '$2,750', '$185'], ['g', ['EB-1(3) 永住権', 'EB-1(3), green card'], '$8,000', '$715 + $1,440']];
      return { title: ['料金', 'Fees'], html: `${heroPlain('money', one('料金', 'Fees'), L('ご本人1名が新しく申請する場合の、おもな料金です。ビザの名前を押すと、ご家族の分や更新の料金、必要書類まで確認できます。', 'The main fees for one person applying for the first time. Choose a visa to see family, renewal and all other fees.'))}
      ${read(`<table class="sum"><thead><tr><th scope="col">${L('ビザ', 'Visa')}</th><th scope="col">${L('弁護士料', 'Attorney fees')}</th><th scope="col">${L('政府に支払う申請料', 'Government filing fees')}</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><a href="#/visa/${r[0]}/cost">${T(r[1])}</a></th><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>
      ${split('plus', L('足し算の見方', 'Reading the sums'), `<p>${L('「+」のあるものは、手続きが2回以上に分かれます。L-1とH-1Bは、移民局への請願と大使館でのビザ申請。ブランケットLは、会社の請願とご本人のビザ申請。H-1Bの最初の金額は、抽選の登録です。', 'A plus sign means there is more than one filing. For L-1 and H-1B, that is the USCIS petition and then the visa at the embassy. For blanket L, it is the company petition and then the employee’s visa. The first amount for H-1B is the lottery registration.')}</p><p>${L('このほか、Asylum Program Fee、詐欺防止調査料、特急審査料などがかかる場合があります。J-1では、認可団体への費用が別に必要です。', 'Other government fees can apply, such as the Asylum Program Fee, the fraud prevention fee and premium processing. J-1 also has sponsor fees.')}</p>`)}
      ${split('pay', L('お支払い', 'How to pay'), `<p>${L('弁護士料は、小切手、クレジットカード、電子送金でお支払いいただけます。ビザの種類によって、使える方法が異なります。', 'You can pay attorney fees by check, credit card or electronic transfer. Some visas accept only certain methods.')}</p><p>${L('翻訳、FedEx、コピーなどの費用は、実費またはお見積もりです。', 'Translation, FedEx and copying are charged at cost or quoted.')}</p>`)}`)}${contact()}` };
    },

    about: () => ({ title: ['弁護士紹介', 'Attorneys'],
      html: `${heroPlain('scales', one(['事務所と', '弁護士'], ['The office', 'and attorneys']), L(c.greeting.body.ja, c.greeting.body.en))}
      ${read(`${c.people.map(p => `<section class="bio" id="${p.id}" data-off="120">${photo(p)}<div><h2>${L(p.ja.join(''), p.en)}</h2><p class="who">${L(`${p.en}、${p.rja}`, `${p.ja.join(' ')}, ${p.ren.toLowerCase()}`)}</p><div class="facts"><dl>${p.years.map(y => `<div><dt>${L(y[0], y[3] || y[0])}</dt><dd>${L(y[1], y[2])}</dd></div>`).join('')}</dl><div><p>${T(p.more)}</p><a class="u" href="mailto:${p.mail}">${p.mail}</a></div></div></div></section>`).join('')}
      ${split('policy', L(c.policy.title.ja.join('<br>'), c.policy.title.en.join('<br>')), `<p class="lead">${L(c.policy.body.ja, c.policy.body.en)}</p><p>${L('2001年の設立以来、お客様との長いお付き合いを大切にしています。', 'We have valued long relationships with our clients since we opened in 2001.')}</p>`)}`)}${contact()}` }),

    news: id => {
      if (!id) return { title: ['ニュース', 'News'], html: `${heroPlain('horn', one('ニュース', 'News'))}${read(`<ul class="rows wide">${TL.news.map(newsRow).join('')}</ul><p class="fine"><a class="u" href="${TL.site}/news" ${out}>${L('2025年までのニュースは、現在のサイトで読めます', 'Older news is on the current site')}</a></p>`)}${contact()}` };
      const n = TL.news.find(x => x.id === id); if (!n) return null;
      return { title: n.t, html: `<section class="hero page plain art-text" data-wall="white" data-line="horn"><div class="art"></div><div class="tx"><p><a class="u" href="#/news">${L('ニュース一覧', 'All news')}</a></p><h1 class="ar">${T(n.t)}</h1><p><time>${n.date}</time></p></div></section>
      ${read(`<article class="story">${n.hold ? `<p class="note">${T(n.hold)}</p>` : ''}<p class="lead">${T(n.key)}</p>${n.see ? `<p class="note"><a href="#/news/${n.see[0]}">${L(n.see[1], n.see[2])}</a></p>` : ''}${n.b.map(b => `<h2>${T(b.h)}</h2><ul>${b.p.map(p => `<li>${T(p)}</li>`).join('')}</ul>`).join('')}
        <p class="chips">${n.link ? `<a class="btn" href="${n.link[0]}" ${out}>${L(n.link[1], n.link[2])}</a>` : ''}<a class="btn ghost" href="${n.url}" ${out}>${L('現在のサイトで全文を読む', 'Read the full text on the current site')}</a></p><p class="fine">${L('この記事は一般的な情報です。ご自身の状況については、ご相談ください。', 'This is general information. Please contact us about your own case.')}</p></article>`)}${contact()}` };
    },

    clients: () => ({ title: ['お手続き中のお客様へ', 'Current clients'],
      html: `${heroPlain('folder', one(['お手続き中の', 'お客様へ'], ['Current', 'clients']), L('よくある操作と手続きを、順番にまとめました。', 'The things you may need to do during your case, step by step.'))}
      ${read(`<div class="guides">${TL.guides.map(g => `<details id="${g.id}" data-off="110"><summary><h2>${T(g.t)}</h2><i></i></summary><div><ol>${g.s.map(s => `<li>${T(s)}</li>`).join('')}</ol>${g.k ? `<dl>${g.k.map(k => `<div><dt>${k[0]}</dt><dd>${L(k[1], k[2])}</dd></div>`).join('')}</dl>` : ''}${g.n ? `<p class="fine">${T(g.n)}</p>` : ''}${g.link ? `<a class="btn" href="${g.link[0]}" ${out}>${L(g.link[1], g.link[2])}</a>` : ''}</div></details>`).join('')}</div>`)}${contact()}` }),

    glossary: () => ({ title: ['用語集', 'Glossary'],
      html: `${heroPlain('lens', one('用語集', 'Glossary'), L('説明は、現在のサイト(tomitalaw.com)で開きます。', 'Each entry opens on the current site, tomitalaw.com, in Japanese.'), `<label class="find"><span>${L('用語をさがす', 'Find a term')}</span><input type="search" autocomplete="off" spellcheck="false"></label>`)}
      ${read(`<p class="tally" aria-live="polite"></p><ul class="terms">${TL.glossary.map(g => `<li><a href="${g[2]}" ${out}>${L(g[0], g[1])}</a></li>`).join('')}</ul>`)}${contact()}`,
      ready(v) {
        const box = v.querySelector('input'), li = [...v.querySelectorAll('.terms li')], el = v.querySelector('.tally'), nf = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐ー()]/g, '');
        const run = () => { const k = nf(box.value); let n = 0; li.forEach((x, i) => { const on = !k || nf(TL.glossary[i][0] + ' ' + TL.glossary[i][1]).includes(k); x.hidden = !on; n += on; }); el.innerHTML = n ? L(`${n}語`, `${n} ${n === 1 ? 'term' : 'terms'}`) : L('見つかりませんでした。別の言葉で試すか、お電話でお尋ねください。', 'Nothing matches. Try another word, or call and ask us.'); };
        box.addEventListener('input', run); run();
      } }),

    blog: () => ({ title: ['ブログと動画', 'Blog and video'],
      html: `${heroPlain('pen', one(['ブログと', '動画'], ['Blog and', 'video']), L('記事と動画は、現在のサイト(tomitalaw.com)で開きます。', 'Articles and the video open on the current site, tomitalaw.com, in Japanese.'))}
      ${read(`${split('video', L('動画', 'Video'), `<ul class="rows one"><li><a href="${TL.video[2]}" ${out}><span>${L(TL.video[0], TL.video[1])}</span></a></li></ul>`)}${split('posts', L('ブログ', 'Blog'), `<ul class="rows one">${TL.blog.map(b => `<li><a href="${b[2]}" ${out}><span>${L(b[0], b[1])}</span></a></li>`).join('')}</ul>`)}`)}${contact()}` }),

    none: () => ({ title: ['ページが見つかりません', 'Page not found'], html: `${heroPlain('lens', one(['ページが', '見つかりません'], ['Page not', 'found']), L('アドレスが変わったか、入力に誤りがあるようです。', 'The address may have changed or been mistyped.'), `<a class="btn" href="#/">${L('トップページへ', 'Go to the home page')}</a>`)}${contact()}` }),
  };
})();
