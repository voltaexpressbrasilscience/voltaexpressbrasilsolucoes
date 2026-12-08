# Volta Express Brasil · landing

A porta de entrada da Volta Express: uma página para quem tem caminhão e outra para quem tem carga, cada uma levando ao cadastro certo da plataforma.

| Página | Para quem |
|---|---|
| `index.html` | Início: escolha entre "Tenho caminhão" e "Tenho carga" |
| `quero-carregar/` | Tenho caminhão: o motorista acha carga para a viagem de volta |
| `quero-transportar/` | Tenho carga: o embarcador encontra motorista e negocia o frete direto |

## Como rodar e testar
Precisa do Node 18 ou mais novo. O site não tem build: os arquivos são publicados como estão. As dependências servem só para os testes.

```bash
npm ci
npm run test:instalar   # uma vez: baixa o Chromium do Playwright
npm start               # serve a landing localmente
npm run check:links     # confere links, imagens, âncoras, manifesto e sitemap
npm test                # Playwright: fluxo principal e acessibilidade (axe), em desktop e celular
```

O CI (`.github/workflows/testes.yml`) roda `check:links` e `npm test` em cada pull request e em cada push na `main` e nas branches `developer-*`.

## Como contribuir
- `main` é a produção, publicada pelo GitHub Pages.
- Cada tarefa tem uma branch `feature/AAAA-MM-DD-assunto`, que vira PR com o CI verde.
- Ao mudar CSS ou JS, suba o `?v=` nas 3 páginas. Registre cada versão no [CHANGELOG](CHANGELOG.md) e no `package.json`.

## Documentação
- [MVP e critérios](docs/MVP.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Histórico de versões](CHANGELOG.md)

## Projetos relacionados
- [Plataforma](https://github.com/voltaexpressbrasilscience/voltaexpressbrasil)
- [Hub de dados](https://github.com/voltaexpressbrasilscience/voltaexpressbrasilhub)
