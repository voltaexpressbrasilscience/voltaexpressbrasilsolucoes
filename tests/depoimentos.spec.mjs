// D14: nenhum depoimento inventado. A seção de depoimentos só aparece com um texto real e autorizado.
import { test, expect } from "@playwright/test";
import { PERSONAS, semRedeExterna } from "./apoio.mjs";

const REAL = { texto: "Texto de teste.", nome: "Pessoa de teste", papel: "Motorista", autorizado: "2026-12-01" };
const comLista = (page, lista) => page.addInitScript((l) => (window.VEB_DEPOIMENTOS = l), lista);

for (const p of PERSONAS) {
  const pagina = p.caminho.includes("carregar") ? "caminhao" : "carga";
  test.describe(`depoimentos em ${p.caminho}`, () => {
    test.beforeEach(async ({ page }) => semRedeExterna(page));

    test("sem nenhum real, a seção não aparece e nada finge ser um", async ({ page }) => {
      await page.goto(p.caminho);
      await expect(page.locator("#depoimentos")).toBeHidden();
      await expect(page.locator("blockquote, .stars, img[src*='persona']")).toHaveCount(0);
      await expect(page.locator(".facts .fact")).toHaveCount(4);
      await expect(page.locator(".fact--exemplo .fact-tag")).toHaveText("Exemplo");
    });

    test("com um autorizado, a seção aparece só na página dele", async ({ page }) => {
      await comLista(page, [{ ...REAL, pagina }, { ...REAL, pagina: "outra", nome: "De outra página" }]);
      await page.goto(p.caminho);
      await expect(page.locator("#depoimentos")).toBeVisible();
      await expect(page.locator(".testimonial-name")).toHaveText(["Pessoa de teste"]);
    });

    test("sem autorização, continua escondido", async ({ page }) => {
      await comLista(page, [{ ...REAL, pagina, autorizado: "" }]);
      await page.goto(p.caminho);
      await expect(page.locator("#depoimentos")).toBeHidden();
    });
  });
}
