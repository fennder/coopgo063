import React from 'react';
import { Link } from 'react-router-dom';
import drvImgSrc from '../assets/images/motorista_camisa_coop63_1794501549713.webp';
import { DollarSign, ShieldAlert, BookOpen, Users, Award, HeadphonesIcon, ChevronRight, AlertCircle } from 'lucide-react';
import { CTA } from '../components/CTA';
import { AppDownload } from '../components/AppDownload';
import { SeoHead } from '../components/SeoHead';
import { trackEvent } from '../utils/analytics';

export function DriversPage() {
  const benefits = [
    { icon: DollarSign, title: 'Maior Rentabilidade', desc: 'Comissões justas e transparentes para você ganhar mais por corrida.' },
    { icon: ShieldAlert, title: 'Segurança em Primeiro Lugar', desc: 'Monitoramento 24h e botão de pânico integrado ao app.' },
    { icon: BookOpen, title: 'Treinamentos Contínuos', desc: 'Cursos e palestras para aprimorar seu atendimento e segurança.' },
    { icon: Users, title: 'Força da Cooperativa', desc: 'Faça parte de uma comunidade que luta pelos seus direitos.' },
    { icon: Award, title: 'Clube de Benefícios', desc: 'Descontos em postos, oficinas, farmácias e muito mais.' },
    { icon: HeadphonesIcon, title: 'Suporte Humanizado', desc: 'Atendimento presencial e online sempre que você precisar.' },
  ];

  const breadcrumbJsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://coop63.coop.br/' },
      { '@type': 'ListItem', position: 2, name: 'Para Motoristas', item: 'https://coop63.coop.br/motoristas' },
    ],
  };

  return (
    <div>
      <SeoHead
        title="Para Motoristas | Seja Cooperado na Coop63"
        description="Sem passe antecipado: na Coop63 você não paga taxa quando roda, tem voz nas assembleias e suporte humano em Palmas. Baixe o app Motorista."
        path="/motoristas"
        image={drvImgSrc}
        jsonLd={breadcrumbJsonLd}
      />
      {/* Breadcrumb Header */}
      <div className="bg-gray-100 border-b border-gray-200 py-3.5">
        <div className="container mx-auto px-4 md:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-green transition-colors">Início</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-brand-navy font-semibold">Para Motoristas</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-brand-navy py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={drvImgSrc}
            alt="Motorista Cooperado Coop63"
            fetchPriority="high"
            loading="eager"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Valorizamos quem <span className="text-brand-green">Move a Cidade</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Junte-se à Coop63 e descubra as vantagens de ser um motorista cooperado. Mais lucros, mais segurança e mais respeito.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=br.com.coop63.taxi.drivermachine&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('app_download_click', {
                  app_type: 'motorista',
                  store: 'google_play',
                  placement: 'drivers_hero',
                })
              }
              className="inline-flex items-center gap-3 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-8 py-4 rounded-full font-black text-base shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
              <svg viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5 fill-current"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/></svg>
              <span>Google Play</span>
            </a>
            <a
              href="https://apps.apple.com/br/app/coop63-motorista/id6846868547"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('app_download_click', {
                  app_type: 'motorista',
                  store: 'app_store',
                  placement: 'drivers_hero',
                })
              }
              className="inline-flex items-center gap-3 bg-white hover:bg-gray-100 text-brand-navy px-8 py-4 rounded-full font-black text-base shadow-xl transition-transform hover:scale-105 active:scale-95"
            >
              <svg viewBox="0 0 384 512" fill="currentColor" className="w-5 h-5 fill-current"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
              <span>Apple App Store</span>
            </a>
          </div>
        </div>
      </section>

      {/* Aviso Importante: Passo a Passo para Entrar na Coop63 */}
      <section className="py-16 md:py-20 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-green/20 text-brand-navy text-xs font-black uppercase tracking-wider border border-brand-green/40 mb-3">
                <AlertCircle className="w-4 h-4 text-brand-green" />
                <span>Comunicado Oficial aos Motoristas</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-brand-navy">
                Como Entrar para a <span className="text-brand-green">Coop63</span>
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-2">
                Veja o passo a passo obrigatório para se tornar um cooperado e iniciar suas corridas.
              </p>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-brand-green/40 bg-white group hover:border-brand-green transition-all">
              <img
                src="/assets/aistudio/coop63entrada_676f39d7.webp"
                alt="Aviso Coop63 - Passo a passo para entrar na cooperativa"
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain block mx-auto transition-transform duration-500 group-hover:scale-[1.01]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-4">Vantagens de ser Cooperado</h2>
            <p className="text-gray-600 text-lg">Tudo o que você precisa para rodar com tranquilidade e faturar mais.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((feat, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="bg-brand-navy/10 w-14 h-14 flex items-center justify-center rounded-xl mb-6 text-brand-navy">
                  <feat.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">{feat.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppDownload variant="driver" />
      <CTA />
    </div>
  );
}
