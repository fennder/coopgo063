import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import esbuild from 'esbuild';
import sharp from 'sharp';
import opentype from 'opentype.js';

const ORIGIN = 'https://coop63.coop.br';
const FALLBACK_TODAY_ISO = new Date().toISOString().slice(0, 10);
const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SRC_IMAGES_DIR = path.join(ROOT_DIR, 'src/assets/images');

function loadFont(candidates) {
  for (const fontPath of candidates) {
    if (fs.existsSync(fontPath)) {
      const buf = fs.readFileSync(fontPath);
      const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
      if (font?.tables) {
        font.tables.gsub = undefined;
      }
      return font;
    }
  }
  return null;
}

const FONT_BOLD = loadFont([
  '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
]);

const FONT_REGULAR = loadFont([
  '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
  '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
]);

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function truncateSmart(text = '', maxLen = 158) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function cleanTextForVectorFont(text = '') {
  return String(text)
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapLines(font, text, fontSize, maxWidth, maxLines) {
  const clean = cleanTextForVectorFont(text);
  if (!font || !clean) return [];

  const words = clean.split(' ');
  const lines = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    const width = font.getAdvanceWidth(candidate, fontSize);

    if (width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        // Palavra única maior que a largura
        lines.push(word);
        current = '';
      }
      if (lines.length === maxLines) {
        // Encaixa reticências na última linha
        let last = lines[maxLines - 1];
        while (last.length > 3 && font.getAdvanceWidth(`${last}…`, fontSize) > maxWidth) {
          last = last.slice(0, -1).trimEnd();
        }
        lines[maxLines - 1] = `${last}…`;
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  } else if (current && lines.length === maxLines) {
    let last = lines[maxLines - 1];
    while (last.length > 3 && font.getAdvanceWidth(`${last}…`, fontSize) > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    lines[maxLines - 1] = `${last}…`;
  }

  return lines;
}

async function loadNewsArticles() {
  const imageAssetPlugin = {
    name: 'image-asset-basename',
    setup(build) {
      build.onLoad({ filter: /\.(webp|jpe?g|png|svg|gif)$/i }, (args) => ({
        contents: `export default ${JSON.stringify(path.basename(args.path))};`,
        loader: 'js',
      }));
    },
  };

  const result = await esbuild.build({
    entryPoints: [path.join(ROOT_DIR, 'src/data/newsData.ts')],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    plugins: [imageAssetPlugin],
  });

  const jsFile = result.outputFiles[0];
  if (!jsFile) {
    throw new Error('Could not extract compiled newsData module from esbuild output.');
  }

  const tmpFile = path.join(ROOT_DIR, 'node_modules/.tmp-newsData.mjs');
  fs.mkdirSync(path.dirname(tmpFile), { recursive: true });
  fs.writeFileSync(tmpFile, jsFile.text, 'utf8');

  try {
    const mod = await import(`${pathToFileURL(tmpFile).href}?t=${Date.now()}`);
    return mod.publishedNewsArticles || (mod.newsArticles || []).filter((item) => item.status === 'Publicado');
  } finally {
    fs.rmSync(tmpFile, { force: true });
  }
}

function buildAssetMap() {
  const assetsDir = path.join(DIST_DIR, 'assets');
  const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

  return function resolveImageUrl(rawImage) {
    if (!rawImage) return `${ORIGIN}/og-image.jpg`;
    if (/^https?:\/\//i.test(rawImage)) return rawImage;
    if (rawImage.startsWith('/assets/')) return `${ORIGIN}${rawImage}`;

    const cleanName = path.basename(rawImage).replace(/^\.\//, '');
    const ext = path.extname(cleanName);
    const stem = path.basename(cleanName, ext);
    const matchedHashed = assetFiles.find(
      (file) => file.startsWith(`${stem}-`) && file.endsWith(ext)
    );
    if (matchedHashed) {
      return `${ORIGIN}/assets/${matchedHashed}`;
    }
    return `${ORIGIN}/og-image.jpg`;
  };
}

function resolveLocalSourceImage(rawImage) {
  if (!rawImage || /^https?:\/\//i.test(rawImage)) return null;
  if (rawImage.startsWith('/assets/')) {
    const candidate = path.join(PUBLIC_DIR, rawImage.replace(/^\/+/, ''));
    return fs.existsSync(candidate) ? candidate : null;
  }
  const cleanName = path.basename(rawImage).replace(/^\.\//, '');
  const srcCandidate = path.join(SRC_IMAGES_DIR, cleanName);
  if (fs.existsSync(srcCandidate)) return srcCandidate;
  const pubCandidate = path.join(PUBLIC_DIR, cleanName);
  return fs.existsSync(pubCandidate) ? pubCandidate : null;
}

async function generateArticleOgImage(article) {
  const srcPath = resolveLocalSourceImage(article.image);
  if (!srcPath) return null;

  const ogDir = path.join(DIST_DIR, 'og', 'noticias');
  fs.mkdirSync(ogDir, { recursive: true });
  const outputPath = path.join(ogDir, `${article.slug}.jpg`);

  try {
    const meta = await sharp(srcPath).metadata();
    const imgW = meta.width || 1200;
    const imgH = meta.height || 630;
    const primaryCategoryRaw = cleanTextForVectorFont(
      (article.categories && article.categories[0]) || article.category || 'Coop63'
    ).toUpperCase();
    const aspectRatio = imgW / imgH;
    const useContain = aspectRatio < 1.25 || aspectRatio > 1.95 || primaryCategoryRaw === 'PROMOÇÕES';

    // 1. Showcase frame na direita (486 x 542, cantos arredondados 24px)
    const FRAME_W = 486;
    const FRAME_H = 542;
    const FRAME_X = 666;
    const FRAME_Y = 44;

    let rawShowcase;
    if (useContain) {
      const bgBlur = await sharp(srcPath)
        .resize(FRAME_W, FRAME_H, { fit: 'cover', position: 'center' })
        .blur(20)
        .modulate({ brightness: 0.45 })
        .toBuffer();

      const fgContain = await sharp(srcPath)
        .resize(FRAME_W - 24, FRAME_H - 24, { fit: 'inside', withoutEnlargement: false })
        .toBuffer();

      rawShowcase = await sharp(bgBlur)
        .composite([{ input: fgContain, gravity: 'center' }])
        .png()
        .toBuffer();
    } else {
      rawShowcase = await sharp(srcPath)
        .resize(FRAME_W, FRAME_H, { fit: 'cover', position: 'attention' })
        .png()
        .toBuffer();
    }

    const maskSvg = Buffer.from(
      `<svg width="${FRAME_W}" height="${FRAME_H}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${FRAME_W}" height="${FRAME_H}" rx="24" ry="24" fill="#ffffff"/></svg>`
    );

    const roundedShowcase = await sharp(rawShowcase)
      .ensureAlpha()
      .composite([{ input: maskSvg, blend: 'dest-in' }])
      .png()
      .toBuffer();

    // 2. Tipografia vetorial no painel esquerdo (x = 52, largura útil = 576)
    const primaryCategory = cleanTextForVectorFont(
      (article.categories && article.categories[0]) || article.category || 'Coop63'
    ).toUpperCase();

    const titleFontSize = article.title.length > 90 ? 33 : 37;
    const titleLines = FONT_BOLD ? wrapLines(FONT_BOLD, article.title, titleFontSize, 574, 4) : [];
    const titlePaths = titleLines
      .map((line, idx) => {
        const y = 166 + idx * Math.round(titleFontSize * 1.24);
        const d = FONT_BOLD.getPath(line, 52, y, titleFontSize).toPathData(2);
        return `<path d="${d}" fill="#FFFFFF" />`;
      })
      .join('\n');

    const titleBottomY = 166 + Math.max(0, titleLines.length - 1) * Math.round(titleFontSize * 1.24);
    const summaryStartY = Math.max(titleBottomY + 42, 370);
    const summaryFontSize = 19;
    const summaryLines =
      FONT_REGULAR && summaryStartY < 485
        ? wrapLines(FONT_REGULAR, article.summary, summaryFontSize, 574, 3)
        : [];
    const summaryPaths = summaryLines
      .map((line, idx) => {
        const y = summaryStartY + idx * 27;
        const d = FONT_REGULAR.getPath(line, 52, y, summaryFontSize).toPathData(2);
        return `<path d="${d}" fill="#CBD5E1" />`;
      })
      .join('\n');

    // Badge da categoria
    const catFontSize = 15;
    const catTextWidth = FONT_BOLD ? FONT_BOLD.getAdvanceWidth(primaryCategory, catFontSize) : 100;
    const catPillW = Math.round(catTextWidth + 32);
    const catPillX = 258;
    const catPillY = 48;
    const catPath = FONT_BOLD
      ? `<path d="${FONT_BOLD.getPath(primaryCategory, catPillX + 16, catPillY + 23, catFontSize).toPathData(2)}" fill="#0A0D14" />`
      : '';

    // Botão CTA no rodapé esquerdo
    const ctaText = 'Ler matéria completa';
    const ctaFontSize = 17;
    const ctaTextW = FONT_BOLD ? FONT_BOLD.getAdvanceWidth(ctaText, ctaFontSize) : 180;
    const ctaPillW = Math.round(ctaTextW + 58);
    const ctaPillY = 534;
    const ctaTextPath = FONT_BOLD
      ? `<path d="${FONT_BOLD.getPath(ctaText, 74, ctaPillY + 29, ctaFontSize).toPathData(2)}" fill="#0A0D14" />`
      : '';
    const arrowX = 74 + ctaTextW + 12;
    const arrowY = ctaPillY + 23;

    // Domínio + data ao lado do CTA
    const metaLabel = cleanTextForVectorFont(`coop63.coop.br  •  ${article.date || ''}`);
    const metaLabelPath = FONT_REGULAR
      ? `<path d="${FONT_REGULAR.getPath(metaLabel, 52 + ctaPillW + 18, ctaPillY + 28, 14).toPathData(2)}" fill="#94A3B8" />`
      : '';

    const backgroundSvg = Buffer.from(`
      <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="glowTopRight" cx="85%" cy="10%" r="55%">
            <stop offset="0%" stop-color="#6EF000" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#0A0D14" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="glowBottomLeft" cx="10%" cy="95%" r="50%">
            <stop offset="0%" stop-color="#6EF000" stop-opacity="0.12" />
            <stop offset="100%" stop-color="#0A0D14" stop-opacity="0" />
          </radialGradient>
        </defs>

        <rect width="1200" height="630" fill="#0A0D14" />
        <rect width="1200" height="630" fill="url(#glowTopRight)" />
        <rect width="1200" height="630" fill="url(#glowBottomLeft)" />

        <!-- Borda sutil do card -->
        <rect x="0" y="623" width="1200" height="7" fill="#6EF000" />

        <!-- Selo da categoria -->
        <rect x="${catPillX}" y="${catPillY}" width="${catPillW}" height="34" rx="17" fill="#6EF000" />
        ${catPath}

        <!-- Linha divisória sutil sob o cabeçalho -->
        <rect x="52" y="106" width="574" height="1" fill="#1E293B" />

        <!-- Título e resumo -->
        ${titlePaths}
        ${summaryPaths}

        <!-- Botão CTA -->
        <rect x="52" y="${ctaPillY}" width="${ctaPillW}" height="46" rx="23" fill="#6EF000" />
        ${ctaTextPath}
        <path d="M ${arrowX} ${arrowY} L ${arrowX + 12} ${arrowY} M ${arrowX + 7} ${arrowY - 5} L ${arrowX + 12} ${arrowY} L ${arrowX + 7} ${arrowY + 5}" stroke="#0A0D14" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        ${metaLabelPath}

        <!-- Moldura da foto/cartaz à direita -->
        <rect x="${FRAME_X - 2}" y="${FRAME_Y - 2}" width="${FRAME_W + 4}" height="${FRAME_H + 4}" rx="26" fill="none" stroke="#6EF000" stroke-opacity="0.38" stroke-width="2" />
      </svg>
    `);

    const composites = [
      { input: roundedShowcase, top: FRAME_Y, left: FRAME_X },
    ];

    const logoPath = fs.existsSync(path.join(PUBLIC_DIR, 'logo-new-transparent.webp'))
      ? path.join(PUBLIC_DIR, 'logo-new-transparent.webp')
      : null;

    if (logoPath) {
      const logoBuffer = await sharp(logoPath)
        .resize({ height: 34, fit: 'inside' })
        .toBuffer();
      composites.push({ input: logoBuffer, top: 48, left: 52 });
    }

    await sharp(backgroundSvg)
      .composite(composites)
      .jpeg({ quality: 85, progressive: true, mozjpeg: true })
      .toFile(outputPath);

    return `${ORIGIN}/og/noticias/${article.slug}.jpg`;
  } catch (err) {
    console.warn(`[postbuild-seo] Could not generate OG card for ${article.slug}:`, err?.message || err);
    return null;
  }
}

function generateSitemapXml(articles, todayIso) {
  const staticUrls = [
    { loc: `${ORIGIN}/`, lastmod: todayIso, changefreq: 'daily', priority: '1.0' },
    { loc: `${ORIGIN}/passageiros`, lastmod: todayIso, changefreq: 'weekly', priority: '0.9' },
    { loc: `${ORIGIN}/motoristas`, lastmod: todayIso, changefreq: 'weekly', priority: '0.9' },
    { loc: `${ORIGIN}/noticias`, lastmod: todayIso, changefreq: 'daily', priority: '0.8' },
    { loc: `${ORIGIN}/sobre`, lastmod: todayIso, changefreq: 'monthly', priority: '0.7' },
    { loc: `${ORIGIN}/contato`, lastmod: todayIso, changefreq: 'monthly', priority: '0.7' },
    { loc: `${ORIGIN}/parceiros`, lastmod: todayIso, changefreq: 'monthly', priority: '0.7' },
  ];

  const articleUrls = articles.map((article) => ({
    loc: `${ORIGIN}/noticias/${article.slug}`,
    lastmod: article.isoDate || todayIso,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const entries = [...staticUrls, ...articleUrls]
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function injectRouteMeta(baseHtml, route) {
  let html = baseHtml;
  const canonicalUrl = `${ORIGIN}${route.canonicalPath === '/' ? '/' : route.canonicalPath}`;
  const titleEscaped = escapeHtml(route.title);
  const descEscaped = escapeHtml(truncateSmart(route.description, 158));
  const imageUrl = escapeHtml(route.image || `${ORIGIN}/og-image.jpg`);
  const imageAltEscaped = escapeHtml(route.imageAlt || route.title);
  const robotsValue = route.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEscaped}</title>`);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/is,
    `<meta name="description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robotsValue}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${route.type || 'website'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${imageUrl}" />\n    <meta property="og:image:secure_url" content="${imageUrl}" />\n    <meta property="og:image:type" content="${/\.png(\?|$)/i.test(imageUrl) ? 'image/png' : 'image/jpeg'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${imageAltEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${imageUrl}" />\n    <meta name="twitter:image:alt" content="${imageAltEscaped}" />`
  );

  if (route.publishedTime) {
    html = html.replace(
      '</head>',
      `  <meta property="article:published_time" content="${escapeHtml(route.publishedTime)}" />\n  </head>`
    );
  }
  if (route.articleSection) {
    html = html.replace(
      '</head>',
      `  <meta property="article:section" content="${escapeHtml(route.articleSection)}" />\n  </head>`
    );
  }
  if (Array.isArray(route.articleTags)) {
    for (const tag of route.articleTags) {
      html = html.replace(
        '</head>',
        `  <meta property="article:tag" content="${escapeHtml(tag)}" />\n  </head>`
      );
    }
  }

  if (route.jsonLd) {
    const ldPayload = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': Array.isArray(route.jsonLd) ? route.jsonLd : [route.jsonLd],
    });
    html = html.replace(
      '</head>',
      `  <script id="dynamic-route-jsonld" type="application/ld+json">${ldPayload}</script>\n  </head>`
    );
  }

  return html;
}

function writeRouteHtml(outputPath, html) {
  const cleanRel = outputPath.replace(/^\/+/, '');
  const targetDir = path.join(DIST_DIR, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

async function main() {
  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');
  const articles = await loadNewsArticles();
  const todayIso = articles[0]?.isoDate || FALLBACK_TODAY_ISO;
  const resolveImageUrl = buildAssetMap();

  // 1. Update sitemap.xml in public/ and dist/
  const sitemapXml = generateSitemapXml(articles, todayIso);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // 2. Build route definitions for static HTML metadata prerendering
  const staticRoutes = [
    {
      outputPath: 'passageiros',
      canonicalPath: '/passageiros',
      title: 'Para Passageiros | Coop63 Mobilidade no Tocantins',
      description:
        'Viaje com motoristas verificados, preço transparente e suporte local em Palmas e região. Baixe o aplicativo Coop63 Passageiro para Android e iOS.',
      image: resolveImageUrl('passageira_natural_1791509954174.webp'),
      jsonLd: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Para Passageiros', item: `${ORIGIN}/passageiros` },
        ],
      },
    },
    {
      outputPath: 'motoristas',
      canonicalPath: '/motoristas',
      title: 'Para Motoristas | Seja Cooperado na Coop63',
      description:
        'Sem passe antecipado: na Coop63 você não paga taxa quando roda, tem voz nas assembleias e suporte humano em Palmas. Baixe o app Motorista.',
      image: resolveImageUrl('motorista_camisa_coop63_1794501549713.webp'),
      jsonLd: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Para Motoristas', item: `${ORIGIN}/motoristas` },
        ],
      },
    },
    {
      outputPath: 'sobre',
      canonicalPath: '/sobre',
      title: 'Sobre a Coop63 | História, Missão e Valores',
      description:
        'Conheça a história da Coop63, cooperativa de mobilidade urbana no Tocantins fundada por motoristas para gerar valor justo em Palmas e região.',
      image: `${ORIGIN}/og-image.jpg`,
      jsonLd: [
        {
          '@type': 'AboutPage',
          name: 'Sobre a Coop63',
          url: `${ORIGIN}/sobre`,
          description:
            'Conheça a história, missão, visão e valores da COOPGO63, cooperativa de mobilidade urbana do Tocantins.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Sobre a Coop63', item: `${ORIGIN}/sobre` },
          ],
        },
      ],
    },
    {
      outputPath: 'noticias',
      canonicalPath: '/noticias',
      title: 'Notícias e Comunicados | Coop63 Tocantins',
      description:
        'Acompanhe as últimas notícias, comunicados oficiais, decisões do setor e novidades da cooperativa Coop63 em Palmas e no Tocantins.',
      image: `${ORIGIN}/og-image.jpg`,
      jsonLd: [
        {
          '@type': 'CollectionPage',
          name: 'Notícias e Comunicados Coop63',
          url: `${ORIGIN}/noticias`,
          description: 'Notícias, comunicados oficiais, eventos e novidades sobre mobilidade cooperativa no Tocantins.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Notícias e Comunicados', item: `${ORIGIN}/noticias` },
          ],
        },
      ],
    },
    {
      outputPath: 'contato',
      canonicalPath: '/contato',
      title: 'Contato e Suporte | Coop63 Palmas - Tocantins',
      description:
        'Fale com a equipe da Coop63 em Palmas - TO pelo WhatsApp (63) 98498-4085, e-mail ou formulário de contato para passageiros e motoristas.',
      image: `${ORIGIN}/og-image.jpg`,
      jsonLd: [
        {
          '@type': 'ContactPage',
          name: 'Contato e Suporte Coop63',
          url: `${ORIGIN}/contato`,
          description: 'Entre em contato com a Coop63 em Palmas - Tocantins via formulário, e-mail ou WhatsApp oficial.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Contato e Suporte', item: `${ORIGIN}/contato` },
          ],
        },
      ],
    },
    {
      outputPath: 'parceiros',
      canonicalPath: '/parceiros',
      title: 'Parceiros | Coop63',
      description: 'Conheça os parceiros institucionais da Coop63.',
      image: `${ORIGIN}/og-image.jpg`,
      jsonLd: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Parceiros', item: `${ORIGIN}/parceiros` },
        ],
      },
    },
    {
      outputPath: 'termos',
      canonicalPath: '/termos',
      title: 'Termos e Condições de Uso | Coop63',
      description:
        'Leia os Termos e Condições de Uso dos aplicativos e plataforma digital da COOPGO63 Cooperativa de Transporte Privado do Tocantins.',
      image: `${ORIGIN}/og-image.jpg`,
      noindex: true,
    },
    {
      outputPath: 'privacidade',
      canonicalPath: '/privacidade',
      title: 'Política de Privacidade e LGPD | Coop63',
      description:
        'Saiba como a Coop63 coleta, trata e protege seus dados pessoais e de geolocalização em conformidade com a LGPD (Lei 13.709/2018).',
      image: `${ORIGIN}/og-image.jpg`,
      noindex: true,
    },
  ];

  let generatedCount = 0;

  for (const route of staticRoutes) {
    writeRouteHtml(route.outputPath, injectRouteMeta(baseHtml, route));
    generatedCount++;
  }

  let ogImagesGenerated = 0;

  for (const article of articles) {
    const slugPath = `/noticias/${article.slug}`;
    const resolvedAssetUrl = resolveImageUrl(article.image);
    const brandedOgUrl = await generateArticleOgImage(article);
    if (brandedOgUrl) ogImagesGenerated++;
    const imageUrl = brandedOgUrl || resolvedAssetUrl;
    const articleCategories =
      article.categories && article.categories.length > 0 ? article.categories : [article.category];
    const sectionLabel = articleCategories.join(', ');

    const articleRouteMeta = {
      canonicalPath: slugPath,
      title: `${article.title} | Coop63`,
      description: article.summary,
      image: imageUrl,
      imageAlt: article.title,
      type: 'article',
      publishedTime: article.isoDate || todayIso,
      articleSection: sectionLabel,
      articleTags: [...articleCategories, 'Coop63', 'Palmas', 'Tocantins'],
      jsonLd: [
        {
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.summary,
          image: brandedOgUrl ? [brandedOgUrl, resolvedAssetUrl] : [resolvedAssetUrl],
          datePublished: article.isoDate || todayIso,
          dateModified: article.isoDate || todayIso,
          articleSection: sectionLabel,
          inLanguage: 'pt-BR',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${ORIGIN}${slugPath}`,
          },
          author: {
            '@type': 'Organization',
            name: 'Comunicação Coop63',
            url: ORIGIN,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Coop63 Mobilidade Cooperativa',
            logo: {
              '@type': 'ImageObject',
              url: `${ORIGIN}/assets/aistudio/unnamed_88fe9c17.webp`,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Início', item: `${ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Notícias', item: `${ORIGIN}/noticias` },
            { '@type': 'ListItem', position: 3, name: article.title, item: `${ORIGIN}${slugPath}` },
          ],
        },
      ],
    };

    const html = injectRouteMeta(baseHtml, articleRouteMeta);
    writeRouteHtml(`noticias/${article.slug}`, html);
    writeRouteHtml(`noticias/${article.id}`, html);
    generatedCount += 2;
  }

  console.log(
    `[postbuild-seo] Generated sitemap.xml (${articles.length} articles), ${ogImagesGenerated} editorial 1200x630 JPEG OG cards, and pre-rendered ${generatedCount} route HTML files.`
  );
}

main().catch((err) => {
  console.error('[postbuild-seo] Failed:', err);
  process.exit(1);
});
