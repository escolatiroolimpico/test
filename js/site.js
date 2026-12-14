/* =========================================================
   EFTO — ficheiro partilhado por todas as páginas
   Aqui mudas o MENU, o RODAPÉ e a GALERIA.
   ========================================================= */

/* ---------- 0. NOME DA SECÇÃO DE ARTIGOS (provisório) ----------
   Muda só aqui e muda no menu, no rodapé e nos títulos das páginas.
   Outras ideias: "Blog", "Artigos", "Diário de Tiro", "Na Linha de Tiro" */
const NOME_NOTICIAS = "Notícias";

/* ---------- 1. MENU (muda aqui e muda em todas as páginas) ---------- */
const MENU = [
  ["escola.html",    "A Escola"],
  ["aulas.html",     "Horários & Preçário"],
  ["equipa.html",    "Equipa"],
  ["eventos.html",   "Eventos"],
  ["resultados.html","Resultados"],
  ["noticias.html",  NOME_NOTICIAS],
  ["galeria.html",   "Galeria"],
  ["contactos.html", "Contactos"],
];

/* ---------- 2. EQUIPA, NOTÍCIAS, PROVAS, PREÇÁRIO e PARCERIAS ----------
   Estes conteúdos vivem na pasta "dados" (ficheiros .json) e mudam-se pelo PAINEL: <endereço do site>/admin
   O "motor" que os mostra nas páginas está no fim deste ficheiro (secção CONTEÚDO DO PAINEL). */

/* ---------- 3. GALERIA (põe a foto na pasta "imagens/galeria" e escreve o nome aqui, pela ordem em que deve aparecer) ---------- */
const GALERIA = [
  "01.webp","02.webp","03.webp","04.webp","05.webp","06.webp","07.webp","08.webp",
  "09.webp","10.webp","11.webp","12.webp","13.webp","14.webp","15.webp","16.webp",
];
/* Descrição de cada foto (para quem usa leitor de ecrã e para o Google Imagens).
   Ao juntar uma foto nova, escreve aqui "nome-do-ficheiro": "o que se vê na foto". */
const GALERIA_TEXTOS = {
  "01.webp": "Postos de tiro da carreira de 10 m da EFTO, em Almada",
  "02.webp": "Atiradora de pistola 10 m a apontar ao alvo, com a treinadora ao lado",
  "03.webp": "Jovens atletas da escola de tiro olímpico no pódio, em frente ao painel da EFTO",
  "04.webp": "Alvos eletrónicos numerados da carreira de tiro de 10 m",
  "05.webp": "Atleta de carabina 10 m sorri e faz polegar para cima no posto de tiro",
  "06.webp": "Atleta da EFTO sorridente em frente ao painel da escola",
  "07.webp": "Vista da carreira de tiro da EFTO com os postos e as cadeiras do público",
  "08.webp": "Crianças da escola de tiro olímpico em frente ao painel da EFTO",
  "09.webp": "Postos de tiro com mesas e monitores da carreira de 10 m",
  "10.webp": "Atleta com troféu em frente ao painel Tiro Olímpico da EFTO",
  "11.webp": "Alvos eletrónicos de 10 m, postos 13 a 16",
  "12.webp": "Pódio de jovens atiradores com troféus numa prova na EFTO",
  "13.webp": "Atletas e público durante uma prova de tiro olímpico na EFTO",
  "14.webp": "Árbitros e atletas no dia de prova na carreira de tiro da EFTO",
  "15.webp": "Atiradores de pistola 10 m em prova na carreira da EFTO",
  "16.webp": "Carreira de tiro de 10 m da Escola de Formação de Tiro Olímpico",
};

/* ---------- Contactos (usados no rodapé e no botão WhatsApp) ---------- */
const TELEFONE = "+351 937 693 022";
const EMAIL = "escolatiroolimpico@gmail.com";
const INSTAGRAM = "https://www.instagram.com/escolatiroolimpico/";
const FACEBOOK = "https://www.facebook.com/p/Escola-de-Forma%C3%A7%C3%A3o-de-Tiro-Ol%C3%ADmpico-61560631461698/";
const YOUTUBE = "https://www.youtube.com/@escolatiroolimpico";
const MORADA = "Rua Ferreira Soares, 58<br>2810-296 Almada";
const MAPS = "https://maps.google.com/?q=Rua+Ferreira+Soares+58+2810-296+Almada";

/* =========================================================
   A partir daqui é o "motor" — normalmente não precisas mexer.
   ========================================================= */
const seta = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
let paginaAtual = location.pathname.split("/").pop() || "index.html";
if (paginaAtual.startsWith("artigo")) paginaAtual = "noticias.html"; // um artigo acende "Notícias" no menu
const telLink = "tel:" + TELEFONE.replace(/\s/g, "");
const ICONES = {
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9V7c0-1 .5-1.5 1.5-1.5H17V2h-2.8C11.3 2 10 3.8 10 6.5V9H7.5v3.5H10V22h4v-9.5h2.8L17.3 9z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5zM9.7 15.1V8.9l5.6 3.1z"/></svg>',
};

const ICONE_MENU = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
const ICONE_FECHAR = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${d}</svg>`;

/* Cabeçalho */
document.body.insertAdjacentHTML("afterbegin", `
<header id="topo">
  <div class="wrap nav">
    <a href="index.html" class="marca" aria-label="EFTO — Escola de Formação de Tiro Olímpico, página inicial">
      <img class="logo-branco" src="imagens/logos/logo-branco.webp" alt="Logótipo da Escola de Formação de Tiro Olímpico">
      <img class="logo-cor" src="imagens/logos/logo-cor.webp" alt="" aria-hidden="true">
    </a>
    <button class="burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu" id="burger">${ICONE_MENU}</button>
    <ul class="menu" id="menu">
      ${MENU.map(([url, nome]) => `<li><a href="${url}"${url === paginaAtual ? ' class="ativo" aria-current="page"' : ""}>${nome}</a></li>`).join("")}
      <li><a href="contactos.html#form" class="btn btn-pri">Aula experimental</a></li>
      <li class="menu-extra"><a href="${telLink}">${TELEFONE}</a> · <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></li>
    </ul>
  </div>
</header>`);

/* Chamada final + rodapé + WhatsApp */
const semCta = document.body.dataset.semCta !== undefined;
document.body.insertAdjacentHTML("beforeend", `
${semCta ? "" : `<section class="cta"><div class="wrap"><h2>Pronto para o<br>primeiro disparo?</h2><a class="btn" href="contactos.html#form">Marcar aula experimental ${seta}</a></div></section>`}
<footer>
  <div class="wrap">
    <div class="parceiros">
      <h4>Parceiros e apoios</h4>
      <div class="parc-lista" id="parcLista"></div>
    </div>
    <div class="rod-grid">
      <div><img class="logo-rodape" src="imagens/logos/logo-branco.webp" alt="EFTO" loading="lazy"><p>Escola de Formação de Tiro Olímpico.<br>Da iniciação à competição, em Almada.</p>
        <div class="redes"><a href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${ICONES.ig}</a><a href="${FACEBOOK}" target="_blank" rel="noopener" aria-label="Facebook">${ICONES.fb}</a><a href="${YOUTUBE}" target="_blank" rel="noopener" aria-label="YouTube">${ICONES.yt}</a></div></div>
      <div><h4>Páginas</h4><ul>${MENU.map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join("")}</ul></div>
      <div><h4>Aulas</h4><ul><li>Segunda e quarta</li><li>19:00 – 20:30</li><li>20:30 – 22:00</li></ul>
        <div class="rod-cta"><a class="btn btn-pri" href="contactos.html#form">Aula experimental</a><a class="btn btn-contorno" href="contactos.html?tipo=treino#form">Treino livre</a></div></div>
      <div><h4>Contacto</h4><ul>
        <li class="ic-linha">${ic('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>')}<a href="${telLink}">${TELEFONE}</a></li>
        <li class="ic-linha">${ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}<a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li class="ic-linha">${ic('<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>')}<a href="${MAPS}" target="_blank" rel="noopener">${MORADA}</a></li>
      </ul></div>
    </div>
    <div class="rod-fim"><span>© ${new Date().getFullYear()} EFTO — Escola de Formação de Tiro Olímpico</span><span><a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener">Livro de Reclamações</a> · <a href="privacidade.html">Privacidade e cookies</a> · <a href="privacidade.html#litigios">Resolução de litígios</a></span></div>
  </div>
