/* The facts of the current website, tomitalaw.com, read December 29, 2026. [Japanese, English]. Fees are attorney fees. */
Object.assign(TL.w, {
  notice: { d: '2026.09.01', t: ['事務所を移転いたしました。新しい住所は、同じビルの<wbr>Suite 540E（5階）です。', 'We have moved within the same building. <wbr>Our new address is Suite 540E, 5th floor.'], a: ['アクセス', 'Directions'] },
  know: {
    more: [['pages/c-flow.html', 'お手続きの流れを詳しく', 'The process in detail'], ['pages/procedure.html', 'ご相談からご契約まで', 'From consultation to agreement']],
    a: { h: ['お手続きにあたって', 'Please note'], li: [['必要書類が揃ってから面接までに、準備期間として1か月半ほどいただいております。', 'We need about six weeks to prepare, from complete documents to the interview.'], ['個別のL-1とH-1Bは、大使館の前に移民局の許可が必要です。', 'An individual L-1 and an H-1B need USCIS approval before the embassy.'], ['追加審査や配送の遅れもございます。渡米のご予定は、余裕をもってお立てください。', 'Extra review or shipping can add time, so please keep travel plans flexible.']] },
    b: { h: ['事前にご相談いただきたい方', 'Please talk to us first if'], li: [['お急ぎでのビザ申請をご希望の方', 'you need the visa in a hurry'], ['東京の大使館、大阪の領事館以外での面接をご希望の方', 'you want an interview somewhere other than Tokyo or Osaka'], ['過去に犯罪歴等のある方', 'you have a criminal record of any kind']] },
  },
  fees: {
    h: ['すべてのお手続きと弁護士料', 'Every procedure and its attorney fee'],
    note: ['政府に支払う申請料、必要書類、お手続きの流れは、各ページに掲載しています。正式な料金と必要書類は、弁護士とのコンサルテーション後、ご契約時にご案内いたします。', 'Each page lists the government fees, the documents and the steps. Your fee and document list are confirmed in the engagement agreement, after a consultation with an attorney.'],
    g: [
      [['米国への派遣', 'Sending staff to the US'], [
        ['e', 'E-1 / E-2', ['企業貿易・投資', 'Treaty trader and investor'], '$3,500', ['当事務所で前回申請された方の更新は$2,750', '$2,750 to renew a visa we handled']],
        ['l1', 'L-1', ['関連企業間転勤', 'Transfer within a company group'], '$4,000–5,000', ['管理職は$4,000、スペシャリストは$5,000', 'Managers $4,000, specialists $5,000']],
        ['l1b', ['L-1 ブランケット', 'Blanket L-1'], ['グループ企業の包括的な許可', 'One approval for the whole group'], '$3,000', ['ビザ申請は就労者1名につき$3,250', 'Then $3,250 for each employee’s visa']],
        ['enotice', ['E 変更通知', 'E notice'], ['Eビザ資格の変更による移民局への通知', 'Telling USCIS about a change to E status'], '$3,500', ['2人目からは1名につき$750', '$750 for each additional person']]]],
      [['採用・研修', 'Hiring and training'], [
        ['h1b', 'H-1B', ['特殊技能職', 'Specialty occupation'], '$3,000–4,000', ['抽選登録は$1,500', 'Lottery registration $1,500']],
        ['j1', 'J-1', ['業務研修', 'Trainees and interns'], '$2,500–3,000', ['研修期間によります。ビザ申請は$1,000', 'By length of training. Visa $1,000']],
        ['b1train', 'B-1', ['短期社内研修', 'Short in-house training'], '$2,750', null]]],
      [['出張・短期滞在', 'Trips and short stays'], [
        ['b1', 'B-1', ['出張', 'Business trips'], '$2,500', null],
        ['b1work', 'B-1', ['短期就労（B-1 in lieu of H-1B）', 'Short-term work, in lieu of H-1B'], '$2,750', null],
        ['b2', 'B-2', ['観光', 'Tourism'], '$1,750', null]]],
      [['ご家族', 'Family'], [
        ['depvisa', ['ビザ', 'Visa'], ['扶養家族のビザスタンプ申請', 'Visa stamps for dependents'], '$500', ['就労者と一緒に面接の場合、1名につき。別の場合は$1,000', 'Each, with the employee’s interview. Separately, $1,000']],
        ['depext', ['滞在延長', 'Extension'], ['扶養家族の米国内での滞在延長', 'Dependents staying longer in the US'], '$850', ['就労者の延長と同時の場合。別の場合は$1,000', 'With the employee’s extension. Separately, $1,000']]]],
      [['永住権', 'Green card'], [
        ['eb1c', 'EB-1(3)', ['国際企業の管理職', 'Multinational managers'], '$8,000', ['ご家族の同時申請は1名につき$2,500', '$2,500 for each family member filing together']]]],
    ] },
  guides: [
    [['必要書類・お手続きの流れ', 'Documents and steps'], [['c-work-docs', '就労者としてビザを申請される方', 'Applying as an employee'], ['c-family-docs', '同行家族としてビザを申請される方', 'Applying as a family member'], ['c-flow', 'お手続きの流れ', 'The process'], ['c-family-flow', '同行家族のお手続きの流れ', 'The process for family']]],
    [['専用ポータルの使用方法', 'Using the client portal'], [['c-sharing', '書類の共有方法', 'Sharing documents'], ['c-hr', '人事担当者様向けのご案内', 'For HR staff'], ['c-worksheet', 'ワークシートの提出方法', 'Submitting a worksheet'], ['clients', 'ワークシートのダウンロード', 'Worksheets to download']]],
    [['その他のご案内', 'Other guides'], [['c-status', '面接後のビザ審査状況の確認方法', 'Checking your visa after the interview'], ['c-uscis-account', 'USCISアカウントの作成方法', 'Making a USCIS account'], ['c-ar11', '住所変更手続き（AR-11）', 'Change of address (AR-11)'], ['c-g325r', '外国人登録手続き（G-325R）', 'Alien registration (G-325R)'], ['n-registration-faq', '外国人登録と住所変更のよくある質問', 'Questions on registration and address changes (in Japanese)']]],
  ],
  about: [
    [['ごあいさつ', 'About us'], ['冨田法律事務所は、米国移民法を専門として、全米各地でご活躍する在米日系企業への就労ビザや永住権手続きのサポート、並びにコンプライアンスに関するアドバイザリーサービスを提供しています。日系企業の方々が本来の業務に集中できるよう、社内のビザ部門のような役割を担い、米国でのご活躍を支援しております。', 'Tomita Law Office practices US immigration law. We help Japanese companies across the United States with work visas and green cards, and advise them on compliance. We work like an in-house visa department, so that our clients can concentrate on their own business.']],
    [['事務所方針', 'How we work'], ['移民法に関するサービスだけでなく、クライアント様の事業とそのニーズを総合的に理解し、信頼関係の構築に努めています。日本語と英語の両言語に堪能なチームが、日本語での細やかな対応と、英語での専門的なアプローチを融合させてお応えします。2001年の設立以来のクライアント様との関係を大切にしつつ、新規のクライアント様とも強固なパートナーシップを築くことを使命としています。', 'We try to understand each client’s business and needs as a whole, not only the filing. Our team is fluent in both languages: attentive service in Japanese, professional work in English. We value the clients who have been with us since 2001, and we aim to build relationships just as strong with new ones.']],
  ],
  facts: { h: ['所在地・営業時間など', 'Office details'], r: [
    [['事務所名', 'Name'], ['冨田法律事務所（Tomita Law Office PC）', 'Tomita Law Office PC']], [['設立', 'Established'], ['2001年', '2001']],
    [['業務内容', 'Services'], ['米国ビザ申請サポート、米国移民法に関わるコンサルテーション、コンプライアンスアドバイザリー', 'US visa applications, consultations on US immigration law, compliance advice']],
    [['営業時間', 'Hours'], ['午前9時〜午後5時（正午〜午後1時は昼休み）', '9 am to 5 pm, closed noon to 1 pm']],
    [['電話・Fax', 'Phone, fax'], ['<a href="tel:+13103246890">(310) 324-6890</a><br>Fax (310) 324-6902', '<a href="tel:+13103246890">(310) 324-6890</a><br>Fax (310) 324-6902']],
    [['所在地', 'Address'], ['11835 W. Olympic Blvd., Suite 540E<br>Los Angeles, CA 90064', '11835 W. Olympic Blvd., Suite 540E<br>Los Angeles, CA 90064']] ] },
  bios: {
    tomita: { mail: 'yugotomita@tomitalawoffice.net', t: ['1997年ロヨラロースクール卒業。1998年、カリフォルニア州の弁護士資格を取得後、日系移民法事務所、訴訟・会社法事務所を経て、2001年3月独立、冨田法律事務所を開設。現在、ロサンゼルスにオフィスを構え、主に日系企業へのビザ・移民法関連を専門に扱う弁護士として活躍中。お客様のニーズに沿うようきめ細やかなサービスをスタッフ一同のモットーとし日々尽力している。', 'Graduated from Loyola Law School in 1997 and was admitted in California in 1998. Worked at a Japanese immigration firm and at a litigation and corporate firm before opening this office in March 2001. Works mainly on visas and immigration law for Japanese companies in Los Angeles. Close attention to what each client needs is a rule for the whole staff.'], l: [['https://members.calbar.ca.gov/search/member_detail.aspx?x=195595', 'カリフォルニア州弁護士会の登録', 'State Bar of California record']] },
    higa: { mail: 'erikohiga@tomitalawoffice.net', t: ['ミシガン大学ロースクール卒業。在学中は同ロースクールの国際法学雑誌でマネージング・エグゼクティブ・エディターを務め、米国連邦第六巡回区控訴裁判所の裁判官のもとで法務経験を積む。日本、南米、米国で移民として育った経験と語学力を活かし、日本企業向けの移民法務に従事。企業クライアント向けに、就労ビザ、研修ビザ、出張ビザ、永住権申請に関する手続きやコンプライアンスのアドバイザリーを提供するほか、実業家、アスリート、アーティストなど個人のビザ申請や永住権取得を支援するなど幅広い分野で法務支援を展開している。米国移民政策の動向に関する記事を各種ウェブマガジンに定期的に寄稿し、日系企業向けセミナーでの講演活動も継続的に行っている。', 'Graduated from the University of Michigan Law School. Was managing executive editor of its international law journal, and gained legal experience under a judge of the US Court of Appeals for the Sixth Circuit. Grew up as an immigrant in Japan, South America and the US, and brings that experience and those languages to immigration work for Japanese companies: work, training and business visas, green cards and compliance advice. Also helps individuals such as business owners, athletes and artists. Writes regularly on US immigration policy for web magazines and speaks at seminars for Japanese companies.'], l: [['https://members.calbar.ca.gov/fal/Member/Detail/304044', 'カリフォルニア州弁護士会の登録', 'State Bar of California record'], ['https://www.aila.org/', '米国移民法弁護士協会（AILA）', 'AILA']] },
  },
  news: { h: ['お知らせ・動画・ブログ', 'News, videos and blog'], s: ['米国のビザと移民法の動きを、日本語でお伝えしています。', 'US visa and immigration news, mostly in Japanese.'], a: ['お知らせ', 'News'], b: ['動画', 'Videos (in Japanese)'], c: ['ブログ', 'Blog (in Japanese)'], all: [['pages/news.html', 'お知らせ一覧', 'All news'], ['pages/video.html', '動画一覧', 'All videos'], ['pages/blog.html', 'ブログ一覧', 'All posts']] },
  ask: { who: ['ご相談の弁護士', 'Attorney'], sum: ['ご希望の日時', 'Your preferred time'], note: ['まだ確定ではありません。メールをお送りいただくと、当事務所からお返事いたします。', 'This is not confirmed yet. Send us the email and our office will reply.'], mail: ['この内容でメールを送る', 'Email this request'], back: ['日時を選び直す', 'Choose another time'], subj: ['ご相談の予約希望', 'Consultation request'], jp: ['日本時間', 'Japan time'], la: ['ロサンゼルス時間', 'Los Angeles time'], lines: ['会社名：\nお名前：\nお電話番号：\nご相談内容：', 'Company:\nName:\nPhone:\nWhat you would like to discuss:'] },
  way: { h: ['お越しの際のご案内', 'Finding us'], li: [
    ['parking', ['お車の方', 'By car'], ['Olympic Blvd. の「Parking」の入口からお入りください。', 'Turn in at “Parking” on Olympic Blvd.']],
    ['b1', ['駐車場', 'Parking'], ['地下1階（B1）の「Visitors」に駐車してください。', 'Park on B1, in “Visitors”.']],
    ['elevator', ['エレベーター', 'Elevator'], ['「11835 East Tower」のエレベーターで5階へ。「11845 West Tower」は西側のビル専用です。', 'Take the “11835 East Tower” elevator to the 5th floor. “11845 West Tower” goes to the other building.']],
    ['entrance', ['徒歩の方', 'On foot'], ['正門に向かって右側の「Westside Towers-East」の入口からお入りください。', 'Use the “Westside Towers-East” door, on the right as you face the main gate.']] ] },
  map: { office: [['index.html#firm', '事務所概要', 'About the firm'], ['index.html#attorneys', '弁護士', 'Attorneys'], ['index.html#access', 'アクセス', 'Location'], ['index.html#book', 'ご相談・ご予約', 'Book a consultation'], ['pages/news.html', 'お知らせ', 'News'], ['pages/video.html', '動画', 'Videos'], ['pages/blog.html', 'ブログ', 'Blog'], ['pages/glossary.html', '用語集', 'Glossary']], h: [['取扱いビザ・料金', 'Visas and fees'], ['お手続き中のお客様へ', 'For current clients'], ['事務所', 'The firm']] },
  crumb: ['ホーム', 'Home'], side: { toc: ['このページの内容', 'On this page'], ask: ['ご相談・お問い合わせ', 'Questions'], print: ['このページを印刷', 'Print this page'], rel: ['関連するページ', 'Related pages'], fee: ['弁護士料', 'Attorney fee'], pop: ['料金・必要書類・お手続きの全文を見る', 'Read the full page: fees, documents, steps'] },
});
TL.page = { e: 'e', l: 'l1', 'l-blanket': 'l1b', h: 'h1b', j: 'j1', b: 'b1', g: 'eb1c' };
