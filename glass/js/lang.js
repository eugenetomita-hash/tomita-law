/* two languages in one page: both are written, and the page shows one */
TL.L = (ja, en) => `<span lang="ja">${ja}</span><span lang="en">${en ?? ja}</span>`; TL.T = a => typeof a === 'string' ? a : TL.L(a[0], a[1]);
