// #33 — Fluxo principal da landing e modal do trajeto (inclui o foco preso da #36).
import { test, expect } from "@playwright/test";
import { PERSONAS, semRedeExterna } from "./apoio.mjs";

test.beforeEach(async ({ page }) => {
  await semRedeExterna(page);
});

test.describe("Início", () => {
  test("mostra o título e leva às 2 personas", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Volta Express");
    const cards = page.locator(".persona-card");
    await expect(cards).toHaveCount(2);
    await expect(cards.first()).toContainText("Tenho caminhão");
    await expect(cards.nth(1)).toContainText("Tenho carga");

    await cards.first().click();
    await expect(page).toHaveURL(/\/quero-carregar\//);
    await expect(page.locator("h1")).toContainText("viagem de volta");

    await page.goBack();
    await cards.nth(1).click();
    await expect(page).toHaveURL(/\/quero-transportar\//);
  });

  test("o embarcador não lê promessa de segurança garantida", async ({ page }) => {
    await page.goto("/quero-transportar/");
    await expect(page.locator("body")).not.toContainText(/segurança garantida/i);
  });

  // L-02: nenhuma página promete o que a plataforma não mede.
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    test(`sem promessa de garantia em ${caminho}`, async ({ page }) => {
      await page.goto(caminho);
      const texto = await page.evaluate(() => {
        const copia = document.body.cloneNode(true);
        copia.querySelectorAll("script").forEach((el) => el.remove());
        return copia.textContent;
      });
      expect(texto).not.toMatch(/garant|segurança total|transparência total/i);
      expect(texto).not.toMatch(/\+ ?\d+ ?k|100% segur|\b24 ?h\b|verificados|bem avaliad|milhares|vasta rede|qualificad|em minutos|tempo real|lucrativ|pagam mais|melhores ofertas|chat direto|histórico de entregas/i);
    });
  }

  test("links de WhatsApp levam a mensagem pronta", async ({ page }) => {
    await page.goto("/");
    const links = page.locator("a[data-wa]");
    expect(await links.count()).toBeGreaterThan(0);
    for (const href of await links.evaluateAll((els) => els.map((a) => a.href))) {
      expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+/);
    }
  });

  test("link de pular vai ao conteúdo", async ({ page, isMobile }) => {
    test.skip(isMobile, "teclado: só no desktop");
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip-link")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#conteudo$/);
  });
});

