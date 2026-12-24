/* The short explanation under each step, [Japanese, English], in the order of the steps in ../new/data/visas.js.
   Every fact here is taken from the firm's own texts there and in content.js. If one of those changes, change it here too. */
window.WORDS = (() => {
  const sign = ['草案をご確認いただき、最終版を電子ファイルでお送りします。印刷してご署名ください。', 'You check the draft first. Then we send the final version as a file, for you to print and sign.'],
    uscis = ['特急審査は任意で、別に申請料がかかります。追加資料を求められた場合の弁護士料は$750〜1,500、簡単なものは無料です。', 'Premium processing is optional and has its own government fee. If USCIS asks for more evidence, the attorney fee is $750 to $1,500, and simple requests are free.'],
    book = ['在東京米国大使館、または在大阪米国領事館での面接日時をお知らせします。', 'We confirm your date at the US embassy in Tokyo or the consulate in Osaka.'],
    mock = ['提出書類一式を先にお送りします。面接の前に、弁護士がお電話で練習のお相手をします。', 'We send you the full document set first. Then an attorney practices the interview with you, before the real one.'],
    meet = ['有効なパスポートと過去10年の古いパスポート、カラーの証明写真1枚、クリアファイル1枚をお持ちください。', 'Bring your current passport, any used in the past 10 years, one printed color photo and one clear plastic folder.'];
  return {
    l: [
      ['申請者、日本の会社、米国の会社の書類をご用意ください。ワークシートは、専用ポータルで記入します。', 'We need documents from the applicant, the company in Japan and the company in the US. The worksheet is filled in on our client portal.'],
      ['書類がすべて揃いしだい、作成を始めます。米国での役職は、管理職(L-1A)かスペシャリスト(L-1B)のどちらかです。', 'We start once every document is in. The US position has to be a manager (L-1A) or a specialist (L-1B).'],
      sign, uscis,
      ['移民局の手続きは、ここまでです。次は、大使館でのビザ申請に進みます。', 'This completes the USCIS part. Next comes the visa application at the embassy.'],
      book, mock, meet],
    e: [
      ['申請者と会社の書類をご用意ください。ワークシートは、専用ポータルで記入します。', 'We need documents from the applicant and the company. The worksheet is filled in on our client portal.'],
      ['Eビザは、移民局の許可が不要です。会社の登録と、働く方のビザを、大使館に直接申請します。', 'An E visa needs no USCIS approval. The company registration and the employee’s visa go directly to the embassy.'],
      sign,
      ['貿易や投資の額が相当なものであること、株主の50%以上が日本国籍であることが条件です。', 'The trade or investment has to be substantial, and Japanese nationals have to own at least 50% of the company.'],
      mock, meet],
    h: [
      ['年間の枠は約6万5千件です。毎年3月の抽選で選ばれた方が、次の請願に進みます。', 'About 65,000 are available each year. People chosen in the March lottery go on to the petition.'],
      ['履歴書、英文の卒業証明書と成績証明書、会社の案内などをご用意ください。ワークシートは、専用ポータルで記入します。', 'We need your resume, your diploma and transcript in English, and documents from the company. The worksheet is filled in on our client portal.'],
      ['専攻や職歴と、仕事の内容がどちらも専門的であること、平均給与が保証されていることが条件です。', 'Both your field of study and the job itself have to be specialized, and the job has to pay at least the prevailing wage.'],
      sign, uscis, book, mock, meet],
    j: [
      ['ワークシート、英文の卒業証明書と推薦状、受け入れ企業の研修計画などをご用意ください。', 'We need your worksheet, your diploma and a letter of recommendation in English, and the host company’s training plan.'],
      ['書類がすべて揃いしだい、作成を始めます。研修は、トレーニーが最長18か月、インターンが最長12か月です。', 'We start once every document is in. A trainee can stay up to 18 months, an intern up to 12.'],
      ['研修生と監督者が、それぞれ英語で面接を受けます。研修も、英語の環境で行うことが条件です。', 'You and your supervisor each do an interview in English. The training itself also has to take place in English.'],
      ['この書類が発行されると、次は大使館でのビザ申請に進みます。', 'Once you have this form, next comes the visa application at the embassy.'],
      ['お一人$220で、政府に支払う費用です。', 'It is a government fee of $220 per person.'],
      book, meet,
      ['連絡がないと、不法滞在になるおそれがあります。到着したら、すぐにご連絡ください。', 'Without this report you could lose legal status, so please send it as soon as you arrive.']],
    b: [
      ['出張の目的、日程、訪問先のリストと、日本の会社の概要などをご用意ください。', 'We need the reason for the trip, your schedule, the places you will visit and a profile of the company in Japan.'],
      ['会議、展示会、会社設立の準備など、B-1で認められた活動であることが条件です。', 'The trip has to fit what a B-1 allows, such as meetings, trade shows or setting up a company.'],
      ['内容に誤りがないか、ご確認ください。滞在は、通常3〜6か月、最長1年です。', 'Please check that everything is correct. Each stay is usually 3 to 6 months, and at most a year.'],
      book,
      ['米国の外に家があり、滞在が一時的であることが条件です。面接の前に、弁護士がご説明します。', 'Your home has to be outside the US and your stay temporary. An attorney goes over this with you beforehand.'],
      ['面接には、有効なパスポートと過去10年の古いパスポート、カラーの証明写真1枚をお持ちください。ビザは後日、パスポートと一緒に届きます。', 'Bring your current passport, any used in the past 10 years and one printed color photo. The visa arrives later by mail with your passport.']],
    g: [
      ['申請者、会社、ご家族の書類をご用意ください。ワークシートは、専用ポータルで記入します。', 'We need documents from the applicant, the company and any family members. The worksheet is filled in on our client portal.'],
      ['過去3年のうち1年以上、米国外の関連会社で管理職だったことが条件です。', 'You have to have been a manager at an affiliated company outside the US for at least one of the past three years.'],
      ['HやL以外のビザの方は、手続き中の渡航に制限があります。ご旅行の前に、ご相談ください。', 'If you hold a visa other than H or L, travel is restricted during the process. Please talk to us before any trip.'],
      ['就労許可と渡航許可は任意で、それぞれ別に申請料がかかります。', 'The work permit and the travel permit are both optional, and each has its own government fee.'],
      ['最後の審査を、日本の米国大使館で受ける方法もあります。進め方は、事前にご相談ください。', 'The final review can also take place at the US embassy in Japan. Please talk to us first about which way suits you.'],
      ['永住権に期限はありません。米国を長く離れるときは、再入国許可証が必要です。', 'Permanent residence does not run out. If you leave the US for a long time, you need a re-entry permit.']],
  };
})();
