// No computador, os botões de cadastro e de WhatsApp não chegam ao site no ar nem a uma conversa de verdade.
import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const REAL = /voltaexpress\.com\.br|wa\.me|whatsapp\.com/;
const seletor = 'a[href*="//voltaexpress.com.br"], a[href*="wa.me"], a[href*="whatsapp.com"]';

for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
  test(`${caminho}: cadastro e WhatsApp só avisam`, async ({ page, context }) => {
    const saidas = [];
    await context.route(/^https?:\/\/(?!localhost[:/])/, (rota) => { if (REAL.test(rota.request().url())) saidas.push(rota.request().url()); return rota.abort(); });
    await page.goto(caminho);
    const aqui = page.url();
    // Dispara o clique em cada link, até nos que estão em menu fechado: a trava não depende de estar à vista.
    const travados = await page.locator(seletor).evaluateAll((links) => links
      .filter((a) => !/^\/(privacidade|termos)\/?$/.test(a.pathname))
      .map((a) => ["click", "auxclick"].every((tipo) => {
        document.getElementById("trava-local")?.remove();
        const seguiu = a.dispatchEvent(new MouseEvent(tipo, { bubbles: true, cancelable: true, button: tipo === "click" ? 0 : 1 }));
        return !seguiu && document.getElementById("trava-local")?.textContent.includes(a.hostname);
      })));
    expect(travados.length).toBeGreaterThan(0);
    expect(travados.every(Boolean)).toBe(true);
    // E um clique de verdade, no primeiro que aparece.
    await page.evaluate(() => document.getElementById("trava-local")?.remove());
    await page.locator(seletor).filter({ visible: true }).first().click();
    await expect(page.locator("#trava-local")).toContainText("nada foi aberto nem enviado");
    expect(page.url()).toBe(aqui);
    expect(context.pages()).toHaveLength(1);
    expect(saidas).toEqual([]);
  });
}

test("a trava não está nas páginas publicadas, e a Política continua abrindo", async ({ page }) => {
  for (const arquivo of ["index.html", "404.html", "quero-carregar/index.html", "quero-transportar/index.html"]) {
    expect(readFileSync(arquivo, "utf8"), arquivo).not.toContain("trava-local");
  }
  await page.goto("/quero-carregar/");
  const seguiu = await page.locator('a[href$="/privacidade"]').first().evaluate((a) => {
    let livre;
    a.addEventListener("click", (e) => { livre = !e.defaultPrevented; e.preventDefault(); });
    a.click();
    return livre;
  });
  expect(seguiu).toBe(true);
});
