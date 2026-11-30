# 🚚 Volta Express Brasil para você

> **Conectando o transporte de cargas à eficiência logística.**
> A vitrine oficial da startup desenvolvida para apresentar nossa solução, demonstrar o modelo de negócio e converter leads de embarcadores e transportadores.

---

## 📌 Sobre a Volta Express Brasil

A **Volta Express Brasil** é um ecossistema logístico focado em solucionar as ineficiências do transporte rodoviário de cargas. Nosso propósito é criar oportunidades reais para o elo mais frágil da cadeia logística: **eliminar o frete morto (viagens a vazio) do caminhoneiro e reduzir custos de frete para o embarcador**.

Neste repositório, mantemos a **Landing Page oficial** da startup. O objetivo principal deste projeto é:
* **Demonstrar a solução:** Apresentar a proposta de valor, tecnologia e facilidade da plataforma.
* **Captar e Converter Leads:** Direcionar caminhoneiros e donos de cargas para os fluxos de cadastro e suporte.
* **Apresentar a Marca:** Exibir nosso modelo de negócio, visão, valores e capacidade de inovação no setor logístico.

---

## 🎯 Pilares e Modelo de Negócio

* **Inovação & Tecnologia:** Conexão otimizada entre oferta e demanda com inteligência de rotas e contato direto.
* **Modelo de Negócio:** Atração e qualificação de duas personas principais em um ambiente de comunicação claro e de alta conversão.
* **Atendimento Humanizado:** Suporte direto via WhatsApp para tirar dúvidas e acelerar o fechamento de fretes.

---

## 📍 Status e próximos passos (11/11/2026)

- **Em produção** (`voltaexpressbrasil.com.br`, GitHub Pages): 7.1.1.
- **Pronto localmente, aguardando o push do fundador:** `main` com 7.1.2 (Pages sem `docs/`) e `developer-v6` com 7.2.1 (foco no modal, Open Graph, sitemap, `npm start` e `npm run check:links`). Detalhes no [CHANGELOG.md](CHANGELOG.md).
- **Feito:** design system em `shared/`, performance, acessibilidade (AA, alvos de 44 px), 3 páginas por persona, contato e redes unificados, CTAs com a persona no cadastro da plataforma e link da Privacidade no rodapé.
- **Falta para o MVP:** HTTPS forçado, link dos Termos (depois que a plataforma publicar a página), medição do funil e PageSpeed.
- Critérios de pronto em [docs/STATUS-MVP.md](docs/STATUS-MVP.md).

