# Landing Volta Express Brasil — instruções para o Claude

> **Repositório público.** Nada de dados pessoais, senhas, chaves novas ou documento interno aqui.

## Branches
- Trabalhe em `developer-v6`, criando uma branch por entrega e com `merge --no-ff`. A `main` é o que o GitHub Pages publica.
- Só local: o push é feito pelo responsável pelo repositório.

## Comandos
```bash
npm install && npm run test:instalar   # uma vez: Playwright, axe e Chromium (~150 MB). É download: só com ok
npm start                              # http://localhost:5501/
npm run check:links                    # toda referência de arquivo existe
npm test                               # Playwright: fluxo, modal, axe (WCAG 2.1 AA), banner e SRI, em desktop e celular
```
Antes de cada merge: `check:links` e `npm test`. O CI (`.github/workflows/testes.yml`) roda os mesmos passos.

## Cuidados
- O site não tem build: HTML, CSS e JS são publicados como estão. Ao mudar CSS ou JS, suba o `?v=` nas 3 páginas: `index.html`, `quero-carregar/index.html` e `quero-transportar/index.html`.
- Arquivos que não são do site ficam fora do Pages pelo `_config.yml` (`exclude`).
- Todo CSS ou JS de CDN leva `integrity` e `crossorigin`, e há um teste que exige isso.
- Registre cada versão no `CHANGELOG.md` e no `package.json`.
