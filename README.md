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
npm start               # abre em http://localhost:5501 (Ctrl+C para)
npm run check:links     # confere links, imagens, âncoras, manifesto e sitemap
npm run check:whatsapp  # todo link de WhatsApp usa o número de shared/site.js
npm test                # Playwright: fluxo principal e acessibilidade (axe), em desktop e celular
```

> **Com `npm start`, dá para apertar tudo:** os botões de entrar, cadastrar e WhatsApp só mostram um aviso, sem abrir o site no ar. A trava vem do servidor de desenvolvimento (`scripts/trava-local.js`) e não vai para o site publicado. Ela não segura a opção "Abrir em nova guia" do botão direito.

Para só olhar a página, basta `npm start`: ele não usa dependência nenhuma.

O CI (`.github/workflows/testes.yml`) roda `check:links` e `npm test` em cada pull request e em cada push na `main` e nas branches `developer-*`.

## Como contribuir
- `main` é a versão de produção (ver Hospedagem).
- Cada tarefa tem uma branch `feature/AAAA-MM-DD-assunto`, que vira PR com o CI verde.
- Ao mudar CSS ou JS, suba o `?v=` nas 3 páginas. Registre cada versão no [CHANGELOG](CHANGELOG.md) e no `package.json`.

## Hospedagem
O GitHub Pages publica a `main` em https://voltaexpressbrasilscience.github.io/voltaexpressbrasilsolucoes/.

## Documentação
- [MVP e critérios](docs/MVP.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Histórico de versões](CHANGELOG.md)

Os documentos com o aviso "Registro histórico" no topo não valem como estado atual.

## Licença
Este repositório ainda não tem arquivo de licença.

## Projetos relacionados
- [Plataforma](https://github.com/voltaexpressbrasilscience/voltaexpressbrasil)
- [Hub de dados](https://github.com/voltaexpressbrasilscience/voltaexpressbrasilhub)