</footer>
<nav class="barra-tel" aria-label="Ações rápidas">
  <a href="${telLink}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>Ligar</a>
  <a href="https://wa.me/${TELEFONE.replace(/\D/g, "")}?text=${encodeURIComponent("Olá! Gostava de marcar uma aula experimental na EFTO.")}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 0 0-10.3 18.1L0 24l6.1-1.6A12 12 0 1 0 12 0zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8z"/></svg>WhatsApp</a>
  <a href="contactos.html#form" class="destaque">Marcar aula</a>
</nav>
<a class="flutua" href="https://wa.me/${TELEFONE.replace(/\D/g, "")}?text=${encodeURIComponent("Olá! Gostava de marcar uma aula experimental na EFTO.")}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 12 2.2a9.8 9.8 0 0 1 0 19.6zM12 0a12 12 0 0 0-10.3 18.1L0 24l6.1-1.6A12 12 0 1 0 12 0z"/></svg>
</a>`);

/* Nome da secção de artigos: preenche todos os sítios marcados com data-nome-noticias */
document.querySelectorAll("[data-nome-noticias]").forEach(el => { el.textContent = NOME_NOTICIAS; });
document.title = document.title.replace("Notícias", NOME_NOTICIAS);

/* Filtros por categoria (página de notícias) */
const filtros = document.querySelectorAll(".filtro");
filtros.forEach(botao => botao.addEventListener("click", () => {
  const cat = botao.dataset.cat;
  filtros.forEach(b => b.setAttribute("aria-pressed", b === botao ? "true" : "false"));
  document.querySelectorAll("[data-cat-artigo]").forEach(art => {
    art.hidden = cat !== "todas" && art.dataset.catArtigo !== cat;
  });
}));

/* Botões de partilha (página de artigo) */
const partilha = document.querySelector(".partilha");
/* (volta a ser chamada quando o artigo acaba de carregar, para usar o título certo) */
function atualizaPartilha() {
  const url = encodeURIComponent(location.href), titulo = encodeURIComponent(document.title);
  partilha.querySelector("[data-rede=fb]").href = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  partilha.querySelector("[data-rede=wa]").href = `https://wa.me/?text=${titulo}%20${url}`;
}
if (partilha) {
  atualizaPartilha();
  const copiar = partilha.querySelector("[data-rede=link]");
  copiar.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); copiar.setAttribute("aria-label", "Link copiado"); copiar.classList.add("ok"); }
    catch (e) { prompt("Copie o link:", location.href); }
  });
}

/* Cabeçalho fica sólido ao descer (ou com o menu aberto) */
const topo = document.getElementById("topo");
const menu = document.getElementById("menu");
const burger = document.getElementById("burger");
const aoDescer = () => topo.classList.toggle("solido", scrollY > 40 || menu.classList.contains("aberto"));
aoDescer(); addEventListener("scroll", aoDescer, { passive: true });

/* Menu do telemóvel: abre/fecha no botão ☰/✕, ao escolher uma página, com a tecla Esc ou ao alargar o ecrã */
const abrirMenu = abrir => {
  menu.classList.toggle("aberto", abrir);
  burger.setAttribute("aria-expanded", abrir);
  burger.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  burger.innerHTML = abrir ? ICONE_FECHAR : ICONE_MENU;
  aoDescer();
};
burger.onclick = () => abrirMenu(!menu.classList.contains("aberto"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => abrirMenu(false)));
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("aberto")) { abrirMenu(false); burger.focus(); } });
matchMedia("(min-width:1201px)").addEventListener("change", e => { if (e.matches) abrirMenu(false); });

/* Visualizador de fotos (ecrã inteiro com setas). Serve a Galeria e as galerias das notícias.
   ligaVisualizador(caixa, fotos): os botões com data-i dentro da caixa abrem a foto n.º i da lista "fotos" (caminhos completos). */
function ligaVisualizador(caixa, fotos) {
  if (!document.getElementById("lb")) {
    document.body.insertAdjacentHTML("beforeend", `<div class="lightbox" id="lb" role="dialog" aria-label="Fotografia ampliada"><button class="lb-btn lb-fechar" id="lbX" aria-label="Fechar">×</button><button class="lb-btn lb-ant" id="lbA" aria-label="Anterior">‹</button><img id="lbImg" alt=""><button class="lb-btn lb-seg" id="lbS" aria-label="Seguinte">›</button></div>`);
    const lb = document.getElementById("lb");
    const fecha = () => lb.classList.remove("aberto");
    document.getElementById("lbX").onclick = fecha;
    document.getElementById("lbA").onclick = () => lb.mostra(-1);
    document.getElementById("lbS").onclick = () => lb.mostra(+1);
    lb.addEventListener("click", e => { if (e.target === lb) fecha(); });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("aberto")) return;
      if (e.key === "Escape") fecha();
      if (e.key === "ArrowLeft") lb.mostra(-1);
      if (e.key === "ArrowRight") lb.mostra(+1);
    });
  }
  const lb = document.getElementById("lb"), lbImg = document.getElementById("lbImg");
  caixa.addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    let atual = +b.dataset.i;
    const abre = () => { lbImg.src = fotos[atual]; lb.classList.add("aberto"); };
    lb.mostra = passo => { atual = (atual + passo + fotos.length) % fotos.length; abre(); };
    abre();
  });
}

/* Galeria
   - página Galeria: mostra todas as fotos
   - página inicial (class "gal-mini"): mostra só as primeiras (data-limite) em miniatura + um quadrado "Ver mais"
   O visualizador deixa sempre passar por TODAS as fotos com as setas. */
const gal = document.getElementById("gal");
if (gal) {
  const fotos = GALERIA;
  const limite = +gal.dataset.limite || fotos.length;
  const mini = gal.classList.contains("gal-mini");
  gal.innerHTML = fotos.slice(0, limite).map((f, i) => `<button data-i="${i}" class="rv" aria-label="Ampliar fotografia ${i + 1}"><img loading="lazy" src="imagens/galeria/${f}" alt="${GALERIA_TEXTOS[f] || `Fotografia da EFTO ${i + 1}`}"></button>`).join("")
    + (mini ? `<a class="gal-mais rv" href="galeria.html" style="background-image:url(imagens/galeria/${fotos[limite % fotos.length]})"><span><b>Ver mais</b>${fotos.length} fotos →</span></a>` : "");
  ligaVisualizador(gal, fotos.map(f => "imagens/galeria/" + f));
}

/* Formulário: envia o pedido DIRETAMENTE para o email da escola.
   Usa o serviço gratuito Web3Forms (web3forms.com). A chave abaixo é PÚBLICA
   (foi feita para ficar no site): só diz ao Web3Forms para que email enviar.
   Para mudar o email de destino, entra-se em web3forms.com com o email da escola.
   Anti-spam: (1) caixa-armadilha "botcheck" invisível — se vier marcada é um robô;
   (2) quem envia menos de 3 segundos depois de abrir a página também é robô.
   Aos robôs mostramos "enviado" mas não enviamos nada. */