**Issues do MVP:**
- [ ] [#21](https://github.com/VoltaExpress/voltaexpressbrasil/issues/21) Hospedagem: forçar HTTPS no GitHub Pages (com o fundador: precisa de admin)
- [x] [#22](https://github.com/VoltaExpress/voltaexpressbrasil/issues/22) Conversão: CTAs com `/cadastro?perfil=` da plataforma
- [ ] [#23](https://github.com/VoltaExpress/voltaexpressbrasil/issues/23) LGPD: links de Privacidade e Termos no rodapé (Privacidade feita; Termos depois da plataforma)
- [x] [#24](https://github.com/VoltaExpress/voltaexpressbrasil/issues/24) Conteúdo: depoimentos (decisão do dono: ficam como estão)
- [ ] [#25](https://github.com/VoltaExpress/voltaexpressbrasil/issues/25) Medição: analytics do funil com consentimento (com o fundador: escolher a ferramenta)
- [ ] [#26](https://github.com/VoltaExpress/voltaexpressbrasil/issues/26) QA: teste manual T1–T11 (feito) e PageSpeed da v7
- [x] [#27](https://github.com/VoltaExpress/voltaexpressbrasil/issues/27) Limpeza: remover imagens órfãs
- [x] [#28](https://github.com/VoltaExpress/voltaexpressbrasil/issues/28) Organização: revisar issues antigas #5, #11, #13 e #18

**Backlog técnico (B1–B9, criadas em 10/11/2026):** #29 Pages sem `docs/` (feito local, conferir após deploy) · #30 integridade do Boxicons (feito local) · #31 chave do Maps restrita ao domínio (com o fundador) · #32 `npm start` e `check:links` (feito local) · #33 testes Playwright (feito local) · #34 CI (feito local, roda após o push) · #35 axe sem violações (feito local) · #36 foco no modal (feito local) · #37 este README (feito local) · #38 Open Graph e sitemap (feito local) · #39 banners de 1080 px (feito local).

---

## 🧪 Como rodar e testar

Precisa do Node 18 ou mais novo. O site não tem build: o GitHub Pages publica os arquivos como estão. As dependências (Playwright e axe) servem só para os testes.

```bash
npm install            # uma vez: instala o Playwright e o axe (só para testes)
npm run test:instalar  # uma vez: baixa o Chromium do Playwright
npm start              # serve a landing em http://localhost:5501/ (outra porta: PORT=5600 npm start)
npm run check:links    # confere todo src, href, srcset, âncora, url() dos CSS, imagens dos cards e ícones; sai com 1 se faltar algo
npm test               # 46 testes em desktop e celular: fluxo, modal, axe (WCAG 2.1 AA), banner certo e SRI das CDNs
```

O workflow `.github/workflows/testes.yml` roda `check:links` e `npm test` a cada push em `main` e `developer-*` e a cada pull request.

- Teste manual (T1–T11, 5 larguras de tela): [docs/PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md).
- Os testes não usam rede externa: mapa, fontes e ícones de CDN ficam bloqueados.
- O mapa do "Ver Trajeto" usa a chave do Maps Embed: depois que ela for restrita ao domínio (#31), ele não carrega localmente, e o resto do modal continua testável.

---

## ✅ Features Concluídas (v6.1)

### 🌐 Core & Institucional (Home)
- [x] **Header Responsivo:** Logo personalizado e links de ancoragem para as personas.
- [x] **Dobra Hero Principal:** Banner de alto impacto com o lema da startup e CTAs duplos.
- [x] **Atendimento Ativo:** Botão flutuante de suporte via WhatsApp em tempo real.
- [x] **Rodapé Institucional:** Direitos autorais e estrutura para documentação oficial.

### 🚛 Persona: Quero Carregar (Caminhoneiro / Transportador)
- [x] **Módulo Dedicado:** Rota própria em `/quero-carregar/index.html`.
- [x] **Menu de Navegação:** Acesso rápido às seções *Como Carregar*, *Encontrar Carga*, *Vantagens* e *O Volta Express*.
- [x] **Dobra Hero Dedicada:** Mensagem focada na rotina do motorista com 3 CTAs estratégicos.
- [x] **Guia Passo a Passo:** Seção demonstrando como é simples encontrar cargas na plataforma.
- [x] **Mural de Cargas:** Cards ilustrativos com os detalhes dos anúncios e visualização de trajetos.
- [x] **Grid de Vantagens:** Apresentação das 4 principais dores logísticas que a solução resolve.
- [x] **O Volta Express:** Apresentação sobre o O Volta Express para o Caminhoneiro / Transportador.
- [x] **Depoimentos & FAQ:** Prova social com histórias reais e respostas para as principais dúvidas dos caminhoneiros.
- [x] **Rodapé Institucional:** Direitos autorais e estrutura para documentação oficial.

### 📦 Persona: Quero Transportar (Embarcador / Remetente)
- [x] **Módulo Dedicado:** Rota própria em `/quero-transportar/index.html`.
- [x] **Menu de Navegação:** Acesso rápido às seções *Como Transportar*, *Encontrar Caminhão*, *Vantagens* e *O Volta Express*.
- [x] **Dobra Hero Dedicada:** Mensagem focada no dono da carga com 3 CTAs de conversão.
- [x] **Mural de Veículos:** Cards ilustrativos com caminhões disponíveis e informações de rota.
- [x] **Grid de Vantagens:** Foco em agilidade na contratação, redução de custos e segurança no frete.
- [x] **O Volta Express:** Apresentação sobre o O Volta Express para o Embarcador / Remetente.
- [x] **Depoimentos & FAQ:** Central de esclarecimentos para superar objeções comerciais de embarcadores.
- [x] **Rodapé Institucional:** Direitos autorais e estrutura para documentação oficial.


---

## 📱 Interfaces da Aplicação

### 🌐 Core & Institucional (Home)

#### Header Responsivo & Hero
![Header Responsivo e Hero](./.github/home-1-header-hero.jpg)

#### Header Responsivo & Hero (Mobile)
![Header Responsivo e Hero Mobile](./.github/home-2-header-hero-mobile.jpg)

#### Menu Mobile
![Menu Mobile](./.github/home-3-header-hero-mobile-menu.jpg)

#### Rodapé Institucional
![Rodapé Institucional](./.github/home-4-footer.jpg)

#### Rodapé Institucional (Mobile)
![Rodapé Institucional Mobile](./.github/home-5-footer-mobile.jpg)
![Rodapé Institucional Mobile 2](./.github/home-6-footer-mobile-2.jpg)

---

### 🚛 Persona: Quero Carregar (Caminhoneiro / Transportador)

#### Menu de Navegação, Hero & Atendimento
![Header, Hero e Atendimento - Quero Carregar](./.github/quero-carregar-1-header-hero-atendimento.jpg)

#### Guia Passo a Passo
![Guia Como Carregar](./.github/quero-carregar-2-como-carregar.jpg)

#### Mural de Cargas
![Mural Encontrar Carga](./.github/quero-carregar-3-encontrar-carga.jpg)
![Ver Trajeto](./.github/quero-carregar-2-2-ver-trajeto.jpg)

#### Grid de Vantagens
![Grid de Vantagens - Quero Carregar](./.github/quero-carregar-4-vantagens.jpg)

#### O Volta Express
![O Volta Express - Transportador](./.github/quero-carregar-5-o-volta-express.jpg)

#### Depoimentos & FAQ & Footer
![Depoimentos - Quero Carregar](./.github/quero-carregar-6-depoimentos.jpg)
![FAQ e Footer - Quero Carregar](./.github/quero-carregar-6-faq-footer.jpg)

---

### 📦 Persona: Quero Transportar (Embarcador / Remetente)

#### Menu de Navegação, Hero & Atendimento
![Header, Hero e Atendimento - Quero Transportar](./.github/quero-transportar-1-header-hero-atendimento.jpg)
![Header, Hero e Atendimento Mobile](./.github/quero-transportar-9-header-hero-atendimento-mobile.jpg)

#### Guia Passo a Passo
![Guia Como Transportar](./.github/quero-transportar-2-como-transportar.jpg)

#### Mural de Veículos
![Mural Encontrar Caminhão](./.github/quero-transportar-3-encontrar-caminhao.jpg)
![Ver Trajeto - Embarcador](./.github/quero-transportar-3-2-ver-trajeto.jpg)
![Encontrar Caminhão Mobile Menu](./.github/quero-transportar-10-encontrar-caminhao-mobile-menu.jpg)

#### Grid de Vantagens
![Grid de Vantagens - Quero Transportar](./.github/quero-transportar-4-vantagens.jpg)

#### O Volta Express
![O Volta Express - Embarcador](./.github/quero-transportar-5-o-volta-express.jpg)

#### Depoimentos, FAQ & Rodapé
![Depoimentos - Quero Transportar](./.github/quero-transportar-6-depoimentos.jpg)
![FAQ - Quero Transportar](./.github/quero-transportar-7-faq.jpg)
![Rodapé - Quero Transportar](./.github/quero-transportar-8-footer.jpg)

---

## 📋 Backlog da Landing Page

Features e evoluções planejadas para otimização de conversão e experiência de usuário:

### 🚀 Conversão & Usabilidade
- [ ] **Formulário de Ouvidoria:** Botão *"Conte para a gente"* nativo para coleta de feedbacks de usuários.
- [ ] **Integração de CTAs:** Redirecionamento direto dos botões de *Entrar/Cadastrar* para o repositório da aplicação web.
- [ ] **Automação de Newsletter:** Captura de leads qualificados para régua de relacionamento e e-mail marketing.

### 🎨 Design & Mídias
- [ ] **Galeria Real de Interface:** Substituição dos mockups por capturas de tela reais do aplicativo/plataforma.
- [ ] **Enriquecimento dos Cards:** Inclusão visual de peso, volume, data limite e rota estática diretamente no card do anúncio.
- [ ] **Documentação no Rodapé:** Inclusão dos links para Termos de Uso, Políticas de Privacidade e conformidade LGPD.

### 📣 Marketing & Comunicação
- [ ] **Integração com Redes Sociais:** Links oficiais e régua de conteúdo (Instagram, Facebook e YouTube).
- [ ] **Seção Institucional "Sobre Nós":** Vídeo de demonstração do produto e apresentação dos fundadores.

---

## 📁 Estrutura do Repositório

```plaintext
voltaexpressbrasil/
├── index.html, style.css      # Home
├── quero-carregar/            # persona caminhoneiro: index.html, style.css, script.js, cargas.js, assets/, public/
├── quero-transportar/         # persona embarcador: index.html, style.css, script.js, viagens.js, assets/, public/
├── shared/                    # design system das 3 páginas: tokens.css, components.css, site.js
├── assets/                    # imagens da Home (banners em WebP 800/1536)
├── public/                    # favicons e site.webmanifest da Home
├── sitemap.xml, robots.txt    # buscadores
├── CNAME, _config.yml         # domínio e o que o GitHub Pages publica (docs/ e scripts/ ficam fora)
├── package.json               # npm start e npm run check:links, sem dependências
├── scripts/                   # servir.mjs, checar-links.mjs e otimizar_imagens.py
├── docs/                      # relatório, decisões, design system, plano de ação e status do MVP
├── .github/                   # capturas de tela usadas neste README
└── tests/                     # (ainda não existe) testes Playwright da #33
```
---

## 🗂️ Histórico (versões 2 a 5)

> Registro das versões anteriores, mantido como foi escrito. A Volta Express Brasil nasceu como **Ferrex** (versão 1, 2023).
> As capturas das versões 3 e 4 saíram deste repositório na versão 6 (abr/2026); a curadoria delas está no acervo do Hub, em `assets/historico/versoes-1-a-4/` do repositório `voltaexpressbrasil-hub`.

- Anunciar viagem:

```html
<iframe
  id="JotFormIFrame-250906267526057"
  title="Anunciar Viagem do Caminhão"
  onload="window.parent.scrollTo(0,0)"
  allowtransparency="true"
  allow="geolocation; microphone; camera; fullscreen; payment"
  src="https://form.jotform.com/250906267526057"
  frameborder="0"
  style="min-width: 100%; max-width: 100%; height: 539px; border: none"
  scrolling="no"
>
</iframe>
<script src="https://cdn.jotfor.ms/s/umd/latest/for-form-embed-handler.js"></script>
<script>
  window.jotformEmbedHandler(
    "iframe[id='JotFormIFrame-250906267526057']",
    "https://form.jotform.com/"
  );
</script>
```

### Versão 5

Implementado o login e register no quero carregar com localStorage

Versão 1 em 4 de set. de 2025, 00:24

Código de implantação
AKfycbwaoXveoPTeJ68083fJmsmR4luJdI8Kz1sDrsU2XffJpnVJrceswj2joWZs306XU-TJ

App da Web
https://script.google.com/macros/s/AKfycbwaoXveoPTeJ68083fJmsmR4luJdI8Kz1sDrsU2XffJpnVJrceswj2joWZs306XU-TJ/exec

Biblioteca
https://script.google.com/macros/library/d/1PkQcl2mjWhTq14tbX_q5jNY-HapM1_nlILPKC0YORoleOqQEeEmAB3Hw/1

### Volta Express V4

Um projeto de inteligência em logística e interação.

Um preview das últimas versões, 3 e 4, do projeto pois são importantes fluxos.

#### versão 4.0 - Volta Express

- Home 1 - instruções (captura no acervo do Hub)

- Home 2 - mapa (captura no acervo do Hub)

- Home 3 - mapa (captura no acervo do Hub)

- Depoimento 1 (captura no acervo do Hub)

- Anunciantes 1 (captura no acervo do Hub)

- Transportadores 1 (captura no acervo do Hub)

- FAQ e Footer 1 (captura no acervo do Hub)

#### versão 3.0 - Volta Express

- Home 1 (captura no acervo do Hub)

- Anunciantes 2 (captura no acervo do Hub)

- Transportadores 3 (captura no acervo do Hub)

- Anunciar 4 (captura no acervo do Hub)

- Mapas 5 (captura no acervo do Hub)

- Mapas 6 (captura no acervo do Hub)

- Mapas 7 (captura no acervo do Hub)

- Footer 8 (captura no acervo do Hub)

### Detalhes de Projetos

- Foco da plataforma é atrair a atenção de usuário
- Atração são funcionalidades e serviços que solucionam problemas dos clientes do nosso ecossistema
- Incluir o design do Google Maps para dentro da aplicação
- Analisar ciclo de vida dos usuários da plataforma.
- Cérebro: automação da interação das informações dos clientes
- DESAFIO: realizar mais viagens

### Gerais

- [x] Nossa equipe de suporte atende no whatsapp, 5532998615190
- [x] Forms para interação com clientes
  - [x] Formulários no domínio volta
  - [x] ter forms reservas
  - [x] permissão dos forms
  - [x] aperfeiçoar o copy dos formulários
- [x] Warnings: correções para hospedagem no servidor

### Seções em ordem com objetivo estratégico

- header
- como usar o volta express / mapa de cargas / mapa de motoristas
- banner
- transporte com a gente
- depoimentos
- anunciantes
- parceiros transportadores
- footer

### Portal MVP

- [x] Botão de contato: Número Whatsapp
- [x] Mobile: tres botões no hamburguer
- [x] Legenda: inserir uma legenda para os mapas (versão v4)
- [ ] Componente rect com google maps
- [ ] Novo form inteligente
  - [ ] Simples: para quem está querendo transportar a carga
    - [ ] origem
    - [ ] destino
    - [ ] data opcional (sumir quando chegar a data)
    - [ ] observações
    - [ ] contatos
  - [ ] Avançado: para caminhoneiro.
    - [ ] primeira pergunta:se a pessoa está em transito ou está aguardando
      - [ ] em trânsito
        - [ ] origem
        - [ ] destino
        - [ ] tipo de caminhao
        - [ ] contato
        - [ ] observações
      - [ ] está aguardando
        - [ ] origem
        - [ ] tipo de caminhão
        - [ ] contato
        - [ ] observações

### Marketing Digital

- [ ] Seção institucional Sobre
  - [ ] vídeo
  - [ ] membros da equipe
  - [ ] texto explicativo
- [ ] Seção Como usar
  - [ ] Vídeo com demonstração como usar as funcionalidades
    - [ ] dimensionar para mobile
    - [ ] Ferramentas usadas para gerar: wondershare filmora 14, obs studio, veed.io
  - [ ] Vídeo com montagem digital, self em ambiente de fundo
  - [ ] Texto explicativo com Imagem real de motorista, de anunciantes, de transportadoras
- [ ] Seção de Planos: opções das ofertas comerciais
- [ ] Copy: adicionar mais elementos
- [ ] Copy: aperfeiçoar o storytelling

### Redes Sociais

- [ ] Redes sociais Volta Express:
  - [x] [Instagram](https://www.instagram.com/voltaexpressbrasil): @voltaexpressbrasil
  - [ ] Facebook
  - [ ] Youtube: vídeos institucionais
  - [ ] Whatsapp

### Outbound para redes sociais

- [ ] Instagram / Facebook
  - [ ] Stories
  - [ ] Feeds
  - [ ] Vídeos Curtos
- [ ] Youtube
  - [ ] Vídeos Institucionais
- [ ] Whatsapp
  - [ ] Campanhas para aquecer os Leads
- [ ] Roadmap de disparos
- [ ] Roadmap de postagens

### Google Maps

- [x] mapa do geocode
- [x] adicionar os 2 mapas em abas conforme foco no clientDe
- [x] responsividade
- [x] abertura do mapa com mais zoom: Mundi, Brasil, Juiz de Fora
- [ ] Rota em destaque: cor no mapa
- [ ] Rota em texto: ordem das ruas
- [ ] Filtrar por palavra no mapa (autocomplete) - palavras chaves
- [ ] Estilizar os cards de informação
- [ ] Problema: "Nenhuma pessoa me contactou!": personalizar a mensagem do card.
- [ ] Destacar a rota ao clicar em um ícone da rota na origem ou no destino

#### Dados do marketing

- [ ] Saber que os anúncios funcionaram.
  - [ ] Funcionar significa que o transporte aconteceu por causa do _Volta Express_
- [ ] Google Ads
  - [ ] configurar na plataforma e capturar
  - [ ] entender as informações dos acessos com o Link em relatório
  - [ ] aperfeiçoar interações

### Relacionamento com os clientes

- [x] Whatsapp: botão de whatsapp para conversa
- [o] Seção feeback: espaço para OUVIR as pessoas para melhor direcionar (modelo newsletter)
- [x] Seção FAQ : 2 perguntas e respostas para esclarecimentos

#### Whatsapp

- [ ] ChatBot com a api do whatsapp para atendimento inteligente

### Processos

- Fluxo de Trabalho
- Fluxo de Operação
- Gestão de Negócio
- Gestão de Desenvolvimento
  - Branches do workflow: main, dev-volta-express-v4, volta-express-v4

#### TO-DO 19-11-2024

- [ ] atualizar informações do site - mergh
- [ ] atualizar to do no kaban teams - mergh
- [ ] subir funcionalidades no portal - novato
  - [x] legenda nos mapas
  - [x] transporte com a gente: ajustes de ux
  - [ ] atualizar vídeo

#### TO-DO 24-11-2024

- [ ] criar um form integrado a um bd que atualiza o mapa automaticamente - mergh
- [ ] o banco de dados sql - torres
- [ ] fazer a integração, forms, excel - torres e mergh

### Volta Express V3

- Focar no preenchimento dos formulários para permitir abordagens e anúncios dos stakeholders.

### Evoluções

- [x] Rodapé: Link para o documento oficial da LGPD
- [x] Rodapé: Botão de contato com Número Whatsapp

### Copies

- Os botões com textos com ordens das funcionalidades
- Os cards com textos atrativos para conversão

### Whatsapp e o suporte

- um botão de whatsapp nos anúncios com o número oficial

### Volta Express V2

O objetivo dessa aplicação é permitir anunciantes encontrarem parceiros transportadores para realizar seus transportes de mercadorias.

Também é nosso objetivo reduzir a zero o transporte a vazio dos veículos.

### Informações

- projeto nascido como Ferrex
- gestão do projeto detalhado no trello
- desenhar as regras de negócios no fluxo da aplicação
- esclarecer as funcionalidades
- esclarecer as tarefas de design
- validar novas funcionalidades
- desenvolver novas funcionalidades
- atualizar o mvp em produção

### Organização do projeto

- Componente da Página: Blog
- Componente da AppBar: Header
- Componente do Banner Principal: MainFeaturedPost
- Componente de Depoimentos: FeaturedPost
- Componentes dos Formulários: Blog
- Componente do Transporte com a gente: Checkout
- Componente do Rodapé: Footer

### Itens dos Formulários

- Formulário para Cadastrar
- Formulário do Anunciante
- Formulário do Parceiro Transportador

### Identidade Visual

As cores da aplicação em hexadecimal

Implementado o login e register no quero carregar com JSON.

:. Douglas A B Novato
