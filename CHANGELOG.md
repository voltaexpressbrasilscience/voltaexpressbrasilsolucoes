# Changelog — Landing Volta Express Brasil

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) · versões em [SemVer](https://semver.org/lang/pt-BR/).

## [7.4.42] — 2027-01-01
- Topo no computador: com uma letra mais larga que a do site, o botão "Entrar / Cadastrar" fica em 1 linha. Em "Tenho carga", a 1101 px, ele quebrava em 2. O espaço vem do respiro entre os nomes do menu; na letra do site, nada muda. `?v=` de `components.css` sobe para 7.4.42.
- Celular com a letra a 200% e sem a fonte da web: o botão "Explorar Oportunidades" cabe na tela a 320 px. A 150% e a 200%, o título fica até 3% menor, para "Caminhão" caber inteiro também no Linux. Na letra normal, nada muda.
- Testes: topo, textos e título também com uma letra larga, na medida da que o GitHub usa; e nenhum nome do menu encosta no vizinho.

## [7.4.41] — 2027-01-01
- "Tenho carga", no celular com a letra a 200%: "Caminhão", no título, não parte mais em 2 linhas de 320 a 412 px. Na letra normal, o título não muda. `?v=` de `components.css` sobe para 7.4.41.
- A 320 px, o título das 3 páginas tem o mesmo tamanho com a letra a 150% e a 200%.
- Teste: nenhuma palavra do título nem das perguntas parte ao meio.

## [7.4.40] — 2027-01-01
- Celular com a letra a 200%: a barra do topo cresce com a letra, e o anel de foco do botão "Entrar / Cadastrar" aparece inteiro. Antes, perdia até 6 px em cima. Na letra normal, a barra segue com 72 px.
- Celular com a letra a 150% e a 200%: os cartões da página inicial e, sem a fonte da web, o botão "Voltar para o início" e as perguntas cabem na tela. Antes, passavam da borda em até 70 px.
- Testes: o anel de foco e as caixas, com a letra de reserva e com uma letra larga. `?v=` de `tokens.css`, `components.css` e do `style.css` da página inicial sobe para 7.4.40.

## [7.4.39] — 2027-01-01
- Documentação (C12 do MVP): o `docs/MVP.md` estava com a data de 08/12 e dizia que os testes ainda não tinham rodado neste repositório. Agora traz o que passou e o que falhou no GitHub. O C1 passa de "Atende" para "Parcial": a seção do problema e do público ainda não está na `main`.
- Teste novo: `tests/mvp.spec.mjs` confere o resumo, a data (real e não mais nova que este histórico), as versões e os arquivos citados. O site é o mesmo, então nenhum `?v=` muda.

## [7.4.38] — 2026-12-31
- O botão "Entrar / Cadastrar" do topo não sobe mais com o mouse em cima. Com a letra a 200%, ele saía 2 px da tela. `?v=` de `components.css` sobe para 7.4.38.
- Teste: mede o topo também com o mouse no botão.

## [7.4.37] — 2026-12-31
- Celular com a letra a 200%: o botão "Entrar / Cadastrar" fica dentro da barra do topo. Antes, passava dela em cima e embaixo. `?v=` de `components.css` sobe para 7.4.37.
- Teste: confere a altura do botão em cada largura e letra.

## [7.4.36] — 2026-12-31
- Celular com a letra a 200%: com o menu aberto, os nomes compridos quebram em 2 linhas em vez de passar da borda. `?v=` de `components.css` sobe para 7.4.36.
- Teste: abre o menu em cada largura e letra; e confere, de 961 a 1100 px, que o menu fica recolhido e o botão "Entrar / Cadastrar" segue em 1 linha.

## [7.4.35] — 2026-12-31
- Topo: até 1100 px, o menu fica recolhido (antes, até 960). Em "Tenho Carga", de 961 a cerca de 1030 px, o botão "Entrar / Cadastrar" saía da tela.
- Celular e tablet com a letra a 150% e a 200%: textos do topo, dos cartões, dos botões e do rodapé não ficam mais cortados na borda. O link "Pular para o conteúdo" fica todo escondido até receber o foco. `?v=` de `components.css` e dos 3 `style.css` sobe para 7.4.35.

## [7.4.34] — 2026-12-31
- Rodapé: o e-mail fica na altura do ícone, como as outras linhas do contato. Antes, ficava 9 px acima. `?v=` de `components.css` sobe para 7.4.34.

## [7.4.33] — 2026-12-31
- Rodapé no tablet: "Tenho Caminhão" e "Entrar / Cadastrar" seguem em 1 linha de 761 a 781 px. O teste confere cada link, também com a letra larga. `?v=` de `components.css` sobe para 7.4.33.

## [7.4.32] — 2026-12-30
- Junta a correção do rodapé (7.4.31) com as entregas 7.4.29 e 7.4.30. `?v=` de `components.css` sobe para 7.4.32, porque o arquivo muda de novo.

## [7.4.31] — 2026-12-30
- Rodapé no tablet: o e-mail segue em 1 linha com qualquer letra comum do aparelho. Antes, em algumas larguras ele quebrava em 2, e no GitHub o teste falhava a 768 px. O teste passa a conferir mais larguras e a letra larga. `?v=` de `components.css` sobe para 7.4.31.

## [7.4.30] — 2026-12-28
- Página inicial: o título e a descrição dizem o que é o Volta Express e para quem. É o que aparece na busca e na prévia do WhatsApp.
- Teste: nas 3 páginas, o título e a descrição da prévia são os da página, e cada página tem os seus.

## [7.4.29] — 2026-12-27
- Trajeto do exemplo: o leitor de tela ouve "para" entre as duas cidades, no lugar da seta. `?v=` dos 2 `script.js` sobe para 7.4.29.
- O botão "Entrar / Cadastrar" só fica menor até 340 px. De 341 a 380 px, volta à letra e à folga de antes. `?v=` de `components.css` sobe para 7.4.29.

## [7.4.28] — 2026-12-26
- "Tenho caminhão": o título, um passo e o título das vantagens deixam de prometer carga certa.
- O botão "Entrar / Cadastrar" cabe em 1 linha a 320 px com qualquer letra comum do aparelho. No GitHub, sem a fonte da web, ele quebrava em 2 e o teste falhava. O teste passa a conferir também a letra larga. `?v=` de `components.css` sobe para 7.4.28.

## [7.4.27] — 2026-12-26
- Textos: a frase do CPF repetido fica mais clara, o motivo da sugestão ganha um exemplo, e sai "no mesmo sentido", que nem toda busca confere.

## [7.4.26] — 2026-12-26
- Os cartões mudam de ordem nas 2 páginas: dois desenhos iguais não ficam mais lado a lado, em 2 ou 3 colunas. "Alimentos não perecíveis" usa o desenho das sacas.
- Teste: a ordem é conferida. `?v=` de `viagens.js` e `cargas.js` sobe para 7.4.26.

## [7.4.25] — 2026-12-26
- Textos: saem números e promessas sem prova das 3 páginas ("+10k cargas", "24h", "100% Seguro", "Verificados", "bem avaliados", "Milhares de Fretes", "em minutos", "em tempo real") e recursos que a plataforma não tem (chat próprio, avaliações, propostas, acompanhamento da entrega). Entram frases que o produto cumpre.
- A pergunta sobre verificação diz o que é conferido e o que não é.
- Teste: as 3 páginas não voltam a usar essas frases. `?v=` de `viagens.js` sobe para 7.4.25.

## [7.4.24] — 2026-12-26
- As 2 páginas trocam os depoimentos por uma seção com o que a plataforma confere, o que mostra e o que fica com a pessoa, com um exemplo rotulado (D14).
- O espaço para depoimentos reais fica pronto em `shared/depoimentos.js` e só aparece quando houver um autorizado.
- As imagens dos depoimentos antigos saem da publicação (`_config.yml`). `?v=` de `components.css` sobe para 7.4.24.

## [7.4.23] — 2026-12-26
- Cada cartão do mural diz "Exemplo". Saem o selo "Verificado" e as datas vencidas, do cartão e do detalhe do trajeto. O botão passa a "Falar no WhatsApp", e a mensagem diz que a pessoa viu um exemplo.
- "Tenho caminhão": os cartões mudam de ordem, para dois desenhos iguais não ficarem lado a lado. O tipo "Granelero" vira "Graneleiro", e um tipo sem desenho próprio usa o caminhão comum.
- Teste: todo cartão tem a etiqueta e nenhum traz selo ou data. `?v=` de `components.css`, `viagens.js`, `cargas.js` e dos dois `script.js` sobe para 7.4.23.

## [7.4.22] — 2026-12-26
- Acessibilidade: com "reduzir movimento" ligado, o menu do celular também aceita o Tab no mesmo instante em que abre.
- Teste: o menu recebe o foco ao abrir, com e sem movimento reduzido. `?v=` de `components.css` sobe para 7.4.22.

## [7.4.21] — 2026-12-26
- Mais 5 fotos, que nenhuma página usa, saem da publicação (`_config.yml`). Continuam no repositório. As páginas não mudam, então nenhum `?v=` sobe.

## [7.4.20] — 2026-12-26
- Todos os 32 cartões de exemplo usam desenhos nossos. Em "Tenho carga", o desenho sai do tipo do veículo: van, caminhão aberto, caminhão-baú ou carreta. Em "Tenho caminhão", sai da carga: caixas, sacas, material de construção ou mudança.
- As 16 fotos antigas dos cartões continuam no repositório, mas saem da publicação (`_config.yml`).
- Teste: cada cartão tem um desenho que carrega e combina com o selo. `?v=` de `viagens.js` e `cargas.js` sobe para 7.4.20.

## [7.4.19] — 2026-12-26
- Quatro fotos dão lugar a desenhos nossos (SVG, de 2 a 3 KB cada), em 11 cartões de exemplo. As fotos continuam no repositório, mas saem da publicação (`_config.yml`).
- Teste novo: `tests/fotos-sem-licenca.spec.mjs`. `?v=` de `viagens.js` e `cargas.js` sobe para 7.4.19.

## [7.4.18] — 2026-12-26
- Acessibilidade (C8 do MVP): num aparelho lento, o Tab apertado logo depois de abrir o menu do celular se perdia, porque o menu ainda estava escondido. Agora ele recebe o foco no mesmo instante.
- Teste: abrir e apertar Tab sem nenhum quadro no meio. `?v=` de `components.css` sobe para 7.4.18.

## [7.4.17] — 2026-12-26
- O número do WhatsApp passa a mudar num lugar só, `shared/site.js`. `npm run whatsapp:gravar` copia para os links do HTML, e um teste falha se algum link ficar com outro número. O número não mudou e o site é o mesmo, então nenhum `?v=` muda.

## [7.4.16] — 2026-12-26
- Acessibilidade (C8 do MVP): com o menu do celular aberto, o resto da página fica parado, e o leitor de tela não chega ao que está atrás dele. Se a tela alarga, o menu fecha.
- Teste: o fundo para e volta nas 3 páginas. `?v=` de `site.js` sobe para 7.4.16.

## [7.4.15] — 2026-12-26
- Acessibilidade (C8 do MVP): com o menu do celular aberto, o Tab pulava os links e ia para a página atrás dele. Agora dá a volta entre os links e o botão; Esc e tocar fora continuam fechando.
- No celular deitado, o menu rola por dentro e o último link é alcançado.
- Testes: a volta do Tab, o menu deitado e o Shift+Tab sem item atrás do topo. `?v=` de `components.css` e `site.js` sobe para 7.4.15.

## [7.4.14] — 2026-12-26
- Teste novo (C8 do MVP): sem a fonte da web e com uma letra bem mais larga (Verdana), nenhuma página rola de lado a 320 e a 375 px, com o menu e as perguntas abertos. O site é o mesmo, então nenhum `?v=` muda.

## [7.4.13] — 2026-12-25
- Celular: a lista de exemplos abre com 3 cartões, e não 6, e as vantagens ficam mais perto do início. O "Ver mais" continua levando a todos. No computador e no tablet, nada muda.
- `?v=` de `site.js` e dos 2 `script.js` sobe para 7.4.13.

## [7.4.12] — 2026-12-25
- Falhas tratadas (C6 do MVP): sem JavaScript, ou se um script não carregar por causa da rede, a página não fica mais em "Carregando ofertas...". Ela avisa, esconde a busca e o "ver mais" e deixa o menu do celular aberto.
- Página 404: no computador, o topo não cobre mais o começo do título.
- Teste novo: `tests/falha-dos-scripts.spec.mjs`. `?v=` de `components.css` sobe para 7.4.12.

## [7.4.11] — 2026-12-25
- Acessibilidade: com o espaço entre letras aumentado pela pessoa (WCAG 1.4.12), as páginas não rolam mais de lado. O botão do topo quebra em 2 linhas e o e-mail do rodapé quebra antes do @.
- Testes: largura com o espaço aumentado, em 7 larguras.

## [7.4.10] — 2026-12-25
- Desenvolvimento: com o `npm start`, os botões de entrar, cadastrar e WhatsApp mostram um aviso em vez de abrir o site no ar. A trava só existe no servidor local; o site publicado é o mesmo, então nenhum `?v=` muda.
- Teste novo: `tests/trava-local.spec.mjs`.

## [7.4.9] — 2026-12-25
- Desenvolvimento: o `npm start` atende só este computador. Para ver no celular, use o endereço publicado. O site é o mesmo, então nenhum `?v=` muda.

## [7.4.8] — 2026-12-24
- Desempenho (C7 do MVP): a letra de reserva dos títulos ganha a sua própria medida. Em "Tenho carga", num celular de 320 px, o pulo cai de 0,081 para 0,001: antes, o título tinha 2 linhas e passava a 3 quando a Poppins chegava.
- O teste da letra de reserva passa a acusar também uma medida trocada. `?v=` de `tokens.css` sobe para 7.4.8.

## [7.4.7] — 2026-12-24
- Desempenho (C7 do MVP): a página não pula mais quando a fonte Poppins chega. A letra de reserva (Arial ou Roboto, do próprio aparelho) passa a ocupar o mesmo espaço dela, sem baixar nada. Medida local, com a fonte atrasada de propósito: no tablet, o pulo de "Tenho carga" cai de 0,240 para 0,003 (o recomendado é até 0,1).
- Teste novo: a letra de reserva existe, vem do aparelho e está logo depois da Poppins. `?v=` de `tokens.css` sobe para 7.4.7. O mesmo bloco vale no Hub.

## [7.4.6] — 2026-12-24
- Acessibilidade (C8 do MVP): em celular estreito e no tablet, o botão verde dos cartões ("Carregar Agora", "Transportar Agora") saía cortado, porque o cartão esconde o que passa da borda. Agora os 2 botões ficam lado a lado quando cabem e um embaixo do outro quando não cabem.
- Teste novo nas 2 personas: os botões cabem no cartão de 320 a 1280 px. `?v=` de `components.css` sobe para 7.4.6.

## [7.4.5] — 2026-12-08
- Testes (C11 do MVP): `tests/plataforma.spec.mjs` confere o contrato com a plataforma. Todo link para `voltaexpress.com.br` leva a uma rota que existe lá, o cadastro abre na persona da página (`quero-carregar` → `perfil=caminhao`, `quero-transportar` → `perfil=carga`) e o `site.js` aponta para a raiz. As rotas e os slugs vêm de `src/App.tsx` e `src/lib/personas.ts` da plataforma: se lá mudar, o teste muda junto.
- Só lê os arquivos, sem navegador. Sem mudança de CSS ou JS, então o `?v=` não sobe.

## [7.4.4] — 2026-12-08
- Falhas tratadas (L-13, C6 do MVP): página `404.html` da VEB. Hoje um endereço errado cai na página padrão do GitHub, sem saída. A nova página diz o que houve e leva a "Tenho caminhão", "Tenho carga" e ao início. Os caminhos começam com "/" porque o Pages serve a página em qualquer endereço. Ela tem `noindex`.
- O servidor local (`scripts/servir.mjs`) passa a responder como o Pages: o que não existe recebe o `404.html`, com o status 404.
- Testes: o axe também na 404, e um teste de fluxo (status 404, as 3 saídas, o CSS carregando numa pasta funda). `check:links` confere a 404 também. Sem mudança de CSS ou JS, então o `?v=` não sobe.

## [7.4.3] — 2026-12-08
- Falhas tratadas (L-12, C6 do MVP): o modal do trajeto ganha o link "Abrir o trajeto no Google Maps", abaixo do mapa. Ele abre o mesmo trajeto numa nova aba, sem a chave, e serve quando o mapa embutido não carrega (rede, bloqueio ou chave restrita).
- `?v=` de `components.css` e `site.js` sobe para 7.4.3 nas 3 páginas.
- Teste novo nas 2 personas: o link aparece, abre em nova aba e leva origem e destino, sem a chave. O teste acha o link pelo papel e pelo nome, então um elemento que só parece link não passa.

## [7.4.2] — 2026-12-08
- Acessibilidade (L-10, parte local): o teste do axe passa a cobrir também a WCAG 2.2 AA (`wcag22aa`, que inclui o tamanho mínimo dos alvos de toque). As 3 páginas e o modal do trajeto já passam sem mudança no site.
- Fica para depois o Lighthouse no CI: ele pede um download, que é decisão do responsável.

## [7.4.1] — 2026-12-08
- Documentação (L-11, parte local): o README sai de 504 para 36 linhas. Saem as notas internas (status de novembro, backlog, histórico das versões 2 a 5, marketing, listas de tarefas) e o que apontava para o repositório antigo. Entram as 3 páginas, os comandos conferidos no `package.json`, o gatilho real do CI e os links da conta nova. O texto antigo segue no histórico do git.
- `docs/MVP.md` novo: problema, hipótese (a meta fica com o responsável), "Fora do MVP" e os 12 critérios com a situação de hoje.
- A restrição da chave do Maps por domínio fica com o responsável (Google Cloud).

## [7.4.0] — 2026-12-07
- Metadados (L-06): dados estruturados (JSON-LD) para a busca. A home diz quem é a VEB (`Organization`, com logo, e-mail de contato e as 4 redes) e qual é o site (`WebSite`). As 2 páginas de persona descrevem o serviço (`Service`), sem palavra de garantia. Fica de fora o `LocalBusiness`: falta confirmar a sede.
- Descrições das personas revistas, sem promessa que a plataforma não cumpre. Motorista: sai "fretes que pagam mais" e "elimina viagens vazias". Embarcador: sai "motoristas qualificados" e "Segurança, agilidade e o melhor custo-benefício". As novas dizem o que existe: achar carga para a volta, publicar a carga, ver perfil e documentos e negociar direto.
- Manifestos das 3 páginas: `theme_color` igual ao `meta theme-color` (#104ac8), `start_url` e `scope` na própria página, e `lang` pt-BR. O nome do manifesto do motorista perde o "Login - Register".
- `sitemap.xml` com `lastmod` de hoje. Sem mudança de CSS ou JS, então o `?v=` não sobe.
- Teste novo nas 3 páginas: o JSON-LD é JSON válido, tem os tipos certos e não fala em garantia, e o manifesto tem a cor da marca e começa na própria página.

## [7.3.0] — 2026-12-07
- Ícones em SVG local (L-05): os 84 ícones das 3 páginas saem do Boxicons (CSS e fonte de um CDN) e passam a um sprite próprio, `assets/icones.svg` (34 símbolos, 11 KB). Genéricos do Lucide (ISC); WhatsApp do Simple Icons (CC0); TikTok o mesmo da plataforma. A página não depende mais de nenhum CSS ou JS de CDN, só do Google Fonts.
- Os ids dos símbolos mantêm o nome Boxicons (`bxl-whatsapp` etc.) e a classe `.bx` continua: o CSS de tamanho e cor de cada seção vale como antes. Comparado em fotos de antes e depois, no desktop e no celular.
- `components.css` e `script.js` sobem para `?v=7.3.0`.
- Teste novo nas 3 páginas: nenhum pedido ao Boxicons/jsdelivr, nenhum `<i class="bx">` e todo `<use>` aponta para um símbolo que existe. O teste de SRI deixa de exigir pelo menos 1 arquivo de CDN (não há mais), e a regra segue valendo para o que vier.

## [7.2.9] — 2026-12-06
- Confiança (L-02, parte 2): saem as promessas sem lastro fora dos depoimentos: "garanta sua viagem", "valida parceiros e garante transparência total", "inteligência de rotas para garantir…", "garantindo agilidade e segurança total" e "garantia de agilidade e segurança" num card de exemplo. Os textos novos descrevem o que existe: negociar direto e ver perfil e documentos antes de fechar.
- `viagens.js` sobe para `?v=7.2.9` na página do embarcador.
- Teste novo nas 3 páginas: nenhum texto fora dos depoimentos (`blockquote`) fala em "garant", "segurança total" ou "transparência total". Os depoimentos ficam para o responsável decidir.

## [7.2.8] — 2026-12-06
- Rótulos das personas no início (L-A2): os cards passam a dizer "Tenho caminhão" (sou motorista) e "Tenho carga" (sou embarcador). As pastas e os links não mudam.
- Confiança (L-A1, parte 1): sai o "Segurança Garantida" da página do embarcador, que prometia uma verificação que a plataforma não faz. Entra "Você escolhe com quem fechar", que descreve o que existe hoje.
- Testes: o início confere os rótulos novos, e um teste novo barra "segurança garantida" na página do embarcador. `npm test` tem 48 testes (43 passam, 5 pulados de propósito).

## [7.2.7] — 2026-11-12
- Integridade do Boxicons (#30, B2): as 6 tags do CSS do Boxicons 2.1.4 nas 3 páginas, incluindo as do `<noscript>`, ganham `integrity="sha384-…"` e `crossorigin="anonymous"`. O hash foi conferido em duas CDNs (jsDelivr e unpkg), com resultado igual.
- Prova com rede real: com o hash certo, os ícones carregam nas 3 páginas, sem erro. Com o hash trocado, o navegador bloqueia o CSS e os ícones caem para a fonte do texto.
- Teste novo, `tests/seguranca.spec.mjs`: todo CSS ou JS de CDN precisa ter SRI e `crossorigin`. O Google Fonts fica de fora, porque o CSS dele muda conforme o navegador. `npm test` tem 46 testes (41 passam, 5 pulados de propósito).
- Ao atualizar o Boxicons, gere o hash novo: `curl -s URL | openssl dgst -sha384 -binary | openssl base64 -A`.

## [7.2.6] — 2026-11-12
- Banners do hero com variante de 1080 px (#39, B1): o celular deixa de baixar a imagem de 1536 px. Os arquivos ficaram assim:
  - home: 44 → 25 KB;
  - Quero Carregar: 25 → 11 KB;
  - Quero Transportar: 41 → 20 KB.
- Os WebP de 1080 px saem dos PNG originais com a função do `scripts/otimizar_imagens.py`, com os mesmos parâmetros (q75, Lanczos, sem EXIF). O perfil dos banners no script passa a incluir 1080.
- Teste novo: o banner escolhido é o de 1080 px no celular (Pixel 7) e o de 800 px no desktop. `npm test` tem 40 testes (38 passam, 2 pulados de propósito) e `check:links` confere 193 referências.

## [7.2.5] — 2026-11-12
- CI (#34): `.github/workflows/testes.yml` roda a cada push em `main` e `developer-*` e a cada pull request. Os passos são `npm ci`, `npm run check:links`, a instalação do Chromium e `npm test`. O relatório do Playwright fica 14 dias como artefato. Ensaiado localmente no modo CI (`CI=1`): 32 passam e 2 são pulados de propósito. O primeiro run de verdade acontece depois do push.

## [7.2.4] — 2026-11-12
- Acessibilidade automática (#35): `tests/acessibilidade.spec.mjs` roda o axe-core (WCAG 2.1 A e AA) nas 3 páginas e no modal do trajeto aberto das 2 personas, em desktop e celular. Nenhuma violação; `npm test` agora tem 34 testes (32 passam, 2 pulados de propósito).
- Correção achada pelo axe: as estrelas dos depoimentos em Quero Carregar tinham `aria-label` num `<p>`, que leitores de tela ignoram. Agora têm `role="img"` e a nota ("Avaliação 5 de 5") é lida.

## [7.2.3] — 2026-11-12
- Testes de ponta a ponta com Playwright (#33): `npm test` sobe o servidor local na porta 5511 e roda 24 testes, em Chrome desktop e celular (Pixel 7). Os testes não usam rede externa: mapa, fontes e ícones de CDN ficam bloqueados.
  - Início: título, as 2 personas, links de WhatsApp com mensagem e o link "Pular para o conteúdo".
  - Menu do celular: abre, fecha com Esc e devolve o foco.
  - As 2 personas: a lista começa com 6 cards e o "ver mais" soma 3 até o fim; a busca filtra e avisa quando não acha nada; o modal do trajeto abre com os dados do card, prende o foco (#36), fecha com Esc e com o X e devolve o foco ao botão de origem.
  - Primeira instalação: `npm install` e `npm run test:instalar` (baixa o Chromium).
- Correção achada pelos testes: o botão "Ver mais" continuava na tela depois da última carga e numa busca sem resultado. O atributo `hidden` perdia para o `display: inline-flex` do `.btn`. Agora `[hidden]` sempre esconde (`components.css?v=7.2.3` nas 3 páginas).
- Dependências só de desenvolvimento: `@playwright/test` e `@axe-core/playwright`. O site publicado continua sem build; `tests/` e `playwright.config.mjs` estão fora do Pages (`_config.yml`).

## [7.2.2] — 2026-11-11
- README (#37): seção "Como rodar e testar" (`npm start`, `npm run check:links`), status do MVP com as issues abertas e fechadas de hoje, estrutura do repositório atualizada e o histórico das versões 2 a 5 sob o título "Histórico", sem apagar conteúdo.
- As 15 capturas das versões 3 e 4 citadas no README não existiam desde a versão 6 (abr/2026): viram texto com indicação do acervo do Hub. Todos os links relativos do README apontam para arquivos que existem.

## [7.2.1] — 2026-11-11
- `package.json` sem dependências, com dois comandos (#32):
  - `npm start`: servidor estático em Node (`scripts/servir.mjs`) em `http://localhost:5501/`;
  - `npm run check:links`: confere `src`, `href`, `srcset`, âncoras, `url()` dos CSS, imagens de `cargas.js` e `viagens.js`, ícones dos 3 manifestos, `og:image` e o `sitemap.xml` (190 referências hoje). Sai com código 1 e a lista do que falta; provado tirando 2 arquivos.
- `package-lock.json` passa a ser versionado. O site publicado não muda: não há build.

## [7.2.0] — 2026-11-11
- Compartilhamento e buscadores (#38, B4): as 3 páginas ganham `canonical`, Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:locale`) e `twitter:card`, com os textos de `<title>` e `description` que já existiam. A imagem é o banner do hero de cada página (WebP 1536×1024, já no repositório).
- `sitemap.xml` com as 3 URLs e `robots.txt` apontando para ele.
- Nenhum texto visível muda. A imagem desenhada em 1200×630 (JPEG) fica fora: pede arte do dono. Alguns apps antigos não mostram prévia em WebP.

## [7.1.3] — 2026-11-11
- Modal "Ver Trajeto": o foco fica preso dentro do diálogo (Tab no último volta ao primeiro, Shift+Tab no primeiro vai ao último; se o foco escapar pelo iframe do mapa, volta ao X). Esc, X e clique fora continuam fechando e devolvendo o foco ao botão de origem. Testado à mão nas duas personas; o teste Playwright fica para a #33 (#36, B8).
- `site.js?v=7.1.3` nas 3 páginas.

## [7.1.2] — 2026-11-10
- `_config.yml` para o GitHub Pages publicar só o site: `docs/`, `scripts/`, `README.md`, `CHANGELOG.md` e arquivos de ferramenta ficam fora do domínio. Páginas, estilos e `CNAME` não mudam (#29, B9).

## [7.1.1] — 2026-11-09
- Removidas 43 imagens e arquivos órfãos (~33 MB) da lista `docs/imagens-orfas.txt`, incluindo cópias de logos em `quero-transportar/assets/` e o `script.js` antigo da raiz; nenhuma página referenciava esses arquivos (#27).
- Teste manual T1–T11 da v7.1 registrado em `docs/PLANO-DE-ACAO.md` (#26).

## [7.1.0] — 2026-11-09
- CTAs das páginas Quero Carregar e Quero Transportar ("Entrar / Cadastrar", "Encontrar…", "Anunciar…") abrem o cadastro da plataforma com a persona marcada: `/cadastro?perfil=caminhao` e `/cadastro?perfil=carga`. "Ver ofertas na plataforma" e a Home continuam na página inicial da plataforma (#22).
- Rodapé das 3 páginas com link para a Política de Privacidade da plataforma; o link dos Termos de Uso entra quando a página existir (#23).
- `components.css?v=7.1.0` para o navegador baixar o estilo novo do rodapé.

## [7.0.1] — 2026-10-28
- Contato oficial unificado com a plataforma e o Hub: e-mail `voltaexpressbrasil@gmail.com` (antes `contato@voltaexpress.com.br`); WhatsApp `5532988367667` mantido.
- Redes sociais: entram X e TikTok (`voltaexpressbrasil`), além de Instagram, Facebook e YouTube, nas 3 páginas.

## [7.0.0] — 2026-10-26 · branch `v6.3-incubacao`

Foco: performance, UX, responsividade e design. Detalhes em `docs/RELATORIO.md` e decisões em `docs/DECISOES.md` (D6–D13).

### Corrigido (etapa 1 — funcionamento)
- "Entrar / Cadastrar" do Quero Transportar apontava para `www.voltaexpress.com.br` sem `https://` (404). Todos os links da plataforma agora vão para `https://voltaexpress.com.br/`.
- WhatsApp flutuante do Quero Carregar (`wa.me/seu_numero`) e do Quero Transportar (`wa.me/SEUNUMERO`, o script procurava um id que não existia) não funcionavam.
- 8 números fictícios nos cards do Quero Carregar; todos os contatos usam o número de teste `5532988367667`, definido em um só lugar (`shared/site.js`).
- Menu mobile do Quero Carregar não abria.
- Botões "Anunciar Viagem" e "Anunciar Carga" apontavam para âncoras inexistentes (`#advertise-truck`, `#advertise-cargo`).
- Rodapé com telefone de exemplo `(32) 9XXXX-XXXX` e links mortos (`href="#"`).
- "Ver mais" do Quero Transportar ignorava a busca e voltava à lista completa.
- Ícone `bxs- megaphone` (com espaço) não aparecia.
- Ícones do `site.webmanifest` (3 arquivos) apontavam para `/android-chrome-*.png`, caminho inexistente na raiz do site; agora são relativos à pasta `public/`.

### Alterado (etapa 2 — performance)
- ScrollReveal removido das 3 páginas; animação própria com `IntersectionObserver` (`shared/site.js`), que respeita "reduzir movimento". O conteúdo nasce visível: a home não fica mais em branco se a CDN falhar.
- Uma família de fonte (Poppins 400/600/700) carregada por `<link>` com `preconnect`; removidos os `@import` em cadeia e as famílias Plus Jakarta Sans e Noto Sans.
- Boxicons com versão fixa (`2.1.4`) e carregamento que não bloqueia a primeira pintura.
- Scripts com `defer`; imagem do hero como `<img>` com `srcset` e `fetchpriority="high"` no lugar de fundo CSS com `preload` fixo de 1536 px.

### Adicionado (etapa 3 — design system)
- `shared/tokens.css`, `shared/components.css` e `shared/site.js`, usados pelas 3 páginas.
- Header, rodapé, logo, botões, WhatsApp flutuante e modal idênticos nas 3 páginas.
- Paleta com contraste WCAG AA (laranja escurecido para texto pequeno, verde do WhatsApp escurecido).
- CSS total de 71,7 KB para 32,4 KB.

### Alterado (etapa 4 — UX e responsividade)
- Hero das landings com 2 ações: plataforma (principal) e WhatsApp (secundária). "Voltar para o início" saiu do hero; o logo e o item "Início" do menu levam à home.
- Um `<h1>` por página; `lang="pt-BR"` nas 3 páginas.
- Menu mobile como `<button aria-expanded>`, fecha com Esc; "Entrar / Cadastrar" visível no header do celular.
- "5 passos" sem card sozinho na última linha; alvos de toque ≥ 44 px.
- Perguntas frequentes com `<details>` nativo (funciona sem JS).
- Selo "Exemplos ilustrativos" no mural, com link para as ofertas reais na plataforma.
- Modal de trajeto acessível: Esc e clique fora fecham, o foco volta ao botão de origem.
- Seção final de chamada para ação nas duas landings.
- Rodapé sem a menção "learnTECH Ecosystem".
- Testado em 360, 390, 768, 1024 e 1440 px.

### Removido (aguardando exclusão manual)
- `script.js` da raiz e 82 imagens sem uso (125 MB): lista em `docs/imagens-orfas.txt`. Originais das imagens em uso (65 MB): `docs/imagens-originais.txt`, para apagar depois. Passo a passo em `docs/PLANO-DE-ACAO.md`.
