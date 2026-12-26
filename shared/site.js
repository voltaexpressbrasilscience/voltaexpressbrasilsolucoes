/* ==========================================================================
   Volta Express Brasil — comportamento comum às 3 páginas
   Carregado com `defer` antes do script de cada página.
   Sem dependências externas.
   ========================================================================== */

/* --- Configuração central: trocar aqui muda as 3 páginas --- */
const VEB = {
  // Número de TESTE. Para trocar: veja docs/PLANO-DE-ACAO.md, seção "Trocar o número do WhatsApp".
  whatsapp: "5532988367667",
  plataforma: "https://voltaexpress.com.br/",
  // Chave do Google Maps Embed (pública por natureza): precisa estar restrita
  // ao domínio voltaexpressbrasil.com.br no Google Cloud.
  mapsKey: "AIzaSyBmtlBWyTjYX_C3FfPrKFgL-YHyyA3mfDY",
};

/** Monta o link do WhatsApp com mensagem pré-preenchida. */
VEB.waLink = (mensagem) =>
  `https://wa.me/${VEB.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Escapa texto antes de inserir em HTML (evita injeção quando os dados vierem de fora). */
VEB.esc = (valor) =>
  String(valor).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Cartões na abertura da lista: 3 em uma coluna (celular), para a página não ficar longa; 6 nas telas maiores. */
VEB.primeirosCartoes = () => (window.matchMedia("(max-width: 680px)").matches ? 3 : 6);

/* --- Links de WhatsApp: todo elemento com data-wa recebe o número central --- */
function setupWhatsappLinks(root = document) {
  root.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = VEB.waLink(link.dataset.wa);
  });
}

/* --- Menu mobile acessível --- */
function setupMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  // Com o menu aberto, o resto da página fica inerte: o leitor de tela também não chega ao que está atrás.
  const cabecalho = toggle.closest(".site-header");
  const fundo = [...cabecalho.parentElement.children].filter((e) => e !== cabecalho && e.tagName !== "SCRIPT");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    fundo.forEach((e) => e.toggleAttribute("inert", open));
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (!nav.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      setOpen(false);
      toggle.focus();
      return;
    }
    // Aberto, o Tab dá a volta entre o primeiro link e o botão, que vem depois do menu na página.
    // Se a tela alargou com o menu aberto, o botão some: nada a segurar.
    if (e.key !== "Tab" || !toggle.getClientRects().length) return;
    const primeiro = nav.querySelector("a");
    const ativo = document.activeElement;
    const fora = !ativo.closest(".site-header");
    if (e.shiftKey && (ativo === primeiro || fora)) {
      e.preventDefault();
      toggle.focus();
    } else if (!e.shiftKey && (ativo === toggle || fora)) {
      e.preventDefault();
      primeiro.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("is-open") && !e.target.closest(".site-header")) setOpen(false);
  });
  // Se a tela alarga, o botão some: fecha, para o fundo não ficar parado.
  window.addEventListener("resize", () => {
    if (nav.classList.contains("is-open") && !toggle.getClientRects().length) setOpen(false);
  });
}

/* --- Sombra no header ao rolar (listener passivo: não atrasa a rolagem) --- */
function setupHeaderShadow() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* --- Animação de entrada com IntersectionObserver (substitui o ScrollReveal) ---
   Custo: um observer para todos os blocos; cada bloco é observado uma vez e liberado. */
function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduce) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
  );
  items.forEach((el) => observer.observe(el));
}

/* --- Modal acessível (Esc fecha, clique fora fecha, Tab fica dentro, foco volta ao botão de origem) --- */
VEB.modal = (() => {
  let current = null;
  let opener = null;
  const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), ' +
    'textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

  /** Tab no último elemento volta ao primeiro; Shift+Tab no primeiro vai ao último (#36). */
  const prenderFoco = (e) => {
    const itens = [...current.querySelectorAll(FOCAVEIS)].filter((el) => el.getClientRects().length);
    if (!itens.length) { e.preventDefault(); return; }
    const primeiro = itens[0];
    const ultimo = itens[itens.length - 1];
    const ativo = document.activeElement;
    if (e.shiftKey && (ativo === primeiro || !current.contains(ativo))) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && (ativo === ultimo || !current.contains(ativo))) {
      e.preventDefault();
      primeiro.focus();
    }
  };

  const close = () => {
    if (!current) return;
    current.hidden = true;
    document.body.classList.remove("has-modal");
    const map = current.querySelector(".modal-map");
    if (map) map.innerHTML = ""; // libera o iframe do mapa
    if (opener) opener.focus();
    current = null;
  };

  const open = (modal, trigger) => {
    current = modal;
    opener = trigger || null;
    modal.hidden = false;
    document.body.classList.add("has-modal");
    modal.querySelector(".modal-close")?.focus();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
    else if (e.key === "Tab" && current) prenderFoco(e);
  });
  // O Tab dentro do iframe do mapa não chega a este documento: se o foco escapar, volta ao X.
  document.addEventListener("focusin", (e) => {
    if (current && !current.contains(e.target)) current.querySelector(".modal-close")?.focus();
  });
  document.addEventListener("click", (e) => {
    if (!current) return;
    if (e.target === current || e.target.closest(".modal-close")) close();
  });

  return { open, close };
})();

/** Mapa de trajeto (Google Maps Embed) carregado só quando o modal abre.
 *  O link abaixo do mapa é a alternativa (L-12, C6): abre o mesmo trajeto no Google Maps sem a chave,
 *  e vale quando o mapa embutido não carrega (rede, bloqueio ou chave restrita). */
VEB.mapEmbed = (origem, destino) => {
  const o = encodeURIComponent(origem);
  const d = encodeURIComponent(destino);
  const src = `https://www.google.com/maps/embed/v1/directions?key=${VEB.mapsKey}` +
    `&origin=${o}&destination=${d}&mode=driving`;
  const link = `https://www.google.com/maps/dir/?api=1&amp;origin=${o}&amp;destination=${d}&amp;travelmode=driving`;
  return `<iframe src="${src}" title="Mapa do trajeto de ${VEB.esc(origem)} até ${VEB.esc(destino)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>` +
    `<a class="modal-map-link" href="${link}" target="_blank" rel="noopener">Abrir o trajeto no Google Maps <span class="sr-only">(abre em nova aba)</span></a>`;
};

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsappLinks();
  setupMenu();
  setupHeaderShadow();
  setupReveal();
});
