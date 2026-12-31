import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, ChevronRight } from 'lucide-react';
import { CTA } from '../components/CTA';
import { publishedNewsArticles } from '../data/newsData';
import { SeoHead } from '../components/SeoHead';

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Todos', 'Comunicado', 'Motoristas', 'Passageiros', 'Coop63', 'Promoções'];

  const filteredNews = useMemo(() => {
    return publishedNewsArticles.filter((item) => {
      const itemCats = item.categories ?? [item.category];
      const matchesCategory =
        selectedCategory === 'Todos' ||
        itemCats.some((cat) => cat.toLowerCase() === selectedCategory.toLowerCase());
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const newsListingJsonLd = [
    {
      '@type': 'CollectionPage',
      name: 'Notícias e Comunicados Coop63',
      url: 'https://coop63.coop.br/noticias',
      description: 'Notícias, comunicados oficiais, eventos e novidades sobre mobilidade cooperativa no Tocantins.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://coop63.coop.br/' },
        { '@type': 'ListItem', position: 2, name: 'Notícias e Comunicados', item: 'https://coop63.coop.br/noticias' },
      ],
    },
  ];

  return (
    <div>
      <SeoHead
        title="Notícias e Comunicados | Coop63 Tocantins"
        description="Acompanhe as últimas notícias, comunicados oficiais, decisões do setor e novidades da cooperativa Coop63 em Palmas e no Tocantins."
        path="/noticias"
        jsonLd={newsListingJsonLd}
      />
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200 py-3.5">
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-green transition-colors">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-navy font-semibold">Notícias e Comunicados</span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-brand-navy py-16 lg:py-20 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Notícias e <span className="text-brand-green">Comunicados</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Acompanhe as últimas novidades, ações cooperativas, parcerias e informativos da Coop63.
          </p>
        </div>
      </section>

      {/* Main Listing */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filters & Search */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-brand-green text-brand-navy font-bold shadow-sm'
                        : 'bg-white border border-gray-200 text-gray-700 hover:border-brand-green hover:text-brand-green'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por notícia..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white text-sm outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-2.5" />
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-8">
              <p className="text-gray-500 text-lg mb-4">Nenhuma notícia encontrada para os critérios selecionados.</p>
              <button
                onClick={() => {
                  setSelectedCategory('Todos');
                  setSearchQuery('');
                }}
                className="text-brand-green font-bold hover:underline"
              >
                Limpar filtros e ver todas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredNews.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col group"
                >
                  <Link
                    to={`/noticias/${item.slug}`}
                    className={`relative h-48 overflow-hidden block ${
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
                          ? 'relative z-10 w-full h-full object-contain p-1.5 group-hover:scale-105 transition-transform duration-500'
                          : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                      }
                    />
                    <div className="absolute z-20 top-4 left-4 right-4 flex flex-wrap gap-1.5">
                      {(item.categories ?? [item.category]).map((cat) => (
                        <span
                          key={cat}
                          className="bg-brand-green text-brand-navy text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <Link to={`/noticias/${item.slug}`} className="block">
                      <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-green transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-gray-600 mb-6 text-sm flex-grow line-clamp-3 leading-relaxed">
                      {item.summary}
                    </p>
                    <div className="flex items-center justify-between text-sm mt-auto pt-4 border-t border-gray-50">
                      <span className="text-gray-400 text-xs flex items-center gap-1.5 font-medium">
                        {item.date}
                      </span>
                      <Link
                        to={`/noticias/${item.slug}`}
                        className="text-brand-navy font-bold hover:text-brand-green transition-colors inline-flex items-center gap-1 text-sm"
                      >
                        Ler mais <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA />
    </div>
  );
}
