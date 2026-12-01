# Planejamento de Evolução para CMS com Firebase (Auth E-mail/Senha) + Netlify

**Objetivo:** Transformar o portal estático da **Coop63** (`coop63.coop.br`) em um **CMS dinâmico e seguro**, permitindo que a equipe gerencie **Notícias, Comunicados (pop-up), Parceiros (carrossel), Depoimentos e Configurações** diretamente pelo navegador, **sem depender de código**, utilizando:
- **Firebase Authentication** com **E-mail e Senha independentes do Google** (sem OAuth Google);
- **Cloud Firestore** como banco de dados;
- **Firebase Storage** para upload de imagens otimizadas em WebP;
- **Netlify** como hospedagem principal (SPA + Serverless Function para disparo automático de rebuild SEO/Sitemap).

---

## 1. Arquitetura Geral da Solução

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                             VISITANTE (PÚBLICO)                         │
│  Netlify CDN (dist/) ──► React SPA ──► Leitura Pública no Firestore     │
│        ▲                                 (apenas docs status="published")│
│        │ HTML pré-renderizado + sitemap.xml para Google / WhatsApp      │
└────────┼────────────────────────────────────────────────────────────────┘
         │ Rebuild automático (~30s) via Netlify Build Hook
┌────────┴────────────────────────────────────────────────────────────────┐
│                        PAINEL ADMIN (/admin)                            │
│  Login E-mail + Senha (Firebase Auth) ──► Validação RBAC (admins/{uid}) │
│   ├── CRUD Notícias & Comunicados ──► Firestore (collection: news)      │
│   ├── CRUD Parceiros (Carrossel)  ──► Firestore (collection: partners)  │
│   ├── CRUD Depoimentos / Configs  ──► Firestore (testimonials/settings) │
│   ├── Upload de Imagens (WebP)    ──► Firebase Storage                  │
│   └── Publicar / Atualizar SEO    ──► Netlify Function (/api/rebuild)   │
└─────────────────────────────────────────────────────────────────────────┘
```

### Por que essa arquitetura é ideal para a Coop63?
1. **Custo próximo de zero:** Spark Plan (gratuito) do Firebase + Plano Starter da Netlify atendem com folga o tráfego regional do portal.
2. **Independência total de conta Google:** O login administrativo usa exclusivamente o provedor **E-mail/Senha (`EmailAuthProvider`)** do Firebase Auth (qualquer e-mail corporativo como `comunicacao@coop63.coop.br` ou `administracao@coop63.coop.br`), sem botão "Entrar com Google".
3. **SEO e Compartilhamento no WhatsApp preservados:** Como o site é uma SPA em React, publicações criadas no CMS disparam opcionalmente um **Build Hook da Netlify** via Netlify Function autenticada. O script `scripts/postbuild-seo.mjs` consulta os documentos publicados no Firestore durante o build e gera os arquivos estáticos `/noticias/<slug>/index.html` e o `sitemap.xml` atualizado.

---

## 2. Autenticação Independente do Google & Segurança (RBAC)

### 2.1. Configuração no Firebase Authentication
- Habilitar **exclusivamente** o provedor **E-mail/Senha** (`Email/Password`).
- **Manter desativado** o provedor Google e qualquer provedor social de terceiros.
- **Bloquear auto-cadastro público:** Não exibir tela de "Criar conta" no site. Novos editores/administradores são criados apenas pelo console do Firebase ou por um administrador principal via Edge/Admin Function.
- Fluxos incluídos no painel `/admin/login`:
  - Login com E-mail e Senha (`signInWithEmailAndPassword`);
  - Recuperação de senha por e-mail (`sendPasswordResetEmail`) com mensagem neutra (sem expor se o e-mail existe);
  - Persistência de sessão segura (`browserLocalPersistence`) e botão de logout (`signOut`).

### 2.2. Controle de Acesso (RBAC)
- Coleção `admins/{uid}` no Firestore:
  ```json
  {
    "email": "comunicacao@coop63.coop.br",
    "name": "Equipe Comunicação Coop63",
    "role": "admin",
    "active": true,
    "createdAt": "2026-11-30T15:00:00Z"
  }
  ```
- Apenas usuários autenticados cujo `request.auth.uid` exista em `admins` com `active == true` e `role in ['admin', 'editor']` possuem permissão de escrita nas coleções do CMS.

### 2.3. Regras de Segurança (`firestore.rules` e `storage.rules`)

**Esboço `firestore.rules`:**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() {
      return request.auth != null;
    }

    function isActiveStaff() {
      return isSignedIn()
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid))
        && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.active == true
        && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role in ['admin', 'editor'];
    }

    function isAdmin() {
      return isSignedIn()
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid))
        && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.active == true
        && get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == 'admin';
    }

    match /news/{newsId} {
      allow read: if resource.data.status == 'published' || isActiveStaff();
      allow create, update, delete: if isActiveStaff();
    }

    match /partners/{partnerId} {
      allow read: if resource.data.active == true || isActiveStaff();
      allow create, update, delete: if isActiveStaff();
    }

    match /testimonials/{testimonialId} {
      allow read: if resource.data.active == true || isActiveStaff();
      allow create, update, delete: if isActiveStaff();
    }

    match /site_settings/{docId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /admins/{uid} {
      allow read: if isSignedIn() && (request.auth.uid == uid || isAdmin());
      allow write: if false; // Gerenciamento restrito ao Console Firebase ou Admin SDK
    }
  }
}
```

