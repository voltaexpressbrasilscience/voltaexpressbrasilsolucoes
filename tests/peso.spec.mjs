// C7 — Teto de peso da abertura de cada página, sem rolar: HTML, CSS, JS e imagens servidos pela própria landing.
// O servidor local não comprime, então no ar o texto pesa menos. Fontes e CDN ficam fora: a rede externa é cortada.
// Passou do teto? Primeiro otimize (scripts/otimizar_imagens.py). Só suba o número com o motivo no commit.
import { test, expect } from "@playwright/test";
import { semRedeExterna } from "./apoio.mjs";

const IMAGEM = /\.(webp|png|jpe?g|gif|avif|ico)$/i;
const MAIOR_IMAGEM_KB = 60;
const TETOS_KB = {
  "/": { total: 130, codigo: 80 },
  "/quero-carregar/": { total: 400, codigo: 120 },
  "/quero-transportar/": { total: 400, codigo: 120 },
};

for (const [caminho, teto] of Object.entries(TETOS_KB)) {
  test(`peso da abertura de ${caminho}: até ${teto.total} KB`, async ({ page }) => {
    await semRedeExterna(page);
    await page.goto(caminho, { waitUntil: "networkidle" });
    const itens = await page.evaluate(() =>
      [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")]
        .filter((e) => e.name.startsWith(location.origin))
        .map((e) => ({ arquivo: new URL(e.name).pathname, kb: Math.round(e.encodedBodySize / 102.4) / 10 })));
    const soma = (lista) => Math.round(lista.reduce((s, i) => s + i.kb, 0));
    const maiores = itens.sort((a, b) => b.kb - a.kb).slice(0, 5).map((i) => `${i.arquivo} ${i.kb} KB`).join("\n");

    expect(itens.some((i) => i.arquivo.endsWith(".css")) && itens.some((i) => IMAGEM.test(i.arquivo)), "mediu CSS e imagem").toBe(true);
    expect(soma(itens), `total da abertura; os maiores:\n${maiores}`).toBeLessThanOrEqual(teto.total);
    expect(soma(itens.filter((i) => !IMAGEM.test(i.arquivo))), `HTML, CSS, JS e ícones; os maiores:\n${maiores}`).toBeLessThanOrEqual(teto.codigo);
    expect(itens.filter((i) => IMAGEM.test(i.arquivo) && i.kb > MAIOR_IMAGEM_KB), `imagem acima de ${MAIOR_IMAGEM_KB} KB`).toEqual([]);
  });
}
