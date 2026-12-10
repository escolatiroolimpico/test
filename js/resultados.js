/* =========================================================
   EFTO — página de RESULTADOS
   Os números vêm de js/resultados-dados.js (constante RESULTADOS).
   Endereços (para partilhar um resultado):
     resultados.html                      → lista de provas (Troféu INBAND)
     resultados.html#bigman               → lista de provas do Troféu Big Man
     resultados.html#inband-3             → 3.ª prova do Troféu INBAND
     resultados.html#inband-3/p10/juniores → … já em Pistola 10 m, Juniores
   ========================================================= */
(() => {
const raiz = document.getElementById("res");
if (!raiz || typeof RESULTADOS === "undefined") return;

const DISC = { C10: "Carabina 10 m", P10: "Pistola 10 m" };
const DISC_CURTO = { C10: "Carabina", P10: "Pistola" };
const ORDEM_DISC = ["P10", "C10"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const pts = (v, disc) => v == null ? "—" : v.toLocaleString("pt-PT", { minimumFractionDigits: disc === "C10" ? 1 : 0, maximumFractionDigits: 1 });
const dataCurta = d => { const [a, m, dia] = d.split("-"); return `${+dia} ${MESES[m - 1]} ${a}`; };
const dataLonga = d => { const [a, m, dia] = d.split("-"); return `${+dia} de ${MESES_LONGOS[m - 1]} de ${a}`; };
const ordinal = n => n + ".º";
const seta = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const lupa = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';

/* Índices para encontrar provas depressa */
const trofeus = RESULTADOS.trofeus;
const provas = {};
trofeus.forEach(t => t.provas.forEach((p, i) => { provas[p.id] = { ...p, trofeu: t, indice: i }; }));
const atletasDe = p => new Set(p.grupos.flatMap(g => g.linhas.filter(l => !l.estado).map(l => slug(l.nome)))).size;
const ordenaGrupos = gs => [...gs].sort((a, b) => ORDEM_DISC.indexOf(a.disc) - ORDEM_DISC.indexOf(b.disc));
const vencedor = (p, disc, escalao = "Seniores") => p.grupos.find(g => g.disc === disc && g.esc === escalao)?.linhas.find(l => l.pos === 1 && !l.estado);

let trofeuAtual = trofeus[0].id;

/* ---------- LISTA DE PROVAS ---------- */
function mostraLista(idTrofeu) {
  trofeuAtual = idTrofeu;
  const t = trofeus.find(x => x.id === idTrofeu) || trofeus[0];
  const lista = [...t.provas].reverse(); // a mais recente primeiro
  raiz.innerHTML = `
    <div class="res-cabeca">
      <div>
        <span class="etiqueta">Época 2026</span>
        <h2>Escolha o troféu</h2>
      </div>
      <label class="res-procura">${lupa}<input type="search" id="procuraAtleta" placeholder="Procurar atleta em todas as provas…" autocomplete="off" aria-label="Procurar atleta pelo nome"></label>
    </div>
    <div class="res-trofeus" role="tablist" aria-label="Troféu">
      ${trofeus.map(x => `<a role="tab" href="#${x.id}" class="res-trofeu${x.id === t.id ? " ativo" : ""}" aria-selected="${x.id === t.id}">
        <b>${esc(x.nome)}</b><span>${x.provas.length} provas · ${dataCurta(x.provas[0].data).replace(/ \d{4}$/, "")} a ${dataCurta(x.provas.at(-1).data)}</span></a>`).join("")}
    </div>
    <div id="resBusca" class="res-busca" hidden></div>
    <div class="res-provas" id="resProvas">
      ${lista.map((p, i) => {
        const final = p.id.endsWith("final");
        const vP = vencedor(p, "P10"), vC = vencedor(p, "C10");
        const numero = final ? "Final" : p.nome.split(".")[0] + "<sup>ª</sup>";
        return `<a class="res-card${final ? " final" : ""} res-in" style="animation-delay:${i * 70}ms" href="#${p.id}">
          <div class="res-card-topo"><span class="res-num">${numero}</span><span class="res-data">${dataCurta(p.data)}<br>${esc(p.local)}</span></div>
          <h3>${final ? "Grande Final" : esc(p.nome)}</h3>
          <p class="res-stats"><b>${atletasDe(p)}</b> atletas · <b>${p.grupos.length}</b> classificações</p>
          <ul class="res-venc">
            ${vP ? `<li><span>Pistola · Seniores</span><em>${esc(vP.nome)}</em><b>${pts(vP.total, "P10")}</b></li>` : ""}
            ${vC ? `<li><span>Carabina · Seniores</span><em>${esc(vC.nome)}</em><b>${pts(vC.total, "C10")}</b></li>` : ""}
          </ul>
          <span class="res-ver">Ver classificação ${seta}</span>
        </a>`;
      }).join("")}
    </div>
    <p class="res-nota">Resultados enviados pela equipa de arbitragem ao Conselho de Arbitragem da Federação Portuguesa de Tiro. Encontrou um erro? <a href="contactos.html">Fale connosco</a>.</p>`;

  const campo = document.getElementById("procuraAtleta");
  campo.addEventListener("input", () => procuraAtleta(campo.value));
}

/* Procurar um atleta em todas as provas dos dois troféus */
function procuraAtleta(texto) {
  const caixa = document.getElementById("resBusca");
  const grelha = document.getElementById("resProvas");
  const q = slug(texto.trim());
  if (q.length < 3) { caixa.hidden = true; grelha.hidden = false; return; }
  const porAtleta = {};
  trofeus.forEach(t => t.provas.forEach(p => p.grupos.forEach(g => g.linhas.forEach(l => {
    if (!slug(l.nome).includes(q)) return;
    const k = slug(l.nome);
    (porAtleta[k] ||= { nome: l.nome, clube: l.clube, res: [] }).res.push({ t, p, g, l });
  }))));
  const atletas = Object.values(porAtleta).sort((a, b) => a.nome.localeCompare(b.nome, "pt"));
  grelha.hidden = true; caixa.hidden = false;
  if (!atletas.length) { caixa.innerHTML = `<p class="res-vazio">Não encontrámos nenhum atleta com “${esc(texto.trim())}”.</p>`; return; }
  caixa.innerHTML = atletas.slice(0, 12).map(a => `
    <article class="res-atleta res-in">
      <div class="res-atleta-topo"><h3>${esc(a.nome)}</h3><span>${esc(a.clube)} · ${a.res.filter(r => !r.l.estado).length} provas</span></div>
      <ul>${a.res.map(({ t, p, g, l }) => `<li><a href="#${p.id}/${g.disc.toLowerCase()}/${slug(g.esc)}">
        <span class="quando">${t.nome.replace("Troféu ", "")} · ${p.nome}</span>
        <span class="o-que">${DISC_CURTO[g.disc]} · ${g.esc}</span>
        <span class="lugar${l.pos <= 3 && !l.estado ? " m" + l.pos : ""}">${l.estado ? "Não compareceu" : ordinal(l.pos)}</span>
        <b>${pts(l.total, g.disc)}</b></a></li>`).join("")}</ul>
    </article>`).join("") + (atletas.length > 12 ? `<p class="res-vazio">Há mais ${atletas.length - 12} atletas. Escreva mais letras do nome.</p>` : "");
}

/* ---------- UMA PROVA ---------- */
function mostraProva(id, discPedida, escPedido) {
  const p = provas[id];
  const t = p.trofeu;
  trofeuAtual = t.id;
  const grupos = ordenaGrupos(p.grupos);
  const discs = [...new Set(grupos.map(g => g.disc))];
  if (p.final24) discs.push("FINAL");
  let disc = discs.includes(discPedida) ? discPedida : discs[0];
  const anterior = t.provas[p.indice - 1], seguinte = t.provas[p.indice + 1];

  raiz.innerHTML = `
    <a class="res-voltar" href="#${t.id}">← Todas as provas do ${esc(t.nome)}</a>
    <div class="res-prova-topo">
      <div>
        <span class="etiqueta">${esc(t.nome)}</span>
        <h2>${p.id.endsWith("final") ? "Grande Final" : esc(p.nome)}</h2>
        <p class="res-meta"><span>${dataLonga(p.data)}</span><span>${esc(p.local)}</span><span>${atletasDe(p)} atletas</span></p>
      </div>
      <nav class="res-setas" aria-label="Outras provas">
        ${anterior ? `<a href="#${anterior.id}" aria-label="Prova anterior: ${esc(anterior.nome)}">‹ <span>${esc(anterior.nome)}</span></a>` : `<span class="off">‹</span>`}
        ${seguinte ? `<a href="#${seguinte.id}" aria-label="Prova seguinte: ${esc(seguinte.nome)}"><span>${esc(seguinte.nome)}</span> ›</a>` : `<span class="off">›</span>`}
      </nav>
    </div>
    <div class="res-escolha">
      <div class="res-disc" role="group" aria-label="Disciplina">
        ${discs.map(d => `<button type="button" data-disc="${d}" aria-pressed="${d === disc}">${d === "FINAL" ? "Final Pistola" : DISC[d]}</button>`).join("")}
      </div>
      <div class="res-escaloes" id="resEscaloes" role="group" aria-label="Escalão"></div>
    </div>
    <div id="resCorpo"></div>`;

  const desenha = (d, escalao) => {
    disc = d;
    raiz.querySelectorAll("[data-disc]").forEach(b => b.setAttribute("aria-pressed", b.dataset.disc === d));
    const caixaEsc = document.getElementById("resEscaloes");
    const corpo = document.getElementById("resCorpo");
    if (d === "FINAL") {
      caixaEsc.innerHTML = "";
      corpo.innerHTML = desenhaFinal24(p.final24);
      history.replaceState(null, "", `#${p.id}/final`);
      return;
    }
    const dos = grupos.filter(g => g.disc === d);
    const g = dos.find(x => slug(x.esc) === slug(escalao || "")) || dos.find(x => x.esc === "Seniores") || dos[0];
    caixaEsc.innerHTML = `<span class="res-rotulo">Escalão</span>` + dos.map(x =>
      `<button type="button" class="filtro" data-esc="${esc(x.esc)}" aria-pressed="${x === g}">${esc(x.esc)} <small>${x.linhas.length}</small></button>`).join("");
    corpo.innerHTML = desenhaGrupo(g);
    history.replaceState(null, "", `#${p.id}/${d.toLowerCase()}/${slug(g.esc)}`);
    ligaTabela();
  };

  raiz.querySelector(".res-disc").addEventListener("click", e => { const b = e.target.closest("[data-disc]"); if (b) desenha(b.dataset.disc); });
  raiz.querySelector("#resEscaloes").addEventListener("click", e => { const b = e.target.closest("[data-esc]"); if (b) desenha(disc, b.dataset.esc); });
  desenha(disc, escPedido);
}

/* Pódio + tabela de um escalão */
function desenhaGrupo(g) {
  const ativos = g.linhas.filter(l => !l.estado);
  const temX = g.linhas.some(l => l.x != null);
  const nSeries = Math.max(0, ...g.linhas.map(l => l.series.length));
  const podio = [ativos.find(l => l.pos === 2), ativos.find(l => l.pos === 1), ativos.find(l => l.pos === 3)].filter(Boolean);
  const melhorSerie = Math.max(0, ...ativos.flatMap(l => l.series));
  return `
    ${podio.length ? `<div class="res-podio res-in">${podio.map(l => `
      <div class="degrau d${l.pos}">
        <span class="medalha">${l.pos}</span>
        <b class="nome">${esc(l.nome)}</b>
        <span class="clube">${esc(l.clube)}</span>
        <span class="total">${pts(l.total, g.disc)}</span>
      </div>`).join("")}</div>` : ""}
    <div class="res-tabela-topo">
      <h3>${DISC[g.disc]} · ${esc(g.esc)}</h3>
      <label class="res-procura pequena">${lupa}<input type="search" id="filtraTabela" placeholder="Procurar nesta tabela…" autocomplete="off" aria-label="Procurar atleta nesta tabela"></label>
    </div>
    <div class="res-tabela-caixa res-in">
      <table class="res-tabela">
        <thead><tr><th class="c-pos">Pos.</th><th class="c-nome">Atleta</th>${Array.from({ length: nSeries }, (_, i) => `<th class="c-s">S${i + 1}</th>`).join("")}<th class="c-tot">Total</th>${temX ? `<th class="c-x" title="Número de dez interiores (desempate)">10*</th>` : ""}</tr></thead>
        <tbody>${g.linhas.map((l, n) => `
          <tr class="atleta${n % 2 ? " par" : ""}${l.series.length ? " tem-series" : ""}${l.estado ? " nao" : ""}${l.pos <= 3 && !l.estado ? " top m" + l.pos : ""}" data-nome="${esc(slug(l.nome))}" tabindex="0" aria-expanded="false">
            <td class="c-pos"><span>${l.estado ? "—" : l.pos}</span></td>
            <td class="c-nome"><b>${esc(l.nome)}</b><small>${esc(l.clube)}</small></td>
            ${Array.from({ length: nSeries }, (_, i) => { const s = l.series[i]; return `<td class="c-s${s === melhorSerie ? " melhor" : ""}">${s == null ? "" : pts(s, g.disc)}</td>`; }).join("")}
            <td class="c-tot">${l.estado ? `<span class="dns" title="Não compareceu">Não compareceu</span>` : pts(l.total, g.disc)}</td>
            ${temX ? `<td class="c-x">${l.x ?? ""}</td>` : ""}
          </tr>${l.series.length ? `
          <tr class="series-linha${n % 2 ? " par" : ""}${l.pos <= 3 && !l.estado ? " top m" + l.pos : ""}" hidden><td colspan="${3 + nSeries + (temX ? 1 : 0)}"><div class="series-mob">
            ${l.series.map((s, i) => `<span class="${s === melhorSerie ? "melhor" : ""}"><i>S${i + 1}</i>${pts(s, g.disc)}</span>`).join("")}
            ${temX && l.x != null ? `<span class="x"><i>10*</i>${l.x}</span>` : ""}
          </div></td></tr>` : ""}`).join("")}
        </tbody>
      </table>
    </div>
    <p class="res-legenda">Cada série tem 10 tiros. ${g.disc === "C10" ? "Na carabina conta-se com décimas (máx. 10,9 por tiro). " : ""}${temX ? "<b>10*</b> = dez interiores, usados para desempatar. " : ""}<span class="so-tel">Toque num atleta para ver as séries.</span><span class="so-pc">A série mais alta do escalão está destacada.</span></p>`;
}

/* Final a 24 tiros: tiro a tiro, com eliminações */
function desenhaFinal24(f) {
  const max = Math.max(...f.linhas.map(l => l.tiros.length));
  const podio = [f.linhas[1], f.linhas[0], f.linhas[2]].filter(Boolean);
  return `
    <div class="res-podio res-in">${podio.map(l => `
      <div class="degrau d${l.pos}"><span class="medalha">${l.pos}</span><b class="nome">${esc(l.nome)}</b><span class="clube">${esc(l.clube)}</span><span class="total">${pts(l.total, "C10")}</span></div>`).join("")}</div>
    <div class="res-final-info">
      <h3>Final de Pistola 10 m</h3>
      <p>Os 8 melhores da qualificação voltaram à linha de tiro, começando do zero. Fizeram duas séries de 5 tiros e depois tiros individuais, contados com décimas. A partir daí, o último classificado foi sendo eliminado até restarem os dois finalistas, que dispararam os 24 tiros.</p>
    </div>
    <div class="res-tabela-caixa res-in">
      <table class="res-tabela res-f24">
        <thead><tr><th class="c-pos">Pos.</th><th class="c-nome">Atleta</th><th class="c-tiros">Tiros</th><th class="c-tot">Total</th></tr></thead>
        <tbody>${f.linhas.map(l => `
          <tr class="${l.pos <= 3 ? "top m" + l.pos : ""}">
            <td class="c-pos"><span>${l.pos}</span></td>
            <td class="c-nome"><b>${esc(l.nome)}</b><small>${esc(l.clube)} · ${l.tiros.length < max ? `eliminado(a) após ${l.tiros.length} tiros` : "24 tiros"}</small></td>
            <td class="c-tiros"><div class="tiros">${Array.from({ length: max }, (_, i) => {
              const v = l.tiros[i];
              return `<span class="${v == null ? "vazio" : v >= 10.5 ? "alto" : v < 9 ? "baixo" : ""}${i === 4 || i === 9 ? " corte" : ""}" title="Tiro ${i + 1}">${v == null ? "" : pts(v, "C10")}</span>`;
            }).join("")}</div></td>
            <td class="c-tot">${pts(l.total, "C10")}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="res-legenda">Tiros a verde: 10,5 ou mais. A vermelho: abaixo de 9. As linhas finas separam as duas séries iniciais de 5 tiros.</p>`;
}

/* Tabela: tocar numa linha mostra as séries (telemóvel) e procurar pelo nome */
function ligaTabela() {
  const tabela = raiz.querySelector(".res-tabela");
  if (!tabela) return;
  /* cada atleta tem por baixo uma linha escondida (.series-linha) com as séries lado a lado */
  const abre = tr => {
    if (tr?.classList.contains("series-linha")) tr = tr.previousElementSibling;
    if (!tr?.classList.contains("tem-series")) return;
    const a = tr.classList.toggle("aberto");
    tr.setAttribute("aria-expanded", a);
    tr.nextElementSibling.hidden = !a;
  };
  tabela.addEventListener("click", e => abre(e.target.closest("tbody tr")));
  tabela.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abre(e.target.closest("tbody tr")); } });
  const filtro = document.getElementById("filtraTabela");
  filtro?.addEventListener("input", () => {
    const q = slug(filtro.value.trim());
    tabela.querySelectorAll("tbody tr.atleta").forEach(tr => {
      tr.hidden = q && !tr.dataset.nome.includes(q);
      const s = tr.nextElementSibling;
      if (s?.classList.contains("series-linha")) s.hidden = tr.hidden || !tr.classList.contains("aberto");
    });
  });
}

/* ---------- ENDEREÇO (#…) → o que mostrar ---------- */
function abre(primeiraVez) {
  const [id, d, e] = decodeURIComponent(location.hash.slice(1)).split("/");
  if (provas[id]) mostraProva(id, (d || "").toUpperCase(), e);
  else mostraLista(trofeus.some(t => t.id === id) ? id : trofeuAtual);
  if (!primeiraVez) {
    const topo = raiz.getBoundingClientRect().top + scrollY - 110;
    if (scrollY > topo || id && provas[id]) scrollTo({ top: topo, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
}
addEventListener("hashchange", () => abre(false));
abre(true);
})();
