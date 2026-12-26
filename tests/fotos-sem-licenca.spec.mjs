// Os cards usam só desenhos nossos. As fotos antigas não aparecem no site nem são publicadas.
import { test, expect } from "@playwright/test";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const FOTOS = [
  "caminhao-azul-1", "caminhao-frota-frigorifico-2", "caminhao-laranja-3", "caminhao-frota-4", "caminhao-preto-5", "caminhao-azul-6", "caminhao-amarelo-8",
  "caminhao-caixas-1", "caminhao-caixas-2", "caminhao-caixas-3", "caminhao-caixas-4", "caminhao-caixas-5", "deposito-1", "deposito-2", "deposito-3", "deposito-4",
];
const PASTAS = ["quero-transportar/assets/embarcador/buscar-caminhao", "quero-carregar/assets/transportador/buscar-carga"];
const ler = (arq) => readFileSync(new URL(`../${arq}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const ehFoto = (arq) => FOTOS.some((f) => arq.startsWith(`${f}-`) || arq.startsWith(`${f}.`));

test("nenhuma página usa as fotos antigas, e o _config.yml deixa todas fora", ({ isMobile }) => {
  test.skip(isMobile, "não depende da tela");
  const site = ["index.html", "404.html", "quero-carregar/index.html", "quero-transportar/index.html", "quero-carregar/cargas.js", "quero-transportar/viagens.js"].map(ler).join("\n");
  for (const f of FOTOS) expect(site, f).not.toMatch(new RegExp(`/${f}[-.]`));
  const fora = new Set(ler("_config.yml").split("\n").map((l) => l.replace(/^ {2}- /, "")));
  const arquivos = PASTAS.flatMap((p) => readdirSync(new URL(`../${p}`, import.meta.url)).filter(ehFoto).map((a) => `${p}/${a}`));
  expect(arquivos.length).toBe(47);
  expect(arquivos.filter((a) => !fora.has(a))).toEqual([]);
});

// Estas nenhuma página usa, mas o endereço direto abria.
const SEM_USO = [
  "assets/voltaexpressbrasil/Volta-Express-painel-1.jpg",
  "assets/voltaexpressbrasil/Volta-Express-porto-1.jpg",
  "assets/voltaexpressbrasil/caminhao-na-mecanica.jpg",
  "quero-transportar/assets/embarcador/buscar-caminhao/caminhao-no-centro-de-distribuicao (3).jpg",
  "quero-transportar/assets/embarcador/buscar-caminhao/caminhao-no-centro-de-distribuicao.jpg",
];

test("as 5 fotos sem uso ficam fora do site", ({ isMobile }) => {
  test.skip(isMobile, "não depende da tela");
  const site = ["index.html", "404.html", "quero-carregar/index.html", "quero-transportar/index.html", "quero-carregar/cargas.js", "quero-transportar/viagens.js"].map(ler).join("\n");
  const fora = new Set(ler("_config.yml").split("\n").map((l) => l.replace(/^ {2}- /, "").replaceAll('"', "")));
  for (const f of SEM_USO) {
    expect(existsSync(new URL(`../${f}`, import.meta.url)), f).toBe(true);
    expect(fora.has(f), f).toBe(true);
    expect(site).not.toContain(f.split("/").pop());
  }
});

const VEICULO = { Vans: "van", VUC: "van", "3/4": "caminhao-azul", Toco: "caminhao-azul", Truck: "caminhao-azul", "Truck Baú": "caminhao-bau", "Truck Sider": "caminhao-bau", Refrigerado: "caminhao-bau" };

for (const [pagina, total] of [["quero-transportar", 22], ["quero-carregar", 10]]) {
  test(`${pagina}: todo card tem um desenho que carrega e combina com o tipo`, async ({ page }) => {
    await page.goto(`/${pagina}/`);
    const cards = await page.evaluate(() => (typeof viagensDisponiveis === "undefined" ? allCardsData : viagensDisponiveis).map((c) => ({ tipo: c.categoria, imagem: c.imagem })));
    expect(cards.length).toBe(total);
    for (const { tipo, imagem } of cards) {
      expect(imagem).toMatch(/\/desenho-[a-z-]+\.svg$/);
      if (tipo) expect(imagem, tipo).toContain(`desenho-${VEICULO[tipo] ?? "carreta-laranja"}.svg`);
    }
    // Em 2 ou 3 colunas, vizinhos na lista ficam lado a lado.
    const iguais = cards.map((c) => c.imagem).filter((img, i, todas) => i > 0 && img === todas[i - 1]);
    expect(iguais, "desenhos iguais lado a lado").toEqual([]);
    for (const u of new Set(cards.map((c) => c.imagem))) {
      const r = await page.request.get(`/${pagina}/${u}`);
      expect(r.status(), u).toBe(200);
      expect(r.headers()["content-type"]).toContain("image/svg+xml");
    }
  });
}

// Exemplo não pode passar por anúncio de verdade.
for (const [pagina, lista, total] of [["quero-transportar", "#services-content", 22], ["quero-carregar", "#cargas-list", 10]]) {
  test(`${pagina}: todo card diz que é exemplo, sem selo nem data`, async ({ page }) => {
    await page.goto(`/${pagina}/`);
    const mais = page.locator("#load-more-btn"), cards = page.locator(`${lista} .offer-card`);
    while (await mais.isVisible()) await mais.click();
    await expect(cards).toHaveCount(total);
    for (const texto of await cards.allInnerTexts()) {
      expect(texto).toMatch(/exemplo/i);
      expect(texto).not.toMatch(/verificad|\d{2}\/\d{2}/i);
    }
    const links = await cards.locator("a.btn-whatsapp").evaluateAll((as) => as.map((a) => decodeURIComponent(a.href)));
    for (const l of links) expect(l).toContain("o exemplo de");
    const etiquetas = await cards.evaluateAll((cs) => cs.map((c) => [...c.querySelectorAll(".offer-tag")].map((e) => e.getBoundingClientRect())).filter(([a, b]) => b && a.right > b.left));
    expect(etiquetas).toEqual([]);
    await cards.first().locator("[data-route]").click();
    await expect(page.locator("#route-modal")).toContainText("Exemplo");
  });
}