test.describe("Menu no celular", () => {
  test("abre, fecha com Esc e devolve o foco", async ({ page, isMobile }) => {
    test.skip(!isMobile, "o botão do menu só aparece no celular");
    await page.goto("/");
    const botao = page.locator(".menu-toggle");
    await expect(botao).toHaveAttribute("aria-expanded", "false");
    await botao.click();
    await expect(botao).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#site-nav")).toHaveClass(/is-open/);
    await page.keyboard.press("Escape");
    await expect(botao).toHaveAttribute("aria-expanded", "false");
    await expect(botao).toBeFocused();
  });

  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    test(`com o menu aberto, o Tab dá a volta sem sair dele em ${caminho}`, async ({ page, isMobile }) => {
      test.skip(!isMobile, "o botão do menu só aparece no celular");
      await page.goto(caminho);
      const botao = page.locator(".menu-toggle"), itens = page.locator("#site-nav a");
      await botao.click();
      await page.keyboard.press("Tab");
      await expect(itens.first()).toBeFocused();
      await page.keyboard.press("Shift+Tab");
      await expect(botao).toBeFocused();
      const n = await itens.count();
      for (let i = 0; i < n + 4; i++) {
        await page.keyboard.press("Tab");
        expect(await page.evaluate(() => !!document.activeElement.closest(".site-header")), `Tab ${i + 1}`).toBe(true);
      }
      await expect(botao).toHaveAttribute("aria-expanded", "true");
      // Tocar fora fecha, e aí o Tab volta a ser livre.
      await page.mouse.click(5, page.viewportSize().height - 5);
      await expect(botao).toHaveAttribute("aria-expanded", "false");
      await botao.focus();
      await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement.closest(".site-header"))).toBe(false);
    });
  }

  for (const movimento of ["no-preference", "reduce"]) test(`o menu recebe o foco no mesmo instante em que abre (movimento: ${movimento})`, async ({ page, isMobile }) => {
    test.skip(!isMobile, "o botão do menu só aparece no celular");
    await page.emulateMedia({ reducedMotion: movimento });
    await page.goto("/");
    // Clique e Tab sem nenhum quadro no meio, como num aparelho lento.
    const focou = await page.evaluate(() => {
      const botao = document.querySelector(".menu-toggle");
      botao.focus();
      botao.click();
      botao.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true }));
      return document.activeElement === document.querySelector("#site-nav a");
    });
    expect(focou).toBe(true);
  });

  test("com o menu aberto, o fundo fica parado (inert) e volta ao fechar ou ao alargar a tela", async ({ page, isMobile }) => {
    test.skip(!isMobile, "o botão do menu só aparece no celular");
    for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
      await page.setViewportSize({ width: 375, height: 700 });
      await page.goto(caminho);
      const botao = page.locator(".menu-toggle");
      const parados = () => page.evaluate(() => ["main", ".site-footer", ".site-header"].map((s) => !!document.querySelector(s).closest("[inert]")));
      await botao.click();
      expect(await parados()).toEqual([true, true, false]);
      await page.keyboard.press("Escape");
      expect(await parados()).toEqual([false, false, false]);
      await botao.click();
      await page.setViewportSize({ width: 1280, height: 700 });
      await expect.poll(parados).toEqual([false, false, false]);
    }
  });

  test("no celular deitado, o último item do menu é alcançado", async ({ page, isMobile }) => {
    test.skip(!isMobile, "o botão do menu só aparece no celular");
    await page.setViewportSize({ width: 640, height: 300 });
    await page.goto("/quero-carregar/");
    await page.locator(".menu-toggle").click();
    const ultimo = page.locator("#site-nav a").last();
    await ultimo.scrollIntoViewIfNeeded();
    await expect(ultimo).toBeInViewport({ ratio: 1 });
  });
});