const WEB3FORMS_CHAVE = "bceb642d-f960-4e29-8589-4fb54b8364b0";
const form = document.getElementById("form");
const formAbertoEm = Date.now();

/* MARCAÇÃO COM CALENDÁRIO (aula experimental com vagas em tempo real)
   AGENDA_URL = link da implementação "API do site" do Google Apps Script (acaba em /exec).
   Vazio = o calendário fica desligado e a aula experimental volta ao pedido simples por email.
   Se o calendário não conseguir carregar (sem internet, Google em baixo…), também volta ao pedido simples.
   Para testar no computador: http://localhost:8790/contactos.html?agenda=teste (servidor de testes). */
let AGENDA_URL = "";
if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && new URLSearchParams(location.search).get("agenda") === "teste") AGENDA_URL = "/api-teste";
let AGENDA_ATIVA = !!(AGENDA_URL && form);
const agendaEmUso = () => AGENDA_ATIVA && tipoPedido === "aula";
const agenda = { mapa: {}, meses: [], mes: 0, dia: null, turno: null, hoje: null }; // estado do calendário
let mudaTipo = () => {};

/* Formulário com 2 tipos de pedido: "Aula experimental" ou "Treino livre".
   O link contactos.html?tipo=treino#form abre logo no treino livre
   (o link antigo ?tipo=atleta continua a funcionar).
   msgObrig = se a mensagem é obrigatória nesse tipo de pedido. */
const TIPOS = {
  aula:   { titulo: "Pedido de aula experimental", assunto: "Novo pedido de aula experimental", msgObrig: true,
            tituloAgenda: "Marcar aula experimental",
            msg: "Idade, experiência anterior, dúvidas…",
            ok: "Entraremos em contacto consigo muito em breve para marcar a sua aula experimental." },
  treino: { titulo: "Pedido de treino livre",      assunto: "Novo pedido de treino livre",      msgObrig: false,
            msg: "Disciplina (carabina/pistola), dias em que gostaria de treinar, dúvidas…",
            ok: "Recebemos o seu pedido de treino livre. Entraremos em contacto consigo muito em breve." },
};
const tipoUrl = new URLSearchParams(location.search).get("tipo");
let tipoPedido = tipoUrl === "treino" || tipoUrl === "atleta" ? "treino" : "aula";

