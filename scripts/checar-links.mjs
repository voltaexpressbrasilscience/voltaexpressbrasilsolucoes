#!/usr/bin/env node
// Confere se todo arquivo e âncora citado pela landing existe (#32). Sem dependências.
// Uso: npm run check:links            (raiz = pasta do repositório)
//      node scripts/checar-links.mjs <outra-raiz>
// Sai com código 1 e a lista do que falta quando algo não existe.
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), ".."));
const DOMINIO = "https://voltaexpressbrasil.com.br/";
const PAGINAS = ["index.html", "quero-carregar/index.html", "quero-transportar/index.html", "404.html"];
const DADOS = { "quero-carregar/index.html": "quero-carregar/cargas.js", "quero-transportar/index.html": "quero-transportar/viagens.js" };
const MANIFESTOS = ["public/site.webmanifest", "quero-carregar/public/site.webmanifest", "quero-transportar/public/site.webmanifest"];

const faltando = [];
let conferidos = 0;
const ler = (arq) => readFileSync(join(RAIZ, arq), "utf8");
const rel = (abs) => relative(RAIZ, abs).split(sep).join("/");
const idsCache = new Map();

/** ids e names declarados numa página (para conferir âncoras). */
const idsDe = (pagina) => {
  if (!idsCache.has(pagina)) {
    const html = ler(pagina);
    idsCache.set(pagina, new Set([...html.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(pagina);
};

/** Resolve uma referência a partir do arquivo de origem; devolve null quando é externa ou não é arquivo. */
const resolver = (ref, origem) => {
  ref = ref.trim().replace(/&amp;/g, "&");
  if (!ref || /^(mailto:|tel:|javascript:|data:|blob:)/i.test(ref)) return null;
  if (ref.startsWith(DOMINIO)) ref = "/" + ref.slice(DOMINIO.length);
  else if (/^(https?:)?\/\//i.test(ref)) return null;
  const [semHash, hash = ""] = ref.split("#");
  const caminho = semHash.split("?")[0];
  let alvo = !caminho ? join(RAIZ, origem) : caminho.startsWith("/") ? join(RAIZ, caminho) : join(RAIZ, dirname(origem), caminho);
  try { decodeURIComponent(alvo); alvo = decodeURIComponent(alvo); } catch { /* mantém */ }
  if (existsSync(alvo) && statSync(alvo).isDirectory()) alvo = join(alvo, "index.html");
  return { alvo, hash };
};

const conferir = (ref, origem, onde) => {
  const r = resolver(ref, origem);
  if (!r) return;
  conferidos++;
  if (!r.alvo.startsWith(RAIZ) || !existsSync(r.alvo)) { faltando.push(`${origem} (${onde}): ${ref}`); return; }
  if (r.hash && r.alvo.endsWith(".html") && !idsDe(rel(r.alvo)).has(r.hash)) faltando.push(`${origem} (${onde}): âncora ${ref}`);
};

for (const pagina of PAGINAS) {
  const html = ler(pagina).replace(/<!--[\s\S]*?-->/g, "");
  for (const m of html.matchAll(/\s(src|href)="([^"]*)"/g)) {
    if (m[2] === "#") continue; // botão sem destino, tratado em JS
    conferir(m[2], pagina, m[1]);
  }
  for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) {
    for (const item of m[1].split(",")) conferir(item.trim().split(/\s+/)[0], pagina, "srcset");
  }
  for (const m of html.matchAll(/<meta\s+property="og:(?:image|url)"\s+content="([^"]+)"/g)) conferir(m[1], pagina, "og");
  // CSS locais da página: url(...)
  for (const m of html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)) {
    const r = resolver(m[1], pagina);
    if (!r || !existsSync(r.alvo)) continue;
    const css = rel(r.alvo);
    for (const u of readFileSync(r.alvo, "utf8").matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) conferir(u[1], css, "url()");
  }
  // Imagens dos cards (caminho relativo à página)
  if (DADOS[pagina]) {
    for (const m of ler(DADOS[pagina]).matchAll(/imagem:\s*["']([^"']+)["']/g)) conferir(m[1], pagina, DADOS[pagina]);
  }
}

for (const manifesto of MANIFESTOS) {
  for (const icone of JSON.parse(ler(manifesto)).icons || []) conferir(icone.src, manifesto, "icons");
}

if (existsSync(join(RAIZ, "sitemap.xml"))) {
  for (const m of ler("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) conferir(m[1], "sitemap.xml", "loc");
}

if (faltando.length) {
  console.error(`✗ ${faltando.length} referência(s) quebrada(s) de ${conferidos} conferidas:`);
  for (const f of faltando) console.error("  - " + f);
  process.exit(1);
}
console.log(`✓ ${conferidos} referências conferidas, nenhuma quebrada.`);
