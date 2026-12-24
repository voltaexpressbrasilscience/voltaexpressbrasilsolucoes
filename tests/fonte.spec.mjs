// C7: a letra de reserva ocupa o mesmo espaço da Poppins. Sem isso, o texto muda de tamanho quando a fonte chega
// e empurra a página (medido: até 0,37 de CLS; o recomendado é até 0,1). Só lê o arquivo: nos testes não há rede para a Poppins.
import { readFileSync } from "node:fs";
import { test, expect } from "@playwright/test";

test("a letra de reserva tem a largura da Poppins", async ({ isMobile }) => {
  test.skip(isMobile, "o arquivo é o mesmo no celular");
  const css = readFileSync(new URL("../shared/tokens.css", import.meta.url), "utf8");
  const reservas = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => m[1]);
  const familia = css.match(/--font-sans:\s*"Poppins",\s*("[^;]*)/)?.[1] ?? "";
  const nomes = new Set(reservas.map((r) => r.match(/font-family:\s*"([^"]+)"/)[1]));

  expect(reservas.length, "normal, negrito do Windows e do iPhone, negrito do Android").toBe(3);
  for (const r of reservas) {
    expect(r, "vem do aparelho, sem baixar nada").toMatch(/src:\s*local\(/);
    expect(r).not.toContain("url(");
    for (const medida of ["size-adjust", "ascent-override", "descent-override", "line-gap-override"]) expect(r).toContain(`${medida}:`);
  }
  // Logo depois da Poppins e antes das letras do sistema: fora dessa ordem, ela não é usada.
  expect(familia.split(",").slice(0, nomes.size).map((n) => n.trim().replaceAll('"', ""))).toEqual([...nomes]);
});