/* Mensagens de erro de cada campo obrigatório */
const ERROS = {
  nome:      "Indique o seu nome e apelido.",
  tel:       "Indique o seu número de telefone.",
  email:     "Indique o seu email.",
  federacao: "Indique o seu número de atleta da Federação.",
  msg:       "Escreva uma mensagem.",
  consent:   "Tem de aceitar a Política de Privacidade para enviarmos o pedido.",
};
/* Devolve o texto do erro de um campo, ou "" se estiver bem preenchido */
const erroDe = campo => {
  if (campo.disabled) return "";
  const v = campo.type === "checkbox" ? (campo.checked ? "x" : "") : campo.value.trim();
  if (campo.required && !v) return ERROS[campo.name] || "Preencha este campo.";
  if (!v) return "";
  if (campo.name === "nome" && v.split(/\s+/).length < 2) return "Indique o nome e também o apelido.";
  if (campo.name === "tel" && v.replace(/\D/g, "").length < 9) return "Indique um número de telefone válido (pelo menos 9 dígitos).";
  if (campo.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Indique um email válido (ex.: nome@exemplo.pt).";
  return "";
};
/* Mostra (ou apaga) a mensagem de erro por baixo do campo */
const mostraErro = (campo, texto) => {
  /* o erro fica dentro do campo, por baixo da caixa; na caixa de aceitar fica por baixo da frase */
  const caixa = campo.closest("label");
  const fora = caixa.classList.contains("consent");
  let p = fora ? caixa.nextElementSibling : caixa.querySelector(".erro-campo");
  const existe = p && p.classList.contains("erro-campo");
  if (!existe && !texto) return; // sem erro e sem caixa: não há nada a fazer
  if (!existe) {
    p = document.createElement("span");
    p.className = "erro-campo"; p.id = "erro-" + campo.name;
    fora ? caixa.after(p) : caixa.append(p);
    campo.setAttribute("aria-describedby", p.id);
  }
  p.textContent = texto;
  campo.toggleAttribute("aria-invalid", !!texto);
};
const camposObrig = () => [...form.querySelectorAll("[required]")];

if (form) {
  form.insertAdjacentHTML("afterbegin", `<div class="form-tipo" role="group" aria-label="Tipo de pedido">
    <button type="button" data-tipo="aula">Aula experimental</button><button type="button" data-tipo="treino">Treino livre</button></div>`);
  mudaTipo = t => {
    tipoPedido = t;
    const comAgenda = agendaEmUso();
    form.querySelectorAll("[data-tipo]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tipo === t));
    form.querySelector("h3").textContent = comAgenda ? TIPOS.aula.tituloAgenda : TIPOS[t].titulo;
    /* na aula experimental: com calendário, os dados pessoais só aparecem depois de escolher o dia */
    form.classList.toggle("aguarda-dia", comAgenda && !agenda.dia);
    form.querySelector("button[type=submit]").firstChild.textContent = comAgenda ? "Marcar aula " : "Enviar pedido ";
    /* mostra só os campos deste tipo; os escondidos ficam desligados (não são validados nem enviados) */
    const ativos = t === "aula" ? ["aula", comAgenda ? "agenda" : "pedido"] : [t];
    form.querySelectorAll("[data-so]").forEach(bloco => {
      const ativo = ativos.includes(bloco.dataset.so);
      bloco.hidden = !ativo;
      bloco.querySelectorAll("input,select,textarea").forEach(c => { c.disabled = !ativo; if (!ativo) mostraErro(c, ""); });
    });
    /* a mensagem é obrigatória no pedido de aula experimental e opcional no treino livre e na marcação com calendário */
    const msg = form.querySelector("textarea[name=msg]");
    const msgObrig = TIPOS[t].msgObrig && !comAgenda;
    msg.placeholder = TIPOS[t].msg;
    msg.required = msgObrig;
    form.querySelector(".rotulo-msg").innerHTML = msgObrig
      ? 'Mensagem <span class="obrig">*</span>' : 'Mensagem <small class="opc">(opcional)</small>';
    mostraErro(msg, "");
    atualizaBotao();
  };
  form.querySelector(".form-tipo").addEventListener("click", e => { const b = e.target.closest("[data-tipo]"); if (b) mudaTipo(b.dataset.tipo); });
  mudaTipo(tipoPedido);
  /* sempre que algo muda: o erro desaparece logo quando o campo é corrigido,
     e o botão "Enviar pedido" liga/desliga conforme os obrigatórios */
  const aoMudar = e => {
    if (e.target.hasAttribute("aria-invalid")) mostraErro(e.target, erroDe(e.target));
    atualizaBotao();
  };
  form.addEventListener("input", aoMudar);
  form.addEventListener("change", aoMudar);
  /* ao sair de um campo obrigatório mal preenchido, mostra o erro por baixo dele */
  form.addEventListener("focusout", e => { if (e.target.required) mostraErro(e.target, erroDe(e.target)); });
}

/* O botão "Enviar pedido" só fica disponível quando todos os campos obrigatórios estão bem preenchidos.
   Enquanto não estiverem, aparece por baixo a nota "Preencha os campos obrigatórios…". */
function atualizaBotao() {
  const botao = form.querySelector("button[type=submit]");
  if (botao.dataset.aEnviar) return; // durante o envio, o botão fica desligado
  const falta = camposObrig().some(c => erroDe(c)) || (agendaEmUso() && !agenda.turno);
  botao.disabled = falta;
  document.getElementById("faltaPreencher").innerHTML = agendaEmUso() && !agenda.turno
    ? "Escolha o dia e o turno no calendário." : 'Preencha os campos obrigatórios (<span class="obrig">*</span>) para enviar o pedido.';
  document.getElementById("faltaPreencher").hidden = !falta;
}

if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  /* 1.º verifica os campos obrigatórios; se algum falhar, mostra o erro e não envia */
  let primeiroErro = null;
  camposObrig().forEach(c => {
    const texto = erroDe(c);
    mostraErro(c, texto);
    if (texto && !primeiroErro) primeiroErro = c;
  });
  if (primeiroErro) { primeiroErro.focus(); return; }

  const d = new FormData(form);
  /* proteção contra robôs de spam (ver explicação lá em cima) */
  if (d.get("botcheck") || Date.now() - formAbertoEm < 3000) { form.reset(); mostraSucesso(); return; }
  if (agendaEmUso()) return marcaAula(d);
  const extra = tipoPedido === "aula"
    ? { "Disponibilidade": d.getAll("disp").join(", ") || "(não indicada)" }
    : { "Número de atleta (Federação)": d.get("federacao").trim(), "Clube": d.get("clube")?.trim() || "(não indicado)" };
  const botao = form.querySelector("button[type=submit]");
  const estado = document.getElementById("estadoForm");
  botao.disabled = true; botao.dataset.aEnviar = "1"; botao.dataset.txt = botao.innerHTML; botao.textContent = "A enviar…";
  estado.className = "estado"; estado.textContent = "";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_CHAVE,
        subject: `${TIPOS[tipoPedido].assunto} — ${d.get("nome").trim()}`,
        from_name: "Site EFTO",
        replyto: d.get("email").trim(),
        botcheck: false,
        "Tipo de pedido": TIPOS[tipoPedido].titulo,
        "Nome e apelido": d.get("nome").trim(),
        "Telefone": d.get("tel").trim(),
        "Email": d.get("email").trim(),
        ...extra,
        "Mensagem": d.get("msg").trim() || "(sem mensagem)",
      }),
    });
    const res = await r.json().catch(() => ({}));
    if (!r.ok || res.success === "false" || res.success === false) throw new Error(res.message || "erro");
    form.reset();
    mostraSucesso();
  } catch (err) {
    estado.className = "estado erro";
    estado.innerHTML = `Não foi possível enviar agora. Ligue-nos para o <a href="${telLink}">${TELEFONE}</a> ou escreva para <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
  } finally {
    botao.innerHTML = botao.dataset.txt; delete botao.dataset.aEnviar;
    atualizaBotao(); // depois de enviar o formulário fica vazio, por isso o botão volta a ficar desligado
  }
});

/* Mensagem de sucesso: o formulário dá lugar a uma caixa verde com "Pedido enviado!"
   e um botão para enviar outro pedido. */
function mostraSucesso(titulo, texto) {
  let caixa = form.querySelector(".form-sucesso");
  if (!caixa) {
    form.insertAdjacentHTML("beforeend", `<div class="form-sucesso" role="status" aria-live="polite">
      <span class="sucesso-icone" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      <h3 tabindex="-1"></h3><p></p>
      <button type="button" class="btn btn-sec">Enviar outro pedido</button></div>`);
    caixa = form.querySelector(".form-sucesso");
    caixa.querySelector("button").addEventListener("click", () => {
      form.classList.remove("enviado");
      form.querySelector("input[name=nome]").focus();
    });
  }
  caixa.querySelector("h3").textContent = titulo || "Pedido enviado!";
  caixa.querySelector("button").textContent = titulo ? "Marcar outra aula" : "Enviar outro pedido";
  caixa.querySelector("p").textContent = texto || TIPOS[tipoPedido].ok;
  document.getElementById("estadoForm").textContent = "";
  form.classList.add("enviado");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  caixa.querySelector("h3").focus({ preventScroll: true });
}

/* ---------- CALENDÁRIO DE MARCAÇÃO ----------
   Lê as vagas do Google Apps Script (?acao=vagas) e desenha um mês de cada vez:
   verde = dia com vaga, cinzento = cheio, o resto fica desligado.
   Ao escolher o dia aparecem os turnos e os dados pessoais; ao marcar, o servidor
   confirma a vaga (se entretanto encheu, recusa) e envia o email de confirmação. */
const AG_MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const AG_DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const doisDig = n => String(n).padStart(2, "0");
const partesData = iso => iso.split("-").map(Number);
const diaSemanaDe = iso => { const [a, m, d] = partesData(iso); return new Date(Date.UTC(a, m - 1, d)).getUTCDay(); };
const dataPorExtenso = iso => { const [a, m, d] = partesData(iso); return `${AG_DIAS[diaSemanaDe(iso)]}, ${d} de ${AG_MESES[m - 1]}`; };
const estadoDia = info => !info ? "sem" : info.turnos.some(t => t.estado === "livre") ? "livre" : info.turnos.some(t => t.estado === "cheio") ? "cheio" : "sem";

async function carregaAgenda(manterDia) {
  const cal = document.getElementById("cal");
  cal.setAttribute("aria-busy", "true");
  try {
    const r = await fetch(AGENDA_URL + (AGENDA_URL.includes("?") ? "&" : "?") + "acao=vagas", { cache: "no-store" });
    const res = await r.json();
    if (!res.ok) throw new Error("sem dados");
    agenda.hoje = res.hoje;
    agenda.mapa = {};
    res.dias.forEach(d => { agenda.mapa[d.data] = d; });
    /* meses a mostrar: do mês de hoje até ao último mês com aulas */
    const ultimo = res.dias.length ? res.dias[res.dias.length - 1].data : res.hoje;
    const [a0, m0] = partesData(res.hoje), [a1, m1] = partesData(ultimo);
    agenda.meses = [];
    for (let a = a0, m = m0; a < a1 || (a === a1 && m <= m1); m === 12 ? (a++, m = 1) : m++) agenda.meses.push([a, m]);
    if (!manterDia || estadoDia(agenda.mapa[agenda.dia]) !== "livre") { agenda.dia = null; agenda.turno = null; }
    if (agenda.turno && (agenda.mapa[agenda.dia].turnos.find(t => t.turno === agenda.turno) || {}).estado !== "livre") agenda.turno = null;
    /* abre no mês do dia escolhido, ou no 1.º mês com vagas */
    const alvo = agenda.dia || res.dias.map(d => d.data).find(d => estadoDia(agenda.mapa[d]) === "livre");
    agenda.mes = Math.max(0, alvo ? agenda.meses.findIndex(([a, m]) => alvo.startsWith(`${a}-${doisDig(m)}`)) : 0);
    desenhaCalendario();
    desenhaTurnos();
  } catch (err) {
    /* não foi possível ler as vagas: volta ao pedido simples por email (a escola liga a marcar) */
    AGENDA_ATIVA = false;
    mudaTipo(tipoPedido);
  } finally {
    cal.removeAttribute("aria-busy");
  }
}

function desenhaCalendario() {
  const [a, m] = agenda.meses[agenda.mes];
  document.getElementById("calTitulo").textContent = `${AG_MESES[m - 1]} ${a}`;
  document.querySelector('.cal-nav[data-mes="-1"]').disabled = agenda.mes === 0;
  document.querySelector('.cal-nav[data-mes="1"]').disabled = agenda.mes === agenda.meses.length - 1;
  const vazios = (new Date(Date.UTC(a, m - 1, 1)).getUTCDay() + 6) % 7; // a semana começa à segunda
  const nDias = new Date(Date.UTC(a, m, 0)).getUTCDate();
  let html = "<span></span>".repeat(vazios);
  for (let d = 1; d <= nDias; d++) {
    const iso = `${a}-${doisDig(m)}-${doisDig(d)}`;
    const info = agenda.mapa[iso], est = estadoDia(info);
    const livres = info ? info.turnos.reduce((n, t) => n + t.livres, 0) : 0;
    const rotulo = `${dataPorExtenso(iso)}: ` + (est === "livre" ? `${livres} ${livres === 1 ? "vaga" : "vagas"}` : est === "cheio" ? "cheio" : "sem aulas");
    html += `<button type="button" class="cal-dia ${est}${iso === agenda.hoje ? " hoje" : ""}" data-dia="${iso}" aria-label="${rotulo}" ` +
            `aria-pressed="${iso === agenda.dia}"${est === "livre" ? "" : " disabled"}>${d}</button>`;
  }
  document.getElementById("calGrelha").innerHTML = html;
}

function desenhaTurnos() {
  form.classList.toggle("aguarda-dia", agendaEmUso() && !agenda.dia);
  const info = agenda.mapa[agenda.dia];
  document.getElementById("agDiaEscolhido").textContent = agenda.dia ? dataPorExtenso(agenda.dia) : "";
  document.getElementById("agTurnosLista").innerHTML = !info ? "" : info.turnos.map(t => {
    const txt = t.estado === "livre" ? `${t.livres} ${t.livres === 1 ? "vaga livre" : "vagas livres"}` : t.estado === "cheio" ? "Cheio" : "Indisponível";
    return `<button type="button" class="ag-turno ${t.estado}" data-turno="${esc(t.turno)}" aria-pressed="${t.turno === agenda.turno}"${t.estado === "livre" ? "" : " disabled"}>` +
           `<b>${esc(t.turno)}</b><small>${txt}</small></button>`;
  }).join("");
  if (form.querySelector("button[type=submit]")) atualizaBotao();
}

if (AGENDA_ATIVA) {
  document.getElementById("calGrelha").addEventListener("click", e => {
    const b = e.target.closest("[data-dia]");
    if (!b || b.disabled) return;
    agenda.dia = b.dataset.dia;
    /* se só houver um turno livre, fica logo escolhido */
    const livres = agenda.mapa[agenda.dia].turnos.filter(t => t.estado === "livre");
    agenda.turno = livres.length === 1 ? livres[0].turno : null;
    desenhaCalendario();
    desenhaTurnos();
    document.getElementById("estadoForm").textContent = "";
    document.getElementById("agTurnos").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("cal").addEventListener("click", e => {
    const b = e.target.closest(".cal-nav");
    if (!b || b.disabled) return;
    agenda.mes = Math.min(agenda.meses.length - 1, Math.max(0, agenda.mes + Number(b.dataset.mes)));
    desenhaCalendario();
  });
  document.getElementById("agTurnosLista").addEventListener("click", e => {
    const b = e.target.closest("[data-turno]");
    if (!b || b.disabled) return;
    agenda.turno = b.dataset.turno;
    desenhaTurnos();
  });
  carregaAgenda();
}

/* Envia a marcação ao Google Apps Script. O servidor volta a confirmar a vaga. */
async function marcaAula(d) {
  const botao = form.querySelector("button[type=submit]");
  const estado = document.getElementById("estadoForm");
  botao.disabled = true; botao.dataset.aEnviar = "1"; botao.dataset.txt = botao.innerHTML; botao.textContent = "A marcar…";
  estado.className = "estado"; estado.textContent = "";
  const email = d.get("email").trim();
  try {
    /* enviado como texto simples: assim o navegador não precisa de pedir autorização prévia ao Google */
    const r = await fetch(AGENDA_URL, { method: "POST", body: JSON.stringify({
      acao: "marcar", nome: d.get("nome").trim(), email, telefone: d.get("tel").trim(),
      mensagem: d.get("msg").trim(), data: agenda.dia, turno: agenda.turno,
      consent: !!d.get("consent"), botcheck: !!d.get("botcheck"), t: Date.now() - formAbertoEm,
    }) });
    const res = await r.json();
    if (res.ok) {
      const [ini, fim] = agenda.turno.split("–");
      form.reset();
      mostraSucesso("Aula marcada!", `Esperamos por si na ${dataPorExtenso(agenda.dia)}, das ${ini} às ${fim}. Enviámos a confirmação para ${email}.`);
      carregaAgenda(); // a vaga desce logo no calendário
    } else {
      estado.className = "estado erro";
      estado.textContent = res.mensagem || "Não foi possível marcar.";
      if (["cheio", "fechado", "passado"].includes(res.erro)) await carregaAgenda(true);
    }
  } catch (err) {
    estado.className = "estado erro";
    estado.innerHTML = `Não foi possível marcar agora. Ligue-nos para o <a href="${telLink}">${TELEFONE}</a> ou escreva para <a href="mailto:${EMAIL}">${EMAIL}</a>.`;
  } finally {
    botao.innerHTML = botao.dataset.txt; delete botao.dataset.aEnviar;
    atualizaBotao();
  }
}

/* ---------- COOKIES (só o mapa do Google) ----------
   O site não usa cookies próprios nem estatísticas. A única coisa de terceiros
   é o mapa do Google em Contactos: só carrega depois de a pessoa carregar em
   "Mostrar mapa". Por isso não há aviso de cookies em todas as páginas.
   "todos" = autorizou o mapa (mesmo valor de antes, para quem já tinha aceitado).
   Se um dia juntar Google Analytics, pixel do Facebook, etc., o aviso tem de voltar. */
const CHAVE = "efto-cookies";
const lerEscolha = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
const guardarEscolha = v => { try { v ? localStorage.setItem(CHAVE, v) : localStorage.removeItem(CHAVE); } catch {} };

function aplicarCookies() {
  const ok = lerEscolha() === "todos";
  document.querySelectorAll("[data-mapa]").forEach(box => {
    if (ok && !box.querySelector("iframe")) {
      // mapa fixo: um toque abre o Google Maps com a morada (não muda o marcador)
      box.innerHTML = `<div class="mapa-fixo"><iframe class="mapa" loading="lazy" title="Mapa da EFTO" src="${box.dataset.mapa}" tabindex="-1"></iframe><a class="mapa-abrir" href="${MAPS}" target="_blank" rel="noopener" aria-label="Abrir a morada da EFTO no Google Maps"><span>Abrir no Google Maps ↗</span></a></div>`;
    } else if (!ok) {
      box.innerHTML = `<div class="mapa-bloq"><p>O mapa do Google usa cookies de terceiros. <a href="privacidade.html#cookies">Saber mais</a></p><button type="button" class="btn btn-sec" data-aceitar-mapa>Mostrar mapa</button></div>`;
    }
  });
  const estado = document.getElementById("estadoMapa");
  if (estado) estado.textContent = ok ? "Neste momento: o mapa está autorizado neste dispositivo." : "Neste momento: o mapa não está autorizado neste dispositivo.";
}
document.addEventListener("click", e => {
  if (e.target.closest("[data-aceitar-mapa]")) { guardarEscolha("todos"); aplicarCookies(); }
  if (e.target.closest("[data-retirar-mapa]")) { guardarEscolha(null); aplicarCookies(); }
});
aplicarCookies();

/* ---------- ANIMAÇÕES AO FAZER SCROLL ----------
   Só usam opacidade e movimento (o mais leve para o browser). Cada elemento anima uma única vez. */
const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

// títulos e textos de introdução das secções também aparecem com fade
document.querySelectorAll(".sec .wrap > .etiqueta, .sec .wrap > h2, .sec .wrap > .lead, .sec-topo, .topo-pag .wrap > *")
  .forEach(el => { if (!el.closest(".rv")) el.classList.add("rv"); });
// blocos de duas colunas: um entra pela esquerda e o outro pela direita
document.querySelectorAll(".duas-col > .rv:first-child").forEach(el => el.classList.add("rv-esq"));
document.querySelectorAll(".duas-col > .rv:last-child:not(:first-child), .inclusivo-fotos").forEach(el => el.classList.add("rv-dir"));
// grelhas de cartões: aparecem em cascata, um a seguir ao outro
document.querySelectorAll(".passos, .art-grid, .ev-grid, .perfis, .precos, .equipa-grid, .gal, .valores, .ct-info").forEach(g =>
  [...g.children].forEach((c, i) => { c.classList.add("rv"); c.style.transitionDelay = Math.min(i % 8, 5) * 90 + "ms"; }));
// cabeçalho das subpáginas: em cascata
document.querySelectorAll(".topo-pag .wrap > .rv").forEach((el, i) => { el.style.transitionDelay = i * 100 + "ms"; });

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  el.classList.add("on"); io.unobserve(el);
  setTimeout(() => { el.style.transitionDelay = ""; }, 1400); // depois de aparecer, o hover reage sem atraso
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".rv").forEach(el => semMovimento ? el.classList.add("on") : io.observe(el));

/* =========================================================
   CONTEÚDO DO PAINEL (/admin)
   As notícias, provas, equipa, preçário e parcerias estão em dados/*.json.
   O painel muda esses ficheiros; aqui são lidos e mostrados com o aspeto de sempre.
   ========================================================= */
/* lê um ficheiro de dados (no-cache = pergunta sempre ao servidor se há versão nova) */
const lerDados = nome => fetch(`dados/${nome}.json`, { cache: "no-cache" })
  .then(r => { if (!r.ok) throw new Error(`dados/${nome}.json: ${r.status}`); return r.json(); });
const avisaErro = e => console.warn("EFTO — não foi possível carregar o conteúdo:", e);

/* escreve texto em segurança dentro do HTML */
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Caminho de uma imagem ou ficheiro. O painel guarda "/imagens/painel/foto.webp": tiramos a "/" do início
   para funcionar tanto em escolatiroolimpico.github.io/test como em escolatiroolimpico.pt.
   Um nome sem pasta (ex.: "foto.webp") fica dentro da pasta indicada. */
const caminho = (p, pasta = "") => {
  p = String(p || "").trim();
  if (!p) return "";
  if (/^(javascript|data|vbscript):/i.test(p)) return "#";
  if (/^([a-z]+:|\/\/|#)/i.test(p)) return p;
  return p.includes("/") || p.includes("#") || p.includes(".html") ? p.replace(/^\/+/, "") : pasta + p;
};
const externo = u => /^(https?:)?\/\//i.test(u) ? ' target="_blank" rel="noopener"' : "";
const slug = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* Datas: o painel guarda "2026-09-19" */
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const lerData = d => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ""); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
const dataCurta = d => { const x = lerData(d); return x ? `${x.getDate()} ${MESES[x.getMonth()].slice(0, 3)} ${x.getFullYear()}` : "[data]"; };
const dataLonga = d => { const x = lerData(d); return x ? `${x.getDate()} de ${MESES[x.getMonth()]} de ${x.getFullYear()}` : "[data]"; };
const hora = h => (String(h || "").match(/^\d{1,2}:\d{2}/) || [""])[0];

/* Texto das notícias (Markdown) → HTML, com as mesmas peças dos artigos:
   ## Título  ·  > Citação (linha "— Nome" = autor)  ·  ![descrição](foto "legenda")  ·  **negrito**  ·  *itálico*  ·  [link](endereço)  ·  listas com "-" ou "1." */
function linhaMd(t) {
  t = esc(t).replace(/\\([\\`*_{}\[\]()#+\-.!>~|])/g, (_, c) => "&#" + c.charCodeAt(0) + ";");
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => {
    const u = caminho(url.replace(/&amp;/g, "&"));
    return `<a href="${esc(u)}"${externo(u)}>${txt}</a>`;
  });
  return t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
          .replace(/(^|[^*\w])\*(?=\S)(.+?)\*(?![*\w])/g, "$1<i>$2</i>")
          .replace(/(?: {2,}|\\)\n/g, "<br>").replace(/\n/g, " ");
}
function md(texto) {
  let primeiroP = true;
  return String(texto || "").replace(/\r/g, "").trim().split(/\n\s*\n/).map(bloco => {
    bloco = bloco.trim();
    const linhas = bloco.split("\n");
    const tit = /^(#{1,4})\s+(.*)$/.exec(bloco);
    if (tit && linhas.length === 1) return tit[1].length <= 2 ? `<h2>${linhaMd(tit[2])}</h2>` : `<h3>${linhaMd(tit[2])}</h3>`;
    const img = /^!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)$/.exec(bloco);
    if (img) return `<figure><img loading="lazy" src="${esc(caminho(img[2]))}" alt="${esc(img[1])}">${img[3] ? `<figcaption>${esc(img[3])}</figcaption>` : ""}</figure>`;
    if (linhas.every(l => l.startsWith(">"))) {
      const ls = linhas.map(l => l.replace(/^>\s?/, "")).filter(l => l.trim());
      const autor = ls.length > 1 && /^(—|--|–)\s*/.test(ls[ls.length - 1]) ? ls.pop() : "";
      return `<blockquote>${ls.map(l => `<p>${linhaMd(l)}</p>`).join("")}${autor ? `<cite>— ${linhaMd(autor.replace(/^(—|--|–)\s*/, ""))}</cite>` : ""}</blockquote>`;
    }
    if (linhas.every(l => /^[-*+]\s/.test(l))) return `<ul>${linhas.map(l => `<li>${linhaMd(l.replace(/^[-*+]\s/, ""))}</li>`).join("")}</ul>`;
    if (linhas.every(l => /^\d+[.)]\s/.test(l))) return `<ol>${linhas.map(l => `<li>${linhaMd(l.replace(/^\d+[.)]\s/, ""))}</li>`).join("")}</ol>`;
    const cls = primeiroP ? ' class="intro"' : ""; primeiroP = false;
    return `<p${cls}>${linhaMd(bloco)}</p>`;
  }).join("\n");
}

