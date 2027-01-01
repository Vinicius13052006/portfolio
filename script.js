/* =========================================================
   PORTFÓLIO – CONFIGURAÇÕES
   ========================================================= */

const CONFIG = {
  github: 'https://github.com/vinicius13052006',
  linkedin: '',
  email: '',
  whatsapp: '5537999028982',
  instagram: 'https://www.instagram.com/vinicm037',
};

const ROLES = ['Front-End', 'Web', 'JavaScript', 'React'];

const SKILLS = [
  {
    name: 'HTML5',
    short: 'HTML',
    color: '#e34f26',
    level: 90,
    desc: 'Estrutura semântica, acessibilidade e SEO.',
  },
  {
    name: 'CSS3',
    short: 'CSS',
    color: '#2965f1',
    level: 85,
    desc: 'Flexbox, Grid, animações e responsividade.',
  },
  {
    name: 'JavaScript',
    short: 'JS',
    color: '#d4a800',
    level: 75,
    desc: 'DOM, eventos, áudio/vídeo e consumo de APIs.',
  },
  {
    name: 'React',
    short: 'Re',
    color: '#0ea5c6',
    level: 60,
    desc: 'Componentes, estado e hooks com Vite.',
  },
  {
    name: 'Git & GitHub',
    short: 'Git',
    color: '#f05032',
    level: 70,
    desc: 'Versionamento e deploy no GitHub Pages.',
  },
  {
    name: 'APIs REST',
    short: 'API',
    color: '#8b5cf6',
    level: 65,
    desc: 'Requisições com fetch e tratamento de JSON.',
  },
];

/* =========================================================
   PROJETOS
   ========================================================= */

