import { ROCKIMALS_BLOG_CATEGORIES, ROCKIMALS_BLOG_LOCALES } from './rockimals-blog-content.mjs';
import {
  rockimalsBlogIndexPaths,
  rockimalsBlogIndexPath,
  rockimalsProductPath,
  renderRockimalsLanguageMenu
} from './rockimals-blog-navigation.mjs';
import { renderRockimalsSeo } from './rockimals-blog-seo.mjs';
import { ROCKIMALS_SMART_APP_BANNER } from './rockimals-blog-cta.mjs';

export const ROCKIMALS_INDEX_UI = Object.freeze({
  en: Object.freeze({
    skip: 'Skip to guides',
    language: 'Article language',
    product: 'Explore Rockimals',
    eyebrow: 'Rockimals stories & guides',
    title: 'Curious questions. Calm space adventures.',
    intro: 'Friendly guides for families and young explorers, from meeting your first visitor to understanding the real science in today’s sky.',
    categories: 'Four ways to explore',
    latest: 'Latest guides',
    read: 'Read article',
    emptyTitle: 'Stories are on the way',
    emptyText: 'We are preparing the first complete eight-language guide. No unfinished article is shown here.',
    footer: 'A calmer way to explore space.'
  }),
  tr: Object.freeze({
    skip: 'Rehberlere geç',
    language: 'Yazı dili',
    product: 'Rockimals’ı keşfet',
    eyebrow: 'Rockimals hikâyeleri ve rehberleri',
    title: 'Meraklı sorular. Sakin uzay maceraları.',
    intro: 'İlk ziyaretçinle tanışmaktan bugünün gökyüzündeki gerçek bilimi anlamaya kadar aileler ve genç kâşifler için sıcak rehberler.',
    categories: 'Keşfetmenin dört yolu',
    latest: 'Son rehberler',
    read: 'Yazıyı oku',
    emptyTitle: 'Hikâyeler hazırlanıyor',
    emptyText: 'İlk eksiksiz sekiz dilli rehberi hazırlıyoruz. Tamamlanmamış hiçbir yazı burada gösterilmez.',
    footer: 'Uzayı keşfetmenin daha sakin bir yolu.'
  }),
  ja: Object.freeze({
    skip: 'ガイドへ移動',
    language: '記事の言語',
    product: 'Rockimalsを探検',
    eyebrow: 'Rockimalsの物語とガイド',
    title: '好奇心いっぱいの疑問。穏やかな宇宙の冒険。',
    intro: '最初の訪問者との出会いから今日の空の本物の科学まで、家族と小さな探検者のためのやさしいガイドです。',
    categories: '4つの探検方法',
    latest: '最新ガイド',
    read: '記事を読む',
    emptyTitle: '物語を準備しています',
    emptyText: '最初の8言語ガイドを準備中です。未完成の記事は表示しません。',
    footer: '宇宙をゆっくり楽しむ方法。'
  }),
  ko: Object.freeze({
    skip: '가이드로 이동',
    language: '문서 언어',
    product: 'Rockimals 탐험하기',
    eyebrow: 'Rockimals 이야기와 가이드',
    title: '호기심 가득한 질문. 차분한 우주 모험.',
    intro: '첫 방문자를 만나는 방법부터 오늘 하늘의 실제 과학까지, 가족과 어린 탐험가를 위한 친절한 가이드입니다.',
    categories: '네 가지 탐험 방법',
    latest: '최신 가이드',
    read: '글 읽기',
    emptyTitle: '이야기를 준비하고 있어요',
    emptyText: '첫 번째 8개 언어 가이드를 준비 중입니다. 완성되지 않은 글은 표시하지 않습니다.',
    footer: '우주를 차분하게 탐험하는 방법.'
  }),
  'zh-Hans': Object.freeze({
    skip: '跳到指南',
    language: '文章语言',
    product: '探索 Rockimals',
    eyebrow: 'Rockimals 故事与指南',
    title: '好奇的问题，宁静的太空冒险。',
    intro: '从认识第一位访客到了解今日天空中的真实科学，为家庭和小小探索者准备的友好指南。',
    categories: '四种探索方式',
    latest: '最新指南',
    read: '阅读文章',
    emptyTitle: '故事正在准备中',
    emptyText: '我们正在准备第一份完整的八语言指南，不会展示未完成的文章。',
    footer: '用更从容的方式探索太空。'
  }),
  fr: Object.freeze({
    skip: 'Aller aux guides',
    language: 'Langue de l’article',
    product: 'Explorer Rockimals',
    eyebrow: 'Histoires et guides Rockimals',
    title: 'Des questions curieuses. Des aventures spatiales sereines.',
    intro: 'Des guides accueillants pour les familles et les jeunes explorateurs, de la première rencontre à la vraie science du ciel d’aujourd’hui.',
    categories: 'Quatre façons d’explorer',
    latest: 'Derniers guides',
    read: 'Lire l’article',
    emptyTitle: 'Les histoires arrivent',
    emptyText: 'Nous préparons le premier guide complet en huit langues. Aucun article inachevé ne s’affiche ici.',
    footer: 'Une façon plus calme d’explorer l’espace.'
  }),
  de: Object.freeze({
    skip: 'Zu den Ratgebern springen',
    language: 'Artikelsprache',
    product: 'Rockimals entdecken',
    eyebrow: 'Rockimals Geschichten und Ratgeber',
    title: 'Neugierige Fragen. Ruhige Weltraum-Abenteuer.',
    intro: 'Freundliche Ratgeber für Familien und junge Entdecker – vom ersten Besucher bis zur echten Wissenschaft am heutigen Himmel.',
    categories: 'Vier Wege zum Entdecken',
    latest: 'Neueste Ratgeber',
    read: 'Artikel lesen',
    emptyTitle: 'Geschichten sind unterwegs',
    emptyText: 'Wir bereiten den ersten vollständigen Ratgeber in acht Sprachen vor. Unfertige Artikel werden hier nicht angezeigt.',
    footer: 'Eine ruhigere Art, den Weltraum zu entdecken.'
  }),
  es: Object.freeze({
    skip: 'Ir a las guías',
    language: 'Idioma del artículo',
    product: 'Explorar Rockimals',
    eyebrow: 'Historias y guías de Rockimals',
    title: 'Preguntas curiosas. Aventuras espaciales tranquilas.',
    intro: 'Guías cercanas para familias y jóvenes exploradores, desde conocer al primer visitante hasta comprender la ciencia real del cielo de hoy.',
    categories: 'Cuatro formas de explorar',
    latest: 'Guías recientes',
    read: 'Leer el artículo',
    emptyTitle: 'Las historias están en camino',
    emptyText: 'Estamos preparando la primera guía completa en ocho idiomas. Aquí no se muestran artículos sin terminar.',
    footer: 'Una forma más tranquila de explorar el espacio.'
  })
});

