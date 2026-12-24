/* Three pieces of the pages: the boarding pass of a case, the hours in Los Angeles and in Tokyo, and the water at the end of the home page. */
(function () {
  const { L, T, c, w } = TL;
  /* a real bar code (Code 39). It says TOMITA LAW */
  const C39 = { '*': 'nwnnwnwnn', T: 'nnnnwnwwn', O: 'wnnnwnnwn', M: 'wnwnnnnwn', I: 'nnwnnwwnn', A: 'wnnnnwnnw', L: 'nnwnnnnww', W: 'wwwnnnnnn', ' ': 'nwwnnnwnn' };
  const bars = s => { let x = 0, r = ''; for (const ch of `*${s}*`) { [...C39[ch]].forEach((e, i) => { const n = e === 'w' ? 2.6 : 1; if (i % 2 === 0) r += `M${x.toFixed(1)} 0h${n}v10h-${n}z`; x += n; }); x += 1; } return `<svg class="bars" viewBox="0 0 ${(x - 1).toFixed(1)} 10" preserveAspectRatio="none" aria-hidden="true"><path d="${r}"/></svg>`; };
  const mark = '<svg viewBox="0 0 296 298" aria-hidden="true"><path d="M77.500 283L13.750 283L13.750 15L281.500 15L281.500 283L119.750 283L119.750 127L69.750 127L69.750 71L225.750 71L225.750 127L175.750 127L175.750 240.500" fill="none" stroke="currentColor" stroke-width="27.500"/></svg>';

  /* o: now (step, from 0), visa, day (of the interview), docs [received, all], next [day, what, days left] */
  TL.pass = o => { const at = i => 8 + i * 21; return `<div class="pass"><div class="pm"><p class="band">${mark}<b>TOMITA LAW OFFICE</b><span>${L('お手続きパス', 'Case pass')}</span></p>
    <div class="trip"><p><b>TYO</b>${L('東京', 'Tokyo')}</p><div class="fly" style="--to:${at(o.now)}%"><i class="ln"></i><i class="go"></i>${w.steps.map((s, i) => `<i class="s${i < o.now ? ' ok' : i === o.now ? ' now' : ''}" style="left:${at(i)}%"></i>`).join('')}<i class="pl8"></i></div><p><b>LAX</b>${L('ロサンゼルス', 'Los Angeles')}</p></div>
    <dl><div><dt>${L('ビザ', 'Visa')}</dt><dd>${T(o.visa)}</dd></div><div><dt>${L(`ステップ ${o.now + 1} / 5`, `Step ${o.now + 1} of 5`)}</dt><dd>${T(w.steps[o.now].t)}</dd></div><div><dt>${L('書類', 'Documents')}</dt><dd class="dc">${L(`${o.docs[0]} / ${o.docs[1]}`, `${o.docs[0]} of ${o.docs[1]}`)}<span aria-hidden="true">${Array.from({ length: o.docs[1] }, (_, i) => `<i${i < o.docs[0] ? ' class="ok"' : ''}></i>`).join('')}</span></dd></div><div><dt>${L('面接', 'Interview')}</dt><dd>${T(o.day)}</dd></div></dl></div>
    <div class="ps"><p class="band">${L('次の予定', 'Next')}</p><div><b class="dy">${T(o.next[0])}</b><p>${T(o.next[1])}</p><p class="lf">${o.next[2]}</p></div>${bars('TOMITA LAW')}</div></div>`; };
  /* the plane flies to its place when the pass comes into view */
  TL.bindPass = v => v.querySelectorAll('.pass').forEach(p => { if (!TL.motion.on || !window.IntersectionObserver) return p.classList.add('in'); const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { p.classList.add('in'); io.disconnect(); } }, { threshold: .45 }); io.observe(p); });

  /* the hours of the office, read in both cities. The same moment is always at the same place on the line */
  const LA = 'America/Los_Angeles', JP = 'Asia/Tokyo', parts = (z, d) => { const f = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).map(x => [x.type, +x.value])); return { h: f.hour, m: f.minute, u: Date.UTC(f.year, f.month - 1, f.day, f.hour, f.minute) }; };
  const clock = (h, m) => { h = (h + 24) % 24; const p = m === undefined ? '' : ':' + String(m).padStart(2, '0'), q = h % 12 || 12; return L(m === undefined ? `${h < 12 ? '午前' : '午後'}${h % 12}時` : `${h < 12 ? '午前' : '午後'}${h % 12}${p}`, `${q}${p} ${h < 12 ? 'am' : 'pm'}`); };
  const times = () => { const d = new Date(), a = parts(LA, d), b = parts(JP, d), gap = Math.round((b.u - a.u) / 36e5), x = h => (h / 24 * 100).toFixed(2) + '%', tick = (h, s) => `<span style="left:${x(h)}">${clock(h + s)}</span>`;
    return `<div class="hc"><p>${L('ロサンゼルス', 'Los Angeles')}<b>${clock(a.h, a.m)}</b></p><p>${L('東京', 'Tokyo')}<b>${clock(b.h, b.m)}</b></p></div><div class="hl" aria-hidden="true"><div class="tk">${tick(9, 0)}${tick(17, 0)}</div><div class="tr"><i style="left:${x(9)};width:${x(3)}"></i><i style="left:${x(13)};width:${x(4)}"></i><u style="left:${x(a.h + a.m / 60)}"></u></div><div class="tk">${tick(9, gap)}${tick(17, gap)}</div></div><p class="lg"><span><i></i>${L('受付時間', 'Office open')}</span><span><i class="n"></i>${L('いま', 'Now')}</span></p><p class="hn">${L(`日本時間では、午前${(9 + gap) % 24}時から午前${(17 + gap) % 24}時までです。`, `In Japan, that is ${(9 + gap) % 24} am to ${(17 + gap) % 24} am.`)}</p>`; };
  TL.hours = () => `<div class="hours">${times()}</div>`;
  TL.bindHours = v => { const el = v.querySelector('.hours'); if (!el) return; const t = setInterval(() => el.isConnected ? el.innerHTML = times() : clearInterval(t), 20000); };

  /* the end of the home page: under the water */
  TL.deep = () => `<section class="deep" id="call"><canvas aria-hidden="true"></canvas><div class="w"><div><h2>${L('ご相談ください。', 'Talk to us.')}</h2><p class="tel1"><a href="tel:${c.tel}">${c.phone}</a></p><p>${L(c.hours.ja, c.hours.en)}</p><p class="go2"><a class="btn" href="#/contact">${L('お問い合わせ', 'Contact us')}</a></p></div>${TL.hours()}</div></section>`;
  TL.bindDeep = v => { const el = v.querySelector('.deep'); if (el) new TL.Deep(el); };
})();
