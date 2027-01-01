// C12 (documentação honesta): o docs/MVP.md não pode ficar para trás do que ele mesmo cita.
// Só lê arquivos; não abre o navegador.
import { test, expect } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";

const ler = (arquivo) => readFileSync(new URL(`../${arquivo}`, import.meta.url), "utf8");
const mvp = ler("docs/MVP.md");
const iso = (dia, mes, ano) => `${ano}-${mes}-${dia}`;

const [, dia, mes, ano] = mvp.match(/\*\*Atualizado:\*\* (\d{2})\/(\d{2})\/(\d{4})/) ?? [];
const criterios = [...mvp.matchAll(/^\| (C\d+) \| [^|]+ \| ([^|]+) \| ([^|]+) \|\r?$/gm)].map(([, codigo, situacao, prova]) => ({ codigo, situacao, prova }));

test("MVP.md: 12 critérios, e o resumo bate com a tabela", () => {
  expect(criterios.map((c) => c.codigo)).toEqual(Array.from({ length: 12 }, (_, i) => `C${i + 1}`));
  for (const c of criterios) expect(["Atende", "Parcial", "Não atende"], c.codigo).toContain(c.situacao);
  const resumo = Number(mvp.match(/\*\*Resumo:\*\* (\d+) de 12/)?.[1]);
  expect(resumo).toBe(criterios.filter((c) => c.situacao === "Atende").length);
});

test("MVP.md: a data é real e não é mais velha que as versões e as provas citadas", () => {
  expect(ano, "data em Atualizado").toBeTruthy();
  const atualizado = iso(dia, mes, ano);
  expect(new Date(`${atualizado}T00:00:00Z`).toJSON()?.slice(0, 10), "a data existe no calendário").toBe(atualizado);
  const versoes = new Map([...ler("CHANGELOG.md").matchAll(/^## \[(\d+\.\d+\.\d+)\] — (\d{4}-\d{2}-\d{2})/gm)].map(([, v, data]) => [v, data]));
  // Uma data no futuro deixaria tudo "mais velho" e desligaria o teste.
  const ultima = [...versoes.values()].sort().at(-1);
  expect(atualizado <= ultima, `o MVP.md diz ${atualizado}, e a última entrada do CHANGELOG é de ${ultima}`).toBe(true);
  // O cabeçalho também cita versões.
  const textos = [{ codigo: "cabeçalho", prova: mvp.split(/^## /m)[0] }, ...criterios];
  const citadas = textos.flatMap((c) => c.prova.match(/\b\d+\.\d+\.\d+\b/g) ?? []);
  expect(citadas.length, "versões citadas").toBeGreaterThan(0);
  for (const v of citadas) {
    expect(versoes.has(v), `${v} existe no CHANGELOG`).toBe(true);
    expect(versoes.get(v) <= atualizado, `${v} é de ${versoes.get(v)}, e o MVP.md diz ${atualizado}`).toBe(true);
  }
  for (const c of textos)
    for (const [, d, m, a] of c.prova.matchAll(/\b(\d{2})\/(\d{2})\/(\d{4})\b/g))
      expect(iso(d, m, a) <= atualizado, `${c.codigo} cita ${d}/${m}/${a}, e o MVP.md diz ${atualizado}`).toBe(true);
});

test("MVP.md: todo arquivo citado como prova existe", () => {
  const arquivos = criterios.flatMap((c) => [...c.prova.matchAll(/`((?:tests|scripts|docs|shared|\.github)\/[^`]+)`/g)].map((m) => m[1]));
  expect(arquivos.length, "arquivos citados").toBeGreaterThan(0);
  for (const a of arquivos) expect(existsSync(new URL(`../${a}`, import.meta.url)), a).toBe(true);
});
