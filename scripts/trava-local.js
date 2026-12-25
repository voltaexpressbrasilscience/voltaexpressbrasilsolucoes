// Trava do computador: só o servidor de desenvolvimento (scripts/servir.mjs) entrega este arquivo. O site publicado não o usa.
// Os botões de entrar, cadastrar e WhatsApp levariam ao site no ar ou a uma conversa de verdade. Aqui eles só avisam.
(function () {
  var LEITURA = ["/privacidade", "/termos"]; // páginas só de leitura continuam abrindo
  function destinoReal(a) {
    if (a.hostname === "voltaexpress.com.br" || a.hostname === "www.voltaexpress.com.br") return LEITURA.indexOf(a.pathname.replace(/\/$/, "")) < 0;
    return a.hostname === "wa.me" || a.hostname === "api.whatsapp.com";
  }
  var tempo;
  function avisa(a) {
    var aviso = document.getElementById("trava-local");
    if (!aviso) {
      aviso = document.createElement("div");
      aviso.id = "trava-local";
      aviso.setAttribute("role", "alert");
      aviso.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:99999;padding:16px;border-radius:8px;background:#111827;color:#fff;font:600 16px/1.4 sans-serif;text-align:center";
      document.body.appendChild(aviso);
    }
    aviso.textContent = "Teste no computador: nada foi aberto nem enviado. No site, este botão leva a " + a.hostname + a.pathname + a.search;
    clearTimeout(tempo);
    tempo = setTimeout(function () { aviso.remove(); }, 8000);
  }
  function trava(e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !destinoReal(a)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    avisa(a);
  }
  // click cobre mouse, toque, Enter e Ctrl+clique; auxclick, o botão do meio.
  window.addEventListener("click", trava, true);
  window.addEventListener("auxclick", function (e) { if (e.button === 1) trava(e); }, true);
})();