const PROJECTS = [
  {
    title: 'AnimeWord',
    img: 'img/animeword.jpg',
    desc: 'Plataforma de streaming de animes com destaque em banner, catálogo em cards, busca e player de vídeo com navegação entre episódios.',
    features: [
      'Interface no estilo das plataformas de streaming',
      'Catálogo organizado em cards com busca de animes',
      'Player de vídeo próprio com troca de episódios',
      'Navegação entre páginas (catálogo, detalhes e player)',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://vinicius13052006.github.io/anime/',
    code: 'https://github.com/vinicius13052006/anime',
  },

  {
    title: 'Weather App',
    img: 'img/clima-app.jpg',
    desc: 'Aplicativo de clima desenvolvido com React, integrado à API OpenWeatherMap.',
    features: [
      'Busca de clima por nome da cidade',
      'Temperatura, descrição, umidade e velocidade do vento',
      'Integração com a API OpenWeatherMap',
      'Visual glassmorphism com efeito neon',
    ],
    tags: ['React', 'JavaScript', 'CSS'],
    demo: 'https://vinicius13052006.github.io/clima-app/',
    code: 'https://github.com/vinicius13052006/clima-app',
  },

  {
    title: 'Music Player',
    img: 'img/player-musicas.jpg',
    desc: 'Player de músicas completo com capa do álbum, controles de reprodução, volume, barra de progresso e animação de ondas sonoras.',
    features: [
      'Play/pause, próxima e anterior',
      'Modo aleatório e repetir faixa',
      'Barra de progresso e controle de volume',
      'Fundo com cor aleatória e animação de ondas',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://vinicius13052006.github.io/player-de-musicas/',
    code: 'https://github.com/vinicius13052006/player-de-musicas',
  },

  {
    title: 'Anime Festival BH',
    img: 'img/anime-festival.jpg',
    desc: 'Site para um festival de anime em Belo Horizonte, com banner de fotos de cosplay, contagem regressiva e menu responsivo.',
    features: [
      'Banner com slideshow de fotos de cosplay',
      'Contagem regressiva para o evento',
      'Menu com submenus e versão para celular',
      'Seções geradas por JavaScript e mapa do local',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://vinicius13052006.github.io/anime-festival/',
    code: 'https://github.com/vinicius13052006/anime-festival',
  },

  {
    title: 'Dashboard',
    img: 'img/dashboard.jpeg',
    desc: 'Dashboard de gestão empresarial com gráficos e indicadores interativos.',
    features: [
      'Dashboard de gestão empresarial',
      'Gráficos e indicadores interativos',
      'Gerenciamento de clientes e projetos',
      'Desenvolvido com HTML, CSS e JavaScript',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://vinicius13052006.github.io/dashboard/',
    code: 'https://github.com/Vinicius13052006/dashboard',
  },

  {
    title: 'selecao de perfil',
    img: 'img/selecao-de-perfil.jpg',
    desc: 'Tela de seleção de perfil no estilo "Quem está assistindo?" dos serviços de streaming, com criação de perfis e avatares de anime.',
    features: [
      'Tela inspirada nas plataformas de streaming',
      'Criação de novos perfis com nome e avatar',
      'Animação e carregamento ao escolher um perfil',
      'Página de boas-vindas com o perfil selecionado',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://vinicius13052006.github.io/selecao-de-perfil/',
    code: 'https://github.com/vinicius13052006/selecao-de-perfil',
  },
];

/* =========================================================
   HELPERS
   ========================================================= */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const ext = 'target="_blank" rel="noopener noreferrer"';

const ICONS = {
  github: '<svg viewBox="0 0 24 24"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',

  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',

  email: '<svg viewBox="0 0 24 24"><path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 7.2L2.5 6h19L12 11.2Zm0 2.3L2 8v10h20V8l-10 5.5Z"/></svg>',

  whatsapp: '<svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-.8-.5ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8ZM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0Z"/></svg>',

  instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z"/></svg>',
};

/* =========================================================
   RENDERIZAR HABILIDADES
   ========================================================= */

function renderSkills() {
  $('#skills').innerHTML = SKILLS.map((s) => `
    <article class="skill reveal" style="--c:${s.color};--w:${s.level}%">
      <div class="skill__top">
        <span class="skill__icon">${s.short}</span>
        <h3 data-i18n>${s.name}</h3>
      </div>

      <p data-i18n>${s.desc}</p>

      <div
        class="bar"
        role="progressbar"
        aria-label="${s.name}"
        aria-valuenow="${s.level}"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span></span>
      </div>
    </article>
  `).join('');
}

/* =========================================================
   RENDERIZAR PROJETOS
   ========================================================= */

function renderProjects() {
  const tags = ['Todos', ...new Set(PROJECTS.flatMap((p) => p.tags))];

  $('#filters').innerHTML = tags.map((tag, i) => `
    <button
      class="filter${i ? '' : ' active'}"
      data-filter="${tag}"
      role="tab"
      aria-selected="${!i}"
      data-i18n
    >
      ${tag}
    </button>
  `).join('');

  $('#projects').innerHTML = PROJECTS.map((p, i) => `
    <article class="project reveal" data-tags="${p.tags.join(',')}">

      <div
        class="project__media"
        data-open="${i}"
        role="button"
        tabindex="0"
        aria-label="Ver detalhes de ${p.title}"
        data-label="Ver detalhes"
        data-i18n-attr="aria-label data-label"
        data-i18n-x="${p.title}"
      >
        <span class="project__num">0${i + 1}</span>

        <img
          src="${p.img}"
          alt="Tela do projeto ${p.title}"
          data-i18n-attr="alt"
          data-i18n-x="${p.title}"
          loading="lazy"
        >
      </div>

      <div class="project__body">

        <h3 class="project__title">${p.title}</h3>

        <p class="project__desc" data-i18n>${p.desc}</p>

        <div class="tags">
          ${p.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>

        <div class="project__actions">

          <a
            href="${p.demo}"
            ${ext}
            class="btn btn--primary btn--sm"
            data-i18n
          >
            Ver projeto ↗
          </a>

          <a
            href="${p.code}"
            ${ext}
            class="btn btn--ghost btn--sm"
          >
            ${ICONS.github.replace('<svg', '<svg width="16" height="16" fill="currentColor"')}
            <span data-i18n>Código</span>
          </a>

        </div>
      </div>
    </article>
  `).join('');

  $$('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn);
      });

      const filter = btn.dataset.filter;

      $$('.project').forEach((card) => {
        const show =
          filter === 'Todos' ||
          card.dataset.tags.split(',').includes(filter);

        card.classList.toggle('hide', !show);

        if (show) {
          card.classList.add('visible');
        }
      });
    });
  });
}

/* =========================================================
   CONTATO
   ========================================================= */

function renderContact() {
  const links = [
    CONFIG.github && ['github', 'GitHub', CONFIG.github],
    CONFIG.linkedin && ['linkedin', 'LinkedIn', CONFIG.linkedin],
    CONFIG.email && ['email', 'E-mail', `mailto:${CONFIG.email}`],
    CONFIG.whatsapp && ['whatsapp', 'WhatsApp', `https://wa.me/${CONFIG.whatsapp}`],
    CONFIG.instagram && ['instagram', 'Instagram', CONFIG.instagram],
  ].filter(Boolean);

  $('#contactLinks').innerHTML = links.map(([icon, label, url], i) => `
    <a
      href="${url}"
      ${ext}
      class="btn ${i ? 'btn--ghost' : 'btn--primary'}"
    >
      ${ICONS[icon]}
      <span data-i18n>${label}</span>
    </a>
  `).join('');
}

/* =========================================================
   MODAL DOS PROJETOS
   ========================================================= */

