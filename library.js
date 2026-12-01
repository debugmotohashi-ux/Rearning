'use strict';

const ReearningLibrary = (() => {
  const { articles, types, topics, japanDate, status } = ReearningContent;
  const categories = {
    family: '家族・学割', price: '料金・カード', device: '機種変更',
    energy: 'でんき・ガス', internet: '自宅ネット', compare: '他社比較',
    service: 'サービス', basics: '基礎・用語'
  };
  const statusLabels = { active: '受付・提供中', upcoming: '開始予定', expired: '期限切れ', guide: '教材' };
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h14V10M10 20v-5h4v5"/>',
    book: '<path d="M12 6c-3-2-6-3-9-2v15c3-1 6 0 9 2 3-2 6-3 9-2V4c-3-1-6 0-9 2zm0 0v15"/>',
    check: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6m-6 9 2 2 4-4"/>',
    archive: '<rect x="4" y="4" width="16" height="4" rx="1"/><path d="M5 8v12h14V8m-9 4h4"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
    family: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m1-15a3 3 0 0 1 0 6m1 2a5 5 0 0 1 4 5v2"/>',
    price: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h3"/>',
    device: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>',
    energy: '<path d="m13 2-8 12h6l-1 8 9-12h-6z"/>',
    internet: '<path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4.5 4.5 0 0 1 6 0m-3 4h.01"/>',
    compare: '<path d="M4 7h16m-4-4 4 4-4 4m4 6H4m4-4-4 4 4 4"/>',
    service: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
    basics: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3 2.5c-.5.2-.5.7-.5 1.5m0 4h.01"/>',
    calendar: '<rect x="4" y="6" width="16" height="15" rx="2"/><path d="M8 3v6m8-6v6M4 11h16"/>',
    pin: '<path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
    external: '<path d="M13 4h7v7m0-7-9 9m6 0v7H4V7h7"/>',
    save: '<path d="M6 4h12v17l-6-4-6 4z"/>'
  };
  const pageNames = { home: ['home', '新着'], learn: ['book', '教材を探す'], test: ['check', '確認問題'], archive: ['archive', '期限切れ'], profile: ['user', '学習記録'] };
  const typeIcons = { plan: ['device', 'device'], campaign: ['calendar', 'price'], knowledge: ['book', 'internet'], service: ['check', 'energy'] };
  const filterGroups = {
    type: { label: '情報の種類', options: types },
    topic: { label: 'テーマ', options: topics }
  };
  const listOrders = { type: '種類別', topic: 'テーマ別', flat: '一覧' };
  const saveKey = 'rearning_bookmarks_v1';
  const quizKey = 'rearning_campaign_answers_v1';
  let catalog;
  let dateShown;
  let lastList = '#learn';
  let currentPage;

  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
  const icon = name => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const shortDate = value => value ? `${Number(value.slice(5, 7))}/${Number(value.slice(8))}` : '';
  const longDate = value => value ? value.replace(/^(\d{4})-0?(\d+)-0?(\d+)$/, '$1年$2月$3日') : '';
  const period = a => {
    if (a.closed) return a.closed;
    if (a.end && a.start) return `${longDate(a.start)}〜${longDate(a.end)}`;
    if (a.end) return `${longDate(a.end)}まで`;
    if (a.start && a.event) return `${longDate(a.start)}から`;
    if (a.start) return `${longDate(a.start)}〜終了日未定`;
    return '';
  };
  const articleStatus = (a, today) => a.closed ? 'expired' : status(a, today);

  function readStore(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }

  function route(view, params = {}) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) if (value) query.set(key, value);
    return `#${view}${query.size ? '?' + query : ''}`;
  }

  function plain(html) {
    const element = document.createElement('template');
    element.innerHTML = String(html ?? '').replace(/<\/(?:p|div|li|dd|dt|tr|h[1-6])>/gi, ' $&').replace(/<br\s*\/?>/gi, ' ');
    return element.content.textContent.trim();
  }

  function normalize(text) {
    return text.normalize('NFKC').toLowerCase()
      .replace(/[ァ-ヶ]/g, letter => String.fromCharCode(letter.charCodeAt(0) - 0x60))
      .replace(/[\s・･,，:−–—ー\-／/]/g, '');
  }

  const aliases = {
    'uq-gold': 'コミコミ コミコミプランバリュー ゴールド Gクレカ カード 660円',
    'au-u18': '学割 18歳 ギガ増量 10ギガ U18バリュー スマホデビュー',
    'au-smart-start': 'スマバリ マネ活2 固定回線 家族割 1878円 1480円',
    'au-thanks': '長期利用 長期割 機種変 10年 ありがとう割',
    'au-gold-device': '機種変 Gクレカ ゴールド iPhone Android',
    'uq-parent': 'UQ 親子割 学割 親子応援 300GB トクトク2',
    ahamo: 'アハモ ラインモ ドコモ 40ギガ 40GB 段階制',
    'ymobile-parent': 'ワイモバ Ymobile 親子 学割',
    'au-denki': 'ポイントアップ 電気 Ponta ポンタ 5回線',
    'hokkaido-internet': '光 ひかり 10ギガ 札幌 北海道 提供エリア 郵便番号',
    netflix: 'ネットフリックス サブスク OTT'
  };

  const topicSources = {
    '請求グループ': ['au公式｜請求をまとめる', 'https://www.au.com/support/service/common/matomete/'],
    '家族割グループ': ['au公式｜家族割プラス', 'https://www.au.com/mobile/charge/charge-discount/kazoku-wari-plus/'],
    '割引グループ': ['UQ公式｜家族セット割', 'https://www.uqwimax.jp/mobile/newplan/kazoku/'],
    '家族割プラス': ['au公式｜家族割プラス', 'https://www.au.com/mobile/charge/charge-discount/kazoku-wari-plus/'],
    '家族セット割': ['UQ公式｜家族セット割', 'https://www.uqwimax.jp/mobile/newplan/kazoku/'],
    '自宅セット割': ['UQ公式｜自宅セット割', 'https://www.uqwimax.jp/mobile/newplan/setwari/'],
    '自宅セット割（でんきコース）': ['UQ公式｜自宅セット割', 'https://www.uqwimax.jp/mobile/newplan/setwari/'],
    'auスマートバリュー': ['au公式｜auスマートバリュー', 'https://www.au.com/mobile/charge/charge-discount/smartvalue/'],
    'au PAYカードお支払い割': ['au公式｜カードお支払い割', 'https://www.au.com/mobile/charge/discount-option/aupay-card-wari/'],
    'データくりこし': ['UQ公式｜データくりこし', 'https://www.uqwimax.jp/mobile/plan/komikomi-pv/'],
    '速度制限': ['UQ公式｜データ量と速度制限の例', 'https://www.uqwimax.jp/mobile/plan/tokutoku2/'],
    'テザリング': ['au公式｜テザリング', 'https://www.au.com/mobile/service/tethering/'],
    'データチャージ': ['au公式｜データチャージ', 'https://www.au.com/mobile/charge/data-option/data-charge/'],
    'Pontaパス': ['au公式｜プラン付帯サービス', 'https://www.au.com/mobile/charge/smartphone/plan/service/'],
    'サブスクぷらすポイント': ['au公式｜対象サービスと還元率', 'https://www.au.com/payment/point/subscription-plus/'],
    'RCS': ['au公式｜RCS', 'https://www.au.com/mobile/service/rcs/'],
    '店頭サポート定額': ['au公式｜店頭サポート', 'https://www.au.com/mobile/service/tentousettei-support/'],
    'スマイルハート割引': ['au公式｜割引の併用', 'https://www.au.com/mobile/charge/charge-discount/combination/'],
    'auでんき（手続き・受付）': ['auでんき公式｜よくある質問', 'https://www.au.com/energy/denki/faq/'],
    '日専連': ['日専連公式｜北海道の申込先', 'https://www.nissenren.or.jp/nsr/mousikomi/index.html'],
    'JAPADEN': ['ジャパン電力公式｜旧プランと受付状況', 'https://japaden.jp/electricity/plans/low/'],
    'JOGでんき': ['常口アトム公式｜JOG電気', 'https://jog-shinseikatsu.com/jogdenki/index.php'],
    'ストエネ（ストエネルギー）': ['ストエネ公式｜北海道の料金', 'https://sutoene-service.jp/service/electricity/'],
    '他社でんき比較の考え方': ['電力・ガス取引監視等委員会｜電力の契約・料金', 'https://www.egc.meti.go.jp/info/faq/answer.html']
  };
  const internetSource = ['au公式｜インターネットの提供条件', 'https://www.au.com/pr/auhikari_plus/'];
  const cardSource = ['au PAY カード公式｜通信料金の還元と条件', 'https://www.kddi-fs.com/merit/point/communication_fee/'];
  const repairSource = ['au公式｜故障・紛失時の対応', 'https://www.au.com/support/service/mobile/trouble/breakdown-loss/'];
  const sourcesFor = (title, fallback) => [topicSources[title] || fallback].filter(Boolean);

  const termTopics = {
    '請求グループ': ['au', 'uq'],
    '家族割グループ': ['au', 'uq'],
    '割引グループ': ['au', 'uq'],
    '家族割プラス': ['au'],
    '家族セット割': ['uq'],
    '自宅セット割': ['uq', 'electricity'],
    '自宅セット割（でんきコース）': ['uq', 'electricity'],
    'auスマートバリュー': ['au'],
    'au PAYカードお支払い割': ['au', 'uq', 'card'],
    'データくりこし': ['uq'],
    'Pontaパス': ['au', 'uq'],
    'マネ活': ['au', 'card'],
    '還元率': ['card'],
    '年会費': ['card'],
    '与信枠': ['card'],
    '還元・特典（≠割引）': ['card', 'uq'],
    'Pontaポイント': ['au', 'uq', 'card'],
    'ダブルセットポイント': ['electricity', 'gas'],
    'ケータイ補償': ['card', 'au']
  };

  const serviceTaxonomy = {
    'auでんき（仕組みと基本）': { type: 'knowledge' },
    'ほくでんガス for au': { topics: ['gas', 'electricity'] },
    'au PAYゴールドカード': { topics: ['card', 'au', 'uq'] },
    'au PAYカード（一般）': { topics: ['card', 'au', 'uq'] },
    'au PAY・Pontaポイントの基礎': { type: 'knowledge' },
    '本命は「ゴールドを取ること」': { type: 'knowledge' },
    '他社クレカ比較の考え方': { type: 'knowledge' },
    '他社でんき比較の考え方': { type: 'knowledge' },
    '手続き名の整理': { type: 'service' },
    'J:COM': { type: 'knowledge', topics: ['jcom'] },
    'J:COM 料金（NET・TV）': { type: 'plan', topics: ['jcom'] },
    'J:COM 割引（スタート割・青春割・セット割）': { type: 'campaign', topics: ['jcom'] },
    'In My Room・分譲相対の料金': { type: 'plan', topics: ['jcom'] },
    '案内の役割とコンプラ（最重要）': { type: 'knowledge' }
  };

  function extractSources(html) {
    const node = document.createElement('template');
    node.innerHTML = html || '';
    return Array.from(node.content.querySelectorAll('a[href^="https://"]'), link => {
      const label = link.parentElement.querySelector('span')?.textContent || link.textContent;
      return [label.trim(), link.getAttribute('href')];
    });
  }

  function buildCatalog() {
    const c6 = CH6.init.catalog;
    const c7 = CH7.init.catalog;
    const items = [...articles];
    const add = (id, group, item) => items.push({ id, topics: [], ...group, ...item });
    c6.PLANS.forEach(p => {
      const category = /親子|U12|U18/.test(p.name) ? 'family' : 'price';
      const type = p.src.endsWith('/ouenwari/') ? 'campaign' : 'plan';
      const planTopics = /マネ活|ゴールド条件/.test(p.name) ? [p.brand, 'card'] : [p.brand];
      add('plan-' + qhash(p.name), { ch: 'ch6', tab: 'plans', category, brand: topics[p.brand], type, topics: planTopics }, {
        title: p.name, summary: plain(p.one), checked: p.chk || c6.CHK, facts: [['データ容量・区分', p.gb]],
        legacy: () => c6.priceHTML(p.price) + specList(p.spec) + `<p>${p.pt}</p>${p.detail || ''}`,
        sources: [[p.brand === 'uq' ? 'UQ公式｜料金・条件' : 'au公式｜料金・条件', p.src]],
        related: p.name.startsWith('UQ親子応援割') ? ['uq-parent'] : p.name === 'U18バリュープラン' ? ['au-u18'] : []
      });
    });
    c6.OTHERS.carriers.forEach((carrier, index) => {
      const group = { ch: 'ch6', tab: 'others', category: 'compare', brand: carrier.br, checked: carrier.chk || c6.CHK, topics: ['other'] };
      add('carrier-' + index, group, {
        type: 'knowledge', title: carrier.name, summary: plain(carrier.sub),
        legacy: () => `<p>${carrier.pt || ''}</p>${carrier.detail || ''}${carrier.warn ? `<p class="rl-warning">${carrier.warn}</p>` : ''}`,
        sources: [[carrier.srcLabel || '公式｜料金プラン', carrier.src]],
        related: carrier.br === 'ワイモバ' ? ['ymobile-parent'] : carrier.br === 'ドコモ' ? ['ahamo'] : []
      });
      (carrier.plans || []).forEach((p, plan) => {
        if (p.n === 'ahamo' && articles.some(a => a.id === 'ahamo' && articleStatus(a) === 'active')) return;
        add(`carrier-${index}-plan-${plan}`, group, {
          type: 'plan', title: p.n, summary: plain(p.p), legacy: () => specList({ '容量': p.gb, [p.lowLabel || '割引後の例']: p.low, '割引の条件': p.disc, '補足': p.note }),
          sources: [['公式｜料金・条件', p.src || carrier.src]]
        });
      });
    });
    const common = { ch: 'ch6', category: 'basics', brand: '基礎', type: 'knowledge' };
    c6.GROUPS.forEach(g => add('group-' + qhash(g.name), { ...common, tab: 'groups' }, {
      title: plain(g.name), summary: plain(g.desc), topics: termTopics[g.name], legacy: () => `<p>${g.sm}</p>`, sources: sourcesFor(g.name)
    }));
    c6.CALL.forEach((c, index) => add('call-' + index, { ...common, tab: 'call', brand: topics[c.brand], type: 'service', topics: [c.brand] }, {
      title: c.title, summary: '通話オプションの月額と対象の通話を確認。',
      legacy: () => `<ul>${c.rows.map(row => `<li><strong>${row[0]}</strong>　${row[1]}<br>${row[2]}</li>`).join('')}</ul><p>${c.note}</p>`,
      sources: [['公式｜通話オプション', c.brand === 'uq' ? c6.SRC.uqplan : c6.SRC.auplan]]
    }));
    c6.TERMS.forEach(t => add('plan-term-' + qhash(t.t), { ...common, tab: 'terms' }, {
      title: t.t, summary: plain(t.d), topics: termTopics[t.t] || [], legacy: () => `<p>${t.f}</p>`, sources: sourcesFor(t.t, ['au公式｜プランと料金の用語例', c6.SRC.auplan])
    }));
    c6.HISTORY.forEach((h, index) => add('history-' + index, { ...common, tab: 'hist' }, {
      title: h.era, summary: '携帯電話と通信技術の主な出来事。', legacy: () => specList(Object.fromEntries(h.items.map(item => [item.y, item.e])))
    }));
    for (const [group, entries] of Object.entries(c6.SERVICES)) {
      entries.forEach(s => add('phone-service-' + qhash(s.name), { ch: 'ch6', tab: 'svc', category: 'service', brand: 'au・UQ' }, {
        type: 'service', topics: /Pontaパス|サブスクぷらすポイント|RCS/.test(s.name) ? ['au', 'uq'] : ['au'],
        title: s.name, summary: plain(s.d), facts: s.free ? [['利用区分', s.free]] : [],
        sources: sourcesFor(s.name, group === 'hosho' ? repairSource : ['au公式｜プラン付帯サービス', 'https://www.au.com/mobile/charge/smartphone/plan/service/'])
      }));
    }
    const mvno = c6.OTHERS.mvno;
    add('mno-mvno', { ch: 'ch6', tab: 'others', category: 'compare', brand: '基礎' }, {
      type: 'knowledge', topics: ['other'], title: 'MNOとMVNOの違い', summary: plain(mvno.desc),
      legacy: () => specList(Object.fromEntries(mvno.rows.map(row => [row.t, row.v]))),
      sources: [['総務省｜携帯電話ポータルサイト', 'https://www.soumu.go.jp/menu_seisaku/ictseisaku/keitai_portal/']]
    });
    for (const [brand, plans] of Object.entries(c6.PASTPLANS)) {
      plans.forEach((p, index) => add(`past-${brand}-${index}`, { ch: 'ch6', tab: 'past', category: 'price', brand: topics[brand], type: 'plan', topics: [brand] }, {
        title: p.n, summary: p.d, closed: p.e, legacy: () => specList({ '当時の容量': p.gb, '現在の比較候補': p.now }),
        sources: [['公式｜現在の比較候補', p.src]]
      }));
    }
    const serviceGroups = {
      ovlist: ['ov', 'basics', 'knowledge', []],
      cardlist: ['card', 'price', 'service', ['card']],
      energylist: ['energy', 'energy', 'service', ['electricity']],
      netbaselist: ['netbase', 'internet', 'knowledge', []],
      netlist: ['net', 'internet', 'service', []],
      banklist: ['bank', 'price', 'knowledge', ['au']],
      ocardlist: ['ocard', 'compare', 'service', ['card']],
      oenergylist: ['oenergy', 'energy', 'plan', ['electricity']]
    };
    for (const [list, [tab, category, type, groupTopics]] of Object.entries(serviceGroups)) {
      c7.CARDS[list].forEach(c => {
        const links = extractSources(c.src);
        const fallback = category === 'internet' ? internetSource : category === 'price' || tab === 'ocard' ? cardSource : null;
        add(`service-${tab}-${qhash(c.t)}`, { ch: 'ch7', tab, category, brand: 'サービス', type, topics: groupTopics }, {
          ...serviceTaxonomy[c.t],
          title: c.t, summary: plain(c.lead || c.sub), legacy: () => c7.cardBody({ ...c, lead: '', src: '' }),
          sources: links.length ? links : sourcesFor(c.t, fallback)
        });
      });
    }
    c7.HP_CARDS.forEach(c => add('hikari-' + c.id, { ch: 'ch7', tab: 'net', category: 'internet', brand: 'auひかりプラス' }, {
      type: { prices: 'plan', discounts: 'campaign', apply: 'service', wifi: 'service' }[c.id] || 'knowledge',
      topics: c.id === 'gold' ? ['hikari', 'card'] : ['hikari'],
      title: 'auひかりプラス｜' + c.t, summary: plain(c.lead || c.sub), legacy: () => (c.html || '') + c7.cardBody({ ...c, lead: '', src: '' }),
      sources: extractSources(c.src)
    }));
    c7.TERMS.forEach(t => add('service-term-' + qhash(t.t), { ch: 'ch7', tab: 'terms', category: 'basics', brand: '用語' }, {
      type: 'knowledge', topics: termTopics[t.t] || [], title: t.t, summary: plain(t.d),
      sources: sourcesFor(t.t, /ONU|ルーター|プロバイダ|光コラボ|新規申込|転用|事業者変更|回線再利用|シェアド|VDSL|固定代替/.test(t.t) ? internetSource : null)
    }));
    return items;
  }

  function specList(spec) {
    return '<dl class="rl-spec">' + Object.entries(spec).filter(([, value]) => value).map(([label, value]) => (
      `<div><dt>${escape(label)}</dt><dd>${value}</dd></div>`
    )).join('') + '</dl>';
  }

  function sourceLink([label, url]) {
    return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}${icon('external')}</a>`;
  }

  function comparisonTable({ title, columns, rows }) {
    return `<div class="rl-table rl-comparison" tabindex="0" role="region" aria-label="${escape(title)}">
      <table>
        <caption>${escape(title)}</caption>
        <thead><tr>${columns.map(column => `<th scope="col">${escape(column)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([heading, ...cells]) => `<tr><th scope="row">${escape(heading)}</th>${cells.map(cell => `<td>${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  function card(a, options = {}) {
    const state = articleStatus(a, dateShown);
    const date = state === 'expired' ? (a.end ? '終了 ' + a.end.replaceAll('-', '/') : '受付終了') :
      state === 'upcoming' ? '開始 ' + shortDate(a.start) :
      a.end ? (a.event ? '対象 ' : '受付 ') + shortDate(a.end) + 'まで' :
      a.updated ? '更新 ' + shortDate(a.updated) : '';
    return `<article class="rl-item tone-${a.category}">
      <div class="rl-item-meta"><span class="rl-item-icon">${icon(a.category)}</span><span class="rl-brand">${escape(a.brand)}</span>
      <span class="rl-meta-date">${date}</span></div>
      <h3><a href="#article/${a.id}">${escape(a.title)}</a></h3>
      <p>${escape(a.summary)}</p>
      ${options.labels ? `<div class="rl-item-labels">${[types[a.type], ...a.topics.map(t => topics[t]).filter(t => t !== a.brand)].map(label => `<span>${escape(label)}</span>`).join('')}</div>` : ''}
      ${options.facts && a.facts?.length ? `<div class="rl-item-fact"><strong>${escape(a.facts[0][1])}</strong> <span>${escape(a.facts[0][0])}</span></div>` : ''}
    </article>`;
  }

  function searchForm(value = '', hero = false) {
    return `<form class="rl-search" role="search">
      <label class="rl-sr" for="catalog-search">教材を検索</label>
      <span class="rl-search-icon">${icon('search')}</span>
      <input id="catalog-search" name="q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" value="${escape(value)}" placeholder="例：親子割、ゴールド">
      ${hero ? '<button type="submit">検索</button>' : ''}
    </form>`;
  }

  function wireSearch(root, submit, change) {
    const form = root.querySelector('.rl-search');
    const input = form.elements.q;
    form.addEventListener('submit', event => {
      event.preventDefault();
      submit(input.value.trim());
    });
    if (change) input.addEventListener('input', () => change(input.value.trim()));
  }

  function renderHome(v) {
    const live = articles.filter(a => articleStatus(a, dateShown) !== 'expired' && a.updated <= dateShown);
    const fresh = live.filter(a => a.start).sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 10);
    const deadlines = live.filter(a => a.end).sort((a, b) => a.end.localeCompare(b.end)).slice(0, 3);
    const areas = [
      ['auひかりの提供エリア', 'https://bb-application.au.kddi.com/auhikari/zipcode'],
      ['auの自宅ネット一覧', 'https://www.au.com/mobile/charge/charge-discount/smartvalue/catv/'],
      ['UQの自宅セット割対象', 'https://www.uqwimax.jp/mobile/plan/discount/setwari/alliance/']
    ];
    v.innerHTML = `<div class="rl-page">
      <section class="rl-hero">
        <div class="rl-hero-location">${icon('pin')} 北海道の店舗スタッフ向け</div>
        <h1>接客に必要な情報を探す</h1>
        <p>キャンペーンの条件、料金の見積もり、公式案内をまとめて確認。</p>
        ${searchForm('', true)}
      </section>
      <section class="rl-category-board" aria-label="カテゴリから探す">
        <div class="rl-category-row">
          <h2>情報の種類</h2>
          <div class="rl-categories">
            ${Object.entries(types).map(([key, label]) => {
              const [symbol, tone] = typeIcons[key];
              return `<a class="tone-${tone}" href="${route('learn', { type: key })}"><span class="rl-item-icon">${icon(symbol)}</span>${label}</a>`;
            }).join('')}
          </div>
        </div>
        <div class="rl-category-row">
          <h2>テーマ</h2>
          <div class="rl-categories rl-category-topics">
            ${Object.entries(topics).map(([key, label]) => `<a href="${route('learn', { topic: key })}">${label}</a>`).join('')}
          </div>
        </div>
      </section>
      <div class="rl-columns">
        <section aria-labelledby="updates-title">
          <div class="rl-section-heading"><div><h2 id="updates-title">新着情報</h2><p>北海道で案内できる施策と料金改定</p></div><a href="#learn">教材一覧</a></div>
          <div class="rl-grid">${fresh.map(a => card(a, { facts: true })).join('') || '<p>掲載中の新着情報はありません。</p>'}</div>
        </section>
        <aside class="rl-aside" aria-label="期限と地域の確認">
          <section class="rl-panel">
            <div class="rl-panel-title"><span class="rl-panel-icon">${icon('calendar')}</span><h2>受付・適用期限</h2></div>
            <div class="rl-deadlines">${deadlines.map(a => `<a href="#article/${a.id}"><time datetime="${a.end}">${shortDate(a.end)}</time><span>${escape(a.title)}<small>${a.event || '受付終了'}</small></span></a>`).join('') || '<p>期限が決まっている掲載施策はありません。</p>'}</div>
            <a class="rl-panel-link" href="#archive">期限切れを見る</a>
          </section>
          <section class="rl-panel">
            <div class="rl-panel-title"><span class="rl-panel-icon rl-pin">${icon('pin')}</span><h2>北海道の提供エリア</h2></div>
            <p>住所ごとに、光回線やセット割の対象を確認できます。</p>
            <div class="rl-area-links">${areas.map(source => sourceLink(source)).join('')}</div>
            <a class="rl-panel-link" href="#article/hokkaido-internet">確認の手順を見る</a>
          </section>
        </aside>
      </div>
    </div>`;
    wireSearch(v, q => navigate(route('learn', { q })));
  }

  function searchable(a) {
    if (!a.searchText) {
      const body = a.legacy?.();
      const fields = [a.title, a.brand, a.summary, categories[a.category], types[a.type], ...a.topics.map(t => topics[t]), aliases[a.id],
        ...(a.facts || []).flat(), ...(a.sections || []).flat(), body && plain(body)];
      a.searchText = normalize(fields.filter(Boolean).join(' '));
    }
    return a.searchText;
  }

  function resultGroups(articles, order, topic) {
    if (order === 'type') {
      return Object.entries(types).map(([key, label]) => [label, articles.filter(a => a.type === key)]);
    }
    if (topic) return [[topics[topic], articles]];
    const byTopic = Object.entries(topics).map(([key, label]) => [label, articles.filter(a => a.topics.includes(key))]);
    return [...byTopic, ['共通知識・その他', articles.filter(a => a.topics.length === 0)]];
  }

  function renderList(v, params, archive) {
    const view = archive ? 'archive' : 'learn';
    const getFilter = (key, options) => Object.hasOwn(options, params.get(key)) ? params.get(key) : '';
    const selection = {
      q: params.get('q') || '',
      type: getFilter('type', types),
      topic: getFilter('topic', topics),
      category: getFilter('category', categories),
      order: getFilter('order', listOrders),
      saved: !archive && params.get('saved') === '1' ? '1' : ''
    };
    const saved = new Set(readStore(saveKey, []));
    const limits = 24;
    let shown = limits;
    v.innerHTML = `<div class="rl-page">
      <header class="rl-page-heading"><h1>${archive ? '期限切れ' : '教材を探す'}</h1>
        <p>${archive ? '受付や対象期間が終了した施策・旧プランを確認できます。' : 'キーワード、情報の種類、テーマを組み合わせて探せます。'}</p>
      </header>
      <div class="rl-list-controls">
        ${searchForm(selection.q)}
        ${Object.entries(filterGroups).map(([field, {label, options}]) => `<fieldset class="rl-filter-group">
          <legend>${label}</legend>
          <div class="rl-filters">${[['', 'すべて'], ...Object.entries(options)].map(([value, title]) => `<button type="button" data-filter="${field}" data-value="${value}">${title}</button>`).join('')}</div>
        </fieldset>`).join('')}
        <div class="rl-filters rl-filter-actions">
          ${selection.category ? `<button type="button" data-category-clear aria-label="${categories[selection.category]} の絞り込みを解除">${categories[selection.category]} ×</button>` : ''}
          ${archive ? '' : `<button type="button" data-saved>${icon('save')} 保存済み</button>`}
          <button type="button" data-reset hidden>絞り込みを解除</button>
        </div>
      </div>
      <div class="rl-section-heading rl-list-heading">
        <div><h2>${archive ? '終了した情報' : '教材一覧'}</h2><p class="rl-result-count" role="status"></p></div>
        <div class="rl-filters rl-list-order" role="group" aria-label="教材一覧の並べ方">
          ${Object.entries(listOrders).map(([order, label]) => `<button type="button" data-order="${order}">${label}</button>`).join('')}
        </div>
      </div>
      <div class="rl-results"></div>
      <button type="button" class="rl-button rl-more" hidden>もっと表示</button>
    </div>`;
    const output = v.querySelector('.rl-results');
    const more = v.querySelector('.rl-more');
    const input = v.querySelector('#catalog-search');
    const tiles = entries => entries.map(a => card(a, {labels: true})).join('');
    function renderResults() {
      const tokens = selection.q.split(/\s+/).map(normalize).filter(Boolean);
      const match = catalog.filter(a => {
        const expired = articleStatus(a, dateShown) === 'expired';
        const eligible = selection.saved ? saved.has(a.id) : expired === archive;
        return eligible &&
          (!selection.type || a.type === selection.type) &&
          (!selection.topic || a.topics.includes(selection.topic)) &&
          (!selection.category || a.category === selection.category) &&
          tokens.every(token => searchable(a).includes(token));
      });
      if (tokens.length) {
        const priority = a => tokens.reduce((sum, token) => sum + (normalize(a.title + ' ' + (aliases[a.id] || '')).includes(token) ? 1 : 0), 0);
        match.sort((a, b) => priority(b) - priority(a));
      } else if (archive) {
        match.sort((a, b) => (b.end || '').localeCompare(a.end || ''));
      }
      v.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === selection[b.dataset.filter])));
      v.querySelector('[data-saved]')?.setAttribute('aria-pressed', String(Boolean(selection.saved)));
      const oldCategory = v.querySelector('[data-category-clear]');
      if (oldCategory) oldCategory.hidden = !selection.category;
      v.querySelector('[data-reset]').hidden = !(selection.type || selection.topic || selection.category || selection.saved);
      v.querySelector('.rl-result-count').textContent = `${match.length}件`;
      const order = selection.order || (selection.q || archive ? 'flat' : 'type');
      v.querySelectorAll('[data-order]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.order === order)));
      if (match.length === 0) {
        output.innerHTML = '<div class="rl-empty"><h3>該当する教材がありません</h3><p>別の言葉で検索するか、絞り込みを解除してください。</p></div>';
      } else if (order === 'flat') {
        output.innerHTML = `<div class="rl-grid">${tiles(match.slice(0, shown))}</div>`;
      } else {
        const groups = resultGroups(match, order, selection.topic).filter(([, entries]) => entries.length);
        const open = groups.length === 1 || selection.q || selection.type || selection.topic || selection.category || selection.saved;
        output.innerHTML = groups.map(([label, entries]) => `<details class="rl-result-group"${open ? ' open' : ''}>
          <summary><span>${escape(label)}</span><span class="rl-group-count">${entries.length}件</span></summary>
          <div class="rl-grid">${tiles(entries)}</div>
        </details>`).join('');
      }
      more.hidden = order !== 'flat' || shown >= match.length;
      lastList = route(view, selection);
    }
    function update(values) {
      Object.assign(selection, values);
      window.history.replaceState(null, '', route(view, selection));
      shown = limits;
      renderResults();
    }
    wireSearch(v, q => update({ q }), q => update({ q }));
    v.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => update({ [b.dataset.filter]: b.dataset.value, category: '' })));
    v.querySelectorAll('[data-order]').forEach(b => b.addEventListener('click', () => update({ order: b.dataset.order })));
    v.querySelector('[data-saved]')?.addEventListener('click', () => update({ saved: selection.saved ? '' : '1' }));
    const clearAndFocus = values => {
      update(values);
      v.querySelector('[data-filter="type"][data-value=""]').focus();
    };
    v.querySelector('[data-category-clear]')?.addEventListener('click', () => clearAndFocus({ category: '' }));
    v.querySelector('[data-reset]').addEventListener('click', () => clearAndFocus({ type: '', topic: '', category: '', saved: '' }));
    more.addEventListener('click', () => {
      const previous = shown;
      shown += limits;
      renderResults();
      output.querySelectorAll('h3 a')[previous]?.focus();
    });
    if (params.get('focus') === '1') input.focus();
    renderResults();
  }

  function readableLegacy(a) {
    const element = document.createElement('template');
    element.innerHTML = a.legacy();
    for (const node of element.content.querySelectorAll('[style]')) {
      const wrap = node.style.overflowX === 'auto';
      node.removeAttribute('style');
      if (wrap) node.classList.add('rl-table');
    }
    element.content.querySelectorAll('.hideme, [data-hp-open]').forEach(n => n.remove());
    for (const table of element.content.querySelectorAll('table')) {
      const wrap = document.createElement('div');
      wrap.className = 'rl-table';
      wrap.tabIndex = 0;
      wrap.setAttribute('role', 'region');
      wrap.setAttribute('aria-label', table.caption?.textContent || '料金・条件の比較表（横にスクロールできます）');
      table.replaceWith(wrap);
      wrap.append(table);
    }
    return element.innerHTML;
  }

  function renderArticle(v, a) {
    const state = articleStatus(a, dateShown);
    const saved = new Set(readStore(saveKey, []));
    const backView = state === 'expired' ? '#archive' : '#learn';
    const back = lastList.startsWith(backView) ? lastList : backView;
    const sources = (a.sources || []).filter(([, url]) => url);
    const recorded = a.updated || a.checked;
    const related = (a.related || []).map(id => catalog.find(entry => entry.id === id)).filter(Boolean);
    const categoryView = state === 'expired' ? 'archive' : 'learn';
    v.innerHTML = `<div class="rl-page rl-reading">
      <nav class="rl-breadcrumb" aria-label="現在位置"><a href="${escape(back)}">${state === 'expired' ? '期限切れ' : '教材一覧'}</a><span aria-hidden="true">/</span><span>${escape(categories[a.category])}</span></nav>
      <article class="rl-article tone-${a.category}">
        <header class="rl-article-header">
          <div class="rl-article-meta"><span class="rl-item-icon">${icon(a.category)}</span><span>${escape(a.brand)}</span><span class="rl-state ${state}">${a.event && state === 'active' ? escape(a.event) : statusLabels[state]}</span></div>
          <h1 id="article-title">${escape(a.title)}</h1>
          <div class="rl-article-categories" role="group" aria-label="この教材のカテゴリ">
            <a href="${route(categoryView, {type: a.type})}">${types[a.type]}</a>
            ${a.topics.map(key => `<a href="${route(categoryView, {topic: key})}">${topics[key]}</a>`).join('')}
          </div>
          <p class="rl-lead">${escape(a.summary)}</p>
          ${period(a) ? `<p class="rl-period">${icon('calendar')} <strong>${a.event || '受付・提供期間'}</strong> ${period(a)}</p>` : ''}
          <div class="rl-article-actions">
            ${sources.length ? `<a class="rl-button" href="${escape(sources[0][1])}" target="_blank" rel="noopener noreferrer">公式ページ ${icon('external')}</a>` : ''}
            ${a.quiz && state === 'active' ? '<a class="rl-button" href="#question" data-section>確認問題</a>' : ''}
            <button type="button" class="rl-button" id="save-article" aria-pressed="${saved.has(a.id)}">${icon('save')} <span>保存</span></button>
          </div>
          <p class="rl-sr" id="save-result" role="status"></p>
        </header>
        ${state === 'expired' ? '<p class="rl-warning">受付・対象期間が終了した情報です。過去の適用条件を確認するときに参照してください。</p>' : ''}
        ${a.facts?.length ? `<dl class="rl-facts">${a.facts.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>` : ''}
        ${a.comparison ? comparisonTable(a.comparison) : ''}
        ${a.sections?.map(([label, copy]) => `<section class="rl-block"><h2>${escape(label)}</h2><p>${escape(copy)}</p></section>`).join('') || ''}
        ${a.legacy ? `<div class="rl-block rl-legacy">${readableLegacy(a)}</div>` : ''}
        ${sources.length ? `<section class="rl-block rl-source-block" id="sources" tabindex="-1"><h2>公式情報</h2><div class="rl-sources">${sources.map(source => sourceLink(source)).join('')}</div></section>` : ''}
        ${recorded ? `<p class="rl-checked">教材の確認日 <time datetime="${recorded}">${longDate(recorded)}</time></p>` : ''}
      </article>
      ${a.quiz && state === 'active' ? '<section class="rl-panel rl-question" id="question" tabindex="-1"></section>' : ''}
      ${related.length ? `<section class="rl-related"><h2>関連する教材</h2><div class="rl-grid">${related.map(entry => card(entry)).join('')}</div></section>` : ''}
    </div>`;
    v.querySelectorAll('[data-section]').forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      const target = v.querySelector(link.hash);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }));
    const save = v.querySelector('#save-article');
    save.addEventListener('click', () => {
      const ids = new Set(readStore(saveKey, []));
      if (ids.has(a.id)) ids.delete(a.id);
      else ids.add(a.id);
      const ok = writeStore(saveKey, [...ids]);
      if (ok) save.setAttribute('aria-pressed', String(ids.has(a.id)));
      v.querySelector('#save-result').textContent = ok ? (ids.has(a.id) ? '教材を保存しました' : '保存を解除しました') : 'この端末では保存できませんでした';
    });
    if (a.quiz && state === 'active') renderQuestions(v.querySelector('#question'), a);
  }

  function renderQuestions(section, article) {
    const responses = readStore(quizKey, {});
    section.innerHTML = `<h2>確認問題</h2>${article.quiz.map(([question, options, correct, why], i) => {
      const key = article.id + '-' + i;
      const response = responses[key];
      return `<fieldset><legend>${escape(question)}</legend><div class="rl-options">
        ${options.map((option, index) => `<button type="button" data-choice="${i}/${index}" aria-pressed="${response === index}">${escape(option)}</button>`).join('')}
        </div><p class="rl-feedback" role="status">${response === undefined ? '' : escape((response === correct ? '正解。' : 'もう一度確認しましょう。') + why)}</p>
      </fieldset>`;
    }).join('')}`;
    section.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
      App.trackTest();
      const [i, answer] = button.dataset.choice.split('/').map(Number);
      const [, , correct, why] = article.quiz[i];
      const success = answer === correct;
      const all = readStore(quizKey, {});
      all[article.id + '-' + i] = answer;
      writeStore(quizKey, all);
      const fieldset = button.closest('fieldset');
      fieldset.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(button === b)));
      const feedback = fieldset.querySelector('.rl-feedback');
      feedback.classList.toggle('rl-correct', success);
      feedback.textContent = (success ? '正解。' : 'もう一度確認しましょう。') + why;
    }));
  }

  function renderTest(v) {
    const practice = articles.filter(a => a.quiz && articleStatus(a, dateShown) === 'active');
    const responses = readStore(quizKey, {});
    const rows = practice.map(a => {
      const answered = a.quiz.filter((q, i) => Object.hasOwn(responses, a.id + '-' + i)).length;
      return `<li><a href="#questions/${a.id}"><strong>${escape(a.title)}</strong><span>${answered}/${a.quiz.length}問 回答済み</span></a></li>`;
    }).join('');
    v.innerHTML = `<div class="rl-page">
      <header class="rl-page-heading"><h1>確認問題</h1><p>接客例で、適用条件と見積もりを確認。</p></header>
      <div class="rl-columns">
        <section class="rl-panel"><h2>キャンペーンの確認問題</h2><ul class="rl-practice-list">${rows}</ul></section>
        <section class="rl-panel"><h2>テーマ別テスト・復習</h2><div class="rl-area-links">
          <a href="#lesson/ch6/quiz">料金プラン・他社比較</a><a href="#lesson/ch7/quiz">カード・でんき・ネット</a><a href="#trophy">学習実績</a>
        </div></section>
      </div></div>`;
  }

  function openLesson(v, id, tab) {
    const plan = id === 'ch6';
    const chapter = plan ? CH6 : CH7;
    App.current = id;
    v.innerHTML = `<div class="ig-lesson-top"><a href="#${tab === 'quiz' ? 'test' : 'learn'}">一覧へ戻る</a><h1 class="ig-lesson-title">${plan ? '料金プラン・他社比較' : 'カード・でんき・ネット'}</h1></div><div class="ig-lesson-wrap" id="lessonWrap"></div>`;
    const wrap = v.querySelector('#lessonWrap');
    wrap.innerHTML = chapter.html;
    wrap.querySelector('main')?.setAttribute('role', 'presentation');
    chapter.init();
    if (tab) Array.from(wrap.querySelectorAll('#nav button')).find(b => b.dataset.t === tab)?.click();
    App.trackChapter(id);
    App.trackTab(id, wrap.querySelector('#nav button.on')?.dataset.t);
  }

  function renderProfile(v) {
    const got = Trophy.count();
    const answered = Object.keys(readStore(quizKey, {})).length;
    const saved = readStore(saveKey, []).length;
    v.innerHTML = `<div class="rl-page rl-reading">
      <header class="rl-page-heading"><h1>学習記録</h1></header>
      <section class="rl-panel tone-basics">
        <dl class="rl-facts"><div><dt>連続学習</dt><dd>${Streak.get().n || 1}日</dd></div><div><dt>獲得した実績</dt><dd>${got} / ${TROPHIES.length}</dd></div><div><dt>キャンペーンの確認問題</dt><dd>${answered}問 回答済み</dd></div></dl>
        <div class="rl-area-links"><a href="#trophy">実績の一覧</a><a href="#learn?saved=1">保存済みの教材 ${saved}件</a><a href="#test">確認問題・復習</a></div>
      </section>
    </div>`;
  }

  function renderTrophy(v) {
    const groups = ['プラン', 'サービス', '認定', '隠し'];
    v.innerHTML = `<div class="rl-page rl-reading"><nav class="rl-breadcrumb" aria-label="現在位置"><a href="#profile">学習記録</a></nav>
      <header class="rl-page-heading"><h1>学習実績</h1><p>${Trophy.count()} / ${TROPHIES.length} 獲得</p></header>
      ${groups.map(group => `<section class="rl-related"><h2>${group}</h2><div class="rl-trophies">${TROPHIES.filter(t => t.grp === group).map(t => {
        const earned = Trophy.has(t.id);
        const card = earned ? `<img src="${TROIMG[t.id] || ''}" alt="" loading="lazy"><h3>${escape(t.t)}</h3><p>${escape(t.sub || '')}</p>` : '<h3>未獲得</h3>';
        return `<article class="rl-panel">${card}</article>`;
      }).join('')}</div></section>`).join('')}</div>`;
  }

  function setNavigation(key) {
    document.querySelectorAll('#appbar a').forEach(a => {
      if (a.dataset.view === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function show(focus = false) {
    const v = document.getElementById('view');
    const [path, query] = location.hash.slice(1).split('?');
    const [page, id, tab] = (path || 'home').split('/');
    const params = new URLSearchParams(query);
    const oldDate = dateShown;
    dateShown = japanDate();
    if (oldDate && oldDate !== dateShown) catalog = buildCatalog();
    const from = currentPage;
    currentPage = page;
    App.current = page;
    v.dataset.page = page;
    const a = id && catalog.find(entry => entry.id === id);
    if (page === 'article' && a) {
      if (from === 'home') lastList = '#learn';
      setNavigation(articleStatus(a, dateShown) === 'expired' ? 'archive' : 'learn');
      renderArticle(v, a);
      if (a.ch && (focus || !from)) {
        App.trackChapter(a.ch);
        App.trackTab(a.ch, a.tab);
        App.trackCard();
      }
    } else if (page === 'learn' || page === 'archive') {
      setNavigation(page);
      renderList(v, params, page === 'archive');
    } else if (page === 'questions' && a?.quiz && articleStatus(a, dateShown) === 'active') {
      setNavigation('test');
      v.innerHTML = `<div class="rl-page rl-reading"><nav class="rl-breadcrumb"><a href="#test">確認問題一覧</a> <span aria-hidden="true">/</span> <a href="#article/${a.id}">教材を読む</a></nav><header class="rl-page-heading"><h1>${escape(a.title)}</h1></header><section class="rl-panel rl-question"></section></div>`;
      renderQuestions(v.querySelector('.rl-question'), a);
    } else if (page === 'test') {
      setNavigation(page);
      renderTest(v);
    } else if (page === 'profile' || page === 'trophy') {
      setNavigation('profile');
      (page === 'profile' ? renderProfile : renderTrophy)(v);
    } else if (page === 'lesson' && ['ch6', 'ch7'].includes(id)) {
      setNavigation(tab === 'quiz' ? 'test' : 'learn');
      openLesson(v, id, tab);
    } else {
      setNavigation('home');
      renderHome(v);
    }
    document.title = (v.querySelector('h1')?.textContent || pageNames[page]?.[1] || '学習') + ' | Rearning';
    window.scrollTo(0, 0);
    if (focus && document.activeElement?.id !== 'catalog-search') {
      const heading = v.querySelector('h1') || v;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  function navigate(hash) {
    if (location.hash !== hash) window.history.pushState(null, '', hash);
    show(true);
  }

  function refreshDate() {
    if (dateShown !== japanDate()) show();
  }

  function start() {
    catalog = buildCatalog();
    const nav = document.getElementById('appbar');
    nav.innerHTML = Object.entries(pageNames).map(([id, [symbol, title]]) => (
      `<a href="#${id}" data-view="${id}">${icon(symbol)}<span>${title}</span></a>`
    )).join('');
    App.go = view => navigate(view === 'ch6' || view === 'ch7' ? '#lesson/' + view : '#' + view);
    window.addEventListener('hashchange', () => show(true));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshDate(); });
    window.setInterval(refreshDate, 60_000);
    show();
  }

  return { start };
})();
