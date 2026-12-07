// #30 — Todo CSS ou JS de CDN tem integridade (SRI) e crossorigin. Se o arquivo da CDN mudar, o navegador o recusa.
// O Google Fonts fica de fora: o CSS dele muda conforme o navegador, então não admite hash fixo.
import { test, expect } from "@playwright/test";
import { semRedeExterna } from "./apoio.mjs";

const SEM_SRI_POSSIVEL = /^https:\/\/fonts\.googleapis\.com\//;

for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
  test(`CDN com integridade em ${caminho}`, async ({ page, isMobile }) => {
    test.skip(isMobile, "o HTML é o mesmo no celular");
    await semRedeExterna(page);
    await page.goto(caminho);
    const externos = await page.evaluate(() => {
      const html = document.documentElement.outerHTML; // inclui o <noscript>, que o DOM não expande
      const tags = new DOMParser().parseFromString(html.replace(/<\/?noscript>/g, ""), "text/html")
        .querySelectorAll('link[rel="stylesheet"][href^="http"], script[src^="http"]');
      return [...tags].map((el) => ({
        url: el.getAttribute("href") || el.getAttribute("src"),
        integrity: el.getAttribute("integrity"),
        crossorigin: el.getAttribute("crossorigin"),
      }));
    });
    const cdn = externos.filter((e) => !SEM_SRI_POSSIVEL.test(e.url));
    // Desde a L-05 (ícones em SVG local) não sobra CSS ou JS de CDN; a regra continua valendo para o que vier.
    for (const e of cdn) {
      expect(e.integrity, e.url).toMatch(/^sha(256|384|512)-[A-Za-z0-9+/=]+$/);
      expect(e.crossorigin, e.url).toBe("anonymous");
    }
  });
}