**Esboço `storage.rules`:**
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /cms/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
        && request.resource.size < 5 * 1024 * 1024
        && request.resource.contentType.matches('image/(webp|jpeg|png|svg\\+xml)');
    }
  }
}
```
*(Em produção com projeto Blaze ou verificando claim customizada `request.auth.token.staff == true`, é possível validar o papel diretamente nas regras do Storage também).*

---

## 3. Modelagem de Dados no Firestore

### 3.1. Coleção `news` (Notícias e Comunicados)
| Campo | Tipo | Descrição |
|---|---|---|
| `slug` | `string` | Identificador único para URL (`/noticias/:slug`), gerado automaticamente a partir do título |
| `title` | `string` | Título principal da matéria |
| `summary` | `string` | Resumo para cards, SEO description e preview social |
| `content` | `string[]` ou `ContentBlock[]` | Blocos estruturados: parágrafo, subtítulo (`h3`), imagem com legenda, nota, timeline, clipping |
| `image` | `string` | URL pública da imagem de capa (Firebase Storage) |
| `category` | `NewsCategory` | Categoria principal (`Comunicado`, `Motoristas`, `Passageiros`, `Coop63`) |
| `categories` | `NewsCategory[]` | Lista de categorias para filtragem múltipla |
| `status` | `'draft' \| 'published' \| 'archived'` | Controla visibilidade pública e inclusão no sitemap |
| `popupEnabled` | `boolean` | Define se um Comunicado publicado deve disparar o pop-up `ComunicadoModal` |
| `date` | `string` | Data formatada em `pt-BR` (ex.: `30 de novembro de 2026`) |
| `isoDate` | `string` | Data ISO (`YYYY-MM-DD`) para ordenação, JSON-LD e `sitemap.xml` |
| `readTime` | `string` | Calculado automaticamente pela contagem de palavras |
| `createdAt` / `updatedAt` | `Timestamp` | Auditoria de criação e edição |
| `authorUid` | `string` | UID do colaborador que publicou |

### 3.2. Coleção `partners` (Carrossel de Parceiros)
| Campo | Tipo | Descrição |
|---|---|---|
| `name` | `string` | Nome do parceiro (usado em `alt` e `aria-label`) |
| `image` | `string` | URL do logotipo (SVG/WebP/PNG) |
| `link` | `string` | URL externa de destino (`https://...`) |
| `order` | `number` | Ordem de exibição no carrossel da Home e na página `/parceiros` |
| `active` | `boolean` | Liga/desliga o parceiro; se nenhum estiver ativo, o menu e a seção voltam a ficar desabilitados |

