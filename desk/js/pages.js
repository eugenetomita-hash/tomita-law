/* What each page contains. */
(function () {
  const { c, w, L, T } = TL, V = TL.visa, out = 'target="_blank" rel="noopener"', map = 'https://www.google.com/maps/search/?api=1&query=11835%20W%20Olympic%20Blvd%20Suite%20540E%2C%20Los%20Angeles%2C%20CA%2090064';
  const code = v => typeof v.code === 'string' ? v.code : L(v.code[0], v.code[1]), feeOf = id => w.fee[id] || c.fee[id], nb = s => s.replace(/[A-Z]+-[0-9]+/g, '<span class="nb">$&</span>');
  const talk = `<a class="btn" href="#/contact">${L('相談する', 'Contact us')}</a>`;
  const head = (t, p = '', side = '') => `<section class="w hd${side ? ' with' : ''}"><div><h1>${t}</h1>${p ? `<p class="sub">${p}</p>` : ''}</div>${side}</section>`;
  const sec = (id, h, body, cls = '') => `<section class="w sec ${cls}" id="${id}"><h2>${h}</h2>${body}</section>`, half = (id, h, body, cls = '') => sec(id, h, `<div class="bd">${body}</div>`, 'half ' + cls);
  const amount = r => r.slice(2).map(a => `<td>${a}</td>`).join('');

  const photo = p => `<img class="face" src="img/${p.id}.jpg" alt="${p.en}" width="720" height="720">`;
  const newsRow = n => `<li><a href="#/news/${n.id}"><time>${n.date}</time><span>${T(n.t)}</span></a></li>`;
  const route = () => `<div class="route2"><div><h3>${L('お車で', 'By car')}</h3><ol>${c.access.car.map((a, i) => `<li><b>${i + 1}</b>${L(a[1], a[2])}</li>`).join('')}</ol></div><div><h3>${L('徒歩で', 'On foot')}</h3><ol>${c.access.foot.map(a => `<li><b>A</b>${L(a[1], a[2])}</li>`).join('')}</ol></div></div>`;
  const drive = () => `<div class="shots"><ol>${c.access.car.map((a, i) => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>${i + 1}</b>${L(a[1], a[2])}</p></li>`).join('')}</ol></div>`;
  const still = id => `<img class="still" src="img/visa/${id}.webp" alt="" width="1200" height="800">`;

  /* a tool: words on the left, its thing on the desk on the right */
  const tool = (h, sub, body, cls = '') => `<section class="tool ${cls}"><div class="pane"><h1>${h}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}${body}</div></section>`;
  const kinds = [['l', 'L-1', 'L-1'], ['l-blanket', 'ブランケットL', 'Blanket L'], ['e', 'E-1 / E-2', 'E-1 / E-2'], ['h', 'H-1B', 'H-1B'], ['j', 'J-1', 'J-1'], ['b', 'B-1', 'B-1'], ['b-work', 'B-1 短期就労', 'B-1 work'], ['b-training', 'B-1 研修', 'B-1 training'], ['g', '永住権', 'Green card']];
  const saved = () => JSON.parse(TL.store.get('tl-ticks') || '{}'), codeOf = id => typeof V[id].code === 'string' ? V[id].code : TL.plain(V[id].code[TL.lang === 'ja' ? 0 : 1]);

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

  TL.pages = {
    home: () => ({ stage: 'home',
      html: `<section class="open"><div class="w"><h1>${T(w.h1)}</h1><p class="sub">${T(w.sub)}</p></div></section>
      <div class="sheet"><nav class="w jobs">${DESK.names.map(n => `<a href="#/${n[0]}">${L(n[1], n[2])}</a>`).join('')}</nav>
      <section class="visas" id="visas"><h2 class="w">${T(w.pick)}</h2><ul class="w">${w.ways.map(x => { const f = feeOf(x[0]), v = V[x[0]]; return `<li><a href="#/visa/${x[0]}">${still(x[0])}<h3>${L(x[1], x[2])}</h3><p class="cd">${code(v)}</p><p class="fe">${L(f[0], f[1])} ${f[2]}</p></a></li>`; }).join('')}</ul></section>
      <section class="w folk"><h2>${L('弁護士', 'Attorneys')}</h2><div class="two">${c.people.map(p => `<a href="#/about/-/${p.id}">${photo(p)}<div><h3>${L(p.ja.join(' '), p.en)}</h3><p>${L(p.rja, p.ren)}</p><p>${p.id === 'tomita' ? L('1998年 カリフォルニア州弁護士資格<br>2001年 当事務所を開設', 'California attorney since 1998<br>Opened this office in 2001') : L('ミシガン大学ロースクール卒業<br>米国移民法弁護士協会メンバー', 'University of Michigan Law School<br>Member, American Immigration Lawyers Association')}</p></div></a>`).join('')}</div></section>
      <section class="wash pad" id="where"><div class="w"><h2>${L('事務所への行き方', 'Find us')}</h2>${drive()}<p class="after">${c.address.join(', ')}　<a href="${map}" ${out}>${L('Googleマップで開く', 'Open in Google Maps')}</a></p></div></section>
      <section class="w duo"><div><h2>${L('ニュース', 'News')}</h2><ul class="rows">${TL.news.slice(0, 4).map(newsRow).join('')}</ul></div><div><h2>${L('お手続き中のお客様へ', 'Current clients')}</h2><ul class="rows">${TL.guides.slice(0, 4).map(g => `<li><a href="#/clients/${g.id}"><span>${T(g.t)}</span></a></li>`).join('')}</ul></div></section></div>` }),

    /* passport: one question at a time, then the visa is placed on the page */
    find: (a, b) => {
      const back = (h, x) => `<p class="back"><a href="${h}">${x}</a></p>`, wrap = (n, h, sub, body, f) => ({ stage: 'find', title: [w.go[0], w.go[1]], html: tool(h, sub, body, 'ask1').replace('<h1>', `${n ? `<p class="count">${n}</p>` : ''}<h1>`), ready: () => DESK.stamp(f) });
      if (!a || !w.ask[a]) return wrap('1 / 2', L('米国へ行く目的は?', 'What is the person going to the US to do?'), '', `<ul class="opts">${w.ways.map(x => `<li><a href="#/find/${x[0]}">${L(x[1], x[2])}</a></li>`).join('')}</ul>`, null);
      const q = w.ask[a]; if (!b) return wrap('2 / 2', T(q.q), q.n ? T(q.n) : '', `<ul class="opts">${q.a.map((x, i) => `<li><a href="#/find/${a}/${i + 1}">${T(x[0])}</a></li>`).join('')}</ul>${back('#/find', L('前の質問に戻る', 'Back to the last question'))}`, null);
      const r = q.a[+b - 1]; if (!r) return null; const id = r[1], again = back('#/find', L('最初からやり直す', 'Start again'));
      if (!id) return wrap('', L('まず、ご相談ください。', 'Please talk to us first.'), L('別のビザが合うかもしれません。', 'A different visa may fit.'), `<p class="go2">${talk}<a class="btn line" href="tel:${c.tel}">${c.phone}</a></p>${again}`, null);
      const f = feeOf(id), v = V[id]; return wrap('', L(`${v.nav}が合いそうです。`, `${v.nav} looks like a fit.`), T(v.name), `<dl class="mini"><div><dt>${L(f[0], f[1])}</dt><dd>${f[2]}</dd></div><div><dt>${L('期間', 'How long')}</dt><dd>${T(w.span[id])}</dd></div></dl><p class="go2"><a class="btn" href="#/visa/${id}">${L(`${v.nav}のページへ`, `See ${v.nav}`)}</a><a class="btn line" href="#/list/${id}">${L('必要書類を見る', 'See the documents')}</a></p><p class="fine">${L('これは一般的な目安で、法律のアドバイスではありません。ほかにも条件があります。', 'This is a general guide, not legal advice. Other conditions apply.')}</p>${again}`, ja => [codeOf(id), TL.plain(v.name[ja ? 0 : 1]), w.span[id][ja ? 0 : 1]]);
    },

    /* folder: the documents for one visa */
    list: id => {
      id = Object.hasOwn(V, id) ? id : 'l'; const v = V[id]; let n = 0; const names = v.docs.flatMap(g => g.items), keys = v.docs.flatMap((g, gi) => g.items.map((_, i) => `${id}-${gi}-${i}`));
      return { stage: 'list', title: ['必要書類', 'Documents'], html: tool(L('必要書類', 'Documents'), '', `<nav class="tabs2" aria-label="${TL.lang === 'ja' ? 'ビザの種類' : 'Visa type'}">${kinds.map(k => `<a href="#/list/${k[0]}"${k[0] === id ? ' aria-current="page"' : ''}>${L(k[1], k[2])}</a>`).join('')}</nav>
        <div class="meter"><p aria-live="polite" data-n></p><i><b></b></i></div>${v.docs.map(g => `<h2>${T(g.t)}</h2><ul class="checks">${g.items.map(d => `<li><label><input type="checkbox" data-i="${n++}"><span>${T(d)}</span></label></li>`).join('')}</ul>`).join('')}
        <p class="go2"><button class="btn line" type="button" data-print>${L('リストを印刷する', 'Print this list')}</button><a class="btn line" href="#/visa/${id}">${L(`${v.nav}のページへ`, `See ${v.nav}`)}</a></p><p class="fine">${L('チェックは、このブラウザに保存されます。', 'Your ticks are saved in this browser.')}</p>`),
        ready(el) { const on = saved(), all = [...el.querySelectorAll('[data-i]')], tally = () => { const k = all.filter(x => x.checked).length; el.querySelector('[data-n]').textContent = `${k} / ${all.length}`; el.querySelector('.meter b').style.width = k / all.length * 100 + '%'; }; all.forEach(x => { const i = +x.dataset.i; x.checked = !!on[keys[i]]; x.addEventListener('change', () => { const s = saved(); x.checked ? s[keys[i]] = 1 : delete s[keys[i]]; TL.store.set('tl-ticks', JSON.stringify(s)); tally(); DESK.tick(i, x.checked); }); }); tally(); const put = () => DESK.docs({ code: codeOf(id), name: v.name }, names.map(d => TL.plain(d[TL.lang === 'ja' ? 0 : 1])), all.map(x => x.checked)); put(); this.words = put; el.querySelector('[data-print]').addEventListener('click', () => print()); } };
    },

    /* two models: who owns the company, and how long the person worked abroad */
    compare: () => ({ stage: 'compare', title: ['EビザとLビザの比較', 'Compare E and L'],
      html: tool(L('EビザとLビザの比較', 'Compare E and L'), L('つまみを動かしてください。', 'Move the sliders.'), `<div class="slide"><label for="sh">${L('会社の株主のうち、日本国籍の割合', 'Japanese ownership of the company')}</label><output data-o="e"></output><input id="sh" type="range" min="0" max="100" step="10" value="50"><p data-r="e" aria-live="polite"></p></div>
        <div class="slide"><label for="mo">${L('過去3年のうち、米国外の関連会社で働いた期間', 'Time at an affiliate outside the US, in the past three years')}</label><output data-o="l"></output><input id="mo" type="range" min="0" max="12" step="1" value="12"><p data-r="l" aria-live="polite"></p></div>
        <table class="vs"><thead><tr><td></td><th scope="col">${L('Eビザ', 'E visa')}</th><th scope="col">${L('Lビザ', 'L visa')}</th></tr></thead><tbody>
        <tr><th scope="row">${L('会社', 'Company')}</th><td>${L('日本国籍の株主が50%以上', 'At least 50% Japanese-owned')}</td><td>${L('日米などの関連会社', 'Affiliates in and outside the US')}</td></tr>
        <tr><th scope="row">${L('赴任する方', 'Employee')}</th><td>${L('日本国籍。管理職かスペシャリスト', 'Japanese national. Manager or specialist')}</td><td>${L('国籍は問わない。管理職かスペシャリスト', 'Any nationality. Manager or specialist')}</td></tr>
        <tr><th scope="row">${L('申請先', 'Where to apply')}</th><td>${L('大使館に直接', 'Directly at the embassy')}</td><td>${L('移民局、その後に大使館', 'USCIS, then the embassy')}</td></tr>
        <tr><th scope="row">${L('最初の期間', 'First visa')}</th><td>${T(w.span.e).replace('新規 ', '').replace('First visa: ', '')}</td><td>${T(w.span.l).replace('新規 ', '').replace('First visa: ', '')}</td></tr>
        <tr><th scope="row"></th><td><a href="#/visa/e">${L('E-1・E-2の詳細', 'See E-1 and E-2')}</a></td><td><a href="#/visa/l">${L('L-1の詳細', 'See L-1')}</a></td></tr></tbody></table><p class="fine">${L('ほかにも条件があります。個別のケースは、ご相談ください。', 'Other conditions apply. Please ask us about your case.')}</p>`),
      ready(el) { const e = el.querySelector('#sh'), l = el.querySelector('#mo'), set = (k, o, ok, a, b) => { el.querySelector(`[data-o=${k}]`).innerHTML = o; const r = el.querySelector(`[data-r=${k}]`); r.className = ok ? 'yes' : ''; r.innerHTML = ok ? a : b; }, run = () => { const s = +e.value, m = +l.value; e.style.setProperty('--v', s + '%'); l.style.setProperty('--v', m / 12 * 100 + '%'); set('e', s + '%', s >= 50, L('Eビザのこの条件を満たします。', 'Meets this condition for an E visa.'), L('Eビザには50%以上が必要です。', 'An E visa needs at least 50%.')); set('l', m === 12 ? L('1年以上', '1 year or more') : L(`${m}か月`, `${m} month${m === 1 ? '' : 's'}`), m === 12, L('L-1のこの条件を満たします。', 'Meets this condition for an L-1.'), L('L-1には1年以上が必要です。', 'An L-1 needs at least one year.')); DESK.share(s); DESK.months(m); }; e.addEventListener('input', run); l.addEventListener('input', run); run(); } }),

    /* book: the answer is on the page */
    ask: id => ({ stage: 'ask', title: ['よくある質問', 'Questions'],
      html: tool(L('何をお探しですか?', 'What are you looking for?'), '', `<label class="seek"><span class="hid">${L('質問をさがす', 'Search the questions')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg><input type="search" autocomplete="off"></label><ul class="faq">${TL.faq.map((q, i) => `<li><details name="faq" data-q="${i}"><summary><h2>${T(q.q)}</h2><i></i></summary><div><p>${T(q.a)}</p><p><a href="${q.go[0]}">${L(q.go[1], q.go[2])}</a></p></div></details></li>`).join('')}</ul><p class="none" hidden>${L('見つかりませんでした。お電話でもお答えします。', 'Nothing matches. You can also call us.')}</p><p class="go2">${talk}</p>`),
      ready(el) { const box = el.querySelector('input'), li = [...el.querySelectorAll('.faq li')], nf = s => TL.plain(s).normalize('NFKC').toLowerCase().replace(/[\s\-‐()]/g, ''); box.addEventListener('input', () => { const k = nf(box.value); let n = 0; li.forEach((x, i) => { const q = TL.faq[i], on = !k || nf(q.q.join('') + q.a.join('') + q.k).includes(k); x.hidden = !on; n += on; }); el.querySelector('.none').hidden = !!n; }); el.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) DESK.ask(TL.faq[+d.dataset.q]); })); el.querySelector('details').open = true; } }),

    visa: id => {
      const v = Object.hasOwn(V, id) ? V[id] : null; if (!v) return null; const f = feeOf(id), base = `#/visa/${id}/`, two = id === 'e', ja = typeof v.code === 'string' ? v.code : v.code[0], en = typeof v.code === 'string' ? v.code : v.code[1];
      return { title: [ja + ' ' + v.name[0], en + ' ' + v.name[1]],
        html: `${v.sibs ? `<nav class="w sibs">${v.sibs.map(s => `<a href="#/visa/${s[0]}"${s[0] === id ? ' aria-current="page"' : ''}>${L(s[1], s[2])}</a>`).join('')}</nav>` : ''}
        <section class="vhead${v.sibs ? ' hassib' : ''}"><div class="vt"><h1>${code(v)}</h1><p class="nm">${T(v.name)}</p><p class="sub">${T(v.lead)}</p></div>${still(id)}</section>
        <section class="wash"><div class="w facts big"><div><p>${L(f[0], f[1])}</p><b>${f[2]}</b><a href="${base}cost">${L('料金の内訳', 'All fees')}</a></div><div><p>${L('期間', 'How long')}</p><b>${T(w.span[id])}</b><a href="${base}time">${L('更新と上限', 'Renewals and limits')}</a></div><div><p>${L('必要書類', 'Documents')}</p><b>${L(`${v.docs.reduce((n, g) => n + g.items.length, 0)}点`, `${v.docs.reduce((n, g) => n + g.items.length, 0)} items`)}</b><a href="${base}docs">${L('一覧を見る', 'See the list')}</a></div></div></section>
        ${sec('steps', L('お手続きの流れ', 'Who does what'), `${two ? `<div class="tabs" role="group">${v.flow.map((g, i) => `<button type="button" data-flow="${i}" aria-pressed="${!i}">${T(g.t)}</button>`).join('')}</div>` : ''}<div data-lanes>${lanes(two ? [{ s: v.flow[0].s }] : v.flow)}</div>${v.flownote ? `<p class="fine">${T(v.flownote)}</p>` : ''}`)}
        ${half('who', L('申請できる方', 'Who can apply'), cond(v) + (v.cnote ? `<p class="fine">${T(v.cnote)}</p>` : ''))}
        ${half('time', L('有効期間', 'How long it lasts'), span(v))}
        ${half('cost', L('料金', 'Fees'), (v.news ? `<p class="note"><a href="#/news/${v.news[0]}">${L(v.news[1], v.news[2])}</a></p>` : '') + fees(v))}
        <section class="wash pad" id="docs"><div class="w"><h2>${L('必要書類', 'Documents')}</h2><div class="dl">${v.docs.map(g => `<div><h3>${T(g.t)}</h3><ul>${g.items.map(d => `<li>${T(d)}</li>`).join('')}</ul></div>`).join('')}</div><p class="go2"><a class="btn" href="#/list/${id}">${L('チェックリストを使う', 'Use the checklist')}</a></p></div></section>
        <section class="w others"><h2>${L('ほかのビザ', 'Other visas')}</h2><ul>${Object.entries(V).filter(([k, x]) => !x.of && k !== id && k !== v.of).map(([k, x]) => `<li><a href="#/visa/${k}">${still(k)}<span>${x.nav}</span></a></li>`).join('')}</ul></section>`,
        ready(el) { el.querySelectorAll('[data-flow]').forEach(b => b.addEventListener('click', () => { el.querySelectorAll('[data-flow]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); el.querySelector('[data-lanes]').innerHTML = lanes([{ s: v.flow[+b.dataset.flow].s }]); TL.wire(); })); } };
    },

    process: () => ({ stage: 'process', title: ['お手続きの流れ', 'Steps'],
      html: tool(L('お手続きは、5つのステップ。', 'Five steps.'), L(c.stepsNote.ja, c.stepsNote.en), `<ol class="five">${c.steps.map((s, i) => `<li><button type="button" data-step="${i}" aria-pressed="${!i}"><b>${i + 1}</b><span><strong>${L(s.ja, s.en)}</strong><small>${T(w.steps[i].d)}</small></span></button></li>`).join('')}</ol><h2>${L('先にご相談ください', 'Tell us first if')}</h2><ul class="ok dotted">${TL.askfirst.map(x => `<li><span>${T(x)}</span></li>`).join('')}</ul><p class="go2"><a class="btn" href="#/list">${L('必要書類を見る', 'See the documents')}</a></p>`),
      ready(el) { const b = [...el.querySelectorAll('[data-step]')], go = i => { b.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); DESK.step(i); }; b.forEach((x, i) => { x.addEventListener('click', () => go(i)); x.addEventListener('pointerenter', e => e.pointerType === 'mouse' && go(i)); x.addEventListener('focus', () => go(i)); }); go(0); } }),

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
      html: `${head(L('事務所への行き方', 'Find us'), `${c.address.join(', ')}　<a href="${map}" ${out}>${L('Googleマップで開く', 'Open in Google Maps')}</a>`)}
      <section class="w shots"><h2>${L('お車で', 'By car')}</h2><ol>${c.access.car.map((a, i) => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>${i + 1}</b>${L(a[1], a[2])}</p></li>`).join('')}</ol><h2>${L('徒歩で', 'On foot')}</h2><ol>${c.access.foot.map(a => `<li><img src="img/${a[0]}.jpg" alt="" width="560" height="560" loading="lazy"><p><b>A</b>${L(a[1], a[2])}</p></li>`).join('')}</ol></section>` }),

    contact: () => ({ stage: 'contact', title: ['お問い合わせ', 'Contact us'],
      html: tool(L('お問い合わせ', 'Contact us'), L(c.contact.body.ja, c.contact.body.en), `<p class="call"><a href="tel:${c.tel}">${c.phone}</a></p><dl class="yrs"><div><dt>${L('時間', 'Hours')}</dt><dd>${L(c.hours.ja, c.hours.en)}</dd></div><div><dt>Fax</dt><dd>${c.fax}</dd></div><div><dt>${L('住所', 'Address')}</dt><dd>${c.address.join('<br>')}<br><a href="#/office">${L('行き方を見る', 'How to get here')}</a></dd></div></dl>`) }),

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
