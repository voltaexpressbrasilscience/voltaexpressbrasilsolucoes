// O número do WhatsApp mora em shared/site.js. Trocar lá e esquecer um link tem de falhar aqui.
import { test, expect } from "@playwright/test";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const rodar = (...args) => {
  const r = spawnSync(process.execPath, [join(RAIZ, "scripts/whatsapp.mjs"), ...args], { encoding: "utf8" });
  return { codigo: r.status, saida: r.stdout + r.stderr };
};
const OUTRO = "5511900000000"; // número inventado

test.beforeEach(({ isMobile }) => test.skip(isMobile, "não depende da tela"));

test("todo link do site usa o número de shared/site.js", () => {
  const r = rodar(RAIZ);
  expect(r.saida).toMatch(/^WhatsApp: 13 ponto/);
  expect(r.codigo).toBe(0);
});

test("trocar só em shared/site.js acusa os links antigos, e --gravar resolve", () => {
  const copia = mkdtempSync(join(tmpdir(), "veb-whatsapp-"));
  try {
    for (const p of ["index.html", "404.html", "shared", "quero-carregar/index.html", "quero-carregar/cargas.js", "quero-transportar/index.html"]) cpSync(join(RAIZ, p), join(copia, p), { recursive: true });
    const site = join(copia, "shared/site.js");
    writeFileSync(site, readFileSync(site, "utf8").replace(/whatsapp: "\d+"/, `whatsapp: "${OUTRO}"`));
    const antes = rodar(copia);
    expect(antes.codigo).toBe(1);
    expect(antes.saida).toContain("em 12 ponto(s)");
    expect(antes.saida).toContain("quero-transportar/index.html:");

    expect(rodar("--gravar", copia).codigo).toBe(0);
    expect(rodar(copia).codigo).toBe(0);

    // um número escrito por extenso também conta
    writeFileSync(join(copia, "404.html"), readFileSync(join(copia, "404.html"), "utf8").replace("</main>", "<p>(31) 91234-5678</p></main>"));
    expect(rodar(copia).saida).toContain("5531912345678");
  } finally {
    rmSync(copia, { recursive: true, force: true });
  }
});