### 3.3. Coleção `testimonials` (Depoimentos)
| Campo | Tipo | Descrição |
|---|---|---|
| `name` | `string` | Nome completo |
| `role` | `string` | Perfil (ex.: `Motorista Cooperado`, `Passageira Frequente`) |
| `content` | `string` | Texto do depoimento |
| `rating` | `number` | Avaliação (`1` a `5`) |
| `image` | `string` | Foto de avatar (Storage) |
| `order` | `number` | Ordenação na grade da Home |
| `active` | `boolean` | Controle de exibição |

### 3.4. Coleção `site_settings` (Documento `general`)
- `whatsappNumber`: Telefone oficial de atendimento (`5563984984085`)
- `contactEmail`: `administracao@coop63.coop.br`
- `passengerGooglePlayUrl` / `passengerAppleAppStoreUrl` / `driverGooglePlayUrl`
- `heroHeadline` / `heroSubheadline` (textos editáveis sem deploy de código)

---

## 4. Funcionalidades do Painel Administrativo (`/admin`)

Todas as rotas administrativas receberão `<SeoHead noindex />` e serão carregadas com `React.lazy()` (código do CMS **não pesa** no bundle inicial de visitantes comuns).

1. **`/admin/login`**
   - Formulário minimalista com E-mail, Senha e link "Esqueci minha senha".
   - Sem opções de login social Google.
2. **`/admin` (Visão Geral)**
   - Contadores rápidos (notícias publicadas, rascunhos, comunicados ativos, parceiros ativos).
   - Botão **"Atualizar Cache/SEO na Netlify"** (dispara rebuild estático quando necessário).
3. **`/admin/noticias`**
   - Listagem com busca, filtro por categoria e status (`Publicado` / `Rascunho`).
   - Editor amigável com:
     - Geração automática de `slug` e cálculo automático de `readTime`;
     - Seleção de múltiplas categorias (`Comunicado`, `Motoristas`, `Passageiros`, `Coop63`);
     - Checkbox explícito **"Exibir em Pop-up (1x por usuário)"** para comunicados importantes;
     - Upload de imagem com **compressão automática para WebP no navegador** (máx. 1200px) antes de salvar no Firebase Storage;
     - Construtor visual de blocos no corpo (Parágrafo, Subtítulo, Imagem com legenda, Nota de esclarecimento, Lista de tópicos) eliminando marcações manuais em código;
     - Pré-visualização antes de publicar.
4. **`/admin/parceiros`**
   - Upload do logo, link de destino, reordenação (`order`) e toggle `Ativo/Inativo`.
5. **`/admin/depoimentos` e `/admin/configuracoes`**
   - Edição de depoimentos reais e atualização de links das lojas de aplicativos e WhatsApp.

---

## 5. Configuração na Netlify (Hospedagem, Variáveis e Build Hook)

### 5.1. Variáveis de Ambiente na Netlify (`Site settings > Environment variables`)
Configurar as chaves públicas do cliente Web do Firebase:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_GA_MEASUREMENT_ID=G-GRBG8LDLK6
```
*Segredo exclusivamente server-side (sem prefixo `VITE_`, usado apenas na Netlify Function):*
```env
NETLIFY_BUILD_HOOK_URL=https://api.netlify.com/build_hooks/<SEU_HOOK_ID>
FIREBASE_WEB_API_KEY=<MESMA_API_KEY_PARA_VALIDAR_TOKEN>
```

### 5.2. Restrições de Segurança da Chave Firebase no Google Cloud
Embora `VITE_FIREBASE_API_KEY` seja pública por natureza no SDK Web do Firebase, é obrigatório configurar **HTTP Referrers** no Google Cloud Console restringindo o uso da chave aos domínios:
- `https://coop63.coop.br/*`
- `https://www.coop63.coop.br/*`
- `https://*.netlify.app/*` (se usar deploy previews)