/* Mostra com animação os blocos que acabaram de chegar (como o resto da página) */
const GRELHAS = ".art-grid, .ev-grid, .equipa-grid, .ev-lista";
function anima(raiz) {
  [raiz, ...raiz.querySelectorAll(GRELHAS)].filter(g => g.matches(GRELHAS)).forEach(g =>
    [...g.children].forEach((c, i) => { c.classList.add("rv"); c.style.transitionDelay = Math.min(i % 8, 5) * 90 + "ms"; }));
  [raiz, ...raiz.querySelectorAll(".rv:not(.on)")].filter(el => el.matches(".rv:not(.on)"))
    .forEach(el => semMovimento ? el.classList.add("on") : io.observe(el));
}

/* ---------- PARCERIAS (rodapé de todas as páginas) ---------- */
const parcLista = document.getElementById("parcLista");
lerDados("parcerias").then(d => {
  parcLista.innerHTML = (d.parcerias || []).map(p => {
    const nome = esc(p.nome), dica = esc(p.descricao ? `${p.nome} — ${p.descricao}` : p.nome);
    if (!p.logo) return `<span class="parc parc-vazio" title="${dica}">${nome}</span>`;
    const img = `<img src="${esc(caminho(p.logo, "imagens/parceiros/"))}" alt="${nome}" loading="lazy">`;
    return p.link
      ? `<a class="parc" href="${esc(caminho(p.link))}" target="_blank" rel="noopener" title="${dica} (abre noutro separador)">${img}</a>`
      : `<span class="parc" title="${dica}">${img}</span>`;
  }).join("");
}).catch(avisaErro);