const CATEGORY_ORDER = ['discover-game', 'learn-space', 'family-guide', 'stories-activities'];

const LIBRARY_UI = Object.freeze({
  en: { library: 'The discovery library', title: 'Open a page. Explore the universe.', contents: 'Choose a shelf', featured: 'The newest page', open: 'Open the guide', back: 'Back to the shelves' },
  tr: { library: 'Keşif kitaplığı', title: 'Bir sayfa aç. Uzayı keşfet.', contents: 'Bir raf seç', featured: 'Kitaplığın en yeni sayfası', open: 'Rehberi aç', back: 'Raflara dön' },
  ja: { library: '発見の本棚', title: 'ページを開いて、宇宙を探検しよう。', contents: '本棚を選ぼう', featured: 'いちばん新しいページ', open: 'ガイドを開く', back: '本棚の一覧へ' },
  ko: { library: '발견의 책장', title: '한 페이지를 열고 우주를 탐험해요.', contents: '책장을 골라 보세요', featured: '가장 새로운 페이지', open: '가이드 열기', back: '책장 목록으로' },
  'zh-Hans': { library: '探索小书库', title: '翻开一页，探索宇宙。', contents: '选一个书架', featured: '书库里的新一页', open: '打开指南', back: '返回书架目录' },
  fr: { library: 'La bibliothèque des découvertes', title: 'Ouvrez une page. Explorez l’Univers.', contents: 'Choisissez un rayon', featured: 'La page la plus récente', open: 'Ouvrir le guide', back: 'Retour aux rayons' },
  de: { library: 'Die Entdecker-Bibliothek', title: 'Schlag eine Seite auf. Entdecke das All.', contents: 'Wähle ein Regal', featured: 'Die neueste Seite', open: 'Ratgeber aufschlagen', back: 'Zurück zu den Regalen' },
  es: { library: 'La biblioteca de los descubrimientos', title: 'Abre una página. Explora el universo.', contents: 'Elige una estantería', featured: 'La página más reciente', open: 'Abrir la guía', back: 'Volver a las estanterías' }
});

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatDate(value, locale) {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(value));
}

