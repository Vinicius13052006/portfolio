/* =========================================================
   IDIOMAS – traduções do portfólio (inglês e japonês)

   Como funciona: o português fica no index.html e no script.js.
   Aqui, cada linha é  'texto em português': 'tradução'.
   Se mudar um texto em português, mude também a chave aqui;
   texto sem tradução continua aparecendo em português.
   (chaves com ponto, como 'sobre.1', são trechos com negrito
   marcados com data-i18n="sobre.1" no index.html)
   ========================================================= */
const I18N = {
  en: {
    // Página
    'Vinícius | Desenvolvedor Front-End': 'Vinícius | Front-End Developer',
    'Portfólio de Vinícius, desenvolvedor front-end: projetos em HTML, CSS, JavaScript e React.':
      'Portfolio of Vinícius, front-end developer: projects in HTML, CSS, JavaScript and React.',

    // Menu
    'Menu principal': 'Main menu',
    'Abrir menu': 'Open menu',
    'Fechar menu': 'Close menu',
    'Mudar idioma': 'Change language',
    'Início': 'Home',
    'Sobre': 'About',
    'Habilidades': 'Skills',
    'Projetos': 'Projects',
    'Contato': 'Contact',

    // Topo
    '👋 Olá, eu sou': "👋 Hi, I'm",
    'cargo.antes': '',
    'cargo.depois': 'Developer',
    'Crio sites e aplicações web bonitas, responsivas e interativas, com foco em boa experiência do usuário.':
      'I build beautiful, responsive and interactive websites and web apps, with a focus on great user experience.',
    'Ver projetos': 'View projects',
    'Fale comigo': 'Get in touch',
    'Tecnologias': 'Technologies',
    'Responsivo': 'Responsive',
    'Rolar para baixo': 'Scroll down',

    // Janela de código
    'nome': 'name',
    'foco': 'focus',
    'curte': 'likes',
    'codar': 'code',
    "'animes'": "'anime'",
    "'música'": "'music'",
    "'sempre aprendendo 🚀'": "'always learning 🚀'",

    // Sobre
    'Sobre mim': 'About me',
    'sobre.1': "I'm a <strong>front-end</strong> developer who loves turning ideas into modern, functional interfaces. I enjoy combining code and design to create experiences that work well on any screen, from phone to desktop.",
    'sobre.2': "My projects mix things I love, like <strong>anime</strong>, <strong>music</strong> and geek events, with what I've been studying: DOM manipulation, working with APIs, <strong>React</strong> components and responsive layouts.",
    'Estou sempre aprendendo algo novo e buscando oportunidades para crescer como desenvolvedor.':
      "I'm always learning something new and looking for opportunities to grow as a developer.",
    'Interfaces modernas': 'Modern interfaces',
    'Layouts limpos, animações suaves e atenção aos detalhes.': 'Clean layouts, smooth animations and attention to detail.',
    'Responsividade': 'Responsive design',
    'Sites que se adaptam a celular, tablet e desktop.': 'Sites that adapt to phones, tablets and desktops.',
    'Interatividade': 'Interactivity',
    'JavaScript para dar vida às páginas: players, sliders e APIs.': 'JavaScript that brings pages to life: players, sliders and APIs.',

    // Habilidades
    'APIs REST': 'REST APIs',
    'Estrutura semântica, acessibilidade e SEO.': 'Semantic structure, accessibility and SEO.',
    'Flexbox, Grid, animações e responsividade.': 'Flexbox, Grid, animations and responsive design.',
    'DOM, eventos, áudio/vídeo e consumo de APIs.': 'DOM, events, audio/video and working with APIs.',
    'Componentes, estado e hooks com Vite.': 'Components, state and hooks with Vite.',
    'Versionamento e deploy no GitHub Pages.': 'Version control and deployment on GitHub Pages.',
    'Requisições com fetch e tratamento de JSON.': 'Requests with fetch and JSON handling.',

    // Projetos
    'Filtrar projetos': 'Filter projects',
    'Todos': 'All',
    'Ver detalhes': 'View details',
    'Ver detalhes de {x}': 'View details of {x}',
    'Tela do projeto {x}': 'Screenshot of the {x} project',
    'Ver projeto ↗': 'View project ↗',
    'Código': 'Code',
    'Ver projeto ao vivo ↗': 'View live project ↗',
    'Ver código': 'View code',
    'Fechar': 'Close',

    'Plataforma de streaming de animes com destaque em banner, catálogo em cards, busca e player de vídeo com navegação entre episódios.':
      'Anime streaming platform with a featured banner, card catalog, search and a video player with episode navigation.',
    'Interface no estilo das plataformas de streaming': 'Interface styled like popular streaming platforms',
    'Catálogo organizado em cards com busca de animes': 'Catalog organized in cards, with anime search',
    'Player de vídeo próprio com troca de episódios': 'Custom video player with episode switching',
    'Navegação entre páginas (catálogo, detalhes e player)': 'Navigation between pages (catalog, details and player)',

    'Aplicativo de clima feito em React que busca a previsão de qualquer cidade em tempo real pela API do OpenWeather.':
      'Weather app built with React that fetches real-time weather for any city through the OpenWeather API.',
    'Busca de clima por nome da cidade': 'Weather search by city name',
    'Temperatura, descrição, umidade e velocidade do vento': 'Temperature, description, humidity and wind speed',
    'Integração com a API OpenWeatherMap': 'OpenWeatherMap API integration',
    'Visual glassmorphism com efeito neon': 'Glassmorphism look with a neon effect',

    'Player de músicas completo com capa do álbum, controles de reprodução, volume, barra de progresso e animação de ondas sonoras.':
      'Full music player with album cover, playback controls, volume, progress bar and sound wave animation.',
    'Play/pause, próxima e anterior': 'Play/pause, next and previous',
    'Modo aleatório e repetir faixa': 'Shuffle and repeat track',
    'Barra de progresso e controle de volume': 'Progress bar and volume control',
    'Fundo com cor aleatória e animação de ondas': 'Random background color and wave animation',

    'Site para um festival de anime em Belo Horizonte, com banner de fotos de cosplay, contagem regressiva e menu responsivo.':
      'Website for an anime festival in Belo Horizonte, Brazil, with a cosplay photo banner, countdown and responsive menu.',
    'Banner com slideshow de fotos de cosplay': 'Banner with a cosplay photo slideshow',
    'Contagem regressiva para o evento': 'Countdown to the event',
    'Menu com submenus e versão para celular': 'Menu with submenus and a mobile version',
    'Seções geradas por JavaScript e mapa do local': 'Sections generated with JavaScript and a venue map',

    // Contato e rodapé
    'Vamos conversar?': "Let's talk?",
    'Estou aberto a oportunidades, freelas e parcerias. Me chame pelas redes abaixo!':
      "I'm open to job opportunities, freelance work and partnerships. Reach me through the links below!",
    'E-mail': 'Email',
    'Feito com 💜 por': 'Made with 💜 by',
    'Voltar ao topo': 'Back to top',
  },

  ja: {
    // Página
    'Vinícius | Desenvolvedor Front-End': 'Vinícius | フロントエンド開発者',
    'Portfólio de Vinícius, desenvolvedor front-end: projetos em HTML, CSS, JavaScript e React.':
      'フロントエンド開発者Viníciusのポートフォリオ。HTML、CSS、JavaScript、Reactの制作実績を紹介しています。',

    // Menu
    'Menu principal': 'メインメニュー',
    'Abrir menu': 'メニューを開く',
    'Fechar menu': 'メニューを閉じる',
    'Mudar idioma': '言語を変更',
    'Início': 'ホーム',
    'Sobre': '自己紹介',
    'Habilidades': 'スキル',
    'Projetos': '制作実績',
    'Contato': 'お問い合わせ',

    // Topo
    '👋 Olá, eu sou': '👋 はじめまして',
    'cargo.antes': '',
    'cargo.depois': '開発者',
    'Crio sites e aplicações web bonitas, responsivas e interativas, com foco em boa experiência do usuário.':
      '使いやすさを大切に、美しくレスポンシブでインタラクティブなWebサイトやWebアプリを制作しています。',
    'Ver projetos': '制作実績を見る',
    'Fale comigo': '連絡する',
    'Tecnologias': '使用技術',
    'Responsivo': 'レスポンシブ',
    'Rolar para baixo': '下へスクロール',

    // Janela de código
    'nome': 'name',
    'foco': 'focus',
    'curte': 'likes',
    'codar': 'code',
    "'animes'": "'アニメ'",
    "'música'": "'音楽'",
    "'sempre aprendendo 🚀'": "'日々勉強中 🚀'",

    // Sobre
    'Sobre mim': '自己紹介',
    'sobre.1': 'アイデアをモダンで使いやすいインターフェースに変えることが大好きな<strong>フロントエンド</strong>開発者です。コードとデザインを組み合わせ、スマートフォンからパソコンまで、どんな画面でも快適に使える体験を作っています。',
    'sobre.2': '<strong>アニメ</strong>や<strong>音楽</strong>、ポップカルチャーのイベントなど自分の好きなものと、DOM操作、APIの利用、<strong>React</strong>のコンポーネント、レスポンシブレイアウトなど学んできた技術を組み合わせて制作しています。',
    'Estou sempre aprendendo algo novo e buscando oportunidades para crescer como desenvolvedor.':
      '常に新しいことを学びながら、開発者として成長できる機会を探しています。',
    'Interfaces modernas': 'モダンなUI',
    'Layouts limpos, animações suaves e atenção aos detalhes.': 'すっきりしたレイアウト、なめらかなアニメーション、細部へのこだわり。',
    'Responsividade': 'レスポンシブ対応',
    'Sites que se adaptam a celular, tablet e desktop.': 'スマートフォン、タブレット、パソコンに対応したサイト。',
    'Interatividade': 'インタラクティブ',
    'JavaScript para dar vida às páginas: players, sliders e APIs.': 'プレーヤー、スライダー、APIなど、JavaScriptでページに動きを。',

    // Habilidades
    'APIs REST': 'REST API',
    'Estrutura semântica, acessibilidade e SEO.': 'セマンティックな構造、アクセシビリティ、SEO。',
    'Flexbox, Grid, animações e responsividade.': 'Flexbox、Grid、アニメーション、レスポンシブ対応。',
    'DOM, eventos, áudio/vídeo e consumo de APIs.': 'DOM、イベント、音声・動画、APIの利用。',
    'Componentes, estado e hooks com Vite.': 'Viteを使ったコンポーネント、状態管理、フック。',
    'Versionamento e deploy no GitHub Pages.': 'バージョン管理とGitHub Pagesでの公開。',
    'Requisições com fetch e tratamento de JSON.': 'fetchによるリクエストとJSONの処理。',

    // Projetos
    'Filtrar projetos': '制作実績を絞り込む',
    'Todos': 'すべて',
    'Ver detalhes': '詳細を見る',
    'Ver detalhes de {x}': '{x}の詳細を見る',
    'Tela do projeto {x}': '{x}の画面',
    'Ver projeto ↗': 'サイトを見る ↗',
    'Código': 'コード',
    'Ver projeto ao vivo ↗': '公開サイトを見る ↗',
    'Ver código': 'コードを見る',
    'Fechar': '閉じる',

    'Plataforma de streaming de animes com destaque em banner, catálogo em cards, busca e player de vídeo com navegação entre episódios.':
      '注目作品のバナー、カード型の作品一覧、検索、エピソードを切り替えられる動画プレーヤーを備えたアニメ配信プラットフォーム。',
    'Interface no estilo das plataformas de streaming': '動画配信サービス風のインターフェース',
    'Catálogo organizado em cards com busca de animes': 'アニメ検索付きのカード型作品一覧',
    'Player de vídeo próprio com troca de episódios': 'エピソードを切り替えられる自作の動画プレーヤー',
    'Navegação entre páginas (catálogo, detalhes e player)': 'ページ間の移動(一覧、詳細、プレーヤー)',

    'Aplicativo de clima feito em React que busca a previsão de qualquer cidade em tempo real pela API do OpenWeather.':
      'OpenWeather APIを使い、さまざまな都市の天気をリアルタイムで検索できるReact製の天気アプリ。',
    'Busca de clima por nome da cidade': '都市名で天気を検索',
    'Temperatura, descrição, umidade e velocidade do vento': '気温、天候、湿度、風速を表示',
    'Integração com a API OpenWeatherMap': 'OpenWeatherMap APIとの連携',
    'Visual glassmorphism com efeito neon': 'ネオン効果を加えたグラスモーフィズムデザイン',

    'Player de músicas completo com capa do álbum, controles de reprodução, volume, barra de progresso e animação de ondas sonoras.':
      'アルバムジャケット、再生操作、音量調整、プログレスバー、音波アニメーションを備えた音楽プレーヤー。',
    'Play/pause, próxima e anterior': '再生・一時停止、次の曲、前の曲',
    'Modo aleatório e repetir faixa': 'シャッフル再生とリピート再生',
    'Barra de progresso e controle de volume': 'プログレスバーと音量調整',
    'Fundo com cor aleatória e animação de ondas': 'ランダムに変わる背景色と音波アニメーション',

    'Site para um festival de anime em Belo Horizonte, com banner de fotos de cosplay, contagem regressiva e menu responsivo.':
      'ブラジルのベロオリゾンテで開催されるアニメフェスティバルのサイト。コスプレ写真のバナー、カウントダウン、レスポンシブメニューを搭載。',
    'Banner com slideshow de fotos de cosplay': 'コスプレ写真のスライドショーバナー',
    'Contagem regressiva para o evento': 'イベントまでのカウントダウン',
    'Menu com submenus e versão para celular': 'サブメニュー付き、スマートフォン対応のメニュー',
    'Seções geradas por JavaScript e mapa do local': 'JavaScriptで生成したセクションと会場の地図',

    // Contato e rodapé
    'Vamos conversar?': 'お話ししませんか？',
    'Estou aberto a oportunidades, freelas e parcerias. Me chame pelas redes abaixo!':
      'お仕事のご依頼、フリーランス案件、コラボレーションを歓迎しています。下記のリンクからお気軽にご連絡ください！',
    'E-mail': 'メール',
    'Feito com 💜 por': 'Made with 💜 by',
    'Voltar ao topo': 'ページの先頭へ戻る',
  },
};