/* ---------- EQUIPA (página equipa.html) ---------- */
const eq = document.getElementById("equipaGrid");
if (eq) lerDados("equipa").then(d => {
  const cores = ["var(--vermelho)", "var(--amarelo)", "var(--verde)", "var(--navy-700)"];
  eq.innerHTML = (d.equipa || []).map((m, i) => {
    const iniciais = esc(String(m.nome || "").split(" ").filter(Boolean).map(p => p[0]).slice(0, 2).join(""));
    const foto = m.foto
      ? `<img class="membro-foto" src="${esc(caminho(m.foto, "imagens/equipa/"))}" alt="${esc(m.nome)}" loading="lazy">`
      : `<span class="membro-foto avatar" style="background:${cores[i % 4]}">${iniciais}</span>`;
    const certs = (m.certificacoes || []).map(c => typeof c === "string" ? c : c && c.nome).filter(Boolean);
    const cert = m.certificados
      ? `<a class="membro-cert" href="${esc(caminho(m.certificados, "imagens/equipa/"))}" target="_blank" rel="noopener">Ver certificados →</a>`
      : (certs.length ? "" : `<span class="membro-cert sem">Certificados em breve</span>`);
    const funcao = [m.funcao, m.clube].filter(Boolean).map(esc).join(" · ");
    return `<article class="membro">
      <div class="membro-lado"><h3>${esc(m.nome)}</h3><span class="membro-funcao">${funcao}</span>${foto}</div>
      <div class="membro-texto"><p>${esc(m.bio) || "Biografia em breve."}</p>${certs.length ? `<p><b>Certificações:</b> ${certs.map(esc).join(" · ")}</p>` : ""}${cert}</div>
    </article>`;
  }).join("");
  anima(eq);
}).catch(avisaErro);

