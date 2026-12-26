/*
 * Depoimentos reais. A lista fica vazia até alguém autorizar o uso do nome e do texto; vazia, nada aparece na página.
 * Para publicar um: acrescente { pagina, texto, nome, papel, autorizado } e suba o ?v= deste arquivo.
 *   pagina: "caminhao" ou "carga" · autorizado: a data em que a pessoa autorizou por escrito ("AAAA-MM-DD").
 * A autorização fica guardada fora deste repositório, que é público. Sem data, o depoimento não aparece.
 * Não há campo de foto nem de estrelas, de propósito.
 */
window.VEB_DEPOIMENTOS = window.VEB_DEPOIMENTOS || [];

(function () {
  const secao = document.querySelector("[data-depoimentos]");
  if (!secao) return;
  const reais = window.VEB_DEPOIMENTOS.filter(
    (d) => d.pagina === secao.dataset.depoimentos && d.texto && d.nome && /^\d{4}-\d{2}-\d{2}$/.test(d.autorizado || "")
  );
  if (!reais.length) return;

  const novo = (tag, classe, texto) => {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
  };
  const lista = secao.querySelector(".testimonials");
  for (const d of reais) {
    const figura = novo("figure", "testimonial");
    const citacao = novo("blockquote");
    citacao.append(novo("p", "", d.texto));
    const autor = novo("figcaption", "testimonial-author");
    autor.append(novo("span", "testimonial-name", d.nome));
    if (d.papel) autor.append(novo("span", "testimonial-role", d.papel));
    figura.append(citacao, autor);
    lista.append(figura);
  }
  secao.hidden = false;
})();
