// Contrato com a plataforma (C11): todo link da landing para voltaexpress.com.br leva a uma
// rota que existe lá, e o cadastro abre com a persona da página (?perfil=caminhao ou carga).
// Lê os arquivos; não abre o navegador. As rotas e os slugs são os de src/App.tsx e
// src/lib/personas.ts da plataforma em 08/12/2026: se lá mudar, este teste precisa mudar junto.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const ORIGEM = "https://voltaexpress.com.br";
const ROTAS = ["/", "/cadastro", "/login", "/privacidade", "/termos", "/buscar"];
const SLUGS = ["caminhao", "carga"];

const PAGINAS = [
  { arquivo: "index.html", perfil: null },
  { arquivo: "quero-carregar/index.html", perfil: "caminhao" },
  { arquivo: "quero-transportar/index.html", perfil: "carga" },
  { arquivo: "404.html", perfil: null },
];

const linksDaPlataforma = (arquivo) =>
  [...readFileSync(new URL(`../${arquivo}`, import.meta.url), "utf8").matchAll(/href="(https:\/\/voltaexpress\.com\.br[^"]*)"/g)].map(
    (m) => new URL(m[1].replaceAll("&amp;", "&")),
  );

for (const { arquivo, perfil } of PAGINAS) {
  test(`${arquivo}: links para a plataforma`, () => {
    for (const url of linksDaPlataforma(arquivo)) {
      expect(url.origin, url.href).toBe(ORIGEM);
      expect(ROTAS, url.href).toContain(url.pathname);
      const slug = url.searchParams.get("perfil");
      if (url.pathname === "/cadastro") {
        expect(SLUGS, url.href).toContain(slug);
        if (perfil) expect(slug, `${arquivo} abre o cadastro na persona da página`).toBe(perfil);
      } else {
        expect(slug, url.href).toBeNull();
      }
    }
  });
}

test("as páginas de persona levam ao cadastro e todas à Política", () => {
  for (const { arquivo, perfil } of PAGINAS.filter((p) => p.perfil)) {
    const links = linksDaPlataforma(arquivo);
    expect(links.filter((u) => u.pathname === "/cadastro").length, arquivo).toBeGreaterThan(0);
    expect(links.some((u) => u.pathname === "/privacidade"), arquivo).toBe(true);
    expect(perfil).toBeTruthy();
  }
});

test("a configuração do site aponta para a raiz da plataforma", () => {
  const js = readFileSync(new URL("../shared/site.js", import.meta.url), "utf8");
  expect(js).toContain(`plataforma: "${ORIGEM}/"`);
});
