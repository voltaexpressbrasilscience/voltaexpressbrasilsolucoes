# Status e caminho até o MVP — Landing Volta Express Brasil

> **Registro histórico.** Retrato de novembro de 2026. O estado atual está em [MVP.md](MVP.md).


> Atualizado em 06/11/2026. Fonte: `CHANGELOG.md`, `docs/PLANO-DE-ACAO.md`, `docs/RELATORIO.md`, o backlog do README e o estado do repositório.
> **MVP** aqui é: a landing publicada no domínio oficial com HTTPS, levando cada persona direto ao cadastro certo da plataforma, com links legais (LGPD) e medição do funil.

## Atualização de 12/11/2026
- **`developer-v6` local:** 7.2.7, aguardando o push do fundador.
- Feito hoje, local:
  - testes Playwright do fluxo e do modal (#33);
  - axe sem violações nas 3 páginas e no modal (#35);
  - workflow de CI (#34);
  - banners de 1080 px no celular (#39);
  - SRI do Boxicons (#30).
- `npm test` roda 46 testes: 41 passam e 5 são pulados de propósito.
- Os testes acharam e eu corrigi 2 bugs:
  - o "Ver mais" continuava visível no fim da lista;
  - as estrelas dos depoimentos não eram lidas por leitor de tela.
- **Sem depender do fundador, o backlog técnico B1–B9 está zerado.** O resto é do fundador: push, HTTPS (#21), chave do Maps (#31), analytics (#25) e PageSpeed (#26).

## Atualização de 11/11/2026
- **Em produção:** 7.1.1. **`main` local:** 7.1.2 (#29). **`developer-v6` local:** 7.2.2, aguardando o push do fundador.
- Feito hoje, local: foco preso no modal (#36), Open Graph, canonical, `sitemap.xml` e `robots.txt` (#38), `npm start` e `npm run check:links` (#32), README com "Como rodar e testar" (#37).
- Itens 2, 4, 7 e 8 da tabela abaixo estão feitos (issues #22, #24, #27 e #28 fechadas); o 6 tem o T1–T11 feito e falta o PageSpeed; o 3 tem a Privacidade feita e falta o link dos Termos.
- **Com o fundador:** push, HTTPS (#21), chave do Maps restrita (#31), ferramenta de analytics (#25), PageSpeed (#26).
- **Próximos, sem depender do fundador:** testes Playwright (#33), CI (#34, roda depois do push), axe (#35), banners de 1080 px (#39), integridade do Boxicons (#30).

## Onde estamos
| Item | Situação |
|---|---|
| Código | v7.0.1 em `main` (commit `9a7d899`, 28/10/2026) |
| GitHub | Repositório público `VoltaExpress/voltaexpressbrasil` |
| Hospedagem | GitHub Pages com domínio `voltaexpressbrasil.com.br`; último deploy com sucesso em 28/10/2026. **HTTPS não está forçado** no Pages |
| Documentação | `docs/`: relatório, plano de ação, decisões (D6–D13), design system, listas de imagens órfãs e originais |

## O que já foi feito
- **v7.0 (26/10/2026):** performance (sem ScrollReveal, uma fonte, `defer`), design system em `shared/` (tokens, componentes e JS comum), contraste AA, header, rodapé e WhatsApp iguais nas 3 páginas, hero com 2 ações, alvos ≥ 44 px, FAQ nativo, modal acessível.
- **v7.0.1 (28/10/2026):** contato oficial unificado com a plataforma e o Hub (e-mail e WhatsApp) e redes sociais (Instagram, Facebook, YouTube, X e TikTok) nas 3 páginas.
- Páginas por persona: Home, Quero Carregar (caminhoneiro) e Quero Transportar (embarcador), com mural de cargas e veículos, trajeto no mapa, vantagens, o que a plataforma confere e FAQ.

## O que falta para o MVP
| # | Tarefa | Origem | Pronto quando |
|---|---|---|---|
| 1 | Ativar "Enforce HTTPS" no GitHub Pages (precisa de admin do repositório) | API do Pages | `http://` redireciona para `https://voltaexpressbrasil.com.br` |
| 2 | CTAs levando à persona certa: `voltaexpress.com.br/cadastro?perfil=caminhao` e `?perfil=carga` (hoje vão para a raiz da plataforma) | Backlog "Integração de CTAs" e X8 da plataforma | Cadastro abre com a persona marcada a partir das 3 páginas |
| 3 | Links de Política de Privacidade e Termos de Uso no rodapé (apontando para a plataforma) | Backlog "Documentação no rodapé" | Rodapé das 3 páginas com os dois links |
| 4 | Depoimentos marcados como ilustrativos, ou trocados por depoimentos reais autorizados | Curadoria do Hub (06/11/2026) | Nenhum depoimento fictício apresentado como real |
| 5 | Medição do funil (analytics com consentimento) nos CTAs e no WhatsApp | B5.2 do Hub | Cliques por CTA aparecem num relatório mensal |
| 6 | Teste manual T1–T11 e PageSpeed mobile das 3 URLs registrado no RELATORIO | Etapas 0 e 6 do plano | Tabela de testes preenchida e notas do PageSpeed anotadas |
| 7 | Remover as imagens órfãs (`docs/imagens-orfas.txt`) | Etapa 7 do plano | Nenhum 404 nas 3 páginas e repositório menor |
| 8 | Atualizar ou fechar as issues antigas #5, #11, #13 e #18 (hospedagem e domínio já resolvidos) | Issues abertas | Só issues atuais abertas |

**Depois do MVP:** formulário de ouvidoria ("Conte para a gente"), newsletter, galeria com telas reais da plataforma, cards com peso, volume e data limite, seção "Sobre nós" com vídeo e fundadores.

## Issues para criar (manualmente)
| # | Título | Rótulo |
|---|---|---|
| 1 | Hospedagem: forçar HTTPS no GitHub Pages | `bug` |
| 2 | Conversão: CTAs com `/cadastro?perfil=` da plataforma | `enhancement` |
| 3 | LGPD: links de Privacidade e Termos no rodapé | `enhancement` |
| 4 | Conteúdo: marcar depoimentos como ilustrativos ou trocar por reais | `enhancement` |
| 5 | Medição: analytics do funil com consentimento | `enhancement` |
| 6 | QA: teste manual T1–T11 e PageSpeed da v7 | `documentation` |
| 7 | Limpeza: remover imagens órfãs | `enhancement` |
| 8 | Organização: revisar issues antigas #5, #11, #13 e #18 | `documentation` |