/* ---------- Funcionamento (não precisa mexer) ---------- */
const LANGS = { pt: ['PT', 'pt-BR'], en: ['EN', 'en'], ja: ['日本語', 'ja'] };
let lang = 'pt';

// t('texto em português') devolve o texto no idioma atual
function t(key, x = '') {
  const text = I18N[lang]?.[key] ?? key;
  return text.replaceAll('{x}', x);
}

const originals = new WeakMap();   // guarda o português de cada elemento

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!originals.has(el)) {
      originals.set(el, { html: el.innerHTML, key: el.dataset.i18n || el.textContent.trim().replace(/\s+/g, ' ') });
    }
    const { html, key } = originals.get(el);
    el.innerHTML = I18N[lang]?.[key] ?? html;
  });

  // Atributos: data-i18n-attr="aria-label"  (data-i18n-x = nome que entra no {x})
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const x = el.dataset.i18nX || '';
    el._i18n ??= el.dataset.i18nAttr.split(' ').map((a) => [a, x ? el.getAttribute(a).replace(x, '{x}') : el.getAttribute(a)]);
    el._i18n.forEach(([attr, key]) => el.setAttribute(attr, t(key, x)));
  });
}

function setLang(next, save = true) {
  lang = LANGS[next] ? next : 'pt';
  const [label, code] = LANGS[lang];
  document.documentElement.lang = code;

  // A fonte japonesa só é baixada quando alguém escolhe japonês
  if (lang === 'ja' && !document.getElementById('fontJa')) {
    const link = document.createElement('link');
    link.id = 'fontJa'; link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap';
    document.head.appendChild(link);
  }

  translatePage();
  document.getElementById('langCurrent').textContent = label;
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));

  if (save) {
    try { localStorage.setItem('lang', lang); } catch {}
    try {   // remove o ?lang= do endereço para não brigar com a nova escolha
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
    } catch {}
  }
}

function initLang() {
  const box = document.getElementById('lang'), btn = document.getElementById('langBtn');
  const toggle = (open) => { box.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };

  btn.addEventListener('click', () => toggle(!box.classList.contains('open')));
  box.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); toggle(false); btn.focus(); }));
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) toggle(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });

  // Ordem: link com ?lang=en ou ?lang=ja > última escolha > português
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  setLang(new URLSearchParams(location.search).get('lang') || saved || 'pt', false);
}