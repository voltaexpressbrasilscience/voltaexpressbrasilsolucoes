// Apoio comum aos testes: deixa a página determinística e sem rede externa.
// Mapa (Google), fontes e ícones de CDN não carregam nos testes; o que é testado é o código da landing.

/** Bloqueia toda requisição que não seja do servidor local. */
export async function semRedeExterna(page) {
  await page.route(/^https?:\/\/(?!localhost[:/])/, (rota) => rota.abort());
}

/** As 2 páginas de persona: mesmo fluxo (lista, busca, "ver mais" e modal do trajeto). */
export const PERSONAS = [
  {
    nome: "Tenho Caminhão (quero carregar)",
    caminho: "/quero-carregar/",
    lista: "#cargas-list",
    busca: "#searchCarga",
    fim: "#end-message",
    total: 10,
  },
  {
    nome: "Tenho Carga (quero transportar)",
    caminho: "/quero-transportar/",
    lista: "#services-content",
    busca: "#search-input",
    fim: "#all-loaded-msg",
    total: 22,
  },
];
