// C6 — Sem JavaScript, ou com um script que não carrega (rede ruim), a página avisa e segue utilizável.
import { test, expect } from "@playwright/test";
import { PERSONAS, semRedeExterna } from "./apoio.mjs";

const PAGINAS = ["/", ...PERSONAS.map((p) => p.caminho)];

/** O menu está à vista e nada empurra a página para o lado. */
async function menuUtilizavel(page) {
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await expect(page.locator("#site-nav")).toHaveCSS("opacity", "1");
  const links = page.locator("#site-nav a");
  for (let i = 0; i < await links.count(); i++) await expect(links.nth(i)).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  // O menu aberto não cobre o título da página.
  const [topo, titulo] = await Promise.all([page.locator(".site-header").boundingBox(), page.locator("h1").boundingBox()]);
  expect(titulo.y).toBeGreaterThanOrEqual(topo.y + topo.height);
}

async function avisaNaLista(page, p) {
  const aviso = page.locator(`${p.lista} .sem-js`);
  await expect(aviso).toBeVisible();
  await expect(page.locator(`${p.lista} .offer-card`)).toHaveCount(0); // o aviso e a lista nunca aparecem juntos
  await expect(page.locator(".notice a")).toBeVisible(); // a saída para a plataforma, logo acima
  await expect(page.getByText("Carregando ofertas...")).toBeHidden();
  await expect(page.locator(p.busca)).toBeHidden();
  await expect(page.locator("#load-more-btn")).toBeHidden();
}

test.beforeEach(async ({ page }) => {
  await semRedeExterna(page);
});

test.describe("Um script não carrega", () => {
  for (const caminho of PAGINAS) {
    test(`menu à vista sem o site.js em ${caminho}`, async ({ page }) => {
      await page.route("**/shared/site.js*", (rota) => rota.abort());
      await page.goto(caminho);
      await menuUtilizavel(page);
    });
  }

  for (const p of PERSONAS) {
    for (const script of ["site.js", "script.js", p.caminho.includes("carregar") ? "cargas.js" : "viagens.js"]) {
      test(`${p.caminho} avisa sem o ${script}`, async ({ page }) => {
        await page.route(`**/${script}*`, (rota) => rota.abort());
        await page.goto(p.caminho);
        await avisaNaLista(page, p);
      });
    }

    test(`${p.caminho} com tudo certo não mostra o aviso`, async ({ page, isMobile }) => {
      await page.goto(p.caminho);
      await expect(page.locator(`${p.lista} .offer-card`)).toHaveCount(isMobile ? 3 : 6);
      await expect(page.locator(".sem-js")).toHaveCount(0);
      await expect(page.locator(p.busca)).toBeVisible();
    });
  }
});

test("404: o topo não cobre o título", async ({ page }) => {
  await page.goto("/nao-existe");
  const [topo, titulo] = await Promise.all([page.locator(".site-header").boundingBox(), page.locator("h1").boundingBox()]);
  expect(titulo.y).toBeGreaterThanOrEqual(topo.y + topo.height);
});

test.describe("JavaScript desligado", () => {
  test.use({ javaScriptEnabled: false });

  for (const p of PERSONAS) {
    test(`${p.caminho} avisa e deixa o menu à vista`, async ({ page }) => {
      await page.goto(p.caminho);
      await avisaNaLista(page, p);
      await expect(page.locator(".menu-toggle")).toBeHidden();
      await expect(page.locator("#site-nav a").first()).toBeVisible();
    });
  }
});