/* ---------- PREÇÁRIO (página aulas.html) ---------- */
const tabelaPrecos = document.getElementById("tabelaPrecos");
if (tabelaPrecos) lerDados("precario").then(d => {
  const CORES = { vermelho: "var(--vermelho)", "navy-700": "var(--navy-700)", verde: "var(--verde)", amarelo: "var(--amarelo)" };
  tabelaPrecos.innerHTML = (d.grupos || []).map(g => `<div class="grupo-p rv" style="--c:${CORES[g.cor] || CORES.vermelho}">
      <h3>${esc(g.titulo)}</h3>${g.nota ? `<p class="nota-p">${esc(g.nota)}</p>` : ""}
      ${(g.itens || []).map(it => {
        const sub = [it.descricao, it.duracao].filter(Boolean).map(esc).join(" · ");
        const preco = String(it.preco || "").trim();
        return `<div class="linha-p"><div><b>${esc(it.nome)}</b>${sub ? `<span>${sub}</span>` : ""}</div><div class="dir"><b class="pv${/^gr[aá]tis$/i.test(preco) ? " gratis" : ""}">${esc(preco)}</b>${it.unidade ? `<span>${esc(it.unidade)}</span>` : ""}</div></div>`;
      }).join("")}
    </div>`).join("");
  anima(tabelaPrecos);
}).catch(avisaErro);

/* ---------- NOTÍCIAS (noticias.html, página inicial e artigo.html?id=...) ---------- */
const CATEGORIAS = { escola: "Notícias da escola", resultados: "Resultados", dicas: "Dicas de treino", entrevistas: "Entrevista" };
const idNoticia = n => n.id || slug(n.titulo);
const urlNoticia = n => `artigo.html?id=${encodeURIComponent(idNoticia(n))}`;
const imgCapa = (n, lazy = true) => n.capa
  ? `<img${lazy ? ' loading="lazy"' : ""} src="${esc(caminho(n.capa, "imagens/noticias/"))}" alt="${esc(n.capa_alt)}"${n.capa_posicao ? ` style="object-position:${esc(n.capa_posicao)}"` : ""}>` : "";
const metaCartao = n => `<span class="cat">${esc(CATEGORIAS[n.categoria] || n.categoria)}</span><span>${dataCurta(n.data)}</span>`;
const cartaoNoticia = (n, comResumo = true) => `<a class="art" href="${urlNoticia(n)}" data-cat-artigo="${esc(n.categoria)}">
    ${imgCapa(n)}
    <div class="corpo">
      <div class="art-meta">${metaCartao(n)}</div>
      <h3>${esc(n.titulo)}</h3>
      ${comResumo ? `<p>${esc(n.resumo)}</p>` : ""}
      <span class="ler">Ler mais →</span>
    </div>
  </a>`;
/* as mais recentes primeiro; as que ainda não têm data ficam no fim */
const ordenaNoticias = lista => lista.map((n, i) => [n, i]).sort(([a, i], [b, j]) =>
  (lerData(b.data) || 0) - (lerData(a.data) || 0) || i - j).map(([n]) => n);

