// Quatro fotos têm marca d'água de banco de imagens. Sem licença, não aparecem no site nem são publicadas.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const FOTOS = ["caminhao-azul-1", "caminhao-frota-4", "caminhao-laranja-3", "deposito-2"];
const ler = (arq) => readFileSync(new URL(`../${arq}`, import.meta.url), "utf8");

test.beforeEach(({ isMobile }) => test.skip(isMobile, "não depende da tela"));

test("nenhuma página usa as fotos com marca d'água, e o _config.yml as deixa fora", () => {
  const site = ["index.html", "404.html", "quero-carregar/index.html", "quero-transportar/index.html", "quero-carregar/cargas.js", "quero-transportar/viagens.js"].map(ler).join("\n");
  const fora = ler("_config.yml");
  for (const f of FOTOS) {
    expect(site, f).not.toMatch(new RegExp(`${f}[-.]`));
    expect(fora, f).toMatch(new RegExp(`^  - quero-.*/${f}\\.jpg$`, "m"));
    expect(fora, f).toMatch(new RegExp(`^  - quero-.*/${f}-400\\.webp$`, "m"));
  }
});

for (const [pagina, desenhos] of [["quero-transportar", 3], ["quero-carregar", 1]]) {
  test(`${pagina}: os desenhos carregam`, async ({ request }) => {
    const dados = ler(pagina === "quero-carregar" ? "quero-carregar/cargas.js" : "quero-transportar/viagens.js");
    const usados = new Set([...dados.matchAll(/"\.\/(assets\/[^"]*desenho-[^"]+\.svg)"/g)].map((m) => m[1]));
    expect(usados.size).toBe(desenhos);
    for (const u of usados) expect((await request.get(`/${pagina}/${u}`)).headers()["content-type"]).toContain("image/svg+xml");
  });
}
