# MVP · Landing Volta Express Brasil

**Nível:** N2 (Vitrine) · **Resumo:** 1 de 12 critérios atendido por completo · **Finalizado:** não
**Atualizado:** 08/12/2026 (medição por leitura do código e das branches locais; nada disso está publicado ainda)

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
| C1 | Problema e público claros | Atende | a seção acima e os rótulos "Tenho caminhão" e "Tenho carga" (7.2.8) |
| C2 | Hipótese com meta | Não atende | a meta ainda não foi definida pelo responsável |
| C3 | Fluxo principal completo (e2e no CI) | Parcial | Playwright no CI (fluxo, modal, ícones, metadados); falta rodar no repositório novo |
| C4 | Escopo enxuto | Parcial | a seção "Fora do MVP" acima, ainda a aprovar |
| C5 | Medição de uso | Não atende | sem medição do funil |
| C6 | Falhas tratadas | Parcial | o mapa do trajeto ganhou o link alternativo para o Google Maps (7.4.3) e o endereço errado tem a página 404 com saídas (7.4.4); se um script não carrega, a página avisa e segue utilizável (7.4.12); falta conferir no ar com a chave restrita |
| C7 | Desempenho (LCP ≤ 2,5 s no ar) | Não atende | não medido no endereço novo; ícones já sem CDN (7.3.0); teto de peso das 3 páginas (branch `teto-de-peso`); a troca da fonte quase não move a página (7.4.7 e 7.4.8): CLS de 0,240 para 0,003 em "Tenho carga", a 768 px, medido só local |
| C8 | Acessibilidade básica | Parcial | axe no CI, ainda não no endereço publicado; o botão dos cartões não sai mais cortado em tela estreita (branch `botao-do-cartao`) |
| C9 | Segurança e conformidade | Parcial | a chave do Maps Embed é pública por natureza e precisa de restrição por domínio (ação do responsável) |
| C10 | Entrega confiável | Parcial | CI roda; falta proteger a `main` |
| C11 | Testes dos fluxos críticos | Parcial | os testes rodam local, agora também o contrato dos links com a plataforma: rotas que existem e a persona certa no cadastro (7.4.5); falta o CI no repositório novo |
| C12 | Documentação honesta | Parcial | README e este MVP.md revistos (esta entrega); falta publicar |
