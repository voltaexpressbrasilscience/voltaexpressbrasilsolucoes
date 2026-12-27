/* ==========================================================================
   Quero Carregar — mural de exemplos de cargas (busca, "ver mais" e trajeto)
   Dados: cargas.js (allCardsData). Comum às páginas: ../shared/site.js (VEB).
   Menu, WhatsApp flutuante e animações ficam no shared/site.js.
   ========================================================================== */

const CARDS_PER_STEP = 3;
let visibleCount = 0;
let filteredData = [];

/** Mensagem de WhatsApp que identifica a carga para o atendimento. */
const mensagemCarga = (carga) =>
  `Olá! Vi no site do Volta Express o exemplo de carga "${carga.titulo}" de ${carga.origem} para ${carga.destino} e quero cargas assim.`;

/* --- Card de carga (dados escapados; sem onclick inline) --- */
function createCardHTML(carga) {
  const e = VEB.esc;
  return `
    <article class="offer-card">
      <div class="offer-media">
        <img src="${e(carga.imagem)}" alt="" width="400" height="300" loading="lazy" decoding="async" />
        <span class="offer-tag offer-tag--exemplo">Exemplo</span>
      </div>
      <div class="offer-body">
        <h3>${e(carga.titulo)}</h3>
        <p class="offer-route">
          <span><svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bxs-circle"></use></svg> De: ${e(carga.origem)}</span>
          <span><svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bxs-map"></use></svg> Para: ${e(carga.destino)}</span>
        </p>
        <ul class="offer-specs">
          <li><svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bx-package"></use></svg> ${e(carga.peso)}</li>
          <li><svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bx-cube"></use></svg> ${e(carga.volume)}</li>
          <li><svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bx-layer"></use></svg> ${e(carga.unidades)} un</li>
        </ul>
        <p class="offer-price">${e(carga.valor)}</p>
        <div class="offer-actions">
          <button type="button" class="btn btn-ghost" data-route="${e(carga.id)}">
            <svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bx-map-alt"></use></svg> Ver Trajeto
          </button>
          <a href="${VEB.waLink(mensagemCarga(carga))}" target="_blank" rel="noopener" class="btn btn-whatsapp">
            <svg class="bx" aria-hidden="true" focusable="false"><use href="../assets/icones.svg?v=7.3.0#bxl-whatsapp"></use></svg> Falar no WhatsApp
          </a>
        </div>
      </div>
    </article>`;
}

function renderCargas() {
  const container = document.getElementById("cargas-list");
  const loadMoreBtn = document.getElementById("load-more-btn");
  const endMessage = document.getElementById("end-message");
  if (!container) return;

  const toRender = filteredData.slice(0, visibleCount);
  container.innerHTML = toRender.length
    ? toRender.map(createCardHTML).join("")
    : '<p class="offers-empty">Nenhuma carga encontrada para essa busca.</p>';

  const acabou = visibleCount >= filteredData.length;
  loadMoreBtn.hidden = acabou;
  endMessage.hidden = !(acabou && filteredData.length > 0);
}

/* --- Busca por origem, destino ou tipo de carga --- */
function initSearch() {
  const input = document.getElementById("searchCarga");
  if (!input) return;
  input.addEventListener("input", (e) => {
    const termo = e.target.value.trim().toLowerCase();
    filteredData = allCardsData.filter((carga) =>
      [carga.origem, carga.destino, carga.titulo].some((campo) => campo.toLowerCase().includes(termo)),
    );
    visibleCount = VEB.primeirosCartoes();
    renderCargas();
  });
}

/* --- Modal de trajeto --- */
function openRoute(id, trigger) {
  const carga = allCardsData.find((c) => String(c.id) === String(id));
  const modal = document.getElementById("route-modal");
  if (!carga || !modal) return;

  document.getElementById("route-modal-title").textContent = carga.titulo;
  // A seta é só para quem vê; quem ouve a página ouve "para".
  document.getElementById("route-modal-route").innerHTML = `${VEB.esc(carga.origem)} <span aria-hidden="true">→</span> <span class="sr-only">para</span> ${VEB.esc(carga.destino)}`;
  document.getElementById("route-modal-valor").textContent = carga.valor;
  document.getElementById("route-modal-peso").textContent = carga.peso;
  document.getElementById("route-modal-unidades").textContent = `${carga.unidades} un`;
  document.getElementById("route-modal-cta").href = VEB.waLink(mensagemCarga(carga));
  document.getElementById("modal-map").innerHTML = VEB.mapEmbed(carga.origem, carga.destino);

  VEB.modal.open(modal, trigger);
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof allCardsData === "undefined") return;
  filteredData = [...allCardsData];
  visibleCount = VEB.primeirosCartoes();
  renderCargas();
  initSearch();

  document.getElementById("load-more-btn")?.addEventListener("click", () => {
    visibleCount += CARDS_PER_STEP;
    renderCargas();
  });

  // Um único listener para todos os botões "Ver Trajeto" (delegação de eventos)
  document.getElementById("cargas-list")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-route]");
    if (btn) openRoute(btn.dataset.route, btn);
  });
});
