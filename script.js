import { PROGRAMAS, SITES, CONTATO } from "./programas.js";

{
  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inicial = (nome) => nome.trim().charAt(0).toUpperCase();
  // Ícone: imagem do programa; se não carregar, volta para a inicial colorida
  const icone = (p) => `<span class="icone${p.icone ? " com-imagem" : ""}" style="--cor:${esc(corDe(p))}" data-inicial="${esc(inicial(p.nome))}">${
    p.icone ? `<img src="${esc(p.icone)}" alt="" onerror="this.parentElement.classList.remove('com-imagem');this.remove()">` : ""}</span>`;
  const corDe = (p) => p.cor || (p.tipo === "gratis" ? "#0f7b0f" : "#0067c0");
  const tipoTexto = (p) => ({ gratis: "Grátis", assinatura: "Assinatura", site: "Site" }[p.tipo] || "");
  const externo = 'target="_blank" rel="noopener"';

  $("#hero-github").href = CONTATO.github;
  $("#sobre-github").href = CONTATO.github;

  /* ---------- Lista ---------- */
  function precoTexto(p) {
    if (p.tipo === "gratis") return "Grátis";
    const comPreco = (p.planos || []).filter((x) => /R\$/.test(x.preco));
    return comPreco.length ? "A partir de " + comPreco[0].preco : "Assinatura";
  }

  function botaoBaixar(p, rotulo = "Baixar") {
    if (p.download) return `<a class="btn btn-destaque" href="${esc(p.download)}" download>${rotulo}</a>`;
    if (p.github && !p._buscado) return `<span class="btn btn-destaque desativado">Buscando…</span>`;
    return `<span class="btn desativado" title="Ainda não há instalador publicado">Em breve</span>`;
  }

  function botao(p) {
    if (p.tipo === "gratis") return botaoBaixar(p);
    if (p.tipo === "site") return `<a class="btn btn-destaque" href="${esc(p.site)}" ${externo}>Acessar site</a>`;
    if (p.site) return `<a class="btn" href="${esc(p.site)}" ${externo}>Mais informações</a>`;
    return `<a class="btn" href="#${esc(p.id)}">Mais informações</a>`;
  }

  function item(p) {
    return `<li class="item">
      ${icone(p)}
      <div class="item-info">
        <h3><a href="#${esc(p.id)}">${esc(p.nome)}</a></h3>
        <p>${esc(p.resumo)}</p>
        <div class="meta"><span class="etiqueta ${esc(p.tipo)}">${tipoTexto(p)}</span><span>${esc(p.categoria)}</span>${p.versao ? `<span>Versão ${esc(p.versao)}</span>` : ""}</div>
      </div>
      <div class="item-acao">${p.tipo === "assinatura" ? `<span class="preco">${esc(precoTexto(p))}</span>` : ""}${botao(p)}</div>
    </li>`;
  }

  let filtro = "todos";
  function renderLista() {
    const termo = $("#busca").value.trim().toLowerCase();
    const itens = PROGRAMAS.filter((p) =>
      (filtro === "todos" || p.tipo === filtro) &&
      (p.nome + " " + p.resumo + " " + p.categoria).toLowerCase().includes(termo)
    );
    $("#lista").innerHTML = itens.map(item).join("");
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

  /* ---------- Sites desenvolvidos ---------- */
  function cartaoSite(s) {
    const noAr = s.status === "no-ar";
    const img = s.icone ? `<img src="${esc(s.icone)}" alt="" onerror="this.parentElement.classList.remove('com-imagem');this.remove()">` : "";
    return `<article class="site-card">
      <div class="site-topo">
        <span class="icone${s.icone ? " com-imagem" : ""}" style="--cor:#0067c0" data-inicial="${esc(inicial(s.nome))}">${img}</span>
        <span class="etiqueta ${noAr ? "no-ar" : "dev"}">${noAr ? "No ar" : "Em desenvolvimento"}</span>
      </div>
      <h3>${esc(s.nome)}</h3>
      <span class="selo">${esc(s.tipo)}</span>
      <p>${esc(s.resumo)}</p>
      <div class="tags">${(s.tecnologias || []).map((x) => `<span>${esc(x)}</span>`).join("")}</div>
      ${noAr && s.url
        ? `<a class="btn" href="${esc(s.url)}" ${externo}>Acessar site</a>`
        : `<span class="btn desativado">Em breve</span>`}
    </article>`;
  }
  $("#lista-sites").innerHTML = SITES.map(cartaoSite).join("");

  /* ---------- Página de cada programa (#id) ---------- */
  function paginaPrograma(p) {
    const ficha = [["Tipo", tipoTexto(p)], ["Categoria", p.categoria], ["Versão", p.versao], ["Tamanho", p.tamanho], ["Requisitos", p.requisitos]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");

    const acao = p.tipo === "gratis"
      ? botaoBaixar(p, "Baixar grátis")
      : `<a class="btn btn-destaque" href="${esc(p.site)}" ${externo}>${p.tipo === "site" ? "Acessar site" : "Assinar no site oficial"}</a>`;

    const planos = (p.planos || []).length
      ? `<h2 style="margin-top:36px">Planos</h2><div class="planos">${p.planos.map((x, i) => `
          <div class="plano ${i === p.planos.length - 1 ? "destaque" : ""}">
            <span>${esc(x.nome)}</span><b>${esc(x.preco)}</b><p>${esc(x.detalhe)}</p>
          </div>`).join("")}</div>`
      : "";

    return `<section class="faixa"><div class="conteudo">
      <a class="voltar" href="#programas">← Programas</a>
      <div class="prog-cabeca">
        ${icone(p)}
        <div><h1>${esc(p.nome)}</h1><p>${esc(p.resumo)}</p></div>
        ${acao}
      </div>
      <div class="prog-corpo">
        <div class="cartao">
          <p>${esc(p.descricao)}</p>
          <h3>O que ele faz</h3>
          <ul class="recursos">${(p.recursos || []).map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </div>
        <div class="cartao"><h3>Detalhes</h3><dl class="ficha">${ficha}</dl></div>
      </div>
      ${planos}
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
      document.title = "LukDev Programas";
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
    if (!$("#pagina-programa").hidden) rota();
  }

  window.addEventListener("hashchange", rota);
  renderLista();
  rota();
  carregarReleases();
}
