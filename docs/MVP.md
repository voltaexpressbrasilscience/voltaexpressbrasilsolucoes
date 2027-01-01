# MVP · Landing Volta Express Brasil

**Nível:** N2 (Vitrine) · **Resumo:** 0 de 12 critérios atendidos por completo · **Finalizado:** não
**Atualizado:** 01/01/2027 ("Atende" exige a prova já na `main`; parte do que está abaixo está no PR 1, ainda não aceito, e as versões de 7.4.29 em diante ainda não foram enviadas)

## Problema e público
Quem chega à Volta Express precisa entender em segundos se é caminhoneiro ("Tenho caminhão") ou embarcador ("Tenho carga") e ir direto ao cadastro certo.

## Hipótese
Acreditamos que **uma página por persona, com um único botão que diz o que acontece**, fará **mais visitantes chegarem ao cadastro da plataforma com a persona marcada**. Saberemos quando **[meta a definir pelo responsável: % de visitas que clicam no cadastro]**, medido sem cookie.

## Fora do MVP
- Blog e conteúdo editorial.
- Área logada.
- Chat na página.
- Prometer recursos que a plataforma ainda não tem (avaliação, chat, rastreio, verificação de identidade).
- Versão em outros idiomas.

## Os 12 critérios
| # | Critério | Situação | Evidência hoje |
|---|---|---|---|
| C1 | Problema e público claros | Parcial | na `main`, só o menu diz "Tenho Caminhão" e "Tenho Carga"; os cartões do início com esses rótulos (7.2.8) estão no PR 1; falta publicar a seção acima |
| C2 | Hipótese com meta | Não atende | a meta ainda não foi definida pelo responsável |
| C3 | Fluxo principal completo (e2e no CI) | Parcial | o CI abre as 3 páginas num navegador (`tests/fluxo.spec.mjs`): na `main`, em 29/11/2026, 41 testes passaram; no PR 1, em 30/12/2026, 167 passaram e 3 falharam, porque o e-mail do rodapé quebrava em 2 linhas a 768 px; corrigido na 7.4.31, ainda sem rodar no GitHub |
| C4 | Escopo enxuto | Parcial | a seção "Fora do MVP" acima, ainda a aprovar |
| C5 | Medição de uso | Não atende | sem medição do funil |
| C6 | Falhas tratadas | Parcial | o mapa do trajeto tem o link alternativo para o Google Maps (7.4.3); o endereço errado tem a página 404 com saídas (7.4.4); se um script não carrega, a página avisa e segue utilizável (7.4.12, `tests/falha-dos-scripts.spec.mjs`); falta conferir no ar com a chave restrita |
| C7 | Desempenho (LCP ≤ 2,5 s no ar) | Não atende | não medido no endereço novo; ícones sem CDN (7.3.0); teto de peso das 3 páginas (`tests/peso.spec.mjs`), que passou no CI do PR 1 em 30/12/2026; a troca da fonte quase não move a página (7.4.7 e 7.4.8): CLS de 0,240 para 0,003 em "Tenho carga", a 768 px, medido só local |
| C8 | Acessibilidade básica | Parcial | axe sem violações nas 3 páginas, na 404 e no mapa do trajeto (`tests/acessibilidade.spec.mjs`), no CI do PR 1 em 30/12/2026; com o menu do celular aberto, o Tab fica nele e o fundo fica parado (7.4.15 e 7.4.16); com a letra a 150% e a 200%, nenhum texto fica cortado nas larguras do teste (7.4.35 a 7.4.38, só local); falta conferir no endereço publicado, em aparelho e com leitor de tela |
| C9 | Segurança e conformidade | Parcial | a chave do Maps Embed é pública por natureza e precisa de restrição por domínio (ação do responsável) |
| C10 | Entrega confiável | Parcial | CI roda; falta proteger a `main` |
| C11 | Testes dos fluxos críticos | Parcial | além do fluxo principal: o contrato dos links com a plataforma, com rotas que existem e a persona certa no cadastro (7.4.5, `tests/plataforma.spec.mjs`), e o número do WhatsApp igual em todos os links (7.4.17, `tests/whatsapp.spec.mjs`); os dois passaram no CI do PR 1 em 30/12/2026; falta o CI inteiro verde e o PR entrar na `main` |
| C12 | Documentação honesta | Parcial | README e este MVP.md revistos; um teste acusa o MVP.md mais velho que as versões e datas que ele cita (7.4.39, `tests/mvp.spec.mjs`); falta publicar |
