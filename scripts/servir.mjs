#!/usr/bin/env node
// Servidor estático da landing para desenvolvimento (#32). Sem dependências.
// Uso: npm start  →  http://localhost:5501/   (porta: PORT=5600 npm start)
import { createServer } from "node:http";
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = resolve(join(dirname(fileURLToPath(import.meta.url)), ".."));
const PORTA = Number(process.env.PORT) || 5501;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".gif": "image/gif", ".mp4": "video/mp4",
  ".woff2": "font/woff2",
};

// As páginas saem com a trava: no computador, cadastro e WhatsApp avisam em vez de abrir o site no ar.
const TRAVA = "/__trava-local.js";
const pagina = (arquivo) => readFileSync(arquivo, "utf8").replace("</body>", `<script src="${TRAVA}"></script></body>`);

createServer((req, res) => {
  let caminho;
  try { caminho = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  let arquivo = normalize(join(RAIZ, caminho === TRAVA ? "scripts/trava-local.js" : caminho));
  if (arquivo !== RAIZ && !arquivo.startsWith(RAIZ + sep)) { res.writeHead(403).end(); return; }
  if (existsSync(arquivo) && statSync(arquivo).isDirectory()) {
    if (!caminho.endsWith("/")) { res.writeHead(301, { Location: caminho + "/" }).end(); return; }
    arquivo = join(arquivo, "index.html");
  }
  if (!existsSync(arquivo)) {
    // Igual ao GitHub Pages: o que não existe recebe o 404.html, com o status 404.
    const pagina404 = join(RAIZ, "404.html");
    if (existsSync(pagina404)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
      res.end(pagina(pagina404));
    } else res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404: " + caminho);
    console.log(`404 ${caminho}`);
    return;
  }
  res.writeHead(200, { "Content-Type": TIPOS[extname(arquivo).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
  if (extname(arquivo).toLowerCase() === ".html") res.end(pagina(arquivo));
  else createReadStream(arquivo).pipe(res);
}).listen(PORTA, "localhost", () => console.log(`Landing em http://localhost:${PORTA}/  (Ctrl+C para parar)`));
