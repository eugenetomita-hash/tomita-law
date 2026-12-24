/* Wording for the header, home page and contact block. Facts come from tomitalaw.com (read 2026-12-23).
   ja = Japanese, en = English. Nothing here is invented: no client names, no success rates. */
window.TL = window.TL || {};
TL.c = {
  firm: { ja: '冨田法律事務所', en: 'Tomita Law Office PC' },
  phone: '(310) 324-6890',
  tel: '+13103246890',
  fax: '(310) 324-6902',
  address: ['11835 W. Olympic Blvd., Suite 540E', 'Los Angeles, CA 90064'],
  hours: { ja: '午前9時〜午後5時(正午〜午後1時は昼休み)', en: '9 am to 5 pm, closed noon to 1 pm' },

  nav: [
    ['#/visas', '取扱いビザ', 'Visas'],
    ['#/process', 'お手続きの流れ', 'Process'],
    ['#/fees', '料金', 'Fees'],
    ['#/about', '弁護士紹介', 'Attorneys'],
    ['#/news', 'ニュース', 'News'],
    ['#/access', 'アクセス', 'Finding us'],
    ['#/clients', 'お手続き中のお客様へ', 'Current clients'],
  ],
  cta: ['ご相談・お問い合わせ', 'Contact us'],

  lead: {
    ja: '冨田法律事務所は、米国移民法を専門に、在米日系企業の就労ビザ・永住権の手続きと、コンプライアンスを支える法律事務所です。',
    en: 'Tomita Law Office handles work visas, green cards and immigration compliance for Japanese companies in the United States.',
  },
  greeting: {
    title: { ja: ['社内のビザ部門の', 'ような存在に。'], en: ['Like a visa department', 'inside your company.'] },
    body: {
      ja: '日系企業の方々が本来の業務に集中できるよう、社内のビザ部門のような役割を担い、米国でのご活躍を支援しています。',
      en: 'We take on the role of an in-house visa department, so your people can stay focused on the work they came to do.',
    },
  },
  policy: {
    title: { ja: ['日本語の細やかさと、', '英語の専門性を。'], en: ['Careful in Japanese,', 'precise in English.'] },
    body: {
      ja: '日本語と英語に堪能なチームが、日本語での細やかな対応と、英語での専門的なアプローチを組み合わせ、御社の事業とニーズに合った手続きを進めます。',
      en: 'Our team works in both languages: close, detailed communication in Japanese and a rigorous legal approach in English, fitted to your business.',
    },
  },

  visas: [
    { id: 'e', code: 'E-1 / E-2', ja: '企業貿易・投資', en: 'Trade and investment',
      dja: '日米間の貿易や、米国への投資を行う企業で働く方のビザです。企業登録から、駐在員の方とご家族の申請まで。',
      den: 'For people at companies that trade with the US or invest in it. We register the company, then file for each employee and their family.' },
    { id: 'l', code: 'L-1', ja: '関連企業間の転勤', en: 'Company transfers',
      dja: '海外の関連会社から、米国の拠点へ転勤する方のビザです。ブランケットLビザにも対応しています。',
      den: 'For employees moving from an affiliated company abroad to the US office. We also handle blanket L visas.' },
    { id: 'h', code: 'H-1B', ja: '特殊技能職', en: 'Specialty occupations',
      dja: '専門的な知識を必要とする職務に就く方のビザです。',
      den: 'For jobs that require specialized, degree-level knowledge.' },
    { id: 'j', code: 'J-1', ja: '業務研修', en: 'Business training',
      dja: '米国の企業で業務研修を受ける方のビザです。',
      den: 'For trainees learning on the job at a company in the US.' },
    { id: 'b', code: 'B-1', ja: '出張・短期研修', en: 'Business trips',
      dja: '出張、短期就労(B-1 in Lieu of H-1B)、短期の社内研修のためのビザです。',
      den: 'For business trips, short in-house training, and short assignments under B-1 in lieu of H-1B.' },
    { id: 'g', code: 'EB-1(3)', ja: '国際企業管理職の永住権', en: 'Green cards for managers',
      dja: '国際企業の管理職の方が、米国の永住権を取得するための手続きです。',
      den: 'Permanent residence for managers and executives of multinational companies.' },
  ],
  compliance: {
    id: 'c', code: { ja: '顧問', en: 'Advisory' }, ja: 'コンプライアンス', en: 'Compliance',
    dja: '移民法に関するコンサルテーションと、コンプライアンスの助言を行います。',
    den: 'Consultation on immigration law and advice on staying compliant.',
  },

  /* The five steps on the firm's own "お手続きの流れ" page */
  steps: [
    { ja: '申請書類をつくる', en: 'Prepare the application', dja: '必要書類をご提供いただき、すべて揃いしだい、当事務所で申請書類の草案を作成します。', den: 'You send us the documents on our list. Once we have them all, we draft the application.' },
    { ja: '確認して、署名する', en: 'Review and sign', dja: '草案をご確認いただき、最終版を電子ファイルでお送りします。印刷してご署名ください。', den: 'You check the draft. We send the final version as a file for you to print and sign.' },
    { ja: '面接を予約する', en: 'Book the interview', dja: '在東京米国大使館、または在大阪米国領事館での面接日時をお知らせします。', den: 'We confirm your date at the US embassy in Tokyo or the consulate in Osaka.' },
    { ja: '弁護士と模擬面接', en: 'Practice with an attorney', dja: '提出書類一式をお送りし、面接の前に、弁護士が電話で模擬面接を行います。', den: 'We send your full document set, then an attorney runs a mock interview with you by phone.' },
    { ja: '面接、そして渡米へ', en: 'Interview, then travel', dja: '許可されると、通常1〜2週間ほどでビザ付きのパスポートが届きます。記載内容を当事務所で確認し、渡米となります。', den: 'If approved, your passport usually arrives in one to two weeks. We check the visa, and you are ready to go.' },
  ],
  stepsNote: { ja: '書類が揃ってから面接まで、準備期間として1か月半ほどいただいています。', en: 'Allow about six weeks from complete documents to the interview.' },

  people: [
    { id: 'tomita', mail: 'yugotomita@tomitalawoffice.net', years: [['1997', 'ロヨラロースクール卒業', 'Graduated from Loyola Law School'], ['1998', 'カリフォルニア州の弁護士資格を取得', 'Admitted to practice in California'], ['その後', '日系移民法事務所、訴訟・会社法事務所に勤務', 'Worked at a Japanese-American immigration practice, then a litigation and corporate firm', 'Then'], ['2001', '3月に独立し、冨田法律事務所を開設', 'Opened Tomita Law Office in March']],
      more: ['主に日系企業のビザと移民法を専門に扱っています。', 'Focuses on visas and immigration law for Japanese companies.'],
      ja: ['冨田', '有吾'], en: 'Yugo Tomita', rja: '弁護士・代表', ren: 'Attorney, founder',
      dja: '1997年ロヨラロースクール卒業。1998年にカリフォルニア州の弁護士資格を取得。日系移民法事務所、訴訟・会社法事務所を経て、2001年3月に冨田法律事務所を開設。',
      den: 'Loyola Law School, 1997. Admitted in California in 1998. Worked at a Japanese-American immigration practice and a litigation and corporate firm before opening this office in March 2001.' },
    { id: 'higa', mail: 'erikohiga@tomitalawoffice.net', years: [['学歴', 'ミシガン大学ロースクール卒業。国際法学雑誌のマネージング・エグゼクティブ・エディター', 'University of Michigan Law School, managing executive editor of its international law journal', 'School'], ['裁判所', '連邦第六巡回区控訴裁判所の裁判官のもとで法務経験を積む', 'Worked under a judge at the US Court of Appeals for the Sixth Circuit', 'Court'], ['所属', '米国移民法弁護士協会メンバー', 'Member of the American Immigration Lawyers Association', 'Member'], ['講演・執筆', 'ウェブマガジンへの寄稿と、日系企業向けのセミナー', 'Writes for web magazines and speaks at seminars for Japanese companies', 'Speaking']],
      more: ['企業の就労・研修・出張ビザと永住権のほか、実業家、アスリート、アーティストなど個人の申請も担当しています。', 'Handles company work, training and business visas and green cards, as well as individual cases for entrepreneurs, athletes and artists.'],
      ja: ['比嘉', '恵理子'], en: 'Eriko Higa', rja: '弁護士', ren: 'Attorney',
      dja: 'ミシガン大学ロースクール卒業。連邦第六巡回区控訴裁判所で法務経験を積む。日本、南米、米国で移民として育った経験と語学力を活かし、日本企業の移民法務に従事。',
      den: 'University of Michigan Law School. Worked under a judge at the US Court of Appeals for the Sixth Circuit. Grew up as an immigrant in Japan, South America and the US.' },
  ],

  menuExtra: [['#/glossary', '用語集', 'Glossary'], ['#/blog', 'ブログと動画', 'Blog and video']],

  access: {
    car: [['parking', 'Olympic Blvd.のParking入口からお入りください。', 'Turn in at Parking on Olympic Blvd.'], ['b1', '地下1階(B1)のVisitorsに駐車してください。', 'Park on B1, in Visitors.'], ['elevator', '11835 East Towerのエレベーターで5階へお越しください。', 'Take the 11835 East Tower elevator to the 5th floor.']],
    foot: [['entrance', 'Westside Towers-Eastの入口からお入りください。', 'Use the Westside Towers-East door.']],
  },
  /* attorney fees shown beside each picture; the full lists are on the visa pages */
  fee: { e: ['弁護士料', 'Attorney fee', '$3,500'], l: ['弁護士料(移民局への請願)', 'Attorney fee, USCIS petition', '$4,000–5,000'], h: ['弁護士料(移民局への請願)', 'Attorney fee, USCIS petition', '$3,000–4,000'], j: ['弁護士料', 'Attorney fee', '$2,500–3,000'], b: ['弁護士料', 'Attorney fee', '$2,500–2,750'], g: ['弁護士料', 'Attorney fee', '$8,000'] },

  contact: {
    title: { ja: ['まずは、', 'ご相談ください。'], en: ['Start with', 'a conversation.'] },
    body: { ja: '米国移民法に関するご相談は、随時受け付けています。', en: 'Questions about US immigration law are always welcome.' },
  },
  disclaimer: {
    ja: 'このサイトは一般情報を提供するもので、法律のアドバイスを目的とするものではありません。アドバイスが必要な場合は、当事務所までご連絡ください。',
    en: 'This website provides general information only and is not legal advice. Please contact our office if you need legal advice.',
  },
};
