# Relatório Técnico de Auditoria e Melhorias — Portal Coop63 (`coop63.coop.br`)

**Data da auditoria:** 30 de novembro de 2026 (atualizado em 01 de dezembro de 2026)  
**Escopo analisado:** Arquitetura React/Vite, SEO, Core Web Vitals, Analytics/LGPD, Acessibilidade, Manutenibilidade e Segurança.

---

## 1. Resumo Executivo

O portal atual da **Coop63** possui uma base sólida em **React 19 + TypeScript + Vite 6 + Tailwind CSS v4**, com diferenciais importantes já implementados:
- Pré-renderização estática por rota e por slug de notícia (`scripts/postbuild-seo.mjs`) com geração automática de `sitemap.xml` e OpenGraph;
- Carregamento sob demanda de rotas (`React.lazy` + `<Suspense>`);
- Banner de consentimento de cookies LGPD com integração ao Google Consent Mode v2 (`src/utils/analytics.ts`);
- Sistema de Comunicados em pop-up único por usuário (`ComunicadoModal.tsx`) e carrossel de Parceiros preparado para expansão (`partnersData.ts`).

Entretanto, foram identificados pontos claros de melhoria em **performance de mídia**, **consistência de dados/analytics**, **limpeza de arquivos legados**, **confiança/conversão (UX)** e **escalabilidade editorial** (que motivam a evolução para CMS).

---

## 2. Achados e Melhorias Recomendadas (Prioridade Decrescente)

### 2.1. Crítico / Alta Prioridade

1. **Conflito potencial e consentimento no Analytics/GTM (`index.html` vs `src/utils/analytics.ts`)**
   - **Situação atual:** O arquivo `index.html` carrega o Google Tag Manager (`GTM-K6LRJVFM`) diretamente via `<script async>` antes de verificar o consentimento de cookies (`CookieConsentBanner`), enquanto `src/utils/analytics.ts` injeta o `gtag.js` (`VITE_GA_MEASUREMENT_ID`) condicionado à aprovação de cookies analíticos. Além disso, o ID `G-GRBG8LDLK6` foi gravado em `.env.example` (arquivo que vai para o repositório Git).
   - **Risco:** Disparo de tags antes do consentimento explícito exigido pela LGPD e **dupla contagem de `page_view`/sessões** caso a mesma propriedade GA4 também esteja configurada dentro do container `GTM-K6LRJVFM`.
   - **Melhoria:**
     - Centralizar o rastreamento em **uma única via** (ou somente `GTM` com gatilhos respeitando o Consent Mode v2, ou somente `gtag.js` via `analytics.ts`);
     - Manter `.env.example` apenas com chaves vazias de modelo (`VITE_GA_MEASUREMENT_ID=""`) e configurar os IDs reais apenas no `.env` local e nas variáveis de ambiente da Netlify.

2. **Imagens pesadas em JPEG e ativos órfãos em `public/`**
   - **Situação atual:**
     - `public/iron.png` (**904 KB**) permanece no diretório público mesmo após `Testimonials.tsx` já utilizar `src/assets/images/iron_milhomem_1791655360983.webp` (**39 KB**);
     - `public/qrcode-coop63.png` (**106 KB**), `public/app-icon.webp` (**27 KB**) e o áudio `WhatsApp_Ptt_2026-11-16_at_18.23.27_72b94575.ogg` (**15 KB**) não são referenciados no aplicativo;
     - As artes recentes adicionadas em `public/assets/aistudio/` estão em `.jpeg` sem compressão WebP (~**959 KB** somados entre `promocao10_a0a1ff38.jpeg`, `WhatsApp_Image_2026-11-24_at_10.44.41_40e5c99b.jpeg`, `WhatsApp_Image_2026-11-26_at_11.17.47__1__4bb5f274.jpeg`, `WhatsApp_Image_2026-11-26_at_11.17.47_e5839f74.jpeg` e `Cartao_11973902.jpeg`).
   - **Melhoria:** Converter as artes JPEG para **WebP** redimensionado (economia estimada de **65% a 75%**) e remover arquivos órfãos da pasta `public/` e scripts pontuais da raiz (`update_images.cjs`, `update_links.cjs`, `update_links.js`).

3. **Consolidação definitiva dos arquivos da nova marca**
   - **Situação atual:** Existem simultaneamente os arquivos de prévia da nova logo (`logo-new-preview.webp`, `logo-new-transparent.webp`, `favicon-new-preview.png`) e os arquivos antigos (`logo-official.svg`, `logo-dark.svg`, `logo-light.svg`, `logo.png`, `logo-square.png`, `favicon.png`), além de `scripts/generate-logos.js` ainda gerar a tipografia antiga.
   - **Melhoria:** Após aprovação visual final da logo, consolidar os nomes definitivos (`favicon.png`, `logo.webp`, `logo-transparent.webp`), atualizar a referência `"logo"` no JSON-LD de `index.html`, `NewsDetailPage.tsx` e `scripts/postbuild-seo.mjs`, e atualizar `og-image.jpg` com a identidade visual atualizada.

---

### 2.2. Média Prioridade (SEO, Conversão e Confiabilidade)

4. **Comunicação comercial padronizada (Taxa Zero / Sem Passe) — ✅ Resolvido**
   - **Concluído em 01/12/2026:** As descrições de SEO em `DriversPage.tsx` e `scripts/postbuild-seo.mjs`, o destaque em `NewsDetailPage.tsx` (*"você só roda, sem taxa."*) e os textos dos artigos IDs 8 e 9 em `src/data/newsData.ts` foram totalmente revisados, deixando explícito que o motorista não paga taxa, recebe o valor integral da corrida e conta com o melhor valor do km em Palmas.