### 5.3. Netlify Function para Rebuild SEO (`netlify/functions/trigger-rebuild.ts`)
Quando uma nova notícia for publicada no `/admin`:
1. O painel envia o `idToken` do usuário autenticado (`await auth.currentUser.getIdToken()`) via header `Authorization: Bearer <token>` para `/.netlify/functions/trigger-rebuild`.
2. A função valida o token junto à API `accounts:lookup` do Firebase Auth (ou Firebase Admin SDK) e confirma que o `uid` está ativo em `admins`.
3. Somente após validação, a função envia um `POST` para `process.env.NETLIFY_BUILD_HOOK_URL` (com *debounce* ou acionamento sob demanda pelo botão "Publicar para SEO/WhatsApp"), mantendo a URL do Build Hook 100% protegida no servidor.

### 5.4. Atualização do `scripts/postbuild-seo.mjs`
Durante `npm run build` na Netlify:
1. O script consulta os documentos `status == 'published'` da coleção `news` via **Firestore REST API** (ou fallback em `src/data/newsData.ts` caso offline/sem env);
2. Gera `sitemap.xml` atualizado com todas as notícias publicadas no CMS;
3. Cria os arquivos `dist/noticias/<slug>/index.html` com `og:title`, `og:description`, `og:image` (apontando para a URL do Firebase Storage) e `NewsArticle` JSON-LD — garantindo compartilhamento perfeito no WhatsApp/Instagram/Google mesmo com conteúdo dinâmico!

### 5.5. Headers de Segurança Recomendados no `netlify.toml`
```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "geolocation=(), microphone=(), camera=()"
```

---

## 6. Plano de Execução por Fases

| Fase | Entregas Principais | Critério de Validação |
|---|---|---|
| **Fase 1: Higienização & Quick Wins** | Remover ativos órfãos (`iron.png`, scripts `.cjs`), converter JPEGs para WebP, alinhar GTM/GA4 e corrigir meta description de `/motoristas`. | Build limpo, redução de peso em `dist/`, sem dupla contagem de analytics. |
| **Fase 2: Provisionamento Firebase** | Criar/configurar projeto Firebase, ativar **somente Auth E-mail/Senha**, criar Firestore e Storage, publicar `firestore.rules`/`storage.rules` e cadastrar usuário admin inicial. | Login funcionando apenas com e-mail/senha; escrita negada para usuários não autorizados. |
| **Fase 3: Camada de Dados Híbrida + Migração** | Criar serviços `src/services/cms.ts` (leitura Firestore com cache local + fallback para `newsData.ts` / `partnersData.ts`) e script único de importação dos 16 artigos atuais + parceiro OCB para o Firestore. | Home, Notícias, ComunicadoModal e Carrossel de Parceiros carregando 100% do Firestore. |
| **Fase 4: Painel Administrativo `/admin`** | Construir telas `/admin/login` (E-mail/Senha), CRUD de Notícias/Comunicados (com upload WebP), CRUD de Parceiros, CRUD de Depoimentos e Configurações. | Equipe consegue publicar uma nova notícia com foto e pop-up sem editar código. |
| **Fase 5: Automação Netlify & Go-Live** | Configurar variáveis `VITE_FIREBASE_*` na Netlify, deployar `netlify/functions/trigger-rebuild.ts`, adaptar `postbuild-seo.mjs` para ler Firestore e validar pré-renderização de links no WhatsApp. | Nova notícia publicada no `/admin` aparece imediatamente no site e, após ~30s de rebuild, possui preview OpenGraph e sitemap atualizados. |

---

## 7. Checklist Antes de Iniciar a Implementação

- [ ] Definir os e-mails corporativos que terão acesso ao `/admin` (ex.: `administracao@coop63.coop.br`).
- [ ] Confirmar conta/projeto Firebase a ser utilizado e conta Netlify conectada ao repositório Git.
- [ ] Aprovar os ajustes do Relatório de Melhorias (`docs/RELATORIO_MELHORIAS_SITE.md`) para execução na Fase 1.
