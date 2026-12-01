'use strict';

const ReearningContent = (() => {
  const kddi = 'https://newsroom.kddi.com/news/detail/kddi_nr-1254_4838.html';
  const uqParent = 'https://www.uqwimax.jp/mobile/ouenwari/';
  const uqTerms = 'https://www.kddi.com/extlib/files/corporate/kddi/kokai/keiyaku_yakkan/pdf/ouenwari.pdf';
  const gold = 'https://www.au.com/mobile/campaign/2609_gold/';
  const thanks = 'https://www.au.com/mobile/campaign/choki2612/';
  const ymobile = 'https://www.softbank.jp/corp/news/press/sbkk/2026/20261116_01/';
  const launch = '2026-12-01';

  const types = {
    plan: 'プラン', campaign: 'キャンペーン', knowledge: '知識', service: 'サービス・手続き'
  };
  const topics = {
    au: 'au', uq: 'UQ mobile', card: 'クレカ', electricity: 'でんき',
    hikari: 'ひかりプラス', jcom: 'J:COM', gas: 'ガス', other: '他社携帯'
  };

  const articles = [
    {
      id: 'uq-gold', brand: 'UQ mobile', category: 'price', updated: launch, start: '2026-06-25',
      type: 'campaign', topics: ['uq', 'card'],
      title: 'UQコミコミおトク割とゴールドカード',
      summary: '対象の初回加入なら最大13カ月は月3,168円。14カ月目以降は、カードの条件で月額が変わります。',
      facts: [['最大13カ月', '月3,168円'], ['14カ月目以降', '月3,168円／3,828円'], ['カード年会費', '11,000円']],
      comparison: {
        title: '加入時期とカードの条件別の月額（税込）',
        columns: ['期間', 'ゴールドの条件を満たす', 'ゴールドなし・条件未達'],
        rows: [['対象の初回加入から最大13カ月', '3,168円', '3,168円'], ['14カ月目以降', '3,168円', '3,828円']]
      },
      sections: [
        ['最初の13カ月', '対象の初回加入は、カードの有無を問わず、基本料3,828円から月660円引き。ゴールドを持つことで、この期間の月額割引がさらに660円増えるわけではありません。'],
        ['14カ月目以降', '同じau IDで、入会時期や月末の会員条件を満たすと月3,168円。条件を満たさなければ月3,828円です。入会が遅れた場合は、16カ月目までの申込み・17カ月目末までの発行と、入会翌月からの適用を確認します。'],
        ['割引とポイントを分ける', '月660円はスマホ料金の割引。対象の通信料1,000円（税抜）ごとに90Pを加算するゴールド特典は別です。カード年会費11,000円も含めて案内します。'],
        ['見積もり例', '14カ月目以降の月660円引きが12カ月続くと、月額割引は年7,920円。年会費11,000円との差は3,080円です。通信料ポイントなど、実際に受け取れる特典を個別に確認します。']
      ],
      sources: [['UQ公式｜割引条件・申込み期限', 'https://www.uqwimax.jp/mobile/otokuwari/'], ['au PAY カード公式｜通信料のポイント', 'https://www.kddi-fs.com/merit/point/communication_fee/']],
      quiz: [
        ['初回加入の条件を満たす人が、ゴールドなしで5カ月目に支払うプラン月額は？', ['3,828円', '3,168円', '2,508円'], 1, '初回加入の割引は最大13カ月。ゴールドなしでも月3,168円です。'],
        ['14カ月目にゴールドの継続条件を満たしていない場合の月額は？', ['3,828円', '3,168円', '660円'], 0, '14カ月目以降の660円引きにはゴールドの条件が必要です。']
      ],
      related: ['uq-parent', 'uq-intro']
    },
    {
      id: 'au-u18', brand: 'au', category: 'family', updated: launch, start: launch,
      type: 'campaign', topics: ['au'],
      title: 'au U18応援キャンペーン',
      summary: '5〜18歳が対象期間に加入すると、安い料金帯が通常の3GBから10GBまでに広がります。',
      facts: [['10GBまで・割引前', '月2,398円'], ['3つの割引すべて適用', '月1,078円'], ['キャンペーンの適用', '23歳になる月まで']],
      comparison: {
        title: 'キャンペーン適用時の月額（税込）',
        columns: ['その月のデータ量', '割引前', '3つの割引適用後'],
        rows: [['10GBまで', '2,398円', '1,078円'], ['10GB超〜20GB', '4,048円', '2,728円']]
      },
      sections: [
        ['対象になる人', '受付期間中にU18バリュープランへ加入する5〜18歳。利用者登録がある場合は利用者の年齢で判定します。加入済みの回線には、適用中の施策を個別に確認します。'],
        ['月8GBの見積もり', '2,398円 − auスマートバリュー550円 − 家族割プラス550円（3人以上）− au PAY カードお支払い割220円 ＝ 1,078円。家族割プラスが2人なら220円引きなので、他の2つが同じ場合は1,408円です。'],
        ['10GBを超えた場合と23歳以降', '10GB超〜20GBの基本料は4,048円。3つの割引が続く例では2,728円です。23歳になる月の翌月からは、10GB以下でも20GBまで同じ料金帯になります。'],
        ['お客様に聞くこと', '毎月のデータ量、家族割プラスの人数、対象の自宅ネット、支払い方法を確認。同じ「家族割」に別途加入した家族への国内通話は無料です。UQと比べるときは、データ量と通話の両方を確認します。']
      ],
      sources: [['KDDI公式｜キャンペーンと割引内訳', kddi], ['au公式｜U18の料金・家族間通話', 'https://www.au.com/mobile/charge/smartphone/plan/u18value/']],
      quiz: [['月8GB、家族割プラス3人以上・対象ネット・カード払いをすべて満たす場合は？', ['1,078円', '1,408円', '2,728円'], 0, '8GBはキャンペーンの10GB以下。2,398円から550円・550円・220円を引くと1,078円です。']],
      related: ['uq-parent', 'hokkaido-internet']
    },
    {
      id: 'au-thanks', brand: 'au', category: 'device', updated: launch, start: launch, end: '2027-03-31',
      type: 'campaign', topics: ['au'],
      title: 'ずっとauでありがとう割',
      summary: 'au契約が10年1カ月目以降で、今の機種が4カ月目以降。対象機種へ替えると店頭で最大5,500円引き。',
      facts: [['店頭', '最大5,500円引き'], ['オンライン', 'au PAY 残高5,500円相当'], ['受付終了', '2027年3月31日']],
      sections: [
        ['契約期間と機種の利用期間', 'My auで契約期間を確認。次に、auで記録されている直近の購入機種が4カ月目以降か、購入予定の機種が対象かを確認します。一時休止期間は機種の利用月数に含まれません。'],
        ['店頭とオンライン', '店頭は機種代金から割引。オンラインでは回線切替の翌月下旬以降に残高還元です。注文翌月末までの回線切替と、au PAYアプリ・利用規約への同意が必要です。'],
        ['見積もり例', 'au契約11年、現機種30カ月で、16,500円区分の対象機種を店頭で購入。機種変更ゴールド割も両方の条件を満たせば、5,500円＋16,500円＝最大22,000円引き。割引額は機種代金が上限です。法人契約の可否は購入前に窓口で確認します。']
      ],
      sources: [['au公式｜対象機種・期間', thanks], ['KDDI公式｜2つの機種変更施策の併用', kddi]],
      quiz: [['店頭で長期利用割5,500円とゴールド割16,500円の条件を満たした場合、合計はいくら？', ['5,500円', '16,500円', '22,000円'], 2, '対象機種で両方の条件を満たせば併用できます。割引額は機種代金が上限です。']],
      related: ['au-gold-device', 'au-5g-archive']
    },
    {
      id: 'au-smart-start', brand: 'au', category: 'price', updated: launch, start: launch,
      type: 'campaign', topics: ['au', 'card'],
      title: 'auスマートバリュー スタート割',
      summary: '対象の自宅サービスを新たに登録してマネ活2へ。翌月から1年間、スマホ料金が月1,650円引き。',
      facts: [['月額の割引', '1,650円 × 1年間'], ['割引後のプラン請求例', '月6,578円'], ['最大還元込みの実質例', '月1,878円']],
      comparison: {
        title: '1年目の月額と最大還元の内訳',
        columns: ['内訳', '金額', '反映先'],
        rows: [['基本料（税込）', '9,328円', '携帯料金'], ['スタート割', '−1,650円', '携帯料金'], ['auスマートバリュー', '−1,100円', '携帯料金'], ['割引後の請求額', '6,578円', '携帯料金'], ['通信料お支払い特典', '最大1,650円', '銀行口座'], ['お買い物特典', '最大2,500P', 'Pontaポイント'], ['銀行あずけて特典', '最大550円', '銀行口座']]
      },
      sections: [
        ['申込みの順番', '対象の自宅ネットなどをauスマートバリュー／家族割プラスグループへ新規登録し、auスマートバリューを申し込みます。その翌月末までに対象のauバリューリンク マネ活2へ加入していることが条件です。'],
        ['実際の請求と還元の内訳', '基本料9,328円 − スタート割1,650円 − auスマートバリュー1,100円 ＝ 6,578円。最大の通信料還元1,650円、買い物2,500P、銀行特典550円を差し引いた実質額が税込1,878円です。公式の1,480円表記は税抜相当です。'],
        ['還元を満額受ける条件', '支払い方法・引き落とし口座、対象の買い物額、銀行残高などで変わります。銀行特典はゴールド会員向けで年会費11,000円。固定サービスや端末の費用も別に確認します。'],
        ['終了・他の割引', '対象外プランへ変更、自宅サービスを解約するなどで適用が終わります。2026年11月末に対象の自宅サービスが所定のau／UQグループに登録済みなら、解約して再登録しても対象外。UQ mobile→au移行プログラムと両方適用される月は、両施策の合計で月2,640円です。']
      ],
      sources: [['au公式｜受付条件・税込内訳・併用', 'https://www.au.com/mobile/campaign/2026_sv_start/'], ['au公式｜北海道の対象ネット', 'https://www.au.com/mobile/charge/charge-discount/smartvalue/catv/']],
      quiz: [['両方の月額割引で6,578円になる例。このうち1,878円が示すものは？', ['通信の請求額', '最大還元を差し引いた実質額', 'ゴールドカードの月額'], 1, '1,878円は銀行・買い物などの最大還元を差し引いた実質額です。']],
      related: ['hokkaido-internet']
    },
    {
      id: 'au-gold-device', brand: 'au', category: 'device', updated: launch, start: '2026-09-18',
      type: 'campaign', topics: ['au', 'card'],
      title: '機種変更ゴールド割',
      summary: '12月1日に対象機種を追加。ゴールドカードと機種変更の条件を満たすと、機種ごとの割引を受けられます。',
      facts: [['対象機種ごとの区分', '最大5,500円／16,500円'], ['iPhone Duo', '最大27,500円'], ['今の端末', '利用4カ月目以降']],
      sections: [
        ['対象になる人', '対象機種に替え、au PAY ゴールドカードの会員（家族カード含む）か、所定期間に新規申込み・切り替え申込みを完了した人。カードのau IDと新機種を購入する回線のau IDを照合します。'],
        ['機種と金額を照合する', '購入価格だけで金額を判定せず、公式の対象機種表で5,500円・16,500円・iPhone Duoの27,500円のいずれかを確認します。カード発行には審査があり、年会費は11,000円です。'],
        ['店頭とオンライン', '店頭の申込み期間は機種変更の前月1日から当日まで。オンラインは注文完了の前月1日から翌月末。オンラインは店頭値引きと異なり、回線切替月を1カ月目として4カ月目下旬以降にau PAY残高へ還元されます。'],
        ['併用できる条件', 'ずっとauでありがとう割とは両方の条件を満たせば併用できます。法人は機種変更ゴールド割の対象外です。']
      ],
      sources: [['au公式｜対象機種とカード判定', gold], ['KDDI公式｜長期利用割との併用', kddi]],
      related: ['au-thanks', 'au-5g-archive']
    },
    {
      id: 'au-denki', brand: 'au・UQ', category: 'energy', updated: launch, start: launch,
      type: 'campaign', topics: ['electricity', 'au', 'uq'],
      title: 'auでんきポイントアップ',
      summary: '同じグループの対象回線が2回線以上なら、電気料金に応じたPontaポイントが増えます。',
      facts: [['上乗せの上限', '+4%'], ['基本分を含む上限', '5%'], ['請求への反映', '2027年2月分から']],
      sections: [
        ['まず何を確認する？', 'auでんきの「ポイントで割引」対象のauまたはUQ回線を確認。次に、その回線のauスマートバリュー／家族割プラス、または自宅セット割／家族セット割のグループ内で、対象プランの回線を数えます。'],
        ['対象プラン', 'auはマネ活2各種、U12・U18・シニアのバリュープラン、一部の受付終了済みマネ活。UQはコミコミプランバリューが対象です。現在の契約名を照合します。'],
        ['何％戻る？', '2回線で＋1%、3回線で＋2%、4回線で＋3%、5回線以上で＋4%。基本分は対象電気料金8,000円以上で1%、8,000円未満で0.5%です。対象金額は税抜の基本料金（または最低料金）と電力量料金の合計です。'],
        ['北海道の世帯で試算', '対象回線が5回線で、対象金額が税抜15,000円なら5%で750P。請求総額からは直接計算できません。2026年12月利用分は、翌1月末の条件を満たすと2月請求で還元される例が公式にあります。']
      ],
      sources: [['auでんき公式｜還元率・対象回線・北海道の選択', 'https://www.au.com/energy/denki/merit/point_up/'], ['auでんき公式｜基本分の条件', 'https://www.au.com/energy/denki/merit/point/']],
      quiz: [['対象回線5回線、対象の税抜電気料金が15,000円の場合は何ポイント？', ['150P', '600P', '750P'], 2, '基本分1%と上乗せ4%を合わせ、15,000円×5%で750Pです。']],
      related: ['energy-support', 'uq-intro']
    },
    {
      id: 'netflix', brand: 'au・UQ', category: 'service', updated: launch, start: launch, end: '2027-03-31',
      type: 'campaign', topics: ['au', 'uq'],
      title: 'Netflixおトク割',
      summary: 'au・UQからNetflixに加入すると、広告つきスタンダードの月890円相当が最大5カ月割引になります。',
      facts: [['受付終了', '2027年3月31日'], ['割引対象の利用分', '2027年4月30日まで'], ['対象プランの割引例', '月890円相当']],
      sections: [
        ['対象になる入り方', 'au・UQのスマホ回線からNetflix単体を申し込みます。Netflixアプリから直接申し込む方法と、auのNetflix込み料金プランの利用料金、U12バリュープランは対象外です。'],
        ['加入月によって期間が変わる', '12月から4月利用分まで最大5カ月。たとえば3月加入なら3月と4月の最大2カ月です。加入タイミングによって一度支払い、利用月の翌月または翌々月までに請求から差し引かれます。'],
        ['すでに見ている人', 'Netflix込みの料金プランからは、Netflixを含まないプランへ切り替え、受付期間中にau経由で新たに単体加入する手順を確認します。現在キャリア経由の単体契約中なら、契約状態と再加入条件を先に確認します。旧ベーシックは新規受付を終了しており、再申込みでは選べません。'],
        ['上位プランとポイント', 'スタンダード・プレミアムは通常890円との差額を支払います。上位プランへ変更した月には割引上限の例外があります。キャンペーン割引の適用中はこのNetflix利用分のPonta還元はありません。']
      ],
      sources: [['au公式｜受付・対象外・割引時期', 'https://www.au.com/pr/netflixpack/'], ['au公式FAQ｜セットプランからの再申込み', 'https://www.au.com/support/faq/details/00/0000/000032/pg00003256/'], ['KDDI公式｜キャンペーン発表', 'https://www.au.com/information/topic/content/2026-024/'], ['au公式｜旧ベーシック・再申込み', 'https://www.au.com/pr/netflixpack/?openExternalBrowser=1']],
      quiz: [['2027年3月に対象条件を満たして加入した場合、割引の対象は最大何カ月？', ['2カ月', '4カ月', '5カ月'], 0, '割引は4月利用分まで。3月と4月が対象となります。']
      ]
    },
    {
      id: 'uq-parent', brand: 'UQ mobile', category: 'family', updated: launch, start: '2026-11-19',
      type: 'campaign', topics: ['uq'],
      title: 'UQ親子応援割',
      summary: '対象のお子さんと家族のスマホ料金を月1,100円割引。家族一人ひとりに対象プランの申込みが必要です。',
      facts: [['子どもの年齢', '申込時5〜18歳'], ['料金割引', '月1,100円 × 最大12カ月'], ['申込先', '対象のUQプラン']],
      sections: [
        ['家族の条件', '対象のお子さんと同じ「自宅セット割」または「家族セット割」グループに入ります。そのうえで、家族回線ごとにコミコミプランバリューかトクトクプラン2へ新たに申し込みます。両プラン間の変更も対象です。'],
        ['いつから安くなる？', '条件を満たした翌月の利用分から1年間。トクトクプラン2の5GB以下割引とは同時に加えず、親子応援割を優先します。'],
        ['以前の割引や300GB特典', '回線ごとに今年度の適用歴を確認します。対象のコミコミ親子応援プランの300GBは申込翌月10日頃までに提供。提供月の翌々月までにMy UQ mobileで受け取ると、受け取りから3年間（1,096日）使えます。']
      ],
      sources: [['UQ公式｜対象プラン・料金・FAQ', uqParent], ['KDDI公式｜家族の適用条件（PDF）', uqTerms], ['UQ公式FAQ｜前年割引中からのプラン変更', 'https://www.uqwimax.jp/mobile/support/faq/pages/pg00003278.html'], ['UQ公式FAQ｜300GBの受け取り', 'https://www.uqwimax.jp/mobile/support/faq/pages/pg00003464.html']],
      quiz: [['大人の家族回線は、子どもと同じ家族セット割グループに入れば自動で割引？', ['自動で割引', '家族回線ごとに対象プランへの新たな申込みが必要', '子どもだけが対象'], 1, 'グループは自宅セット割でも家族セット割でも対象です。成人の回線も対象プランへの新たな申込みが必要です。']],
      related: ['uq-gold', 'au-u18', 'ymobile-parent']
    },
    {
      id: 'ahamo', brand: 'ahamo・LINEMO', category: 'compare', updated: launch, start: launch, event: '料金改定',
      type: 'plan', topics: ['other'],
      title: 'ahamoの新料金とLINEMO比較',
      summary: 'ahamoは12月から使った容量で3段階。LINEMOベストプランVは30GB・月2,970円です。',
      facts: [['ahamo・40GBまで', '月3,135円'], ['60GBまで', '月4,125円'], ['120GBまで', '月5,115円']],
      sections: [
        ['段階制とは？', 'その月の利用量に応じて料金が変わる仕組みです。ahamoは40GBを超えると次の料金帯。上限設定オプション（無料）で40GBまたは60GBに設定できます。対象の既存利用者には切替時に40GBの設定が入っています。'],
        ['11月と12月で同じ40GBでも違う', '11月末までは一時的な増量で40GB・2,970円。12月から40GBまで3,135円です。大盛りオプションは11月末で終了しました。海外で使えるデータは国内との合算で最大40GBです。'],
        ['LINEMOと何を比べる？', 'LINEMOベストプランVは30GB・2,970円。両方とも1回5分以内の国内通話を含みます。普段30GB内か、40GBを超える月があるか、海外で使うかを聞くと比較しやすくなります。']
      ],
      sources: [['ahamo公式｜料金・データ量', 'https://ahamo.com/plan/'], ['ahamo公式｜12月の改定と上限設定', 'https://ahamo.com/new-ahamo/'], ['LINEMO公式｜料金プラン', 'https://www.linemo.jp/plan/index.html']],
      related: ['ahamo-november']
    },
    {
      id: 'ymobile-parent', brand: 'Y!mobile', category: 'compare', updated: '2026-11-18', start: '2026-11-18',
      type: 'campaign', topics: ['other'],
      title: 'ワイモバ親子割 2026–2027',
      summary: '5〜18歳の使用者とその家族を対象に、シンプル3 M／Lが月1,100円割引。',
      sections: [
        ['どのプランが対象？', 'シンプル3 M／Lが対象で、Sはこの親子割の対象外です。家族は対象の子どもと同じ家族割引グループに加入して、各回線が所定の契約手続きの条件を満たします。'],
        ['お客様に説明する料金', 'シンプル3 Mの月858円は、親子割に加え、おうち割 光セット（A）とPayPayカード ゴールドの割引を満たす公式例。親子割終了後も他の割引が続けば月1,958円です。カード年会費と自宅ネットの費用は別に確認します。'],
        ['申込前に照合すること', '今回の申込方法、過去の親子割適用歴、家族グループ、他の割引との併用を確認します。受付日や初月の扱いはUQ親子応援割と異なります。']
      ],
      sources: [['ソフトバンク公式｜今期の親子割と料金例', ymobile], ['Y!mobile公式｜シンプル3・親子割', 'https://www.ymobile.jp/jusetsu/jusetsu04/']],
      related: ['uq-parent', 'ymobile-previous']
    },
    {
      id: 'hokkaido-internet', brand: '北海道', category: 'internet', updated: launch,
      type: 'knowledge', topics: ['hikari', 'au', 'uq'],
      title: '北海道の自宅ネットとセット割',
      summary: '自宅の郵便番号・建物・現在のネット契約を聞き、光回線の提供可否とスマホ割引をそれぞれ確認。',
      sections: [
        ['住所から調べる', '戸建てか集合住宅か、郵便番号・番地・建物名を確認します。auひかりプラスの10ギガは提供エリアが限られます。北海道ではタイプ3を含め、公式の住所検索で申し込める速度とタイプを確認します。'],
        ['セット割の対象を確認する', 'auの「auスマートバリュー」とUQの「自宅セット割」は別の制度です。それぞれの公式一覧の北海道欄で、固定回線事業者とネット・電話など対象の組み合わせを確認します。'],
        ['工事を待てないとき', 'auひかりプラスは対象エリアで専用ルーター到着後、光工事前にモバイル通信を使える場合があります。持ち運び用ではないため、利用先の住所と電波を確認します。']
      ],
      sources: [['KDDI公式｜郵便番号で提供エリアを検索', 'https://bb-application.au.kddi.com/auhikari/zipcode'], ['au公式｜北海道の対象固定サービス', 'https://www.au.com/mobile/charge/charge-discount/smartvalue/catv/'], ['UQ公式｜北海道の自宅セット割対象', 'https://www.uqwimax.jp/mobile/plan/discount/setwari/alliance/'], ['au公式｜auひかりプラス', 'https://www.au.com/pr/auhikari_plus/']],
      related: ['au-smart-start']
    },
    {
      id: 'uq-intro', brand: 'UQ mobile', category: 'service', updated: launch, start: '2026-07-01',
      type: 'campaign', topics: ['uq'],
      title: 'UQ紹介キャンペーン',
      summary: '条件を満たす紹介1回線ごとに、紹介した人へau PAY 残高5,000円相当。月4回線まで。',
      facts: [['1回線ごと', '5,000円相当'], ['上限', '月20,000円相当'], ['還元先', '紹介した人']],
      sections: [
        ['紹介された人', 'コミコミプランバリューまたはトクトクプラン2に新たに申し込み、翌月初にも利用中であること。対象の2プラン間の変更は対象外です。'],
        ['紹介した人', '紹介された人の申込月の前月1日から翌月末までにエントリーし、申込月の2カ月後の月末までにau PAY利用開始登録を済ませます。'],
        ['12月の手続き例', '紹介された人が12月に申し込む場合、紹介者は11月1日〜1月31日にエントリー、2月末までにau PAYを登録し、条件を満たすと3月下旬以降に還元。オンラインでは開通月を確認します。']
      ],
      sources: [['UQ公式｜紹介条件と申込時期', 'https://www.uqwimax.jp/mobile/cp/introduction/']],
      related: ['uq-gold', 'au-denki']
    },
    {
      id: 'reading-a-quote', brand: '接客の基本', category: 'basics', updated: launch,
      type: 'knowledge', topics: ['au', 'uq', 'card'],
      title: '見積もりの読み方｜請求・還元・終了後',
      summary: '見積もりは「いま払う金額」「あとで戻る金額」「割引が終わった後」の順で伝えると分かりやすくなります。',
      sections: [
        ['最初に、毎月支払う金額', '月額基本料から、請求書で差し引かれる割引を引きます。端末代、固定回線、カード年会費、通話などの費用も分けて伝えます。'],
        ['次に、あとで戻る金額', 'Pontaポイント、au PAY残高、銀行への入金は受取先が異なります。どこへ、いくら、いつ戻るかを伝え、実質額の前提をそろえます。'],
        ['最後に、いついくら変わるか', 'キャンペーンの申込期限、個別に何カ月続くか、終了後の料金をそれぞれ確認します。UQコミコミでは最初の最大13カ月と14カ月目以降を並べて見せます。']
      ],
      sources: [['au公式｜請求と還元の内訳例', 'https://www.au.com/mobile/campaign/2026_sv_start/'], ['UQ公式｜13カ月と14カ月目以降の例', 'https://www.uqwimax.jp/mobile/otokuwari/']],
      related: ['uq-gold', 'au-smart-start', 'au-u18']
    },
    {
      id: 'energy-support', brand: '北海道', category: 'energy', updated: launch, start: launch, end: '2027-02-28', event: '対象利用期間',
      type: 'campaign', topics: ['electricity', 'gas'],
      title: '冬の電気・ガス料金の負担軽減',
      summary: '北海道のauでんきや「ほくでんガス for au」も、2026年12月〜2027年2月利用分に国の負担軽減が適用されます。',
      sections: [
        ['電気の値引き', '12月利用分は1kWhあたり1円、1・2月利用分は1kWhあたり4.5円。たとえば1月が300kWhなら1,350円です。'],
        ['都市ガスの値引き', 'ほくでんガス for auは、12月利用分が1㎥あたり4円、1・2月利用分が1㎥あたり18円。提供エリアや契約先は公式で確認します。'],
        ['明細に出る時期', '利用月と請求月は異なります。12月利用分は多くのお客様で2月請求、一部は3月請求です。auでんきのポイントアップとは別の値引きです。']
      ],
      sources: [['auでんき公式｜国の値引きと対象ガス', 'https://www.au.com/energy/denki/other/futankeigen/']],
      related: ['au-denki']
    },
    {
      id: 'au-5g-archive', brand: 'au', category: 'device', updated: launch, start: '2020-12-01', end: '2026-11-30',
      type: 'campaign', topics: ['au'],
      title: '5G機種変更おトク割',
      summary: '2026年11月30日に終了。12月からの機種変更は、利用中の期間・カードの条件・対象機種を改めて確認します。',
      sources: [['au公式｜2026年11月30日終了のお知らせ', 'https://www.au.com/mobile/campaign/5g-otoku/']],
      related: ['au-thanks', 'au-gold-device']
    },
    {
      id: 'ahamo-november', brand: 'ahamo', category: 'compare', updated: '2026-11-30', end: '2026-11-30', event: '対象利用期間',
      type: 'campaign', topics: ['other'],
      title: 'ahamo データ増量おためしキャンペーン',
      summary: '2026年11月末までの一時増量。月2,970円で国内40GB、海外は最大30GBでした。',
      sections: [['12月の切替', '12月1日に段階制へ改定。40GBまでの基本料金は月3,135円となり、海外の上限は最大40GBです。']],
      sources: [['ahamo公式FAQ｜一時増量の条件', 'https://faq.ahamo.com/faq/show/4124?site_domain=default'], ['ahamo公式｜新料金', 'https://ahamo.com/new-ahamo/']],
      related: ['ahamo']
    },
    {
      id: 'ymobile-previous', brand: 'Y!mobile', category: 'compare', updated: '2026-06-01', start: '2025-11-13', end: '2026-06-01',
      type: 'campaign', topics: ['other'],
      title: 'ワイモバ親子割 2025–2026',
      summary: '前年度の親子割は2026年6月1日に受付終了。適用中の旧契約を確認するときに参照します。',
      sources: [['Y!mobile公式｜前年度の受付終了', 'https://www.ymobile.jp/info/press/2026/26041001.html']],
      related: ['ymobile-parent']
    }
  ];

  function japanDate(now = new Date()) {
    return new Date(Number(now) + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  }

  function status(article, today = japanDate()) {
    if (article.end && article.end < today) return 'expired';
    if (article.start && article.start > today) return 'upcoming';
    return article.end || article.start ? 'active' : 'guide';
  }

  return { articles, types, topics, japanDate, status };
})();

if (typeof module !== 'undefined') module.exports = ReearningContent;
