/* One page. Everything is drawn from words.js and visas.js, so Japanese and English always match. */
(function () {
  const w = TL.w, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let L = TL.lang();
  /* Japanese text gets Japanese brackets */
  const ja = s => L || typeof s !== 'string' ? s : s.replace(/\(([^()]*[\u3040-\u30ff\u4e00-\u9fff][^()]*)\)/g, '（$1）').replace(/([\u3040-\u30ff\u4e00-\u9fff])\(([^()]*)\)/g, '$1（$2）').replace(/([\u3040-\u30ff\u4e00-\u9fff]):(?=[\u3040-\u30ff\u4e00-\u9fff])/g, '$1：');
  const t = p => ja(Array.isArray(p) ? p[L] : p), plain = s => s.replace(/<[^>]+>/g, '');
  const STOPS = [[30.33, 48.15], [40.13, 35.89], [50, 32.76], [59.87, 35.89], [69.67, 48.15]], ARROW = '<svg class="ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>', CHECK = '<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8.400l3 3 6-6.600"/></svg>', CROSS = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/></svg>';
  const LA = 'America/Los_Angeles', JP = 'Asia/Tokyo';

  function hero() {
    return `<section class="hero"><h1>${t(w.hero.h)}</h1><p class="lead">${t(w.hero.s)}</p><p class="acts"><a class="btn dark" href="#book">${t(w.cta)}</a><a class="more" href="#visas">${t(w.hero.b)}${ARROW}</a></p>
      <div class="model"><picture><source media="(max-width:760px)" srcset="img/model-phone.webp" width="1400" height="1008"><img src="img/model.webp" width="3840" height="1653" alt="${t(w.hero.alt)}" fetchpriority="high"></picture>
      ${w.steps.map((s, i) => `<a class="flag" href="#step${i + 1}" style="left:${STOPS[i][0]}%;--to:${STOPS[i][1]}%"><b>${i + 1}</b><span>${t(s.f || s.t)}</span></a>`).join('')}<span class="place a">${t(w.hero.from)}</span><span class="place b">${t(w.hero.to)}</span></div></section>`;
  }
  const head = (h, s, id = '') => `<div class="head"><h2 ${id}>${t(h)}</h2>${s ? `<p>${t(s)}</p>` : ''}</div>`;
  const process = () => `<section id="process" class="sec">${head(w.process.h, w.process.s)}<ol class="steps">${w.steps.map((s, i) => `<li id="step${i + 1}"><img src="img/s${i + 1}.webp" width="960" height="720" alt="" loading="lazy"><b>${i + 1}</b><h3>${t(s.t)}</h3>${s.m ? `<p class="tm">${t(s.m)}</p>` : ''}<p>${t(s.d)}</p></li>`).join('')}</ol><div class="know"><div><h3>${t(w.know.a.h)}</h3><ul>${w.know.a.li.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><div><h3>${t(w.know.b.h)}</h3><ul>${w.know.b.li.map(x => `<li>${t(x)}</li>`).join('')}</ul></div><p class="go2">${w.know.more.map(m => `<a class="more" href="${m[0]}">${m[L + 1]}${ARROW}</a>`).join('')}</p></div></section>`;
  const fees = () => `<div class="fees"><h3>${t(w.fees.h)}</h3>${w.fees.g.map(g => `<div class="fg"><h4>${t(g[0])}</h4><ul>${g[1].map(r => `<li><a href="pages/${r[0]}.html"><b>${t(r[1])}</b><span>${t(r[2])}${r[4] ? `<small>${t(r[4])}</small>` : ''}</span><em>${r[3].replace('–', L ? '–' : '〜')}</em>${ARROW}</a></li>`).join('')}</ul></div>`).join('')}<p class="fnote">${t(w.fees.note)}</p></div>`;
  const notice = () => `<p class="notice"><time>${w.notice.d}</time><span>${t(w.notice.t)}</span><a class="more" href="#access">${t(w.notice.a)}${ARROW}</a></p>`;
  const visas = () => `<section id="visas" class="sec">${head(w.visas.h, w.visas.s)}<div class="tiles">${w.tiles.map(([k, n]) => `<button type="button" class="tile" data-visa="${k}"><img src="img/${k}.webp" width="1200" height="900" alt="" loading="lazy"><span class="nm"><strong>${t(n)}</strong><em>${t(TL.visa[k].code)}</em></span><span class="go">${ARROW}</span></button>`).join('')}</div>${fees()}</section>`;
  /* the dates in the sample always lie a little ahead: a briefing on a weekday, the interview a week later, never on a holiday */
  const ahead = (n, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + n); for (;;) { const m = d.getMonth() + 1, k = d.getDate(), x = d.getDay(); if (x === 0 || x === 6 || (m === 12 && k > 23) || (m === 1 && k < 5)) d.setDate(k + 1); else return d; } };
  const md = d => L ? `${MON[d.getMonth()]} ${d.getDate()}` : `${d.getMonth() + 1}月${d.getDate()}日`;
  function clients() {
    const c = w.clients, on = 3, brief = ahead(3), meet = ahead(7, brief); return `<section id="clients" class="sec">${head(c.h, c.s)}<div class="screen"><div class="bar"><span class="mk">${LOGO}</span><span>${t(c.case)}</span><i class="tag">${t(w.sample)}</i></div><div class="cols">
      <div><h3>${t(c.prog)}</h3><ol class="prog">${w.steps.map((s, i) => `<li class="${i < on ? 'ok' : i === on ? 'on' : ''}"><i>${i < on ? CHECK : i + 1}</i><span>${t(s.t)}</span><em>${(L ? c.aten : c.at)[i]}</em></li>`).join('')}</ol></div>
      <div><h3>${t(c.docs)}</h3><ul class="files">${c.files.map(f => `<li class="${f[2] ? 'ok' : ''}"><span>${f[L]}</span><em>${f[2] ? CHECK : ''}${t(f[2] ? c.ok : c.wait)}</em></li>`).join('')}</ul></div>
      <div class="next"><h3>${t(c.next)}</h3><p class="day">${md(meet)}</p><p class="what">${t(c.what)}</p><p>${t(c.where)}</p><p class="sub">${L ? `${md(brief)}, ${c.brief[1]}` : `${md(brief)} ${c.brief[0]}`}</p></div></div></div><div class="guides">${w.guides.map(g => `<div><h3>${t(g[0])}</h3><ul>${g[1].map(x => `<li><a href="pages/${x[0]}.html">${x[L + 1]}</a></li>`).join('')}</ul></div>`).join('')}</div></section>`;
  }
  const firm = () => `<section id="firm" class="sec">${head(w.firm.h)}<div class="about">${w.about.map(p => `<div><h3>${t(p[0])}</h3><p>${t(p[1])}</p></div>`).join('')}</div><div class="people" id="attorneys">${w.firm.p.map(p => `<article><img src="img/${p[0]}.jpg" width="720" height="720" alt="${p[L + 1]}" loading="lazy"><div><h3>${p[L + 1]}</h3><p class="role">${t(p[3])}</p><dl>${p[4].map(r => `<div><dt>${r[L * 2]}</dt><dd>${r[L * 2 + 1]}</dd></div>`).join('')}</dl></div><div class="bio"><p>${t(w.bios[p[0]].t)}</p><p class="ln"><a href="mailto:${w.bios[p[0]].mail}">${w.bios[p[0]].mail}</a>${w.bios[p[0]].l.map(x => `<a href="${x[0]}" target="_blank" rel="noopener noreferrer">${x[L + 1]}</a>`).join('')}</p></div></article>`).join('')}</div><div class="facts"><h3>${t(w.facts.h)}</h3><dl>${w.facts.r.map(r => `<div><dt>${t(r[0])}</dt><dd>${t(r[1])}</dd></div>`).join('')}</dl></div></section>`;
  const row = x => `<li><a href="${x[3]}"${/^http/.test(x[3]) ? ' target="_blank" rel="noopener noreferrer"' : ''}><time>${x[0]}</time><span>${x[L + 1]}</span></a></li>`, all = i => `<a class="more" href="${w.news.all[i][0]}">${w.news.all[i][L + 1]}${ARROW}</a>`;
  const news = () => `<section id="news" class="sec">${head(w.news.h, w.news.s)}<div class="news"><div><h3>${t(w.news.a)}</h3><ul>${TL.latest.news.map(row).join('')}</ul>${all(0)}</div><div><h3>${t(w.news.b)}</h3><ul>${TL.latest.video.map(row).join('')}</ul>${all(1)}</div><div><h3>${t(w.news.c)}</h3><ul>${TL.latest.blog.map(row).join('')}</ul>${all(2)}</div></div></section>`;

  /* booking: office hours in Los Angeles, shown in both time zones */
  const parts = (d, z) => Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: '2-digit' }).formatToParts(d).map(x => [x.type, x.value]));
  const WD = { Sun: ['日', 'Sun', 0], Mon: ['月', 'Mon', 1], Tue: ['火', 'Tue', 2], Wed: ['水', 'Wed', 3], Thu: ['木', 'Thu', 4], Fri: ['金', 'Fri', 5], Sat: ['土', 'Sat', 6] }, MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const inLA = (y, m, d, h, mi) => { for (const o of [8, 7]) { const x = new Date(Date.UTC(y, m - 1, d, h + o, mi)); if (+parts(x, LA).hour === h) return x; } };
  const dstr = p => L ? `${WD[p.weekday][1]}, ${MON[p.month - 1]} ${p.day}` : `${p.month}月${p.day}日（${WD[p.weekday][0]}）`, hm = p => `${+p.hour}:${p.minute}`;
  const B = { from: 0, day: 0, at: null, who: 0, sent: false };
  function days() { const o = [], n = parts(new Date(), LA); for (let i = 1; o.length < 8 && i < 40; i++) { const u = new Date(Date.UTC(+n.year, n.month - 1, +n.day + i)), wd = u.getUTCDay(), m = u.getUTCMonth() + 1, d = u.getUTCDate(); if (wd === 0 || wd === 6 || (!B.from && wd === 5) || (m === 12 && (d === 25 || d === 31)) || (m === 1 && d === 1)) continue; o.push((B.from ? [[9, 0], [10, 0], [11, 0], [13, 0], [14, 0], [15, 0], [16, 0]] : [[16, 0], [16, 30]]).map(h => inLA(u.getUTCFullYear(), m, d, ...h))); } return o; }
  function booking() {
    const b = w.book, D = days(), z = B.from ? LA : JP, S = D[B.day], sel = B.at === null ? null : S[B.at], row = (c, zone) => `<div><dt>${t(c)}</dt><dd>${sel ? `<span>${dstr(parts(sel, zone))}</span><b>${hm(parts(sel, zone))}</b>` : '<span>&nbsp;</span><b class="no">–:––</b>'}</dd></div>`;
    if (B.sent && sel) return asked(sel);
    return `<div class="seg" role="group">${b.from.map((f, i) => `<button type="button" data-from="${i}" aria-pressed="${i === B.from}">${t(f)}</button>`).join('')}</div>
      <div class="days">${D.map((s, i) => { const p = parts(s[0], z); return `<button type="button" data-day="${i}" aria-pressed="${i === B.day}" aria-label="${dstr(p)}"><small>${WD[p.weekday][L]}</small><b>${p.day}</b><small>${L ? MON[p.month - 1] : p.month + '月'}</small></button>`; }).join('')}</div>
      <div class="slots">${S.map((s, i) => `<button type="button" data-at="${i}" aria-pressed="${i === B.at}">${hm(parts(s, z))}</button>`).join('')}</div>
      <dl class="two">${B.from ? row(b.la, LA) + row(b.jp, JP) : row(b.jp, JP) + row(b.la, LA)}</dl>
      <div class="whom"><span>${t(w.ask.who)}</span>${w.firm.p.map((p, i) => `<button type="button" data-who="${i}" aria-pressed="${i === B.who}">${p[L + 1]}</button>`).join('')}</div>
      <button type="button" class="btn blue wide" data-send ${sel ? '' : 'disabled'}>${t(sel ? b.go : b.pick)}</button>`;
  }
  /* the request goes out from the visitor's own mail program, so nothing is sent without them seeing it */
  function asked(sel) {
    const a = w.ask, p = w.firm.p[B.who], at = z => { const x = parts(sel, z); return `${dstr(x)} ${hm(x)}`; };
    const body = [`${t(a.who)}: ${p[L + 1]}`, `${t(a.jp)}: ${at(JP)}`, `${t(a.la)}: ${at(LA)}`, '', t(a.lines)].join('\n');
    return `<div class="asked"><h3 tabindex="-1">${t(a.sum)}</h3><dl><div><dt>${t(a.jp)}</dt><dd>${at(JP)}</dd></div><div><dt>${t(a.la)}</dt><dd>${at(LA)}</dd></div><div><dt>${t(a.who)}</dt><dd>${p[L + 1]}</dd></div></dl><p>${t(a.note)}</p>
      <a class="btn blue wide" href="mailto:${w.bios[p[0]].mail}?subject=${encodeURIComponent(t(a.subj))}&body=${encodeURIComponent(body)}">${t(a.mail)}</a><button type="button" class="more" data-again>${t(a.back)}</button></div>`;
  }
  const book = () => `<section id="book" class="sec book"><div>${head(w.book.h, w.book.s)}<a class="tel" href="${w.tel}">${w.phone}</a><p class="hours">${t(w.book.hours)}<br>${t(w.book.loc)}</p></div><div class="card" id="cal">${booking()}</div></section>`;
  const access = () => `<section id="access" class="sec">${head(w.access.h)}<div class="house"><picture><source media="(max-width:760px)" srcset="img/office-phone.webp?v=3" width="1400" height="1008"><img src="img/office.webp?v=3" width="2400" height="1000" alt="${t(w.access.alt)}" loading="lazy"></picture><span class="flag r"><b>${t(w.access.room)}</b><span>${t(w.access.us)}</span></span><span class="flag p"><b>${t(w.access.park)}</b><span>${t(w.access.visit)}</span></span></div><div class="addr"><p>11835 W. Olympic Blvd., Suite 540E<br>Los Angeles, CA 90064</p><a class="more" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=11835+W+Olympic+Blvd+Los+Angeles+CA+90064">${t(w.access.map)}${ARROW}</a></div><h3 class="wayh">${t(w.way.h)}</h3><ol class="way">${w.way.li.map(x => `<li><img src="img/office/${x[0]}.jpg" width="560" height="560" alt="" loading="lazy"><h4>${t(x[1])}</h4><p>${t(x[2])}</p></li>`).join('')}</ol></section>`;

  /* one visa, like the data sheet of a product */
  const yr = s => t(s.n), spans = v => v.span.slice(0, 2).map(s => `<div class="span"><p><b>${t(s.name)}</b><span>${t(s.total)}</span></p><div class="track" style="--f:${s.frac || 1}">${s.segs.map((g, i) => `<i style="flex:${g.w}" class="${s.open && i === s.segs.length - 1 ? 'open' : ''}"><b>${yr(g)}</b><em>${t(g.l)}</em></i>`).join('')}</div></div>`).join('');
  function sheet(k) {
    const v = TL.visa[k], tl = w.tiles.find(x => x[0] === k), S = w.sheet, d = $('.sheet');
    const flow = v.flow.map(f => `${f.t ? `<h4>${t(f.t)}</h4>` : ''}<ol class="flow">${f.s.map(s => `<li class="${s.who}"><em>${t(S.who[s.who] || ['', ''])}</em><span>${t(s.t)}</span><i>${s.time ? t(s.time) : ''}</i></li>`).join('')}</ol>`).join('');
    const cond = a => `<ul class="cond">${a.map(c => `<li>${CHECK}<span>${t(c).replace(/\d+か月(以内)?/g, '<span class="nb">$&</span>')}</span></li>`).join('')}</ul>`;
    const fee = g => `<h4>${t(g.t)}</h4><table${g.cols ? ' class="duo"' : ''}>${g.cols ? `<tr><td></td>${g.cols.map(c => `<th scope="col">${t(c)}</th>`).join('')}</tr>` : ''}${g.rows.map(r => `<tr><th scope="row">${ja(r[L])}</th>${r.slice(2).map(x => `<td>${t(x)}</td>`).join('')}</tr>`).join('')}</table>`;
    d.innerHTML = `<div class="xx"><span class="code">${t(v.code)}</span><button type="button" class="x" data-close aria-label="${t(w.close)}">${CROSS}</button></div><div class="hd"><img src="img/${k}.webp" width="1200" height="900" alt=""><div><h2 id="sheet-name">${t(v.name)}</h2><p>${t(v.lead)}</p></div></div>
      <dl class="spec">${tl[2].map(r => `<div><dt>${r[L * 2]}</dt><dd>${r[L * 2 + 1]}</dd></div>`).join('')}</dl><div class="bd">${v.span ? spans(v) : ''}${v.snote ? `<p class="sn">${t(v.snote)}</p>` : ''}
      <h3>${t(S.cond)}</h3>${v.cond[0].items ? v.cond.map(g => `<h4>${t(g.t)}</h4>${cond(g.items)}`).join('') : cond(v.cond)}${v.cnote ? `<p class="sn">${t(v.cnote)}</p>` : ''}
      <h3>${t(S.flow)}</h3>${flow}
      <details><summary>${t(S.fees)}</summary>${v.fees.map(fee).join('')}${v.fnote ? `<ul class="note">${v.fnote.map(n => `<li>${t(n).replace(/[HL]-1B?/g, '<span class="nb">$&</span>')}</li>`).join('')}</ul>` : ''}</details>
      <details><summary>${t(S.docs)}</summary>${v.docs.map(g => `<h4>${t(g.t)}</h4><ul class="list">${g.items.map(i => `<li>${t(i)}</li>`).join('')}</ul>`).join('')}</details></div>
      <p class="end"><a class="btn dark" href="#book" data-close>${t(w.cta)}</a><a class="more" href="pages/${TL.page[k]}.html">${t(w.side.pop)}${ARROW}</a></p>`;
    d.showModal(); d.scrollTop = 0; $('.x', d).focus({ preventScroll: true });
  }

  function draw() { document.documentElement.lang = L ? 'en' : 'ja'; document.title = L ? 'Tomita Law Office: US visas for Japanese companies (mock-up)' : '冨田法律事務所 | 日系企業の米国ビザ・永住権（デザイン案）'; TL.top(L); $('#main').innerHTML = hero() + notice() + process() + visas() + clients() + firm() + news() + book() + access(); TL.foot(L); }
  const cal = () => { $('#cal').innerHTML = booking(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'), d = $('.sheet'); if (e.target === d) return d.close(); if (!b) return; const q = b.dataset;
    if (q.lang) { L = +q.lang; TL.keep(L); const y = scrollY; draw(); scrollTo(0, y); $(`[data-lang="${L}"]`).focus({ preventScroll: true }); }
    else if (q.visa) sheet(q.visa); else if ('close' in q) d.close();
    else if (q.from) { B.from = +q.from; B.at = null; cal(); $(`[data-from="${B.from}"]`).focus(); } else if (q.day) { B.day = +q.day; B.at = null; cal(); $(`[data-day="${B.day}"]`).focus({ preventScroll: true }); } else if (q.at) { B.at = +q.at; cal(); $(`[data-at="${B.at}"]`).focus({ preventScroll: true }); }
    else if (q.who) { B.who = +q.who; cal(); $(`[data-who="${B.who}"]`).focus({ preventScroll: true }); }
    else if ('send' in q) { B.sent = true; cal(); $('.asked h3').focus({ preventScroll: true }); } else if ('again' in q) { B.sent = false; cal(); }
  });
  draw(); if (location.hash) requestAnimationFrame(() => { const x = document.getElementById(location.hash.slice(1)); x && x.scrollIntoView(); });
  TL.plain = plain;
})();
