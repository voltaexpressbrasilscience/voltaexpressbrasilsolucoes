// #35 — Acessibilidade: nenhuma violação do axe (WCAG 2.1 A e AA e WCAG 2.2 AA) nas 3 páginas e no modal aberto.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { semRedeExterna } from "./apoio.mjs";

const REGRAS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.use({ reducedMotion: "reduce" }); // sem animação de entrada: o axe mede as cores finais

/** Resumo legível das violações, para o erro do teste dizer o que corrigir. */
const resumo = (violacoes) =>
  violacoes.map((v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`).join("\n");

async function semViolacoes(page, incluir) {
  let axe = new AxeBuilder({ page }).withTags(REGRAS);
  if (incluir) axe = axe.include(incluir);
  const { violations } = await axe.analyze();
  expect(violations, resumo(violations)).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await semRedeExterna(page);
});

for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/", "/endereco-que-nao-existe/"]) {
  test(`axe sem violações em ${caminho}`, async ({ page }) => {
    await page.goto(caminho);
    await page.waitForLoadState("load");
    await semViolacoes(page);
  });
}

for (const caminho of ["/quero-carregar/", "/quero-transportar/"]) {
  test(`axe sem violações no modal do trajeto de ${caminho}`, async ({ page }) => {
    await page.goto(caminho);
    await page.locator("[data-route]").first().click();
    await expect(page.locator("#route-modal")).toBeVisible();
    await semViolacoes(page, "#route-modal");
  });
}