function renderCoverLabels(post) {
  return post.imageLabels?.length === 3
    ? `<span class="rkb-library-labels" aria-hidden="true">${post.imageLabels.map((label) => `<span>${escapeHtml(label)}</span>`).join('')}</span>`
    : '';
}

function renderCard(post, ui) {
  return `<article class="rkb-index-card">
  <a class="rkb-index-card-image" href="${escapeHtml(post.canonicalPath)}" tabindex="-1" aria-hidden="true"><img src="${escapeHtml(post.image)}" alt="" width="1200" height="630" loading="lazy" decoding="async">${renderCoverLabels(post)}</a>
  <div class="rkb-index-card-body">
    <p class="rkb-kicker">${escapeHtml(post.categoryLabel)}</p>
    <h3><a href="${escapeHtml(post.canonicalPath)}">${escapeHtml(post.title)}</a></h3>
    <p>${escapeHtml(post.description)}</p>
    <div class="rkb-index-card-meta"><span>${escapeHtml(post.author.name)}</span><time datetime="${escapeHtml(post.published)}">${escapeHtml(formatDate(post.published, post.locale))}</time></div>
    <a class="rkb-index-read" href="${escapeHtml(post.canonicalPath)}">${escapeHtml(ui.read)} <span aria-hidden="true">→</span></a>
  </div>
</article>`;
}

function renderFeaturedBook(post, ui) {
  if (!post) return '';
  return `<section class="rkb-featured-book" aria-labelledby="featured-title">
  <div class="rkb-book-picture"><span class="rkb-book-ribbon" aria-hidden="true">✦</span><div class="rkb-book-cover"><img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt)}" width="1200" height="630" fetchpriority="high" decoding="async">${renderCoverLabels(post)}</div><span class="rkb-book-category">${escapeHtml(post.categoryLabel)}</span></div>
  <div class="rkb-book-page"><p class="rkb-kicker">${escapeHtml(ui.featured)}</p><h2 id="featured-title"><a href="${escapeHtml(post.canonicalPath)}">${escapeHtml(post.title)}</a></h2><p>${escapeHtml(post.description)}</p><a class="rkb-book-open" href="${escapeHtml(post.canonicalPath)}">${escapeHtml(ui.open)} <span aria-hidden="true">↗</span></a></div>
</section>`;
}

function renderListings(posts, ui) {
  if (posts.length === 0) {
    return `<section class="rkb-index-empty"><img src="/assets/products/rockimals-icon.png?v=20260919" alt="" width="72" height="72"><h2>${escapeHtml(ui.emptyTitle)}</h2><p>${escapeHtml(ui.emptyText)}</p></section>`;
  }

  const sections = CATEGORY_ORDER.map((category, order) => ({
    category,
    order,
    posts: posts.filter((post) => post.category === category).sort((a, b) => (
      b.published.localeCompare(a.published) || a.translationKey.localeCompare(b.translationKey)
    ))
  })).filter((section) => section.posts.length > 0).sort((a, b) => (
    b.posts[0].published.localeCompare(a.posts[0].published) || a.order - b.order
  ));

  return `<div class="rkb-index-listings"><p class="rkb-kicker rkb-index-listings-label">${escapeHtml(ui.latest)}</p>
<div class="rkb-index-sections">${sections.map((section) => `<section aria-labelledby="category-${section.category}">
  <div class="rkb-index-section-heading"><span class="rkb-shelf-marker" aria-hidden="true">${new Intl.NumberFormat(posts[0].locale, { minimumIntegerDigits: 2 }).format(section.order + 1)}</span><h2 id="category-${section.category}">${escapeHtml(ROCKIMALS_BLOG_CATEGORIES[section.category][posts[0].locale])}</h2><a class="rkb-shelf-back" href="#library-contents">${escapeHtml(ui.back)} <span aria-hidden="true">↑</span></a></div>
  <div class="rkb-index-grid">${section.posts.map((post) => renderCard(post, ui)).join('\n')}</div>
</section>`).join('\n')}</div></div>`;
}