function initModal() {
  const modal = $('#modal');
  let lastFocus;

  const open = (i) => {
    const project = PROJECTS[i];

    lastFocus = document.activeElement;

    $('#modalImg').src = project.img;
    $('#modalImg').alt = t('Tela do projeto {x}', project.title);

    $('#modalTitle').textContent = project.title;
    $('#modalDesc').textContent = t(project.desc);

    $('#modalFeatures').innerHTML = project.features
      .map((feature) => `<li>${t(feature)}</li>`)
      .join('');

    $('#modalTags').innerHTML = project.tags
      .map((tag) => `<span>${tag}</span>`)
      .join('');

    $('#modalActions').innerHTML = `
      <a href="${project.demo}" ${ext} class="btn btn--primary">
        ${t('Ver projeto ao vivo ↗')}
      </a>

      <a href="${project.code}" ${ext} class="btn btn--ghost">
        ${t('Ver código')}
      </a>
    `;

    modal.hidden = false;
    document.body.classList.add('no-scroll');

    $('.modal__close', modal).focus();
  };

  const close = () => {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    lastFocus?.focus();
  };

  $('#projects').addEventListener('click', (event) => {
    const target = event.target.closest('[data-open]');

    if (target) {
      open(Number(target.dataset.open));
    }
  });

  $('#projects').addEventListener('keydown', (event) => {
    const target = event.target.closest('[data-open]');

    if (
      target &&
      (event.key === 'Enter' || event.key === ' ')
    ) {
      event.preventDefault();
      open(Number(target.dataset.open));
    }
  });

  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) {
      close();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      close();
    }
  });
}

/* =========================================================
   MENU RESPONSIVO
   ========================================================= */

function initMenu() {
  const nav = $('#nav');
  const burger = $('#burger');
  const header = $('#header');

  const set = (open) => {
    nav.classList.toggle('open', open);
    burger.classList.toggle('active', open);
    header.classList.toggle('menu-open', open);

    document.body.classList.toggle('no-scroll', open);

    burger.setAttribute('aria-expanded', open);

    burger.setAttribute(
      'aria-label',
      t(open ? 'Fechar menu' : 'Abrir menu')
    );
  };

  burger.addEventListener('click', () => {
    set(!nav.classList.contains('open'));
  });

  $$('.nav__link').forEach((link) => {
    link.addEventListener('click', () => set(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      set(false);
    }
  });

  addEventListener('resize', () => {
    if (innerWidth > 900) {
      set(false);
    }
  });
}

/* =========================================================
   EFEITO DE DIGITAÇÃO
   ========================================================= */

function initTyping() {
  const element = $('#typed');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    element.textContent = ROLES[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  (function loop() {
    const word = ROLES[roleIndex];

    element.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex === word.length) {
      deleting = true;
      return setTimeout(loop, 1600);
    }

    if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLES.length;
    }

    charIndex += deleting ? -1 : 1;

    setTimeout(loop, deleting ? 50 : 100);
  })();
}

/* =========================================================
   SCROLL E ANIMAÇÕES
   ========================================================= */

function initScroll() {
  const header = $('#header');
  const toTop = $('#toTop');

  const links = $$('.nav__link');

  const sections = links.map((link) =>
    $(link.getAttribute('href'))
  );

  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 20);
    toTop.classList.toggle('show', scrollY > 600);

    let current = sections[0];

    sections.forEach((section) => {
      if (
        section &&
        section.getBoundingClientRect().top < innerHeight * 0.4
      ) {
        current = section;
      }
    });

    links.forEach((link) => {
      link.classList.toggle(
        'active',
        $(link.getAttribute('href')) === current
      );
    });
  };

  addEventListener('scroll', onScroll, { passive: true });

  onScroll();

  toTop.addEventListener('click', () => {
    scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

        $$('[data-count]', entry.target).forEach(countUp);
      });
    },
    { threshold: 0.15 }
  );

  $$('.reveal').forEach((element, i) => {
    element.style.transitionDelay = (i % 4) * 80 + 'ms';
    observer.observe(element);
  });
}

/* =========================================================
   CONTADOR
   ========================================================= */

function countUp(element) {
  const end = Number(element.dataset.count);

  let number = 0;

  const step = () => {
    element.textContent = ++number;

    if (number < end) {
      setTimeout(step, 120);
    }
  };

  step();
}

/* =========================================================
   BRILHO DO CURSOR
   ========================================================= */

function initGlow() {
  const glow = $('#cursorGlow');

  addEventListener(
    'pointermove',
    (event) => {
      glow.style.left = event.clientX + 'px';
      glow.style.top = event.clientY + 'px';
    },
    { passive: true }
  );
}

/* =========================================================
   INICIALIZAÇÃO
   ========================================================= */

renderSkills();
renderProjects();
renderContact();

initLang();
initModal();
initMenu();
initTyping();
initScroll();
initGlow();

$('#year').textContent = new Date().getFullYear();