// C8 (WCAG 2.4.11): quem volta com Shift+Tab não perde de vista o item, atrás do topo fixo.
for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
  test(`Shift+Tab: o topo fixo não cobre o item em foco em ${caminho}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(caminho);
    await page.locator("a[href]:visible").last().focus();
    let paradas = 0;
    for (; paradas < 150; paradas++) {
      const px = await page.evaluate(() => {
        const e = document.activeElement, topo = document.querySelector(".site-header");
        return e === document.body || topo.contains(e) ? null : [topo.getBoundingClientRect().bottom - e.getBoundingClientRect().top, e.textContent.trim().slice(0, 40)];
      });
      if (!px) break;
      expect(px[0], `px atrás do topo: ${px[1]}`).toBeLessThanOrEqual(0);
      await page.keyboard.press("Shift+Tab");
    }
    expect(paradas).toBeGreaterThan(5);
  });
}

for (const p of PERSONAS) {
  test.describe(p.nome, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(p.caminho);
    });

    test("lista começa com 6 (3 no celular) e o \"ver mais\" soma 3 até o fim", async ({ page, isMobile }) => {
      const inicio = isMobile ? 3 : 6;
      const cards = page.locator(`${p.lista} .offer-card`);
      const mais = page.locator("#load-more-btn");
      await expect(cards).toHaveCount(inicio);

      let esperado = inicio;
      while (esperado < p.total) {
        await mais.click();
        esperado = Math.min(esperado + 3, p.total);
        await expect(cards).toHaveCount(esperado);
      }
      await expect(mais).toBeHidden();
      await expect(page.locator(p.fim)).toBeVisible();
    });

    test("busca filtra e avisa quando não acha nada", async ({ page, isMobile }) => {
      const cards = page.locator(`${p.lista} .offer-card`);
      const primeiraOrigem = (await cards.first().locator(".offer-route span").first().innerText())
        .replace(/^De:\s*/, "").trim();
      await page.fill(p.busca, primeiraOrigem);
      const n = await cards.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) await expect(cards.nth(i)).toContainText(primeiraOrigem);

      await page.fill(p.busca, "zzz-cidade-que-nao-existe");
      await expect(cards).toHaveCount(0);
      await expect(page.locator(`${p.lista} .offers-empty`)).toBeVisible();
      await expect(page.locator("#load-more-btn")).toBeHidden();

      await page.fill(p.busca, "");
      await expect(cards).toHaveCount(isMobile ? 3 : 6);
    });

    test("modal do trajeto: abre com os dados do card, prende o foco e fecha com Esc", async ({ page, isMobile }) => {
      const card = page.locator(`${p.lista} .offer-card`).first();
      const titulo = (await card.locator("h3").innerText()).trim();
      const gatilho = card.locator("[data-route]");
      const modal = page.locator("#route-modal");

      await gatilho.click();
      await expect(modal).toBeVisible();
      await expect(page.locator("#route-modal-title")).toHaveText(titulo);
      await expect(page.locator("#route-modal-route")).toHaveText(/\S → para \S/);
      await expect(page.locator("#route-modal-route [aria-hidden=true]")).toHaveText("→");
      await expect(page.locator("#route-modal-cta")).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=.+/);
      await expect(modal.locator(".modal-close")).toBeFocused();

      if (!isMobile) {
        // #36: Shift+Tab no primeiro vai ao último; Tab no último volta ao primeiro.
        const focado = () => page.evaluate(() => document.activeElement?.id || document.activeElement?.className);
        await page.keyboard.press("Shift+Tab");
        expect(await focado()).toBe("route-modal-cta");
        await page.keyboard.press("Tab");
        expect(await focado()).toBe("modal-close");
        for (let i = 0; i < 6; i++) {
          await page.keyboard.press("Tab");
          expect(await page.evaluate(() => !!document.activeElement?.closest("#route-modal"))).toBe(true);
        }
      }

      await page.keyboard.press("Escape");
      await expect(modal).toBeHidden();
      await expect(gatilho).toBeFocused();
    });

    // L-12 (C6): se o mapa embutido não carregar, o link abre o mesmo trajeto no Google Maps, sem a chave.
    test("modal do trajeto: link alternativo para o Google Maps", async ({ page }) => {
      await page.locator(`${p.lista} [data-route]`).first().click();
      const link = page.locator("#route-modal").getByRole("link", { name: /Abrir o trajeto no Google Maps/ });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      const href = await link.getAttribute("href");
      const url = new URL(href);
      expect(url.origin + url.pathname).toBe("https://www.google.com/maps/dir/");
      expect(url.searchParams.get("api")).toBe("1");
      expect(url.searchParams.get("origin")).toBeTruthy();
      expect(url.searchParams.get("destination")).toBeTruthy();
      expect(href).not.toContain("key=");
    });

    test("modal fecha pelo botão ×", async ({ page }) => {
      await page.locator(`${p.lista} [data-route]`).first().click();
      const modal = page.locator("#route-modal");
      await expect(modal).toBeVisible();
      await modal.locator(".modal-close").click();
      await expect(modal).toBeHidden();
    });
  });
}

// #39 — O celular baixa o banner de 1080 px, não o de 1536 (LCP menor); o desktop comum fica no de 800.
test.describe("Banner do hero", () => {
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    test(`escolhe o tamanho certo em ${caminho}`, async ({ page, isMobile }) => {
      await page.goto(caminho);
      const banner = page.locator(".hero img[fetchpriority=high]");
      await expect(banner).toHaveJSProperty("complete", true);
      const atual = await banner.evaluate((img) => img.currentSrc);
      expect(atual).toMatch(isMobile ? /-1080\.webp$/ : /-800\.webp$/);
    });
  }
});

// L-05 — Ícones em SVG local: nenhum pedido ao CDN do Boxicons e todo <use> aponta para um símbolo que existe.
test.describe("Ícones em SVG", () => {
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    test(`sem Boxicons e sem ícone quebrado em ${caminho}`, async ({ page }) => {
      const externos = [];
      page.on("request", (r) => { if (/boxicons|jsdelivr/.test(r.url())) externos.push(r.url()); });
      await page.goto(caminho);
      await expect(page.locator("svg.bx").first()).toBeAttached();
      expect(await page.locator("i.bx").count()).toBe(0);
      const ids = await page.locator("svg.bx use").evaluateAll((us) => [...new Set(us.map((u) => u.getAttribute("href").split("#")[1]))]);
      const sprite = await (await page.request.get("/assets/icones.svg")).text();
      for (const id of ids) expect(sprite, `símbolo ${id}`).toContain(`id="${id}"`);
      expect(externos).toEqual([]);
    });
  }
});

// L-06 — Metadados: JSON-LD válido (Organization e WebSite na home, Service nas personas), sem promessa de garantia,
// e manifesto com a cor da marca e o início na própria página.
test.describe("Metadados", () => {
  test("a prévia do link usa o título e a descrição da página, e cada página tem os seus", async ({ page, isMobile }) => {
    test.skip(isMobile, "o HTML é o mesmo no celular");
    const vistos = [];
    for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
      await page.goto(caminho);
      const meta = (nome) => page.locator(`meta[property="${nome}"], meta[name="${nome}"]`).getAttribute("content");
      const [titulo, descricao] = [await page.title(), await meta("description")];
      expect(await meta("og:title"), caminho).toBe(titulo);
      expect(await meta("og:description"), caminho).toBe(descricao);
      expect(`${titulo} ${descricao}`, caminho).toMatch(/frete|carga/i);
      vistos.push(titulo, descricao);
    }
    expect(new Set(vistos).size).toBe(6);
    expect(vistos[0], "a página inicial diz o que é").toMatch(/frete de retorno/i);
  });

  const TIPOS = { "/": ["Organization", "WebSite"], "/quero-carregar/": ["Service"], "/quero-transportar/": ["Service"] };
  for (const [caminho, tipos] of Object.entries(TIPOS)) {
    test(`JSON-LD e manifesto em ${caminho}`, async ({ page, isMobile }) => {
      test.skip(isMobile, "o HTML é o mesmo no celular");
      await page.goto(caminho);
      const blocos = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocos.length).toBeGreaterThan(0);
      const dados = blocos.map((b) => JSON.parse(b));
      const achados = dados.flatMap((d) => d["@graph"] || [d]).map((d) => d["@type"]);
      expect(achados).toEqual(tipos);
      expect(blocos.join(" ")).not.toMatch(/garant|seguran[çc]a total/i);

      const cor = await page.locator('meta[name="theme-color"]').getAttribute("content");
      const href = await page.locator('link[rel="manifest"]').getAttribute("href");
      const url = new URL(href, page.url());
      const manifesto = await (await page.request.get(url.href)).json();
      expect(manifesto.theme_color).toBe(cor);
      expect(new URL(manifesto.start_url, url).pathname).toBe(caminho);
      expect(new URL(manifesto.scope, url).pathname).toBe(caminho);
    });
  }
});

// C8: o cartão corta o que passa da borda, então os 2 botões têm de caber nele em toda largura.
test.describe("Botões do cartão", () => {
  for (const { caminho, lista } of PERSONAS) {
    test(`cabem no cartão em ${caminho}`, async ({ page, isMobile }) => {
      test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
      await page.goto(caminho);
      for (const width of [320, 360, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const passam = await page.locator(`${lista} .offer-actions`).evaluateAll((caixas) =>
          caixas.map((c) => Math.max(...[...c.children].map((b) => b.getBoundingClientRect().right - c.getBoundingClientRect().right))));
        expect(passam.length).toBeGreaterThan(0);
        expect(Math.max(...passam), `px além da área do cartão a ${width} px`).toBeLessThan(1);
      }
    });
  }
});

// C8 (WCAG 1.4.12): com o espaço entre letras aumentado pela pessoa, a página não rola de lado.
test.describe("Espaço entre letras aumentado", () => {
  /** Em quantas linhas o texto do elemento aparece. */
  const linhas = (e) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size; };

  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/", "/endereco-que-nao-existe"]) {
    test(`cabe na largura em ${caminho}`, async ({ page, isMobile }) => {
      test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
      await page.goto(caminho);
      // Na letra normal, o botão do topo continua em 1 linha, mesmo na tela mais estreita.
      const botao = page.locator(".header-actions .btn");
      if (await botao.count()) {
        await page.setViewportSize({ width: 320, height: 800 });
        await page.evaluate(() => document.fonts.ready);
        expect(await botao.evaluate(linhas), "linhas do botão do topo a 320 px").toBe(1);
        // Sem a fonte da web, com a letra mais larga do aparelho, também. A Verdana e, no Linux, a DejaVu Sans.
        await botao.evaluate((b) => { b.style.fontFamily = 'Verdana, "DejaVu Sans", sans-serif'; });
        for (const width of [320, 340, 341, 360, 380]) {
          await page.setViewportSize({ width, height: 800 });
          expect(await botao.evaluate(linhas), `linhas do botão do topo a ${width} px, com letra larga`).toBe(1);
        }
        expect(await botao.evaluate((b) => getComputedStyle(b).fontSize), "a 380 px a letra não diminui tanto").toBe("14.4px");
        await botao.evaluate((b) => { b.style.fontFamily = ""; });
      }
      // E o e-mail do rodapé, também.
      const email = page.locator(".footer-contact .email");
      // Com a letra larga também: a largura muda de um aparelho para outro, e a coluna precisa de folga.
      if (await email.count()) for (const letra of ["", 'Verdana, "DejaVu Sans", sans-serif']) {
        await page.locator(".site-footer").evaluate((r, l) => { r.style.fontFamily = l; }, letra);
        for (const width of [320, 600, 640, 700, 761, 768, 781, 800, 1000, 1001, 1024, 1100, 1101, 1280]) {
          await page.setViewportSize({ width, height: 800 });
          expect(await email.evaluate(linhas), `linhas do e-mail a ${width} px${letra && ", com letra larga"}`).toBe(1);
          for (const link of await page.locator(".footer-links a").all()) expect(await link.evaluate(linhas), `linhas de "${await link.innerText()}" a ${width} px${letra && ", com letra larga"}`).toBe(1);
        }
        await page.locator(".site-footer").evaluate((r) => { r.style.fontFamily = ""; });
      }
      await page.addStyleTag({ content: "* { letter-spacing: .12em !important; word-spacing: .16em !important; line-height: 1.5 !important } p { margin-bottom: 2em !important }" });
      for (const width of [320, 360, 390, 768, 800, 1024, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(sobra, `px de rolagem lateral a ${width} px`).toBe(0);
        // O e-mail do rodapé, quando não cabe, quebra só antes do @.
        const partido = await page.locator(".footer-contact .email").evaluateAll((l) => l.some((e) => [...e.childNodes].some((n) => {
          if (n.nodeType !== 3) return false;
          const r = document.createRange(); r.selectNodeContents(n);
          return new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size > 1;
        })));
        expect(partido, `e-mail partido no meio a ${width} px`).toBe(false);
      }
    });
  }
});

// C8: sem a fonte da web, o aparelho usa a letra que tiver. A Verdana (no Linux, a DejaVu Sans) é das mais largas.
test.describe("Letra larga no lugar da fonte da web", () => {
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/", "/endereco-que-nao-existe"]) {
    test(`cabe na largura em ${caminho}`, async ({ page, isMobile }) => {
      test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(caminho);
      await page.addStyleTag({ content: '*, *::before, *::after { font-family: Verdana, "DejaVu Sans", sans-serif !important }' });
      // Sem uma letra larga no computador, o teste não provaria nada.
      const vezes = await page.locator("h1").first().evaluate((h) => {
        const c = document.createElement("canvas").getContext("2d");
        const largura = (letra) => { c.font = `700 100px ${letra}`; return c.measureText(h.textContent).width; };
        return largura(getComputedStyle(h).fontFamily) / largura('Arial, "Liberation Sans", sans-serif');
      });
      expect(vezes, "largura da letra larga sobre a Arial").toBeGreaterThan(1.1);
      const sobra = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      for (const width of [320, 375]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await sobra(), `px de rolagem lateral a ${width} px`).toBe(0);
      }
      const menu = page.locator(".menu-toggle");
      if (await menu.count()) await menu.click();
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true; }));
      for (const width of [320, 375]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await sobra(), `px de rolagem lateral a ${width} px, com tudo aberto`).toBe(0);
      }
    });
  }
});

// L-13 (C6): endereço que não existe recebe a página 404 da VEB, com saída para as 2 personas e o início.
test.describe("Página 404", () => {
  for (const caminho of ["/endereco-que-nao-existe", "/quero-carregar/pasta/que/nao/existe.html"]) {
    test(`404 com saídas em ${caminho}`, async ({ page }) => {
      const resposta = await page.goto(caminho);
      expect(resposta.status()).toBe(404);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
      await expect(page.getByRole("link", { name: "Tenho caminhão" })).toHaveAttribute("href", "/quero-carregar/");
      await expect(page.getByRole("link", { name: "Tenho carga" })).toHaveAttribute("href", "/quero-transportar/");
      await expect(page.getByRole("link", { name: "Página inicial" })).toHaveAttribute("href", "/");
      // Os caminhos começam com "/": o CSS carrega mesmo numa pasta funda.
      const cor = await page.locator(".btn-primary").first().evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(cor).not.toBe("rgba(0, 0, 0, 0)");
    });
  }
});

// C8: no contato do rodapé, o texto fica na altura do ícone, e o link mantém a altura do toque.
test("Rodapé: cada texto do contato fica na altura do seu ícone", async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    await page.goto(caminho);
    await page.evaluate(() => document.fonts.ready);
    for (const [letra, width] of [100, 200].flatMap((l) => [320, 375, 768, 1024, 1280].map((w) => [l, w]))) {
      await page.evaluate((l) => { document.documentElement.style.fontSize = `${l}%`; }, letra);
      await page.setViewportSize({ width, height: 800 });
      const linhas = await page.locator(".footer-contact li > *").evaluateAll((l) => l.map((e) => {
        const nos = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, (n) => (n.data.trim() ? 1 : 2)), r = document.createRange();
        const partes = []; // todas as linhas do texto, para comparar o meio do bloco inteiro
        while (nos.nextNode()) { r.selectNodeContents(nos.currentNode); partes.push(...r.getClientRects()); }
        const meioDoTexto = (Math.min(...partes.map((c) => c.top)) + Math.max(...partes.map((c) => c.bottom))) / 2;
        const icone = e.querySelector("svg").getBoundingClientRect();
        return { texto: e.textContent.trim(), linhas: new Set(partes.map((c) => Math.round(c.top))).size, desvio: Math.abs(meioDoTexto - (icone.top + icone.height / 2)), altura: e.getBoundingClientRect().height };
      }));
      expect(linhas.length).toBe(3);
      if (letra === 200 && width === 320) expect(linhas[1].linhas, "a 320 px com a letra a 200%, o e-mail ocupa mais de 1 linha").toBeGreaterThan(1);
      for (const { texto, desvio, altura } of linhas) {
        expect(desvio, `px entre o meio de "${texto}" e o do ícone, em ${caminho} a ${width} px, letra a ${letra}%`).toBeLessThanOrEqual(2);
        expect(altura, `altura de "${texto}" em ${caminho} a ${width} px, letra a ${letra}%`).toBeGreaterThanOrEqual(44);
      }
    }
  }
});

// A letra de reserva do Linux do GitHub, a DejaVu Sans, é um pouco mais larga que a Verdana: 2% a mais imitam o que se mede lá.
const LARGA = `@font-face { font-family: Larga; font-weight: 400; src: local("Verdana"), local("DejaVu Sans"); size-adjust: 102%; }
@font-face { font-family: Larga; font-weight: 600 700; src: local("Verdana Bold"), local("DejaVu Sans Bold"); size-adjust: 102%; }`;
const letraLarga = 'Larga, Verdana, "DejaVu Sans", sans-serif';

// C8: o site esconde o que passa da borda; aqui, nenhum texto nem o botão do menu pode ficar cortado.
const foraDaTela = (page) => page.evaluate(() => {
  const borda = document.documentElement.clientWidth + 1, fora = [];
  const textos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), faixa = document.createRange();
  while (textos.nextNode()) {
    const no = textos.currentNode, e = no.parentElement;
    if (!no.data.trim() || e.closest(".sr-only, .skip-link, script, style, noscript, dialog") || !e.checkVisibility({ visibilityProperty: true })) continue;
    faixa.selectNodeContents(no);
    if ([...faixa.getClientRects()].some((r) => r.right > borda || r.left < -1)) fora.push(no.data.trim().slice(0, 30));
  }
  if (document.querySelector(".menu-toggle")?.getBoundingClientRect().right > borda) fora.push("botão do menu");
  const entrar = document.querySelector(".header-actions .btn-sm")?.getBoundingClientRect(), barra = document.querySelector(".site-header")?.getBoundingClientRect();
  if (entrar && (entrar.top < barra.top || entrar.bottom > barra.bottom)) fora.push(`botão do topo maior que a barra: ${Math.round(entrar.height)} px`);
  if (document.querySelector(".skip-link")?.getBoundingClientRect().bottom > 0) fora.push("link de pular à vista");
  return fora;
});
for (const [letra, larguras] of [[100, [320, 960, 961, 1024, 1100, 1101, 1280]], [150, [320, 360, 390, 768, 960]], [200, [320, 360, 390, 412, 480, 640, 768, 820, 960]]]) {
  for (const familia of ["", letraLarga]) test(`C8: com a letra${familia && " larga"} a ${letra}%, nenhum texto fica cortado na borda da tela`, async ({ page, isMobile }) => {
    test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
    for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
      await page.goto(caminho);
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({ content: `${LARGA} * { transition: none !important; animation: none !important; ${familia && `font-family: ${familia} !important`} } html { font-size: ${letra}% !important }` });
      for (const width of larguras) {
        await page.setViewportSize({ width, height: 800 });
        expect(await foraDaTela(page), `fora da tela em ${caminho} a ${width} px`).toEqual([]);
        await page.locator(".header-actions .btn-sm").hover();
        expect(await foraDaTela(page), `fora da tela em ${caminho} a ${width} px, com o mouse no botão do topo`).toEqual([]);
        const botao = page.locator(".menu-toggle");
        if (!(await botao.isVisible())) continue;
        await botao.click();
        await expect(page.locator("#site-nav a").first()).toBeVisible();
        expect(await foraDaTela(page), `fora da tela em ${caminho} a ${width} px, com o menu aberto`).toEqual([]);
        await botao.click();
      }
    }
  });
}

// Até 1100 px o menu fica recolhido: aberto, ele espreme o botão "Entrar / Cadastrar" em 2 linhas.
// C8: as caixas também cabem na tela sem a fonte da web, com a letra de reserva e com uma bem larga (a Verdana e, no Linux, a DejaVu Sans).
for (const [nome, familia] of [["de reserva", ""], ["larga", 'Verdana, "DejaVu Sans", sans-serif']]) {
  test(`C8: com a letra ${nome} a 150% e a 200%, nenhuma caixa passa da borda`, async ({ page, isMobile }) => {
    test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
    for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) for (const letra of [150, 200]) {
      await page.goto(caminho);
      await page.addStyleTag({ content: `* { transition: none !important; animation: none !important; ${familia && `font-family: ${familia} !important`} } html { font-size: ${letra}% !important }` });
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.removeAttribute("name"); d.open = true; }));
      for (const width of [320, 340, 360, 381, 412, 480, 640]) {
        await page.setViewportSize({ width, height: 800 });
        const fora = await page.evaluate(() => {
          const borda = document.documentElement.clientWidth + 1;
          const caixas = [...document.querySelectorAll(".persona-card, .hero-home, .eyebrow, .faq-item, .faq-item summary, .faq-item p")];
          if (!caixas.length) return ["nenhuma caixa medida"];
          return caixas.filter((e) => e.getBoundingClientRect().right > borda || e.scrollWidth > e.clientWidth + 1)
            .map((e) => `${e.className || e.tagName}: ${e.textContent.trim().slice(0, 25)}`);
        });
        expect(fora, `caixas fora da borda em ${caminho} a ${width} px, letra a ${letra}%`).toEqual([]);
      }
    }
  });
}

// C8: no título e nas perguntas, nenhuma palavra parte em 2 linhas, com a letra de reserva e, no título, com a larga.
for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
  test(`C8: com a letra a 150% e a 200%, nenhuma palavra do título nem das perguntas parte ao meio em ${caminho}`, async ({ page, isMobile }) => {
    test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
    const partidas = (seletor) => page.locator(seletor).evaluateAll((l) => l.flatMap((e) => {
      const textos = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), faixa = document.createRange(), fora = [];
      while (textos.nextNode()) for (const p of textos.currentNode.data.matchAll(/\S+/g)) {
        faixa.setStart(textos.currentNode, p.index);
        faixa.setEnd(textos.currentNode, p.index + p[0].length);
        if (new Set([...faixa.getClientRects()].filter((r) => r.width > 1).map((r) => Math.round(r.top))).size > 1) fora.push(p[0]);
      }
      return fora;
    }));
    for (const letra of [150, 200]) {
      await page.goto(caminho);
      await page.addStyleTag({ content: `${LARGA} * { transition: none !important; animation: none !important } html { font-size: ${letra}% !important }` });
      for (const width of [320, 340, 360, 381, 412, 480]) {
        await page.setViewportSize({ width, height: 800 });
        const onde = `em ${caminho} a ${width} px, letra a ${letra}%`;
        expect(await partidas(".hero h1, .faq-item summary"), `palavras partidas ${onde}`).toEqual([]);
        const titulo = page.locator(".hero h1");
        await titulo.evaluate((h, letra) => h.style.setProperty("font-family", letra), letraLarga);
        expect(await partidas(".hero h1"), `palavras partidas no título ${onde}, com letra larga`).toEqual([]);
        await titulo.evaluate((h) => h.style.removeProperty("font-family"));
      }
    }
  });
}

// C8 (WCAG 2.4.7): o anel de foco do botão do topo aparece inteiro, dentro da tela, também com a letra aumentada.
test("Topo: o anel de foco do botão de entrar não é cortado", async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  await page.goto("/");
  await page.addStyleTag({ content: "* { transition: none !important }" });
  for (const letra of [100, 150, 200]) {
    await page.evaluate((l) => { document.documentElement.style.fontSize = `${l}%`; }, letra);
    for (const width of [320, 360, 381, 412, 480, 768]) {
      await page.setViewportSize({ width, height: 800 });
      await page.locator(".brand").focus();
      await page.keyboard.press("Tab");
      const { foco, anel, acima } = await page.evaluate(() => {
        const b = document.activeElement, c = getComputedStyle(b);
        const anel = c.outlineStyle === "none" ? 0 : parseFloat(c.outlineWidth) + parseFloat(c.outlineOffset);
        return { foco: b.matches(".header-actions .btn-sm"), anel, acima: b.getBoundingClientRect().top - anel };
      });
      expect(foco, "o Tab chega ao botão de entrar").toBe(true);
      expect(anel, "px do anel").toBeGreaterThan(0);
      expect(acima, `px entre a borda da tela e o anel a ${width} px, letra a ${letra}%`).toBeGreaterThanOrEqual(0);
    }
  }
});

for (const letra of ["do site", "larga"]) test(`Topo, letra ${letra}: o menu recolhe até 1100 px, e o botão de entrar fica em 1 linha`, async ({ page, isMobile }) => {
  test.skip(isMobile, "as larguras são as mesmas nos 2 projetos");
  for (const caminho of ["/", "/quero-carregar/", "/quero-transportar/"]) {
    await page.goto(caminho);
    await page.evaluate(() => document.fonts.ready);
    // A letra de reserva do Linux é mais larga que a do Windows.
    if (letra === "larga") await page.addStyleTag({ content: `${LARGA} * { font-family: ${letraLarga} !important }` });
    for (const width of [961, 1000, 1030, 1060, 1100, 1101, 1120, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const onde = `em ${caminho} a ${width} px`;
      await expect(page.locator(".menu-toggle"), `botão do menu ${onde}`).toBeVisible({ visible: width <= 1100 });
      const linhas = await page.locator(".header-actions .btn-sm").evaluate((e) => {
        const r = document.createRange();
        r.selectNodeContents(e);
        return new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size;
      });
      expect(linhas, `linhas do botão de entrar ${onde}`).toBe(1);
      if (width <= 1100) continue;
      // O menu aberto cede o respiro antes do texto: cada nome segue em 1 linha, sem encostar no vizinho nem sair da barra.
      const fora = await page.evaluate(() => {
        const barra = document.querySelector(".site-header").getBoundingClientRect();
        const nomes = [...document.querySelectorAll(".site-nav a")].map((a) => { const r = document.createRange(); r.selectNodeContents(a); return [a.textContent, r.getBoundingClientRect(), new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size]; });
        const entrar = document.querySelector(".header-actions").getBoundingClientRect();
        return nomes.filter(([, r, linhas], i) => linhas > 1 || r.right + 8 > (nomes[i + 1]?.[1] ?? entrar).left || r.top < barra.top || r.bottom > barra.bottom).map(([nome]) => nome);
      });
      expect(fora, `nomes do menu apertados ${onde}`).toEqual([]);
    }
  }
});