5. **Data `TODAY_ISO` estática no pós-build SEO**
   - **Situação atual:** `scripts/postbuild-seo.mjs` define `const TODAY_ISO = '2026-11-17'` manualmente.
   - **Melhoria:** Calcular dinamicamente a data da publicação mais recente (`articles[0]?.isoDate`) ou `new Date().toISOString().slice(0, 10)` para manter `<lastmod>` no `sitemap.xml` sempre atual.

6. **QR Codes gerados por API externa de terceiros (`api.qrserver.com`)**
   - **Situação atual:** `AppDownload.tsx` gera os QR Codes das lojas Google Play e App Store requisitando imagens de `https://api.qrserver.com/v1/create-qr-code/`.
   - **Risco:** Dependência de disponibilidade e latência de serviço externo gratuito para uma conversão crítica (instalação do app).
   - **Melhoria:** Gerar os QR Codes localmente em SVG (por exemplo com `qrcode.react` ou geração estática em build) para renderização instantânea e 100% resiliente.

7. **Depoimentos ilustrativos e canais sociais inativos**
   - **Situação atual:**
     - Em `Testimonials.tsx`, apenas o depoimento do cooperado *Iron Milhomem* é real; os outros dois (*Maria Oliveira* e *Carlos Mendes*) utilizam fotos genéricas externas (Unsplash).
     - Em `Footer.tsx`, os ícones de Facebook e YouTube são `<span>` estáticos sem link.
   - **Melhoria:** Substituir por depoimentos reais de passageiros e motoristas de Palmas (aumentando prova social e credibilidade) e manter no rodapé apenas redes com perfil oficial ativo (Instagram/WhatsApp) ou vincular as URLs oficiais assim que criadas.

8. **Padronização de links de WhatsApp e rastreamento de indicação na Play Store**
   - **Situação atual:**
     - O botão "App Passageiro" no menu lateral mobile (`Header.tsx` linha 318) usa `&pcampaignid=web_share`, enquanto `AppDownload.tsx` e `PassengersPage.tsx` já usam `&referrer=indicacao%33HDZGL`.
     - Alguns links `wa.me` (`Footer.tsx`, `Contact.tsx`, `PrivacyPage.tsx`, `TermsPage.tsx`) abrem na mesma aba em vez de `target="_blank" rel="noopener noreferrer"`.
   - **Melhoria:** Padronizar o link oficial com parâmetro de referência e abrir links externos de WhatsApp em nova aba para não interromper a sessão do visitante no site.

---

### 2.3. Baixa Prioridade / Manutenibilidade e Acessibilidade

9. **Dependências não utilizadas em `package.json`**
   - Pacotes como `@google/genai`, `express`, `@types/express`, `dotenv`, `motion` e `tsx` constam em `package.json`, mas não são importados no bundle atual da aplicação. A remoção (ou separação caso haja backend futuro) enxuga `node_modules` e acelera builds na Netlify.

10. **Acessibilidade (Foco por Teclado em Modais e `prefers-reduced-motion`)**
    - `ComunicadoModal.tsx` e `CookieConsentBanner.tsx` possuem `role="dialog"` e fechamento via `Esc`, mas ainda não implementam *focus trap* (manter navegação por `Tab` dentro do modal aberto e devolver o foco ao gatilho ao fechar).
    - A animação de carro (`BannerCarAnimation.tsx`) pode respeitar `window.matchMedia('(prefers-reduced-motion: reduce)')`, assim como já foi feito para `.animate-hero-film` em `src/index.css`.

11. **Acoplamento de regras específicas em `NewsDetailPage.tsx`**
    - `NewsDetailPage.tsx` possui renderizações especiais acopladas a textos literais de matérias antigas (ex.: verificação por `📅 Data:` retornando data fixa de 7 de novembro e `NA COOP63 NÃO HÁ PASSE:`).
    - **Melhoria (preparação para CMS):** Migrar blocos visuais ricos (`callout`, `timeline`, `clipping`, `evento`, `imagem`) para um modelo estruturado ou Markdown padronizado antes da entrada do CMS.

---

## 3. Resumo de Ações Rápidas Pré-CMS (Quick Wins)

| Item | Impacto | Esforço |
|---|---|---|
| Unificar GTM/GA4 e limpar `.env.example` | Alto (LGPD & Métricas) | Baixo |
| Converter JPEGs novos para WebP e remover `public/iron.png` | Alto (Performance/LCP) | Baixo |
| Tornar `TODAY_ISO` dinâmico em `scripts/postbuild-seo.mjs` | Médio (SEO) | Baixo |
| Gerar QR Codes localmente sem `qrserver.com` | Médio (Confiabilidade) | Baixo |
| Padronizar links WhatsApp (`_blank`) e Play Store no drawer | Baixo/Médio (Conversão) | Baixo |
| Remover dependências ociosas do `package.json` | Baixo (CI/CD Netlify) | Baixo |

### Histórico de Itens Resolvidos
- **01/12/2026:** Remoção das referências a `"15%"`, atualização da comunicação para **Taxa Zero / Sem Passe / melhor valor do km em Palmas** em `DriversPage.tsx`, `scripts/postbuild-seo.mjs`, `NewsDetailPage.tsx` e `src/data/newsData.ts` (incluindo revisão completa do artigo ID 8).
