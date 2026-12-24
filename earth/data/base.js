/* Shared by the three homepages: language switch, wording helpers and the firm's facts in one easy shape. */
(function () {
  const root = document.documentElement, q = new URLSearchParams(location.search).get('lang');
  let lang = q === 'en' ? 'en' : 'ja'; root.lang = lang; root.dataset.lang = lang;
  const subs = [];
  const N = window.N = {
    get lang() { return lang; },
    L: (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en}</span>`,
    T: p => N.L(p[0], p[1]),
    say: p => lang === 'ja' ? p[0] : p[1],
    plain: s => String(s).replace(/<[^>]+>/g, ''),
    onLang: f => subs.push(f),
    still: matchMedia('(prefers-reduced-motion:reduce)').matches,
    clamp: (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    ease: t => t * t * (3 - 2 * t),
    /* the six things people come for */
    ways: [
      { id: 'l', say: ['アメリカの拠点へ転勤します', 'transferring to our US office'] },
      { id: 'e', say: ['日系の米国法人で働きます', 'joining a Japanese-owned US company'] },
      { id: 'h', say: ['専門職として米国で採用されます', 'being hired in the US as a specialist'] },
      { id: 'j', say: ['アメリカで業務研修を受けます', 'training at a company in the US'] },
      { id: 'b', say: ['アメリカへ出張します', 'going to the US on business'] },
      { id: 'g', say: ['管理職として永住権を取ります', 'getting a green card as a manager'] },
    ],
    /* every step in order. "mine" = the client or the employee has something to do */
    steps(id) {
      const f = TL.visa[id].flow, use = id === 'e' ? f.slice(0, 1) : f;
      return use.flatMap(g => g.s).map(s => ({ ...s, mine: s.who === 'you' || (s.who !== 'us' && /面接|指紋/.test(s.t[0])) }));
    },
    fee: id => TL.c.fee[id],
    docs: id => TL.visa[id].docs,
    tel: `<a href="tel:${TL.c.tel}">${TL.c.phone}</a>`,
    foot: () => `<p class="legal">${N.L(TL.c.disclaimer.ja, TL.c.disclaimer.en)}</p><p class="mock">${N.L('これはデザイン案です。公式サイトは', 'This is a design mock-up. The official site is ')}<a href="https://www.tomitalaw.com/">tomitalaw.com</a>${N.L('です。', '.')}</p>`,
  };
  addEventListener('click', e => {
    const b = e.target.closest('[data-setlang]'); if (!b) return;
    lang = b.dataset.setlang; root.lang = lang; root.dataset.lang = lang;
    document.querySelectorAll('[data-setlang]').forEach(x => x.setAttribute('aria-pressed', x.dataset.setlang === lang)); subs.forEach(f => f());
  });
  N.langs = `<span class="langs"><button data-setlang="ja" aria-pressed="${lang === 'ja'}">日本語</button><button data-setlang="en" aria-pressed="${lang === 'en'}">English</button></span>`;
})();
