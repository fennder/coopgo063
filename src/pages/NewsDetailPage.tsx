import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { publishedNewsArticles } from '../data/newsData';
import { partnersData } from '../data/partnersData';
import { ArrowLeft, Calendar, Clock, Share2, Tag, ChevronRight, MapPin, ExternalLink, Handshake, FileText, Download } from 'lucide-react';
import { CTA } from '../components/CTA';
import { SeoHead } from '../components/SeoHead';
import { ShareNewsModal } from '../components/ShareNewsModal';
import { getNewsCanonicalUrl, getNewsOgImageUrl } from '../utils/share';

export function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isShareModalOpen, setIsShareModalOpen] = React.useState(false);

  const article = publishedNewsArticles.find(
    (item) => item.slug === id || item.id === Number(id)
  );

  if (!article) {
    return (
      <div className="py-24 text-center container mx-auto px-4">
        <SeoHead
          title="Notícia não encontrada | Coop63"
          description="O artigo solicitado não está mais disponível ou foi arquivado no portal oficial da Coop63."
          path={`/noticias/${id || ''}`}
          noindex
        />
        <h2 className="text-3xl font-extrabold text-brand-navy mb-4">Notícia não encontrada</h2>
        <p className="text-gray-500 mb-8">O artigo solicitado pode ter sido arquivado ou removido.</p>
        <Link
          to="/noticias"
          className="inline-flex items-center gap-2 bg-brand-green text-brand-navy px-6 py-3 rounded-full font-extrabold shadow-md hover:bg-brand-green-hover transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para todas as notícias</span>
        </Link>
      </div>
    );
  }

  const related = publishedNewsArticles.filter((item) => item.id !== article.id).slice(0, 3);
  const articlePath = `/noticias/${article.slug}`;
  const articleAbsoluteUrl = getNewsCanonicalUrl(article.slug);
  const articleOgImageUrl = getNewsOgImageUrl(article.slug);
  const articleImageUrl = /^https?:\/\//i.test(article.image)
    ? article.image
    : `https://coop63.coop.br${article.image.startsWith('/') ? article.image : `/${article.image}`}`;

  const articleCategories =
    article.categories && article.categories.length > 0 ? article.categories : [article.category];

  const articleJsonLd = [
    {
      '@type': 'NewsArticle',
      headline: article.title,
      description: article.summary,
      image: [articleOgImageUrl, articleImageUrl],
      datePublished: article.isoDate,
      dateModified: article.isoDate,
      articleSection: articleCategories.join(', '),
      inLanguage: 'pt-BR',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleAbsoluteUrl,
      },
      author: {
        '@type': 'Organization',
        name: 'Comunicação Coop63',
        url: 'https://coop63.coop.br',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Coop63 Mobilidade Cooperativa',
        logo: {
          '@type': 'ImageObject',
          url: 'https://coop63.coop.br/assets/aistudio/unnamed_88fe9c17.webp',
        },
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://coop63.coop.br/' },
        { '@type': 'ListItem', position: 2, name: 'Notícias', item: 'https://coop63.coop.br/noticias' },
        { '@type': 'ListItem', position: 3, name: article.title, item: articleAbsoluteUrl },
      ],
    },
  ];

  return (
    <div>
      <SeoHead
        title={`${article.title} | Coop63`}
        description={article.summary.slice(0, 160)}
        path={articlePath}
        image={articleOgImageUrl}
        imageAlt={article.title}
        type="article"
        publishedTime={article.isoDate}
        articleCategory={articleCategories.join(', ')}
        jsonLd={articleJsonLd}
      />
      {/* Breadcrumb Header */}
      <div className="bg-gray-100 border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-green transition-colors">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/noticias" className="hover:text-brand-green transition-colors">Notícias</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-navy font-semibold truncate max-w-xs sm:max-w-md">{article.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/noticias"
              className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-green font-semibold transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para Notícias</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="inline-flex items-center gap-2 text-sm text-brand-navy hover:bg-brand-green-hover font-bold transition-colors px-4 py-2 rounded-full bg-brand-green shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              <span>Compartilhar</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            {articleCategories.map((cat) => (
              <div
                key={cat}
                className="inline-flex items-center gap-1.5 bg-brand-green/10 text-brand-green px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
              >
                <Tag className="w-3 h-3" />
                <span>{cat}</span>
              </div>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy leading-tight mb-6">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-gray-500 text-sm mb-8 pb-6 border-b border-gray-100">
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-brand-green" />
              {article.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-green" />
              {article.readTime}
            </span>
            <span className="text-gray-400">Por Comunicação Coop63</span>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl mb-10 bg-brand-navy/95 flex items-center justify-center min-h-[200px] sm:min-h-[260px] max-h-[600px]">
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-40 scale-110 pointer-events-none"
              style={{ backgroundImage: `url(${article.image})` }}
              aria-hidden="true"
            />
            <img
              src={article.image}
              alt={article.title}
              fetchPriority="high"
              loading="eager"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-auto max-h-[580px] object-contain mx-auto shadow-2xl rounded-2xl"
            />
          </div>

          {/* Body Paragraphs */}
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6 text-lg">
            <p className="font-semibold text-xl text-gray-900 leading-snug">
              {article.summary}
            </p>
            {article.content.map((paragraph, idx) => {
              if (paragraph.startsWith('IMAGE:')) {
                const parts = paragraph.replace('IMAGE:', '').split('|');
                const src = parts[0]?.trim();
                const caption = parts[1]?.trim() || '';
                const isLightTheme = parts[2]?.trim() === 'light';
                return (
                  <figure
                    key={idx}
                    className={`not-prose my-5 rounded-3xl overflow-hidden shadow-xl border border-gray-200 max-w-sm sm:max-w-md mx-auto ${
                      isLightTheme ? 'bg-white' : 'bg-brand-navy/95'
                    }`}
                  >
                    <div className="flex items-center justify-center p-2.5 sm:p-3.5">
                      <img
                        src={src}
                        alt={caption || 'Imagem da matéria'}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-auto max-h-[480px] object-contain mx-auto rounded-2xl ${
                          isLightTheme ? '' : 'shadow-lg'
                        }`}
                      />
                    </div>
                    {caption && (
                      <figcaption className="p-3.5 text-center text-xs sm:text-sm text-gray-200 bg-brand-navy border-t border-white/10 font-medium leading-relaxed">
                        {caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (paragraph.startsWith('### Posição da COOP63:')) {
                const headingText = paragraph.replace('### ', '');
                return (
                  <div
                    key={idx}
                    className="not-prose mt-12 mb-6 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy to-slate-900 border-l-4 border-brand-green text-white shadow-xl"
                  >
                    <span className="text-xs font-black tracking-widest text-brand-green uppercase block mb-1">
                      Modelo Cooperativo
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                      {headingText}
                    </h3>
                  </div>
                );
              }
              if (paragraph.startsWith('### ')) {
                const headingText = paragraph.replace('### ', '');
                return (
                  <h3 key={idx} className="not-prose text-2xl font-black text-brand-navy mt-10 mb-3 pb-2 border-b border-gray-100 flex items-center gap-2.5">
                    <span className="w-2.5 h-6 bg-brand-green rounded-full shrink-0"></span>
                    <span>{headingText}</span>
                  </h3>
                );
              }
              if (paragraph.startsWith('Contexto:')) {
                return (
                  <div
                    key={idx}
                    className="not-prose my-6 p-5 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 text-sm sm:text-base text-gray-800"
                  >
                    <p className="font-medium leading-relaxed">
                      <strong className="text-amber-900 font-bold uppercase tracking-wider text-xs block mb-1">
                        Contexto Informativo
                      </strong>
                      {paragraph.replace('Contexto:', '').trim()}
                    </p>
                  </div>
                );
              }
              if (paragraph.startsWith('NOTA:')) {
                return (
                  <div
                    key={idx}
                    className="not-prose my-6 p-5 rounded-2xl bg-slate-100 border-l-4 border-brand-navy text-sm sm:text-base text-gray-700"
                  >
                    <p className="leading-relaxed italic">
                      <strong className="not-italic text-brand-navy font-extrabold uppercase tracking-wider text-xs block mb-1">
                        Nota de Esclarecimento
                      </strong>
                      {paragraph.replace('NOTA:', '').trim()}
                    </p>
                  </div>
                );
              }
              if (paragraph.startsWith('CLIPPING:')) {
                const rows = paragraph
                  .replace('CLIPPING:', '')
                  .trim()
                  .split('\n')
                  .map((line) => line.split('|').map((s) => s.trim()))
                  .filter((parts) => parts.length === 3);

                return (
                  <div key={idx} className="not-prose my-8 overflow-hidden rounded-2xl border border-gray-200 shadow-sm bg-white">
                    <div className="bg-brand-navy px-5 py-3.5 flex items-center justify-between">
                      <span className="text-xs font-black tracking-widest text-brand-green uppercase">
                        Clipping de Imprensa • 17/11/2026
                      </span>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {rows.map(([outlet, headline, highlight], rIdx) => (
                        <div key={rIdx} className="p-5 hover:bg-gray-50/80 transition-colors">
                          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 mb-1.5">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-black bg-brand-green/20 text-brand-navy shrink-0 w-fit">
                              {outlet}
                            </span>
                            <h4 className="font-bold text-brand-navy text-base italic leading-snug">
                              “{headline}”
                            </h4>
                          </div>
                          <p className="text-sm text-gray-600 leading-relaxed sm:pl-1">
                            {highlight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }
              if (paragraph.startsWith('TIMELINE:')) {
                const events = paragraph
                  .replace('TIMELINE:', '')
                  .trim()
                  .split('\n')
                  .map((line) => line.split('|').map((s) => s.trim()))
                  .filter((parts) => parts.length === 2);

                return (
                  <div key={idx} className="not-prose my-8 pl-4 sm:pl-6 border-l-2 border-brand-green/40 space-y-6">
                    {events.map(([milestone, desc], eIdx) => (
                      <div key={eIdx} className="relative pl-4 sm:pl-5">
                        <span className="absolute -left-[23px] sm:-left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-brand-green border-2 border-white shadow-sm ring-2 ring-brand-green/30" />
                        <span className="text-xs font-black uppercase tracking-wider text-brand-navy bg-brand-green/15 px-2.5 py-1 rounded-md inline-block mb-1.5">
                          {milestone}
                        </span>
                        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    ))}
                  </div>
                );
              }
              if (paragraph.startsWith('FONTES DA MATÉRIA:')) {
                const textWithoutPrefix = paragraph.replace('FONTES DA MATÉRIA:', '').trim();
                return (
                  <div
                    key={idx}
                    className="not-prose mt-12 p-6 sm:p-7 rounded-2xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-600 shadow-sm"
                  >
                    <div className="flex items-center gap-2 font-black text-brand-navy uppercase tracking-wider text-xs mb-3">
                      <span className="w-2 h-2 rounded-full bg-brand-green"></span>
                      <span>Fontes e Fundamentos Oficiais da Matéria</span>
                    </div>
                    <div className="leading-relaxed whitespace-pre-line text-gray-700">
                      {textWithoutPrefix}
                    </div>
                  </div>
                );
              }
              if (paragraph.startsWith('A IMPORTÂNCIA DE ESTAR NA COOP63:')) {
                return (
                  <div
                    key={idx}
                    className="not-prose my-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-brand-navy via-brand-navy to-slate-900 border-l-4 border-brand-green text-white shadow-xl"
                  >
                    <span className="text-xs font-black tracking-widest text-brand-green uppercase block mb-1">
                      Diferencial Cooperativista
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                      {paragraph}
                    </h3>
                  </div>
                );
              }
              if (paragraph.includes('NA COOP63 NÃO HÁ PASSE:')) {
                return (
                  <div
                    key={idx}
                    className="not-prose my-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-brand-navy via-brand-navy to-slate-900 border-2 border-brand-green/50 shadow-2xl text-white relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="inline-flex items-center gap-2 bg-brand-green/20 text-brand-green px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-4 border border-brand-green/30">
                      <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
                      <span>Premissa da Cooperativa</span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-black text-white leading-tight mb-4">
                      NA COOP63 NÃO HÁ PASSE: <span className="text-brand-green">você roda, sem taxa.</span>
                    </h4>
                    <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 text-sm sm:text-base text-gray-200 leading-relaxed font-medium">
                      <p className="mb-2 text-brand-green font-bold text-xs uppercase tracking-wider">A conta que liberta o motorista:</p>
                      <p className="text-gray-100">
                        <strong>600 motoristas</strong> × <strong>2 passes</strong> × <strong>R$ 46</strong> = <span className="text-brand-green font-black">R$ 55.200</span> por dia, <span className="text-brand-green font-black">R$ 1.656.000</span> por mês e cerca de <span className="text-brand-green font-black text-base sm:text-lg">R$ 20.180.000</span> por ano ficando em Palmas!
                      </p>
                    </div>
                  </div>
                );
              }
              if (paragraph.includes('📅 Data:')) {
                const lines = paragraph.split('\n').map((l) => l.trim()).filter(Boolean);
                const dataLine =
                  lines.find((l) => l.startsWith('📅 Data:'))?.replace('📅 Data:', '').trim() ||
                  '7 de novembro (sábado)';
                const horarioLine =
                  lines.find((l) => l.startsWith('⏰ Horário:'))?.replace('⏰ Horário:', '').trim() ||
                  'das 9h às 12h';
                const rawLocal =
                  lines.find((l) => l.startsWith('📍 Local:'))?.replace('📍 Local:', '').trim() ||
                  'Auditório da DPE-TO (https://maps.app.goo.gl/DwZer5jK22cY6DWD7)';
                const urlMatch = rawLocal.match(/\((https?:\/\/[^\s)]+)\)/);
                const mapsHref = urlMatch?.[1] || null;
                const localLabel = rawLocal.replace(/\((https?:\/\/[^\s)]+)\)/, '').trim();

                return (
                  <div
                    key={idx}
                    className="not-prose mt-8 p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-brand-navy/5 to-brand-green/10 border border-brand-green/30 shadow-sm text-gray-800"
                  >
                    <h4 className="font-extrabold text-lg sm:text-xl text-brand-navy mb-4 flex items-center gap-2">
                      <span>Informações do Evento</span>
                    </h4>
                    <div className="space-y-2.5 text-base sm:text-lg">
                      <div className="flex items-center gap-2 font-medium text-gray-800">
                        <span className="text-xl">📅</span>
                        <span><strong>Data:</strong> {dataLine}</span>
                      </div>
                      <div className="flex items-center gap-2 font-medium text-gray-800">
                        <span className="text-xl">⏰</span>
                        <span><strong>Horário:</strong> {horarioLine}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 font-medium text-gray-800">
                        <span className="text-xl">📍</span>
                        <span><strong>Local:</strong> {localLabel}</span>
                        {mapsHref && (
                          <a
                            href={mapsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-brand-navy bg-brand-green hover:bg-brand-green-hover text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors ml-1 shadow-sm"
                          >
                            <span>Abrir no Google Maps</span>
                            <span className="text-xs">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              }
              if (paragraph.startsWith('PARTNER:')) {
                const partnerId = Number(paragraph.replace('PARTNER:', '').trim());
                const partner = partnersData.find((p) => p.id === partnerId);
                if (!partner) return null;

                return (
                  <div
                    key={idx}
                    className="not-prose my-8 p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-gray-50 to-white border-2 border-brand-green/30 shadow-md flex flex-col sm:flex-row items-center gap-6"
                  >
                    <a
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={partner.name}
                      className="w-full sm:w-52 h-28 rounded-2xl bg-white border border-gray-200 hover:border-brand-green p-4 flex items-center justify-center shrink-0 shadow-sm transition-all hover:shadow-md"
                    >
                      <img
                        src={partner.image}
                        alt={partner.name}
                        loading="lazy"
                        decoding="async"
                        className={`max-h-20 w-auto max-w-full object-contain ${
                          partner.invertColors ? 'invert' : ''
                        }`}
                      />
                    </a>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="inline-flex items-center gap-1.5 text-brand-navy bg-brand-green/20 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-2">
                        <Handshake className="w-3.5 h-3.5 text-brand-green" />
                        <span>Parceiro Oficial Coop63</span>
                      </div>
                      <h4 className="text-xl font-extrabold text-brand-navy mb-2">
                        {partner.name}
                      </h4>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
                        <a
                          href={partner.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full transition-colors shadow-sm"
                        >
                          <span>Acessar perfil do parceiro</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <Link
                          to="/parceiros"
                          className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-green font-bold text-xs sm:text-sm px-4 py-2 rounded-full border border-gray-300 bg-white transition-colors"
                        >
                          <span>Ver todos os parceiros</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }
              if (paragraph.startsWith('MAP:')) {
                const [title, address, mapsUrl, embedQuery] = paragraph
                  .replace('MAP:', '')
                  .split('|')
                  .map((s) => s.trim());
                const query = embedQuery || address || title;
                const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
                const externalHref =
                  mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

                return (
                  <div
                    key={idx}
                    className="not-prose my-8 rounded-3xl overflow-hidden border border-gray-200 shadow-lg bg-white"
                  >
                    <div className="bg-brand-navy px-5 sm:px-6 py-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-xl bg-brand-green/20 text-brand-green shrink-0 mt-0.5">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-base sm:text-lg text-white leading-snug">
                            {title || 'Localização'}
                          </h4>
                          {address && (
                            <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                              {address}
                            </p>
                          )}
                        </div>
                      </div>
                      <a
                        href={externalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy font-black text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors shrink-0 shadow-sm"
                      >
                        <span>Abrir no Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="w-full h-72 sm:h-80 bg-gray-100">
                      <iframe
                        title={title || 'Mapa de localização'}
                        src={embedSrc}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  </div>
                );
              }
              if (paragraph.startsWith('TABLE:')) {
                const lines = paragraph
                  .replace('TABLE:', '')
                  .trim()
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean);
                const titleLine = lines[0] || '';
                const sourceLine =
                  lines[lines.length - 1]?.startsWith('Fonte:') ? lines[lines.length - 1] : '';
                const dataLines = sourceLine ? lines.slice(1, -1) : lines.slice(1);
                const rows = dataLines.map((line) => line.split('|').map((c) => c.trim()));
                const headers = rows[0] || [];
                const bodyRows = rows.slice(1);

                return (
                  <div
                    key={idx}
                    className="not-prose my-8 rounded-2xl overflow-hidden border border-gray-200 shadow-sm bg-white"
                  >
                    {titleLine && (
                      <div className="bg-brand-navy px-5 py-3.5 text-white font-bold text-sm sm:text-base">
                        {titleLine}
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200">
                            {headers.map((head, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-5 py-3.5 text-xs sm:text-sm font-extrabold text-brand-navy uppercase tracking-wide"
                              >
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {bodyRows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-gray-50/70 transition-colors">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-5 py-3.5 text-sm sm:text-base tabular-nums ${
                                    cIdx === row.length - 1
                                      ? 'font-black text-brand-navy'
                                      : 'font-medium text-gray-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {sourceLine && (
                      <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-500">
                        {sourceLine}
                      </div>
                    )}
                  </div>
                );
              }
              if (paragraph.startsWith('PDF:')) {
                const [pdfUrl, pdfTitle, pdfSubtitle] = paragraph
                  .replace('PDF:', '')
                  .split('|')
                  .map((s) => s.trim());
                if (!pdfUrl) return null;

                return (
                  <div
                    key={idx}
                    className="not-prose my-8 p-5 sm:p-6 rounded-2xl bg-brand-navy text-white border border-brand-green/35 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-brand-green/15 border border-brand-green/40 flex items-center justify-center text-brand-green shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-base sm:text-lg text-white leading-snug">
                          {pdfTitle || 'Documento Oficial (PDF)'}
                        </h4>
                        {pdfSubtitle && (
                          <p className="text-xs sm:text-sm text-gray-300 mt-0.5">
                            {pdfSubtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-5 py-2.5 rounded-full font-extrabold text-xs sm:text-sm transition-colors shrink-0 shadow-sm w-full sm:w-auto"
                    >
                      <Download className="w-4 h-4" />
                      <span>Baixar PDF oficial</span>
                    </a>
                  </div>
                );
              }
              return (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph.split(/(https?:\/\/[^\s]+)/g).map((part, pIdx) => {
                    if (part === 'https://coop63.coop.br/contato') {
                      return (
                        <Link
                          key={pIdx}
                          to="/contato"
                          className="text-brand-navy font-bold underline decoration-brand-green decoration-2 underline-offset-4 hover:text-brand-green transition-colors"
                        >
                          {part}
                        </Link>
                      );
                    }
                    if (/^https?:\/\//.test(part)) {
                      const cleanUrl = part.replace(/[.,;:)]+$/, '');
                      const trailing = part.slice(cleanUrl.length);
                      return (
                        <React.Fragment key={pIdx}>
                          <a
                            href={cleanUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-navy font-bold underline decoration-brand-green decoration-2 underline-offset-4 hover:text-brand-green transition-colors break-all"
                          >
                            {cleanUrl}
                          </a>
                          {trailing}
                        </React.Fragment>
                      );
                    }
                    return part;
                  })}
                </p>
              );
            })}
          </div>

          {/* Convite rápido de compartilhamento */}
          <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm font-semibold text-gray-600">
              Gostou da notícia? Envie o card interativo para WhatsApp, Telegram ou Instagram.
            </p>
            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-5 py-2.5 rounded-full font-extrabold text-sm transition-colors shadow-sm shrink-0"
            >
              <Share2 className="w-4 h-4" />
              <span>Compartilhar notícia</span>
            </button>
          </div>

          {/* Action Box */}
          <div className="mt-12 p-8 rounded-2xl bg-brand-navy text-white flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold mb-1">Quer fazer parte da nossa cooperativa?</h3>
              <p className="text-gray-300 text-sm">Cadastre-se como motorista ou baixe o app de passageiro.</p>
            </div>
            <div className="flex gap-3 shrink-0">
              <Link
                to="/motoristas"
                className="bg-brand-green hover:bg-brand-green-hover text-brand-navy px-5 py-2.5 rounded-full font-extrabold text-sm transition-colors shadow-md"
              >
                Motoristas
              </Link>
              <Link
                to="/passageiros"
                className="bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-colors border border-white/20"
              >
                Passageiros
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related News */}
      {related.length > 0 && (
        <section className="py-16 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-2xl font-bold text-brand-navy mb-8">Outras Notícias Recentes</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/noticias/${item.slug}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col group"
                >
                  <div
                    className={`h-40 overflow-hidden relative ${
                      item.imageFit === 'contain' ? 'bg-brand-navy' : ''
                    }`}
                  >
                    {item.imageFit === 'contain' && (
                      <img
                        src={item.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover blur-md opacity-45 scale-110 pointer-events-none"
                      />
                    )}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className={
                        item.imageFit === 'contain'
                          ? 'relative z-10 w-full h-full object-contain p-1 group-hover:scale-105 transition-transform duration-300'
                          : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-300'
                      }
                    />
                    <div className="absolute z-20 top-3 left-3 right-3 flex flex-wrap gap-1">
                      {(item.categories ?? [item.category]).map((cat) => (
                        <span
                          key={cat}
                          className="bg-brand-navy/90 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="font-bold text-brand-navy group-hover:text-brand-green transition-colors line-clamp-2 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-4 flex-grow">
                      {item.summary}
                    </p>
                    <span className="text-xs text-gray-400 font-medium">
                      {item.date}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />

      <ShareNewsModal
        article={article}
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
