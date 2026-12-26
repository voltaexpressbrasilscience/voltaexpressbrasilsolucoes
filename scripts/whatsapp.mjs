#!/usr/bin/env node
// O número do WhatsApp mora num lugar só: VEB.whatsapp, em shared/site.js.
// O HTML guarda uma cópia nos links, para quem está sem JavaScript; este script confere e atualiza as cópias.
// Uso: npm run check:whatsapp              confere (sai com código 1 se achar outro número)
//      npm run whatsapp:gravar             copia o número de shared/site.js para todos os links
//      node scripts/whatsapp.mjs [--gravar] <outra-raiz>
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const gravar = args.includes("--gravar");
const RAIZ = resolve(args.find((a) => !a.startsWith("--")) || join(dirname(fileURLToPath(import.meta.url)), ".."));
const FONTE = "shared/site.js";
const FORA = new Set(["node_modules", "tests", "docs", "scripts", "playwright-report", "test-results"]); // não vão para o site

const numero = readFileSync(join(RAIZ, FONTE), "utf8").match(/^\s*whatsapp:\s*"(\d*)"/m)?.[1] ?? "";
if (!/^55[1-9]\d9\d{8}$/.test(numero)) {
  console.error(`WhatsApp: ${FONTE} precisa de um celular com 55 e DDD, só números. Está "${numero}".`);
  process.exit(1);
}

const arquivos = (pasta) => readdirSync(pasta, { withFileTypes: true }).flatMap((e) => {
  if (e.name.startsWith(".") || FORA.has(e.name)) return [];
  const caminho = join(pasta, e.name);
  if (e.isDirectory()) return arquivos(caminho);
  return /\.(html|js|mjs|json|webmanifest|xml|txt)$/.test(e.name) && !/^package(-lock)?\.json$/.test(e.name) && e.name !== "playwright.config.mjs" ? [caminho] : [];
});

// Destino de link de WhatsApp ou telefone, e celular brasileiro escrito por extenso.
const LINK = /((?:wa\.me\/|[?&](?:amp;)?phone=|tel:)\+?)(\d+)/g;
const ESCRITO = /(?<![\d.,])(?:\+?55\s?)?\(?[1-9]\d\)?\s?9\d{4}[-\s]?\d{4}(?![\d.,])/g;

const erros = [];
let conferidos = 0, trocados = 0;
for (const arq of arquivos(RAIZ)) {
  const rel = relative(RAIZ, arq).split(sep).join("/");
  let texto = readFileSync(arq, "utf8");
  if (gravar) {
    const novo = texto.replace(LINK, (tudo, antes, n) => { if (n === numero) return tudo; trocados++; return antes + numero; });
    if (novo !== texto) writeFileSync(arq, (texto = novo));
  }
  texto.split("\n").forEach((linha, i) => {
    const achados = new Set([...linha.matchAll(LINK)].map((m) => m[2]));
    for (const m of linha.matchAll(ESCRITO)) achados.add(m[0].replace(/\D/g, "").replace(/^(?!55\d{11}$)/, "55"));
    for (const n of achados) { conferidos++; if (n !== numero) erros.push(`${rel}:${i + 1}: ${n}`); }
  });
}

if (gravar) console.log(`WhatsApp: ${trocados} link(s) atualizado(s) com o número de ${FONTE}.`);
if (erros.length) {
  console.error(`WhatsApp: número diferente do de ${FONTE} em ${erros.length} ponto(s):\n  ${erros.join("\n  ")}`);
  process.exit(1);
}
console.log(`WhatsApp: ${conferidos} ponto(s) com o mesmo número de ${FONTE}.`);