export function renderRockimalsBlogIndex({
  manifest,
  locale,
  indexPaths = rockimalsBlogIndexPaths(),
  preview = false
}) {
  if (!ROCKIMALS_BLOG_LOCALES.includes(locale)) throw new Error(`Unsupported Rockimals blog locale: ${locale}.`);
  if (!manifest || !Array.isArray(manifest.posts)) throw new TypeError('A Rockimals publication manifest is required.');
  const ui = { ...ROCKIMALS_INDEX_UI[locale], ...LIBRARY_UI[locale] };
  const posts = manifest.posts.filter((post) => post.locale === locale);
  const newest = [...posts].sort((a, b) => b.published.localeCompare(a.published) || a.translationKey.localeCompare(b.translationKey))[0];
  const categoryItems = CATEGORY_ORDER.filter((category) => posts.some((post) => post.category === category)).map((category) => (
    `<li><a href="#category-${category}"><span>${escapeHtml(ROCKIMALS_BLOG_CATEGORIES[category][locale])}</span><span class="rkb-shelf-count" aria-hidden="true">${new Intl.NumberFormat(locale).format(posts.filter((post) => post.category === category).length)}</span></a></li>`
  )).join('');
  const documentTitle = `${ui.eyebrow} · Rockimals`;
  const seo = preview ? '' : `${renderRockimalsSeo({
    locale,
    title: documentTitle,
    description: ui.intro,
    canonicalPath: rockimalsBlogIndexPath(locale),
    alternatePaths: indexPaths,
    image: '/assets/products/rockimals-card-hero.png?v=20260919',
    imageAlt: 'Rockimals characters exploring space',
    kind: 'index',
    indexPath: rockimalsBlogIndexPath(locale),
    indexName: ui.eyebrow
  })}\n`;

  return `<!doctype html>
<html lang="${locale}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${ROCKIMALS_SMART_APP_BANNER}
<title>${escapeHtml(documentTitle)}</title>
<meta name="description" content="${escapeHtml(ui.intro)}">
${preview ? '<meta name="robots" content="noindex,nofollow">\n' : seo}<meta name="theme-color" content="#07101d">
<link rel="icon" type="image/png" href="/assets/products/rockimals-icon.png?v=20260919">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&amp;family=Inter:wght@400;500;600;700;800&amp;family=Noto+Sans+JP:wght@400;600;700&amp;family=Noto+Sans+KR:wght@400;600;700&amp;family=Noto+Sans+SC:wght@400;600;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/rockimals-blog.css?v=20261229-discovery-library">
</head>
<body class="rkb-page rkb-index-page">
<a class="rkb-skip" href="#blog-content">${escapeHtml(ui.skip)}</a>
<header class="rkb-header"><div class="rkb-wrap rkb-nav">
  <a class="rkb-brand" href="${rockimalsProductPath(locale)}" aria-label="Rockimals"><img src="/assets/products/rockimals-icon.png?v=20260919" alt="" width="42" height="42"><span>Rockimals</span></a>
  <div class="rkb-nav-actions"><a class="rkb-back" href="${rockimalsProductPath(locale)}">${escapeHtml(ui.product)}</a>${renderRockimalsLanguageMenu({ activeLocale: locale, paths: indexPaths, ariaLabel: ui.language })}</div>
</div></header>
<main id="blog-content">
  <section class="rkb-index-hero"><div class="rkb-stars" aria-hidden="true"></div><div class="rkb-wrap rkb-index-hero-inner">
    <p class="rkb-kicker"><span aria-hidden="true">✦</span> ${escapeHtml(ui.library)}</p>
    <h1>${escapeHtml(ui.title)}</h1>
    <p>${escapeHtml(ui.intro)}</p>
    ${posts.length ? `<a class="rkb-library-jump" href="#library-contents">${escapeHtml(ui.contents)} <span aria-hidden="true">↓</span></a>` : ''}
    ${renderFeaturedBook(newest, ui)}
  </div></section>
  ${posts.length ? `<div class="rkb-library-nav-wrap"><nav class="rkb-library-contents" id="library-contents" aria-label="${escapeHtml(ui.contents)}"><h2>${escapeHtml(ui.contents)}</h2><ul>${categoryItems}</ul></nav></div>` : ''}
  <div class="rkb-wrap rkb-index-content">${renderListings(posts, ui)}</div>
</main>
<footer class="rkb-footer"><div class="rkb-wrap"><span>© 2026 Rockimals</span><span>${escapeHtml(ui.footer)}</span></div></footer>
</body>
</html>`;
}
