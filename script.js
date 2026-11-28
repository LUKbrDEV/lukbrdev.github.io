import { PROGRAMAS, SITES, AREAS, TECNOLOGIAS, CONTATO } from "./programas.js";

{
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inicial = (nome) => nome.trim().charAt(0).toUpperCase();
  // Ícone oficial; se não carregar tenta o reserva (e a pasta public/), por fim mostra a inicial colorida
  const icone = (p) => `<span class="icone${p.icone ? " com-imagem" : ""}" style="--cor:${esc(corDe(p))}" data-inicial="${esc(inicial(p.nome))}">${
    p.icone ? `<img src="${esc(p.icone)}" alt="" loading="lazy" data-reserva="${esc(p.iconeReserva || "")}" onerror="iconeFalhou(this)">` : ""}</span>`;
  window.iconeFalhou = (img) => {
    const tentativas = [img.dataset.reserva, img.dataset.reserva && "public/" + img.dataset.reserva, !/^https?:|^public\//.test(img.getAttribute("src")) && "public/" + img.getAttribute("src")]
      .filter((x) => x && !(img.dataset.tentou || "").split("|").includes(x) && x !== img.getAttribute("src"));
    if (tentativas.length) {
      img.dataset.tentou = (img.dataset.tentou || "") + "|" + img.getAttribute("src");
      img.src = tentativas[0];
    } else {
      img.parentElement.classList.remove("com-imagem");
      img.remove();
    }
  };
  const corDe = (p) => p.cor || "#3b82f6";
  const tipoTexto = (p) => ({ gratis: "Grátis", assinatura: "Assinatura", site: "Site" }[p.tipo] || "");
  const externo = 'target="_blank" rel="noopener"';

  for (const id of ["hero-github", "menu-github", "rodape-github"]) $("#" + id).href = CONTATO.github;
  $("#ano").textContent = new Date().getFullYear();

  // Menu do celular
  $("#menu-botao").addEventListener("click", () => {
    const aberto = $("#menu").classList.toggle("aberto");
    $("#menu-botao").setAttribute("aria-expanded", aberto);
  });
  $("#menu").addEventListener("click", (e) => { if (e.target.closest("a")) $("#menu").classList.remove("aberto"); });

  /* ---------- Programas ---------- */
  function precoTexto(p) {
    if (p.tipo === "gratis") return "Grátis";
    const comPreco = (p.planos || []).filter((x) => /R\$/.test(x.preco));
    return comPreco.length ? "A partir de " + comPreco[0].preco : "Assinatura";
  }

  function botaoBaixar(p, rotulo = "Baixar", classe = "btn btn-verde") {
    if (p.download) return `<a class="${classe}" href="${esc(p.download)}" download>${rotulo}</a>`;
    if (p.github && !p._buscado) return `<span class="${classe} desativado">Buscando…</span>`;
    return `<span class="${classe} desativado" title="Ainda não há instalador publicado">Em breve</span>`;
  }

  function acaoCartao(p) {
    if (p.tipo === "gratis") return botaoBaixar(p, "Baixar ↓", "link-verde");
    if (p.site) return `<a class="link-verde" href="${esc(p.site)}" ${externo}>Conhecer ↗</a>`;
    return `<a class="link-verde" href="#${esc(p.id)}">Ver projeto →</a>`;
  }

  function miniCapa(item, href) {
    return `<a class="mini-capa" href="${esc(href)}" style="--cor:${esc(item.cor || "#3b82f6")}" ${/^https?:/.test(href) ? externo : ""} aria-label="${esc(item.nome)}">${icone(item)}</a>`;
  }

  function cartaoPrograma(p) {
    return `<article class="linha-projeto">
      ${miniCapa(p, "#" + p.id)}
      <div class="lp-info">
        <p class="kicker"><span class="verde">${p.tipo === "gratis" ? "GRÁTIS" : "ASSINATURA"}</span> WINDOWS · ${esc(p.categoria.toUpperCase())}</p>
        <h3><a href="#${esc(p.id)}">${esc(p.nome)}</a></h3>
        <p>${esc(p.resumo)}</p>
        <div class="tags">${(p.tags || []).map((r) => `<span>${esc(r)}</span>`).join("")}</div>
      </div>
      <div class="lp-lado">
        <span class="status-linha">${p.versao ? "v" + esc(p.versao) : "em produção"}</span>
        ${p.tipo === "assinatura" ? `<span class="preco">${esc(precoTexto(p))}</span>` : ""}
        <div class="lp-acoes"><a class="link-cinza" href="#${esc(p.id)}">Detalhes</a>${acaoCartao(p)}</div>
      </div>
    </article>`;
  }

  let filtro = "todos";
  function renderLista() {
    const termo = $("#busca").value.trim().toLowerCase();
    const itens = PROGRAMAS.filter((p) =>
      (filtro === "todos" || p.tipo === filtro) &&
      (p.nome + " " + p.resumo + " " + p.categoria).toLowerCase().includes(termo)
    );
    $("#lista").innerHTML = itens.map(cartaoPrograma).join("");
    $("#vazio").hidden = itens.length > 0;
  }

  document.querySelectorAll(".aba").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".aba").forEach((x) => x.classList.remove("ativa"));
      b.classList.add("ativa");
      filtro = b.dataset.filtro;
      renderLista();
    })
  );
  $("#busca").addEventListener("input", renderLista);

  /* ---------- Sites ---------- */
  function cartaoSite(s) {
    const noAr = s.status === "no-ar";
    const link = s.url
      ? `<a class="link-verde" href="${esc(s.url)}" ${externo}>${noAr ? "Acessar ↗" : "Ver prévia ↗"}</a>`
      : `<span class="link-verde desativado">Em breve</span>`;
    return `<article class="linha-projeto">
      ${miniCapa(s, s.url || "#sites")}
      <div class="lp-info">
        <p class="kicker"><span class="verde">WEB</span> ${esc(s.tipo.toUpperCase())}</p>
        <h3>${s.url ? `<a href="${esc(s.url)}" ${externo}>${esc(s.nome)}</a>` : esc(s.nome)}</h3>
        <p>${esc(s.resumo)}</p>
        <div class="tags">${(s.tecnologias || []).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      </div>
      <div class="lp-lado">
        <span class="status-linha${noAr ? "" : " dev"}">${noAr ? "no ar" : "em desenvolvimento"}</span>
        ${s.url ? `<span class="preco">${esc(s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</span>` : ""}
        <div class="lp-acoes">${link}</div>
      </div>
    </article>`;
  }
  $("#lista-sites").innerHTML = SITES.map(cartaoSite).join("");

  /* ---------- Painel de status do topo ---------- */
  function renderProducao() {
    const itens = [
      ...PROGRAMAS.map((p) => ({ ...p, info: p.versao ? "v" + p.versao : "em produção", sub: p.tipo === "assinatura" ? "software · assinatura" : "software · grátis", link: "#" + p.id })),
      ...SITES.filter((s) => s.status === "no-ar").map((s) => ({ ...s, info: "online", sub: "web · " + s.tipo.split("·")[0].trim().toLowerCase(), link: s.url, externo: true }))
    ];
    $("#em-producao").innerHTML = itens.map((i) => `<li>
      <a href="${esc(i.link)}" ${i.externo ? externo : ""}>
        ${icone(i)}
        <span class="prod-nome"><b>${esc(i.nome)}</b><small>${esc(i.sub)}</small></span>
        <span class="prod-status"><i></i>${esc(i.info)}</span>
      </a></li>`).join("");
  }
  renderProducao();

  /* ---------- O que eu faço ---------- */
  const SIMBOLOS = {
    janela: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18"/><circle cx="6.5" cy="6.5" r=".6"/><circle cx="9" cy="6.5" r=".6"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    robo: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5"/><circle cx="12" cy="3.5" r="1"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>'
  };
  $("#areas").innerHTML = AREAS.map((a) => `<div class="area">
      <svg viewBox="0 0 24 24" aria-hidden="true">${SIMBOLOS[a.icone] || SIMBOLOS.janela}</svg>
      <h4>${esc(a.titulo)}</h4>
      <p>${esc(a.texto)}</p>
    </div>`).join("");

  /* ---------- Stack ---------- */
  $("#lista-tec").innerHTML = TECNOLOGIAS.map((g) => `<div class="grupo-tec">
      <h4>${esc(g.grupo)}</h4>
      <div class="chips">${g.itens.map((i) => `<span>${esc(i)}</span>`).join("")}</div>
    </div>`).join("");

  /* ---------- Página de cada programa (#id) ---------- */
  function paginaPrograma(p) {
    const meta = [["Tipo", tipoTexto(p)], ["Categoria", p.categoria], ["Versão", p.versao], ["Tamanho", p.tamanho], ["Requisitos", p.requisitos]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

    const acao = p.tipo === "gratis"
      ? botaoBaixar(p, "Baixar grátis ↓")
      : `<a class="btn btn-verde" href="${esc(p.site)}" ${externo}>Assinar no site oficial ↗</a>`;

    const planos = (p.planos || []).length
      ? `<div class="prog-secao"><p class="kicker"><span class="verde">//</span> PLANOS</p><div class="planos">${p.planos.map((x, i) => `
          <div class="plano ${i === p.planos.length - 1 ? "destaque" : ""}">
            <span>${esc(x.nome)}</span><b>${esc(x.preco)}</b><p>${esc(x.detalhe)}</p>
          </div>`).join("")}</div></div>`
      : "";

    const i = PROGRAMAS.indexOf(p), prox = PROGRAMAS[(i + 1) % PROGRAMAS.length];

    return `<section class="faixa hero"><div class="conteudo">
      <a class="voltar" href="#programas">← Todos os projetos</a>
      <div class="prog-topo">
        <p class="kicker" style="margin-top:20px"><span class="verde">VISÃO GERAL</span> ${esc(p.categoria.toUpperCase())} · WINDOWS</p>
        <h1>${esc(p.nome)}</h1>
        <p class="lead">${esc(p.resumo)}</p>
        <dl class="meta">${meta}</dl>
        <div class="acoes" style="margin-top:0">${acao}</div>
      </div>
      <div class="mini-capa prog-capa" style="--cor:${esc(p.cor || "#3b82f6")}">${icone(p)}</div>
      <div class="prog-secao">
        <p class="kicker"><span class="verde">//</span> SOBRE O PROGRAMA</p>
        <p>${esc(p.descricao)}</p>
      </div>
      <div class="prog-secao">
        <p class="kicker"><span class="verde">//</span> O QUE ELE FAZ</p>
        <ul class="recursos">${(p.recursos || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </div>
      ${planos}
      ${prox && prox !== p ? `<a class="cta" href="#${esc(prox.id)}" style="text-decoration:none">
        <div><p class="kicker" style="margin-bottom:6px">PRÓXIMO PROJETO</p><h3>${esc(prox.nome)}</h3></div>
        <span class="link-verde">Ver projeto →</span></a>` : ""}
    </div></section>`;
  }

  function rota() {
    const id = location.hash.slice(1);
    const p = PROGRAMAS.find((x) => x.id === id);
    const inicio = $("#pagina-inicial"), pag = $("#pagina-programa");
    if (p) {
      pag.innerHTML = paginaPrograma(p);
      inicio.hidden = true; pag.hidden = false;
      document.title = p.nome + " · LukDev";
      window.scrollTo(0, 0);
    } else {
      const voltandoDeProg = !pag.hidden;
      inicio.hidden = false; pag.hidden = true;
      document.title = "LukDev · Engenharia de software";
      if (voltandoDeProg && id) document.getElementById(id)?.scrollIntoView();
    }
  }

  /* ---------- Versão e instalador direto das Releases do GitHub ---------- */
  function escolherInstalador(assets) {
    const ordem = [/setup.*\.exe$/i, /\.exe$/i, /\.msi$/i, /\.zip$/i];
    for (const re of ordem) {
      const a = assets.find((x) => re.test(x.name));
      if (a) return a;
    }
    return null;
  }

  async function buscarRelease(repo) {
    const chave = "release:" + repo;
    try {
      const salvo = JSON.parse(sessionStorage.getItem(chave) || "null");
      if (salvo && Date.now() - salvo.em < 10 * 60 * 1000) return salvo.dados;
    } catch {}
    const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const json = await r.json();
    const inst = escolherInstalador(json.assets || []);
    const dados = {
      versao: String(json.tag_name || "").replace(/^v/i, ""),
      download: inst ? inst.browser_download_url : null,
      tamanho: inst ? (inst.size / 1048576).toFixed(1).replace(".", ",") + " MB" : null
    };
    try { sessionStorage.setItem(chave, JSON.stringify({ em: Date.now(), dados })); } catch {}
    return dados;
  }

  async function carregarReleases() {
    await Promise.all(PROGRAMAS.filter((p) => p.github).map(async (p) => {
      try {
        const d = await buscarRelease(p.github);
        if (d.versao) p.versao = d.versao;
        if (d.download && p.tipo === "gratis") p.download = d.download;
        if (d.tamanho && p.tipo === "gratis") p.tamanho = d.tamanho;
      } catch (e) {
        console.warn("Sem release para", p.github, e.message);
      } finally {
        p._buscado = true;
      }
    }));
    renderLista();
    renderProducao();
    if (!$("#pagina-programa").hidden) rota();
  }

  /* ---------- Fundo interativo: código que aparece onde o mouse passa ---------- */
  function fundoInterativo() {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = document.createElement("canvas");
    cv.className = "fundo";
    cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    const TAM = 18, RAIO = 4, SIMBOLOS = "01{}<>/;=+*#$[]()";
    let W, H, cols, rows, forca, letra, ativos = new Set(), rodando = false, ultimo = null;

    function redimensionar() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / TAM); rows = Math.ceil(H / TAM);
      forca = new Float32Array(cols * rows);
      letra = new Uint8Array(cols * rows).map(() => Math.random() * SIMBOLOS.length);
      ativos.clear();
    }

    function carimbar(x, y) {
      const cx = Math.floor(x / TAM), cy = Math.floor(y / TAM);
      for (let dy = -RAIO; dy <= RAIO; dy++) for (let dx = -RAIO; dx <= RAIO; dx++) {
        const gx = cx + dx, gy = cy + dy;
        if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
        const d = Math.hypot(dx, dy) / RAIO;
        if (d > 1) continue;
        const i = gy * cols + gx;
        forca[i] = Math.min(1, forca[i] + (1 - d) * 0.5 * Math.random());
        ativos.add(i);
      }
    }

    function quadro() {
      ctx.clearRect(0, 0, W, H);
      ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const i of ativos) {
        forca[i] *= 0.955;
        const v = forca[i];
        if (v < 0.02) { forca[i] = 0; ativos.delete(i); continue; }
        if (Math.random() < 0.04) letra[i] = Math.random() * SIMBOLOS.length;
        ctx.fillStyle = `rgba(163, 230, 53, ${(v * 0.95).toFixed(3)})`;
        ctx.fillText(SIMBOLOS[letra[i]], (i % cols) * TAM + TAM / 2, Math.floor(i / cols) * TAM + TAM / 2);
      }
      if (ativos.size && !document.hidden) requestAnimationFrame(quadro);
      else { rodando = false; ctx.clearRect(0, 0, W, H); }
    }

    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const p = { x: e.clientX, y: e.clientY };
      if (ultimo) {
        const dist = Math.hypot(p.x - ultimo.x, p.y - ultimo.y), passos = Math.max(1, Math.floor(dist / (TAM / 1.5)));
        for (let k = 1; k <= passos; k++) carimbar(ultimo.x + (p.x - ultimo.x) * k / passos, ultimo.y + (p.y - ultimo.y) * k / passos);
      } else carimbar(p.x, p.y);
      ultimo = p;
      if (!rodando) { rodando = true; requestAnimationFrame(quadro); }
    }, { passive: true });
    addEventListener("pointerleave", () => { ultimo = null; });
    document.addEventListener("mouseleave", () => { ultimo = null; });
    addEventListener("resize", redimensionar);
    redimensionar();
  }
  fundoInterativo();

  window.addEventListener("hashchange", rota);
  renderLista();
  rota();
  carregarReleases();
}
