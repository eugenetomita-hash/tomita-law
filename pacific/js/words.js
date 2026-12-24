/* Short wording made for this draft. Facts come from the firm's own pages (content.js and visas.js). Text is [Japanese, English]. */
TL.w = {
  h1: ['日系企業の、<br class="ph">アメリカビザ。', 'US visas for<br class="ph"> Japanese companies.'],
  sub: ['就労ビザ、永住権、コンプライアンス。', 'Work visas, green cards and compliance.'],
  go: ['ビザを探す', 'Find your visa'],
  look: ['やさしい言葉で、探せます', 'Search in your own words'],
  steps: [
    { t: ['申請書類をつくる', 'Prepare the application'], d: ['書類をいただき、当事務所で作成します。', 'We draft it from your documents.'], go: '#/list' },
    { t: ['確認して、署名する', 'Review and sign'], d: ['印刷して、ご署名ください。', 'Print it and sign.'] },
    { t: ['面接を予約する', 'Book the interview'], d: ['東京の大使館か、大阪の領事館です。', 'In Tokyo or Osaka.'] },
    { t: ['弁護士と模擬面接', 'Practice with an attorney'], d: ['面接の前に、お電話で行います。', 'By phone, before the interview.'] },
    { t: ['面接、そして渡米へ', 'Interview, then travel'], d: ['許可後、通常1〜2週間でビザが届きます。', 'If approved, the visa usually arrives in one to two weeks.'] },
  ],
  facts: [
    { t: ['料金', 'Fees'], d: ['弁護士料は、ビザごとに掲載しています。', 'The attorney fee for each visa is on this site.'], a: ['#/fees', '料金を見る', 'See the fees'] },
    { t: ['ことば', 'Language'], d: ['日本語でも英語でも、ご相談いただけます。', 'Talk to us in Japanese or English.'], a: ['#/contact', '相談する', 'Contact us'] },
    { t: ['事務所', 'Office'], d: ['2001年から、ロサンゼルスにあります。', 'In Los Angeles since 2001.'], a: ['#/office', '行き方を見る', 'Find us'] },
  ],
  pick: ['どのビザですか?', 'Which visa?'],
  /* Find us. The driveway, the walk from the station and the accessible parking (it is on the sign in parking.jpg) are for the firm to confirm */
  way: {
    alt: ['地図。事務所はOlympic Blvd.沿いのWestside Towersにあります。Bundy Dr.とGranville Ave.の間です。', 'Map. The office is in Westside Towers on Olympic Blvd., between Bundy Dr. and Granville Ave.'],
    google: ['Googleマップ', 'Google Maps'], copy: ['住所をコピー', 'Copy address'], copied: ['コピーしました', 'Copied'], how: ['お越しになる方法', 'How are you coming?'],
    by: [
      { id: 'car', t: ['お車', 'Car'], s: TL.c.access.car.map(a => [a[1], a[2]]) },
      { id: 'train', t: ['電車', 'Train'], s: [['Metro E LineのExpo/Bundy駅で降ります。', 'Get off the Metro E Line at Expo/Bundy.'], ['Bundy Dr.を北へ進み、Olympic Blvd.を右に曲がります。', 'Walk north on Bundy Dr. Turn right on Olympic Blvd.'], ['Westside Towers-Eastの入口から、5階へお越しください。', 'Use the Westside Towers-East door and go to the 5th floor.']], n: ['駅から歩いて約5分です。', 'About a 5-minute walk.'] },
      { id: 'free', t: ['車いす', 'Step-free'], s: [['障がい者用の駐車場は、Mississippi Ave.側にあります。', 'Accessible parking is on the Mississippi Ave. side.'], ['11835 East Towerのエレベーターで5階へお越しください。', 'Take the 11835 East Tower elevator to the 5th floor.']], n: [`お手伝いが必要なときは、お電話ください。<a href="tel:${TL.c.tel}">${TL.c.phone}</a>`, `Need a hand on the way in? Call <a href="tel:${TL.c.tel}">${TL.c.phone}</a>.`] },
    ],
  },
  /* the six situations on the home page and in the finder */
  ways: [
    ['l', '米国の拠点へ転勤', 'Transfer to the US office'], ['e', '日系の米国法人で働く', 'Work at a Japanese-owned US company'], ['h', '専門職として働く', 'Work as a specialist'],
    ['j', '業務研修を受ける', 'Train on the job'], ['b', '出張する', 'Go on a business trip'], ['g', '永住権を取る(管理職)', 'Get a green card, as a manager'],
  ],
  /* second question of the finder. [answer, where it leads]; "" = talk to us first */
  ask: {
    l: { q: ['過去3年のうち1年以上、米国外の関連会社で働きましたか?', 'In the past three years, did the person work at an affiliate outside the US for a year or more?'], a: [[['はい', 'Yes'], 'l'], [['いいえ', 'No'], '']] },
    e: { q: ['会社の株主の50%以上は、日本国籍ですか?', 'Is at least 50% of the company owned by Japanese nationals?'], n: ['永住権や米国籍を持つ株主は、米国籍として数えます。', 'Owners with a green card or US citizenship count as American.'], a: [[['はい', 'Yes'], 'e'], [['いいえ', 'No'], '']] },
    h: { q: ['大学を卒業していますか? または、同等の職歴がありますか?', 'Does the person have a university degree, or equivalent work experience?'], a: [[['はい', 'Yes'], 'h'], [['いいえ', 'No'], '']] },
    j: { q: ['次のどれに当てはまりますか?', 'Which one fits?'], a: [[['米国外の大学・短大を卒業し、その分野で1年以上働いた', 'Degree from outside the US, plus one year of work in the field'], 'j'], [['その分野で5年以上働いた', 'Five years or more of work in the field'], 'j'], [['米国外の大学を卒業して12か月以内', 'Graduated outside the US within the past 12 months'], 'j'], [['どれも当てはまらない', 'None of these'], '']] },
    b: { q: ['米国で、何をしますか?', 'What will the person do there?'], a: [[['会議、展示会、会社設立の準備', 'Meetings, trade shows, setting up a company'], 'b'], [['システムの導入など、専門的な短期の仕事', 'Short specialist work, such as installing a system'], 'b-work'], [['視察や見学など、短期の研修', 'Short training, such as observing a factory'], 'b-training']] },
    g: { q: ['過去3年のうち1年以上、米国外の関連会社で管理職でしたか?', 'In the past three years, was the person a manager at an affiliate outside the US for a year or more?'], a: [[['はい', 'Yes'], 'g'], [['いいえ', 'No'], '']] },
  },
  /* one short line for how long the first visa lasts */
  span: { l: ['新規 3年', 'First visa: 3 years'], 'l-blanket': ['新規 3年', 'First visa: 3 years'], e: ['新規 5年', 'First visa: 5 years'], h: ['新規 3年', 'First visa: 3 years'], j: ['最長 18か月', 'Up to 18 months'], b: ['最長 10年', 'Up to 10 years'], 'b-work': ['最長 10年', 'Up to 10 years'], 'b-training': ['1回 6か月未満', 'Under 6 months a stay'], g: ['期限なし', 'No end date'] },
  fee: { 'l-blanket': ['弁護士料(ご本人のビザ)', 'Attorney fee, employee visa', '$3,250'], 'b-work': ['弁護士料', 'Attorney fee', '$2,750'], 'b-training': ['弁護士料', 'Attorney fee', '$2,750'], b: ['弁護士料', 'Attorney fee', '$2,500'] },
};