const listaNoticias = document.getElementById("listaNoticias");
const artRecentes = document.getElementById("artRecentes");
const artCorpo = document.getElementById("artCorpo");
if (listaNoticias || artRecentes || artCorpo) lerDados("noticias").then(d => {
  const todas = ordenaNoticias(d.noticias || []);

  if (listaNoticias) {
    const [destaque, ...resto] = todas;
    listaNoticias.innerHTML = destaque ? `<a class="art-destaque" href="${urlNoticia(destaque)}" data-cat-artigo="${esc(destaque.categoria)}">
      ${imgCapa(destaque)}
      <div class="corpo">
        <div class="art-meta"><span class="cat novo">Mais recente</span>${metaCartao(destaque)}</div>
        <h2>${esc(destaque.titulo)}</h2>
        <p>${esc(destaque.resumo)}</p>
        <span class="ler">Ler artigo →</span>
      </div>
    </a>
    <div class="art-grid" style="margin-top:24px">${resto.map(n => cartaoNoticia(n)).join("")}</div>` : "";
    /* esconde os filtros das categorias que ainda não têm notícias (voltam a aparecer sozinhos) */
    document.querySelectorAll(".filtro").forEach(b => {
      b.hidden = b.dataset.cat !== "todas" && !todas.some(n => n.categoria === b.dataset.cat);
    });
    /* se um filtro já estiver escolhido, aplica-o às notícias acabadas de chegar */
    document.querySelector('.filtro[aria-pressed="true"]')?.click();
    anima(listaNoticias);
  }

  if (artRecentes) {
    artRecentes.innerHTML = todas.slice(0, 3).map(n => cartaoNoticia(n)).join("");
    anima(artRecentes);
  }

  if (artCorpo) {
    const id = new URLSearchParams(location.search).get("id");
    const n = todas.find(x => idNoticia(x) === id);
    if (!n) {
      document.getElementById("artTitulo").textContent = "Notícia não encontrada";
      document.head.insertAdjacentHTML("beforeend", '<meta name="robots" content="noindex">');
      artCorpo.insertAdjacentHTML("afterbegin", `<p class="intro">Esta notícia já não existe ou o endereço está incompleto.</p>`);
      document.getElementById("artCta").remove();
      document.getElementById("artMais").remove();
      return;
    }
    const cat = esc(CATEGORIAS[n.categoria] || n.categoria);
    document.title = `${n.titulo} · EFTO`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", n.descricao || n.resumo || "");
    /* para o Google: o endereço oficial desta notícia */
    const canon = document.createElement("link");
    canon.rel = "canonical"; canon.href = `https://escolatiroolimpico.pt/artigo.html?id=${encodeURIComponent(id)}`;
    document.head.append(canon);
    /* pré-visualização ao partilhar (para quem lê o JavaScript) */
    const urlArt = canon.href, capaUrl = n.capa ? new URL(caminho(n.capa, "imagens/noticias/"), location.href).href : "https://escolatiroolimpico.pt/imagens/partilha.jpg";
    const pomMeta = (p, v) => document.querySelector(`meta[property="${p}"]`)?.setAttribute("content", v);
    pomMeta("og:type", "article"); pomMeta("og:title", n.titulo); pomMeta("og:description", n.descricao || n.resumo || "");
    pomMeta("og:url", urlArt); pomMeta("og:image", capaUrl); pomMeta("og:image:alt", n.capa_alt || n.titulo);
    /* para o Google: esta página é uma notícia (título, data, foto, autor) */
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "NewsArticle",
      headline: n.titulo, description: n.descricao || n.resumo || "", image: [capaUrl],
      datePublished: n.data || undefined, url: urlArt, mainEntityOfPage: urlArt, inLanguage: "pt-PT",
      author: n.autor ? { "@type": "Person", name: n.autor } : { "@type": "Organization", name: "EFTO · Escola de Formação de Tiro Olímpico", url: "https://escolatiroolimpico.pt/" },
      publisher: { "@type": "Organization", name: "EFTO · Escola de Formação de Tiro Olímpico", logo: { "@type": "ImageObject", url: "https://escolatiroolimpico.pt/imagens/icones/icone-512.png" } }
    });
    document.head.append(ld);
    document.getElementById("artMigalha").innerHTML = cat;
    document.getElementById("artCat").innerHTML = cat;
    document.getElementById("artTitulo").textContent = n.titulo;
    const minutos = Math.max(1, Math.ceil(String(n.texto || "").split(/\s+/).length / 120));
    document.getElementById("artMeta").textContent = [dataLonga(n.data), n.autor ? `Por ${n.autor}` : "", `${minutos} min de leitura`].filter(Boolean).join(" · ");
    const capa = document.getElementById("artCapa");
    if (n.capa) capa.innerHTML = imgCapa(n, false); else capa.remove();

    /* galeria de fotos da notícia (usa o mesmo visualizador da Galeria) */
    const fotos = (n.galeria || []).map(g => typeof g === "string" ? { foto: g } : g).filter(g => g && g.foto);
    const galeria = fotos.length ? `<div class="gal art-gal">${fotos.map((g, i) => `<button type="button" data-i="${i}" aria-label="Ampliar fotografia ${i + 1}"><img loading="lazy" src="${esc(caminho(g.foto, "imagens/noticias/"))}" alt="${esc(g.legenda || `Fotografia ${i + 1} da notícia`)}"></button>`).join("")}</div>` : "";
    artCorpo.insertAdjacentHTML("afterbegin", (n.provisorio ? `<p class="provisorio">Texto provisório — substituir pelo artigo final</p>\n` : "") + md(n.texto) + galeria);
    const artGal = artCorpo.querySelector(".art-gal");
    if (artGal) ligaVisualizador(artGal, fotos.map(g => caminho(g.foto, "imagens/noticias/")));

    /* caixa final ("Quer experimentar?") — se ficar vazia no painel, usa a da aula experimental */
    const cta = document.getElementById("artCta");
    const ctaLink = caminho(n.cta_link || "contactos.html#form");
    cta.innerHTML = `<p>${linhaMd(n.cta_texto || "**Quer experimentar?** Marque uma aula experimental: um treinador acompanha-o do primeiro ao último disparo.")}</p>
      <a href="${esc(ctaLink)}"${externo(ctaLink)} class="btn btn-pri">${esc(n.cta_botao || "Marcar aula →")}</a>`;

    /* "Também pode gostar": as 2 notícias mais recentes, sem contar esta */
    const outras = todas.filter(x => x !== n).slice(0, 2);
    const mais = document.getElementById("artMais");
    if (outras.length) { mais.querySelector(".art-grid").innerHTML = outras.map(x => cartaoNoticia(x, false)).join(""); anima(mais); }
    else mais.remove();
    if (typeof atualizaPartilha === "function" && partilha) atualizaPartilha();
  }
}).catch(avisaErro);

/* ---------- PROVAS / CALENDÁRIO (página eventos.html) ---------- */
const provasLista = document.getElementById("provasLista");
if (provasLista) lerDados("provas").then(d => {
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const provas = (d.provas || []).filter(p => p && p.nome);
  const tempo = p => (lerData(p.data) || new Date(0)).getTime();
  const proximas = provas.filter(p => tempo(p) >= hoje).sort((a, b) => tempo(a) - tempo(b) || hora(a.hora_inicio).localeCompare(hora(b.hora_inicio)));
  const passadas = provas.filter(p => tempo(p) < hoje).sort((a, b) => tempo(b) - tempo(a));
  const tipoFicheiro = f => /\.pdf$/i.test(f) ? "PDF" : /\.(xlsx?|csv|ods)$/i.test(f) ? "Excel" : "ficheiro";
  const linha = (p, futura) => {
    const dt = lerData(p.data);
    const horas = [hora(p.hora_inicio), hora(p.hora_fim)].filter(Boolean).join(" – ");
    const disc = (p.disciplinas || []).filter(Boolean);
    const img = caminho(p.imagem, "imagens/eventos/") || "imagens/eventos/provas-inband.webp";
    const direto = caminho(p.transmissao), res = caminho(p.resultados, "ficheiros/resultados/");
    const botoes = (direto ? `<a class="btn btn-pri" href="${esc(direto)}" target="_blank" rel="noopener">${futura ? "Ver em direto" : "Ver transmissão"} ↗</a>` : "")
                 + (res ? `<a class="btn btn-esc" href="${esc(res)}" target="_blank" rel="noopener">Resultados (${tipoFicheiro(res)}) ↓</a>` : "");
    return `<article class="ev-linha" id="${esc(slug(p.nome + "-" + (p.data || "")))}">
      <img loading="lazy" src="${esc(img)}" alt="${esc(p.imagem_alt)}">
      <div class="corpo">
        <div class="data">${dt ? `${DIAS[dt.getDay()]}, ${dataLonga(p.data)}` : ""}${horas ? ` · ${horas}` : ""}</div>
        <span class="tag">${esc(disc.join(" · ") || "Prova")}</span>
        <h3>${esc(p.nome)}</h3>
        ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ""}
        ${p.local ? `<p><b>Local:</b> ${esc(p.local)}</p>` : ""}
        ${botoes ? `<div class="acoes ev-acoes">${botoes}</div>` : ""}
      </div>
    </article>`;
  };
  document.getElementById("provasVazio").hidden = proximas.length > 0;
  provasLista.hidden = !proximas.length;
  provasLista.innerHTML = proximas.map(p => linha(p, true)).join("");
  const ant = document.getElementById("provasAnteriores");
  ant.hidden = !passadas.length;
  /* sem provas anteriores no painel: a caixa vazia aponta para a página de Resultados */
  const vazio = document.getElementById("provasVazio");
  if (!passadas.length && !proximas.length && !vazio.querySelector(".ev-res")) {
    vazio.querySelector("p").insertAdjacentHTML("afterend", `<p class="ev-res">Entretanto, veja as classificações das provas já disputadas em 2026 (Troféu INBAND e Troféu Big Man) na página de <a href="resultados.html">Resultados</a>.</p>`);
  }
  ant.querySelector(".ev-lista").innerHTML = passadas.map(p => linha(p, false)).join("");
  anima(provasLista); anima(ant);
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}).catch(avisaErro);
