/* =========================================================
   PAINEL DA EFTO — a base de dados da escola
   Resumo · Pedidos (experimentais) · Aulas · Alunos · Turmas ·
   Mensalidades · Histórico · Definições (e contas)
   Fala com o Supabase (ligação em js/marcacoes-config.js).
   Toda a segurança está na base de dados: este código só mostra
   o que a base de dados deixa ver a uma conta aprovada.
   ========================================================= */
"use strict";
(() => {
const CFG = window.EFTO_MARCACOES || {};
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- textos ---------- */
const ESTADOS = {
  pendente: "Pendente", a_espera: "À espera da pessoa", confirmado_pessoa: "Confirmado pela pessoa",
  confirmado: "Confirmado", expirado: "Expirado", recusado: "Recusado", cancelado: "Cancelado",
};
const ORDEM_ESTADOS = ["confirmado_pessoa", "pendente", "a_espera", "confirmado", "expirado", "recusado", "cancelado"];
const ESTADOS_ALUNO = { ativo: "Ativo", pausa: "Em pausa", saiu: "Saiu" };
const MODALIDADES = { C10: "Carabina (C10)", P10: "Pistola (P10)", ambas: "Carabina e pistola" };
const TITULOS = { resumo: "Resumo", pedidos: "Pedidos", aulas: "Aulas", aula: "Aula", alunos: "Alunos", aluno: "Aluno",
  turmas: "Turmas", mensalidades: "Mensalidades", historico: "Histórico", definicoes: "Definições", mais: "Mais" };
const ABA_DE = { aula: "aulas", aluno: "alunos" };
const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const DIAS_LONGOS = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
const DIAS_ISO = ["", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"]; // 1 = segunda
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ABERTOS = ["pendente", "a_espera", "confirmado_pessoa", "confirmado"];

/* ---------- ícones ---------- */
const IC = {
  aula: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  tel: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  voltar: '<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  seta: '<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  mais: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  ok: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  enviar: '<svg viewBox="0 0 24 24"><path d="M4 12 20 4l-6 16-3-7z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg>',
  lapis: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  lixo: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M6 7l1 13h10l1-13"/></svg>',
  relogio: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  pessoa: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  config: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
  trocar: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  baixar: '<svg viewBox="0 0 24 24"><path d="M12 4v11m-5-5 5 5 5-5M4 20h16"/></svg>',
  euro: '<svg viewBox="0 0 24 24"><path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10.5h9M4 13.5h9"/></svg>',
  cadeado: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  turmas: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
};
const IC_HIST = {
  novo_pedido: IC.mail, validar: IC.enviar, pessoa_confirmou: IC.pessoa, ok_final: IC.ok,
  recusar: IC.x, cancelar: IC.x, expirar: IC.relogio, email_falhou: IC.x,
  criar_aula: IC.mais, editar_aula: IC.lapis, apagar_aula: IC.lixo, config: IC.config,
  criar_turma: IC.mais, editar_turma: IC.lapis, arquivar_turma: IC.lixo, ativar_turma: IC.ok,
  cancelar_aula: IC.x, reabrir_aula: IC.ok, fechar_exp: IC.cadeado, abrir_exp: IC.ok, notas_aula: IC.lapis,
  criar_aluno: IC.pessoa, editar_aluno: IC.lapis, apagar_aluno: IC.lixo, converter: IC.pessoa,
  alterar_dia: IC.trocar, presenca: IC.ok, mensalidade: IC.euro,
  pedir_acesso: IC.cadeado, aprovar_conta: IC.ok, recusar_conta: IC.x, remover_conta: IC.lixo,
};

/* ---------- datas (sempre à hora de Lisboa) ---------- */
const fmt = (iso, o) => new Intl.DateTimeFormat("pt-PT", { timeZone: "Europe/Lisbon", ...o }).format(new Date(iso));
const hora = iso => fmt(iso, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).replace(":", "h");
function partes(iso) {
  const [d, m, a] = fmt(iso, { day: "2-digit", month: "2-digit", year: "numeric" }).split("/").map(Number);
  return { a, m, d, dow: new Date(Date.UTC(a, m - 1, d)).getUTCDay() };
}
const textoAula = a => { const p = partes(a.inicio); return `${DIAS[p.dow]}, ${p.d} ${MESES[p.m - 1].slice(0, 3)} · ${hora(a.inicio)}–${hora(a.fim)}`; };
const diaLongo = iso => { const p = partes(iso); return `${DIAS_LONGOS[p.dow]}, ${p.d} de ${MESES[p.m - 1]}`; };
const dataISO = iso => { const p = partes(iso); return `${p.a}-${String(p.m).padStart(2, "0")}-${String(p.d).padStart(2, "0")}`; };
const dataCurta = d => d ? d.slice(0, 10).split("-").reverse().join("/") : "";
const textoMes = ym => { const [a, m] = ym.split("-").map(Number); return `${MESES[m - 1]} ${a}`; };
const somaMes = (ym, n) => { let [a, m] = ym.split("-").map(Number); m += n; while (m > 12) { m -= 12; a++; } while (m < 1) { m += 12; a--; } return `${a}-${String(m).padStart(2, "0")}`; };
const euros = v => (Number(v) || 0).toLocaleString("pt-PT", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const h = t => t.replace(":", "h");
function idade(nasc) {
  if (!nasc || !dados) return null;
  const [a, m, d] = nasc.split("-").map(Number), [A, M, D] = dados.hoje.split("-").map(Number);
  return A - a - (M < m || (M === m && D < d) ? 1 : 0);
}
const eMenor = nasc => { const i = idade(nasc); return i !== null && i < 18; };
function haQuanto(iso) {
  const min = Math.round((Date.now() - new Date(iso)) / 60000);
  if (min < 1) return "agora mesmo";
  if (min < 60) return `há ${min} min`;
  if (min < 60 * 24) return `há ${Math.round(min / 60)} h`;
  const d = Math.round(min / 1440);
  return d === 1 ? "ontem" : `há ${d} dias`;
}
function faltaQuanto(iso) {
  const min = Math.max(0, Math.round((new Date(iso) - Date.now()) / 60000));
  if (min < 60) return `${min} min`;
  const hh = Math.floor(min / 60), r = min % 60;
  return r ? `${hh} h ${r} min` : `${hh} h`;
}

/* ---------- estado ---------- */
const CHAVE_SESSAO = "efto-painel-sessao";
let sessao = (() => { try { return JSON.parse(localStorage.getItem(CHAVE_SESSAO)); } catch { return null; } })();
let dados = null;            // tudo o que vem de painel_dados()
let historico = null;        // lista do histórico (vista Histórico)
let histAluno = null;        // histórico do aluno aberto
let vista = "resumo";        // vista atual (vem do endereço: #alunos, #aula/12, …)
let subId = null;            // id da aula ou do aluno aberto
let filtroPedidos = "tratar";
let filtroAulas = "proximas";
const INICIO_SISTEMA = "2026-12"; // mês em que o painel começou a ser usado
let calMes = null, calDia = null; // calendário das aulas: mês "AAAA-MM" e dia escolhido "AAAA-MM-DD"
let filtroHist = "";
let fAlunos = { texto: "", estado: "ativo", turma: "", modalidade: "" };
let mesSel = null;           // mês escolhido nas Mensalidades (AAAA-MM)
let pedidoInstalar = null;   // para o botão "Instalar" (Android/Chrome)

const aulaDe = id => dados.aulas.find(a => a.id === id);
const alunoDe = id => dados.alunos.find(a => a.id === id);
const turmaDe = id => dados.turmas.find(t => t.id === id);
const pedidosDe = id => dados.pedidos.filter(p => p.aula_id === id);
const aulaPassou = a => new Date(a.inicio) <= Date.now();
const aulaJaFoiOuHoje = a => dataISO(a.inicio) <= dados.hoje;
const nomeAluno = al => al ? `${al.nome} ${al.apelido}` : "(aluno apagado)";
const turmaCurta = t => t ? `${DIAS[t.dia_semana % 7]} ${h(t.hora_inicio)}` : "";
const turmaLonga = t => t ? `${DIAS_ISO[t.dia_semana]} ${h(t.hora_inicio)}–${h(t.hora_fim)}${t.nome ? ` · ${t.nome}` : ""}` : "";
/* turmas em que o aluno está hoje (e as que começam mais tarde) */
const inscricoesAtuais = al => al.inscricoes.filter(i => !i.ate || i.ate >= dados.hoje);
const vezesSemana = al => al.estado === "ativo" ? al.inscricoes.filter(i => i.desde <= dados.hoje && (!i.ate || i.ate >= dados.hoje)).length : 0;
const presencaDe = (aulaId, alunoId) => dados.presencas.find(p => p.aula_id === aulaId && p.aluno_id === alunoId);
const alteracaoDe = (aulaId, alunoId) => dados.alteracoes.find(x => x.aula_id === aulaId && x.aluno_id === alunoId);

/* ---------- ligação ao Supabase ---------- */
function guardarSessao(d) {
  sessao = { access_token: d.access_token, refresh_token: d.refresh_token,
             expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600) };
  localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
}
async function pedirAuth(caminho, corpo) {
  const r = await fetch(`${CFG.url}/auth/v1/${caminho}`, {
    method: "POST", headers: { "Content-Type": "application/json", apikey: CFG.chave }, body: JSON.stringify(corpo),
  });
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, estado: r.status, d };
}
const pedirToken = (tipo, corpo) => pedirAuth(`token?grant_type=${tipo}`, corpo);
let aRenovar = null;
async function renovar() {
  if (!sessao?.refresh_token) return false;
  aRenovar ||= pedirToken("refresh_token", { refresh_token: sessao.refresh_token })
    .then(r => { if (r.ok) { guardarSessao(r.d); return true; } return false; })
    .catch(() => false)
    .finally(() => { setTimeout(() => { aRenovar = null; }, 0); });
  return aRenovar;
}
async function pedir(caminho, corpo, repetir = true) {
  if (sessao && sessao.expires_at - 60 < Date.now() / 1000) await renovar();
  const cab = { "Content-Type": "application/json", apikey: CFG.chave };
  if (sessao) cab.Authorization = "Bearer " + sessao.access_token;
  let r;
  try {
    r = await fetch(CFG.url + caminho, { method: "POST", headers: cab, body: JSON.stringify(corpo ?? {}) });
  } catch {
    throw new Error("Sem ligação à internet. Tente outra vez.");
  }
  const d = await r.json().catch(() => null);
  if (r.status === 401 && repetir) {
    if (await renovar()) return pedir(caminho, corpo, false);
    sair("A sessão terminou. Entre outra vez.");
    throw new Error("A sessão terminou.");
  }
  if (!r.ok) {
    const msg = d?.mensagem || d?.message || "Ocorreu um erro. Tente outra vez.";
    if (r.status === 403 && /Sem acesso/.test(msg)) { sair(msg); }
    if (r.status === 403 && /mudar a palavra-passe/.test(msg)) { mostrarEcra("senha"); }
    throw new Error(msg);
  }
  return d;
}
const rpc = (fn, args) => pedir("/rest/v1/rpc/" + fn, args);
const funcao = (nome, corpo) => pedir("/functions/v1/" + nome, corpo);

/* ---------- entrar / criar conta / à espera ---------- */
function mostrarEcra(qual, msg) {
  $("#app").hidden = true;
  $("#ecraEntrar").hidden = false;
  $("#formEntrar").hidden = qual !== "entrar";
  $("#formRegisto").hidden = qual !== "registo";
  $("#formSenha").hidden = qual !== "senha";
  $("#caixaEspera").hidden = qual !== "espera";
  if (qual === "senha") { $("#erroSenha").textContent = msg || ""; $("#formSenha").senha.focus(); }
  if (qual === "entrar") $("#erroEntrar").textContent = msg || "";
  if (qual === "registo") $("#erroRegisto").textContent = msg || "";
  $("#avisoTeste").hidden = !CFG.teste;
}
const mostrarEntrar = msg => mostrarEcra("entrar", msg);
document.querySelectorAll("[data-ecra]").forEach(b => b.addEventListener("click", () => mostrarEcra(b.dataset.ecra)));

$("#formEntrar").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, bt = f.querySelector("button[type=submit]");
  const email = f.email.value.trim(), senha = f.senha.value;
  if (!email || !senha) { $("#erroEntrar").textContent = "Escreva o e-mail e a palavra-passe."; return; }
  bt.classList.add("a-carregar"); bt.textContent = "A entrar…";
  try {
    const r = await pedirToken("password", { email, password: senha });
    if (!r.ok) {
      const naoConfirmado = /confirm/i.test(r.d?.error_description || r.d?.msg || r.d?.message || "");
      throw new Error(naoConfirmado ? "Ainda não confirmou o e-mail. Abra o e-mail que lhe enviámos e carregue no link."
        : r.estado === 400 ? "E-mail ou palavra-passe errados." : "Não foi possível entrar. Tente outra vez.");
    }
    guardarSessao(r.d);
    f.senha.value = "";
    await depoisDeEntrar();
  } catch (err) {
    $("#erroEntrar").textContent = err.message === "Failed to fetch" ? "Sem ligação à internet." : err.message;
  } finally {
    bt.classList.remove("a-carregar"); bt.textContent = "Entrar";
  }
});

$("#formRegisto").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, bt = f.querySelector("button[type=submit]"), erro = $("#erroRegisto");
  const nome = f.nome.value.trim(), email = f.email.value.trim(), senha = f.senha.value;
  if (nome.length < 2) { erro.textContent = "Escreva o seu nome."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { erro.textContent = "Escreva um e-mail válido."; return; }
  if (senha.length < 8) { erro.textContent = "A palavra-passe tem de ter pelo menos 8 letras ou números."; return; }
  bt.classList.add("a-carregar");
  try {
    const r = await pedirAuth("signup", { email, password: senha, data: { nome } });
    if (!r.ok) {
      const m = r.d?.msg || r.d?.message || r.d?.error_description || "";
      throw new Error(/registered|exists/i.test(m) ? "Já existe uma conta com este e-mail. Entre com ela."
        : /password/i.test(m) ? "Palavra-passe fraca. Use pelo menos 8 letras e números." : "Não foi possível criar a conta. Tente outra vez.");
    }
    localStorage.setItem("efto-painel-nome", nome);
    f.senha.value = "";
    if (r.d.access_token) {           // conta já ativa: pede logo o acesso
      guardarSessao(r.d);
      await rpc("pedir_acesso", { p_nome: nome });
      await depoisDeEntrar();
    } else {                          // o Supabase pede para confirmar o e-mail primeiro
      mostrarEspera({ estado: "confirmar_email", email });
    }
  } catch (err) {
    erro.textContent = err.message === "Failed to fetch" ? "Sem ligação à internet." : err.message;
  } finally {
    bt.classList.remove("a-carregar");
  }
});

function mostrarEspera(m) {
  mostrarEcra("espera");
  const titulo = $("#esperaTitulo"), texto = $("#esperaTexto"), form = $("#formPedirAcesso");
  form.hidden = true; $("#btVerificar").hidden = false; $("#erroEspera").textContent = "";
  if (m.estado === "confirmar_email") {
    titulo.textContent = "Confirme o seu e-mail";
    texto.textContent = `Enviámos um e-mail para ${m.email}. Carregue no link desse e-mail e depois entre aqui com o e-mail e a palavra-passe.`;
    $("#btVerificar").hidden = true;
  } else if (m.estado === "sem_pedido") {
    titulo.textContent = "Pedir acesso";
    texto.textContent = "A sua conta ainda não pediu acesso ao painel. Escreva o seu nome e carregue em «Pedir acesso».";
    form.hidden = false; $("#btVerificar").hidden = true;
    form.nome.value = localStorage.getItem("efto-painel-nome") || "";
  } else if (m.estado === "recusado") {
    titulo.textContent = "Acesso recusado";
    texto.textContent = "O administrador recusou o pedido de acesso desta conta. Se for um engano, fale com ele.";
    $("#btVerificar").hidden = true;
  } else {
    titulo.textContent = "À espera de aprovação";
    texto.textContent = `Olá${m.nome ? ", " + m.nome : ""}! O seu pedido de acesso foi enviado. Só pode entrar no painel depois de o administrador o aprovar.`;
  }
}
async function depoisDeEntrar() {
  const m = await rpc("meu_acesso");
  if (m.estado === "aprovado" && m.trocar_senha) return mostrarEcra("senha");
  if (m.estado === "aprovado") return abrirApp();
  mostrarEspera(m);
}

/* 1.º login de uma conta criada pelo administrador: tem de escolher a sua palavra-passe */
$("#formSenha").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, bt = f.querySelector("button[type=submit]"), erro = $("#erroSenha");
  const senha = f.senha.value, senha2 = f.senha2.value;
  if (senha.length < 8) { erro.textContent = "A palavra-passe tem de ter pelo menos 8 letras ou números."; return; }
  if (senha !== senha2) { erro.textContent = "As duas palavras-passe não são iguais."; return; }
  bt.classList.add("a-carregar");
  try {
    if (sessao && sessao.expires_at - 60 < Date.now() / 1000) await renovar();
    const r = await fetch(`${CFG.url}/auth/v1/user`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", apikey: CFG.chave, Authorization: "Bearer " + sessao.access_token },
      body: JSON.stringify({ password: senha }),
    });
    if (!r.ok) {
      const d = await r.json().catch(() => ({}));
      const m = `${d.error_code || ""} ${d.msg || d.message || ""}`;
      throw new Error(/same_password|different/i.test(m) ? "A palavra-passe nova tem de ser diferente da provisória."
        : /weak|short|least/i.test(m) ? "Palavra-passe fraca. Use pelo menos 8 letras e números."
        : r.status === 401 ? "A sessão terminou. Saia e entre outra vez." : "Não foi possível mudar a palavra-passe. Tente outra vez.");
    }
    await rpc("senha_trocada");
    f.reset();
    await depoisDeEntrar();
  } catch (err) {
    erro.textContent = err.message === "Failed to fetch" ? "Sem ligação à internet." : err.message;
  } finally {
    bt.classList.remove("a-carregar");
  }
});
$("#btSairSenha").addEventListener("click", () => sair());
$("#formPedirAcesso").addEventListener("submit", async e => {
  e.preventDefault();
  try {
    await rpc("pedir_acesso", { p_nome: e.target.nome.value.trim() });
    await depoisDeEntrar();
  } catch (err) { $("#erroEspera").textContent = err.message; }
});
$("#btVerificar").addEventListener("click", async () => {
  try { await depoisDeEntrar(); } catch (err) { $("#erroEspera").textContent = err.message; }
});
$("#btSairEspera").addEventListener("click", () => sair());

function sair(msg) {
  if (sessao) fetch(`${CFG.url}/auth/v1/logout`, { method: "POST", headers: { apikey: CFG.chave, Authorization: "Bearer " + sessao.access_token } }).catch(() => {});
  sessao = null; dados = null; historico = null;
  localStorage.removeItem(CHAVE_SESSAO);
  mostrarEntrar(msg);
}

async function abrirApp() {
  $("#ecraEntrar").hidden = true;
  $("#app").hidden = false;
  lerRota();
  render();
  await carregar();
}

/* ---------- endereços (#alunos, #aula/12 …): o botão "voltar" funciona ---------- */
function lerRota() {
  const [v, id] = decodeURIComponent(location.hash.slice(1)).split("/");
  vista = TITULOS[v] ? v : "resumo";
  subId = id && /^\d+$/.test(id) ? Number(id) : null;
  if ((vista === "aula" || vista === "aluno") && !subId) vista = ABA_DE[vista];
}
const ir = destino => { if (location.hash.slice(1) !== destino) location.hash = destino; else { lerRota(); render(); } };
window.addEventListener("hashchange", async () => {
  lerRota();
  histAluno = null;
  render(); scrollTo(0, 0);
  if (vista === "historico") await carregarHistorico();
  if (vista === "aluno") await carregarHistAluno();
});
async function carregarHistorico() {
  historico = null; render();
  try { historico = await rpc("painel_historico", { p_filtro: filtroHist, p_limite: 300 }); } catch (err) { aviso(err.message, true); }
  render();
}
async function carregarHistAluno() {
  if (vista !== "aluno") return;
  try { histAluno = await rpc("painel_historico", { p_filtro: "aluno:" + subId, p_limite: 30 }); render(); } catch {}
}

/* ---------- carregar dados ---------- */
let aCarregar = false;
async function carregar(silencioso) {
  if (aCarregar || !sessao) return;
  aCarregar = true;
  $("#btAtualizar").classList.add("a-rodar");
  try {
    dados = await rpc("painel_dados");
    $("#topoEu").textContent = `Olá, ${dados.eu.nome}`;
    if (!mesSel) mesSel = dados.hoje.slice(0, 7);
    if (vista === "historico" && !historico) historico = await rpc("painel_historico", { p_filtro: filtroHist, p_limite: 300 });
    if (vista === "aluno" && !histAluno) histAluno = await rpc("painel_historico", { p_filtro: "aluno:" + subId, p_limite: 30 }).catch(() => null);
    if (!$("#janela").open) render();
    else atualizarContadores();
  } catch (e) {
    if (!silencioso && sessao) aviso(e.message, true);
  } finally {
    aCarregar = false;
    $("#btAtualizar").classList.remove("a-rodar");
  }
}

/* ---------- avisos e janelas ---------- */
let tempoAviso;
function aviso(texto, erro) {
  const el = $("#avisoRapido");
  el.textContent = texto;
  el.classList.toggle("erro", !!erro);
  el.classList.add("on");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => el.classList.remove("on"), erro ? 5000 : 3000);
}
/* Abre a janela com o HTML dado; devolve uma promessa que acaba quando a janela fecha */
function janela(html, classe = "") {
  const d = $("#janela");
  d.className = "janela " + classe;
  $("#janelaConteudo").innerHTML = html;
  d.showModal();
  return new Promise(ok => d.addEventListener("close", () => { ok(d.returnValue); render(); }, { once: true }));
}
function perguntar({ titulo, texto, sim, classeSim = "bt-pri", nao = "Voltar" }) {
  return janela(`<h3>${titulo}</h3><p>${texto}</p>
    <form method="dialog" class="acoes"><button class="bt bt-sec" value="nao">${nao}</button><button class="bt ${classeSim}" value="sim">${sim}</button></form>`)
    .then(v => v === "sim");
}
function avisar(titulo, texto) {
  return janela(`<h3>${titulo}</h3><p>${texto}</p><form method="dialog" class="acoes"><button class="bt bt-pri" value="ok">Percebi</button></form>`, "aviso");
}
$("#janela").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close("fora"); }); // tocar fora fecha

/* Formulário numa janela: liga o "submit" a uma tarefa; erros aparecem dentro da janela */
function formJanela(html, idForm, tarefa, extra) {
  const fechou = janela(html, "larga");
  const f = $("#" + idForm);
  f.addEventListener("click", e => { if (e.target.closest("[data-fechar]")) $("#janela").close("nao"); });
  extra?.(f);
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const bt = f.querySelector("[type=submit]"), erro = f.querySelector(".erro-form");
    erro.textContent = "";
    bt.classList.add("a-carregar");
    try {
      const msg = await tarefa(f);
      $("#janela").close("ok");
      if (msg) aviso(msg);
      await carregar(true);
    } catch (err) {
      erro.textContent = err.message;
    } finally {
      bt.classList.remove("a-carregar");
    }
  });
  return fechou;
}
const botoesForm = (texto = "Guardar") => `<p class="erro-form"></p>
  <div class="acoes"><button class="bt bt-sec" type="button" data-fechar>Cancelar</button><button class="bt bt-pri" type="submit">${texto}</button></div>`;

/* ---------- desenhar ---------- */
function atualizarContadores() {
  const conta = (id, n) => { const c = $(id); c.hidden = !n; c.textContent = n; };
  const nPed = dados ? dados.pedidos.filter(p => p.estado === "pendente" || p.estado === "confirmado_pessoa").length : 0;
  const nAtraso = dados ? dados.mensalidades.filter(m => m.estado === "atraso").length : 0;
  const nContas = dados?.contas ? dados.contas.filter(c => c.estado === "pendente").length : 0;
  conta("#contaPedidos", nPed); conta("#contaAtraso", nAtraso); conta("#contaContas", nContas); conta("#contaMais", nContas);
}
function render() {
  const aba = ABA_DE[vista] || vista;
  const noMais = ["turmas", "mensalidades", "historico", "definicoes"].includes(aba);
  document.querySelectorAll(".abas button").forEach(b => {
    const atual = b.dataset.vista === aba || (b.dataset.vista === "mais" && noMais);
    if (atual) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  $("#topoTitulo").textContent = TITULOS[vista];
  const c = $("#conteudo");
  if (!dados) { c.innerHTML = '<div class="vazio">A carregar…</div>'; return; }
  atualizarContadores();
  const V = { resumo: vistaResumo, pedidos: vistaPedidos, aulas: vistaAulas, alunos: vistaAlunos, turmas: vistaTurmas,
    mensalidades: vistaMensalidades, historico: vistaHistorico, definicoes: vistaDefinicoes, mais: vistaMais,
    aula: () => aulaDe(subId) ? vistaAula(aulaDe(subId)) : `<div class="vazio">Esta aula já não existe (ou é antiga demais).</div>`,
    aluno: () => alunoDe(subId) ? vistaAluno(alunoDe(subId)) : `<div class="vazio">Este aluno já não existe.</div>` };
  c.innerHTML = V[vista]();
}

const botao = (acao, texto, classe, id, icone = "", extra = "") => `<button class="bt ${classe}" data-acao="${acao}" data-id="${id}"${extra}>${icone}${texto}</button>`;
const estado = e => `<span class="estado e-${e}">${ESTADOS[e]}</span>`;
const medidor = (n, total, cheio) => `<div class="barra-vagas${cheio ? " cheia" : ""}" role="img" aria-label="${n} de ${total}"><i style="width:${total ? Math.min(100, n / total * 100) : 0}%"></i></div>`;

/* ===================== RESUMO ===================== */
function vistaResumo() {
  const ativos = dados.alunos.filter(a => a.estado === "ativo");
  const v1 = ativos.filter(a => vezesSemana(a) === 1).length, v2 = ativos.filter(a => vezesSemana(a) >= 2).length;
  const sem = ativos.filter(a => vezesSemana(a) === 0).length;
  const pausa = dados.alunos.filter(a => a.estado === "pausa").length;
  const porTratar = dados.pedidos.filter(p => p.estado === "pendente" || p.estado === "confirmado_pessoa").length;
  const atraso = dados.mensalidades.filter(m => m.estado === "atraso");
  const L = dados.config.linhas;
  const turmas = dados.turmas.filter(t => t.ativa);
  const proximas = dados.aulas.filter(a => !aulaPassou(a)).slice(0, 4);
  const meses = dados.resumo_meses.filter(m => m.mes >= INICIO_SISTEMA).reverse(); // só a partir de quando o sistema começou
  const tot = meses.reduce((s, m) => ({ e: s.e + m.experimentais, c: s.c + m.convertidos }), { e: 0, c: 0 });
  return `<div class="sec-cab"><h2>Resumo</h2><span class="quando">${diaLongo(dados.agora)}</span></div>
  ${dados.config.online ? "" : `<button class="faixa-aviso" data-acao="ir" data-id="definicoes">${IC.cadeado}<span><b>As marcações online estão desligadas.</b> O site não mostra o calendário. Toque para mudar.</span></button>`}
  <div class="numeros">
    <button class="numero" data-acao="ir" data-id="alunos"><b>${ativos.length}</b><small>alunos ativos</small></button>
    <div class="numero"><b>${v1}</b><small>vêm 1× por semana</small></div>
    <div class="numero"><b>${v2}</b><small>vêm 2× por semana</small></div>
    <button class="numero${porTratar ? " alerta" : ""}" data-acao="ir" data-id="pedidos"><b>${porTratar}</b><small>pedidos por tratar</small></button>
  </div>
  ${sem || pausa ? `<p class="nota-prazo">${pausa ? `${pausa} em pausa. ` : ""}${sem ? `${sem} ativo(s) sem turma.` : ""}</p>` : ""}

  <div class="grupo"><h3>Ocupação das turmas</h3><p>Alunos inscritos em cada turma, de ${L} linhas da carreira.</p></div>
  <div class="lista duas">${turmas.map(t => `<div class="ocupa"><div><b>${esc(turmaLonga(t))}</b><span><b>${t.inscritos}</b>/${L}</span></div>${medidor(t.inscritos, L, t.inscritos >= L)}</div>`).join("") || `<div class="vazio">Ainda não há turmas.</div>`}</div>

  <div class="grupo"><h3>Próximas aulas</h3></div>
  <div class="lista">${proximas.map(linhaAula).join("") || `<div class="vazio">Sem aulas marcadas.</div>`}</div>

  <div class="grupo"><h3>Aulas experimentais</h3><p>Por mês da aula. «Tornaram-se alunos» conta as fichas criadas com o botão «Converter em aluno».</p></div>
  <div class="tabela-caixa"><table class="tabela">
    <thead><tr><th>Mês</th><th>Pedidos</th><th>Experimentais feitas</th><th>Tornaram-se alunos</th></tr></thead>
    <tbody>${meses.map(m => `<tr><td>${textoMes(m.mes)}</td><td>${m.pedidos}</td><td>${m.experimentais}</td><td>${m.convertidos}</td></tr>`).join("")}</tbody>
    <tfoot><tr><td>Total desde ${textoMes(INICIO_SISTEMA)}</td><td></td><td>${tot.e}</td><td>${tot.c}${tot.e ? ` <small>(${Math.round(tot.c / tot.e * 100)}%)</small>` : ""}</td></tr></tfoot>
  </table></div>

  ${atraso.length ? `<div class="grupo"><h3>Mensalidades em atraso</h3><span class="n">${atraso.length}</span></div>
  <button class="faixa-aviso vermelha" data-acao="ir" data-id="mensalidades">${IC.euro}<span><b>${atraso.length} em atraso · ${euros(atraso.reduce((s, m) => s + Number(m.valor), 0))}</b> Toque para ver quem.</span></button>` : ""}`;
}

/* ===================== PEDIDOS ===================== */
function cartaoPedido(p, mostrarAula = true) {
  const a = aulaDe(p.aula_id);
  const passou = a && aulaPassou(a);
  const acoes = [];
  if (!passou) {
    if (p.estado === "pendente") acoes.push(botao("validar", "Validar e enviar e-mail", "bt-pri", p.id, IC.enviar), botao("recusar", "Recusar", "bt-texto", p.id));
    if (p.estado === "expirado") acoes.push(botao("validar", "Validar outra vez", "bt-sec", p.id, IC.enviar), botao("recusar", "Recusar", "bt-texto", p.id));
    if (p.estado === "a_espera") acoes.push(botao("cancelar", "Cancelar pedido", "bt-texto", p.id));
    if (p.estado === "confirmado_pessoa") acoes.push(botao("ok", "Dar o ok final", "bt-ok", p.id, IC.ok), botao("recusar", "Recusar", "bt-texto", p.id));
    if (p.estado === "confirmado") acoes.push(botao("cancelar", "Cancelar marcação", "bt-texto", p.id));
  }
  if (p.estado === "confirmado") acoes.unshift(p.aluno_id ? botao("ir", "Ver ficha de aluno", "bt-sec", "aluno/" + p.aluno_id, IC.pessoa)
                                                         : botao("converter", "Converter em aluno", "bt-sec", p.id, IC.pessoa));
  const cheia = a && a.vagas_exp <= 0 && ["pendente", "expirado", "confirmado_pessoa"].includes(p.estado) && !passou;
  return `<article class="cartao">
    <div class="cartao-cab">${estado(p.estado)}<span class="quando">${haQuanto(p.criado_em)}</span></div>
    <h4>${esc(p.nome)} ${esc(p.apelido)}</h4>
    ${mostrarAula && a ? `<button class="aula-linha" data-acao="ir" data-id="aula/${a.id}">${IC.aula}${esc(textoAula(a))} <small>· ${a.vagas_exp} ${a.vagas_exp === 1 ? "vaga" : "vagas"} para experimentais</small></button>` : ""}
    <div class="contactos">
      <a href="tel:${esc(p.telemovel.replace(/\s/g, ""))}">${IC.tel}${esc(p.telemovel)}</a>
      <a href="mailto:${esc(p.email)}">${IC.mail}${esc(p.email)}</a>
    </div>
    ${p.comentarios ? `<p class="comentario">${esc(p.comentarios)}</p>` : ""}
    ${p.estado === "a_espera" ? `<p class="nota-prazo">E-mail enviado ${haQuanto(p.validado_em)}. A pessoa tem <b>${faltaQuanto(p.prazo)}</b> para confirmar.</p>` : ""}
    ${p.estado === "confirmado_pessoa" ? `<p class="nota-prazo">A pessoa confirmou ${haQuanto(p.pessoa_confirmou_em)}. Falta o ok final.</p>` : ""}
    ${p.estado === "confirmado" && p.presente !== null ? `<p class="nota-prazo">${p.presente ? "Veio à aula." : "Faltou à aula."}</p>` : ""}
    ${cheia ? `<p class="nota-cheia">Atenção: esta aula já não tem vagas para experimentais.</p>` : ""}
    ${a?.cancelada ? `<p class="nota-cheia">Atenção: esta aula foi cancelada${a.motivo ? ` (${esc(a.motivo)})` : ""}.</p>` : ""}
    ${acoes.length ? `<div class="acoes">${acoes.join("")}</div>` : ""}
  </article>`;
}

function vistaPedidos() {
  const seg = `<div class="seg" role="group" aria-label="Que pedidos mostrar">
    <button data-acao="filtro-pedidos" data-id="tratar" aria-pressed="${filtroPedidos === "tratar"}">Por tratar</button>
    <button data-acao="filtro-pedidos" data-id="todos" aria-pressed="${filtroPedidos === "todos"}">Todos</button></div>`;
  let html = `<div class="sec-cab"><h2>Pedidos de experimental</h2>${seg}</div>`;
  if (filtroPedidos === "todos") {
    const todos = [...dados.pedidos].sort((x, y) => new Date(y.criado_em) - new Date(x.criado_em));
    return html + (todos.length ? `<div class="lista duas">${todos.map(p => cartaoPedido(p)).join("")}</div>`
      : `<div class="vazio">Ainda não há pedidos.</div>`);
  }
  const grupos = [
    ["confirmado_pessoa", "Dar o ok final", "A pessoa já confirmou no e-mail. Ao dar o ok final, a vaga desce no painel e no site."],
    ["pendente", "Validar", "Pedidos novos do site. Veja se há mesmo vaga e valide: sai um e-mail para a pessoa confirmar."],
    ["a_espera", "À espera da pessoa", "Já saiu o e-mail. Se a pessoa não confirmar em 24 horas, o pedido expira sozinho."],
  ];
  let algum = false;
  for (const [est, titulo, texto] of grupos) {
    const lista = dados.pedidos.filter(p => p.estado === est).sort((x, y) => new Date(aulaDe(x.aula_id).inicio) - new Date(aulaDe(y.aula_id).inicio));
    if (!lista.length) continue;
    algum = true;
    html += `<div class="grupo"><h3>${titulo}</h3><span class="n">${lista.length}</span><p>${texto}</p></div>
      <div class="lista duas">${lista.map(p => cartaoPedido(p)).join("")}</div>`;
  }
  const porConverter = dados.pedidos.filter(p => p.estado === "confirmado" && !p.aluno_id && aulaPassou(aulaDe(p.aula_id)) && p.presente !== false);
  if (porConverter.length) {
    algum = true;
    html += `<div class="grupo"><h3>Já fizeram a experimental</h3><span class="n">${porConverter.length}</span><p>Se a pessoa se inscrever, carregue em «Converter em aluno»: a ficha fica preenchida com os dados do pedido.</p></div>
      <div class="lista duas">${porConverter.map(p => cartaoPedido(p)).join("")}</div>`;
  }
  return html + (algum ? "" : `<div class="vazio">Não há nada por tratar. 🎯</div>`);
}

/* ===================== AULAS ===================== */
function chipsAula(a) {
  const n = {};
  pedidosDe(a.id).forEach(p => { n[p.estado] = (n[p.estado] || 0) + 1; });
  const chips = ["pendente", "a_espera", "confirmado_pessoa"].filter(e => n[e])
    .map(e => `<span class="estado e-${e}">${n[e]} ${ESTADOS[e].toLowerCase()}</span>`);
  if (a.cancelada) chips.unshift(`<span class="estado e-cancelado">Cancelada</span>`);
  else if (a.exp_fechadas) chips.unshift(`<span class="estado e-expirado">Experimentais fechadas</span>`);
  return chips.join("");
}
function linhaAula(a) {
  const p = partes(a.inicio), t = turmaDe(a.turma_id);
  const total = a.n_alunos + a.n_exp;
  return `<button class="aula${new Date(a.fim) <= Date.now() ? " passada" : ""}${a.cancelada ? " cancelada" : ""}" data-acao="ir" data-id="aula/${a.id}">
    <span class="data-bloco"><small>${DIAS[p.dow]}</small><b>${p.d}</b></span>
    <span class="aula-info"><b>${hora(a.inicio)} – ${hora(a.fim)}</b><small>${esc(t?.nome || "")} · ${a.n_alunos} ${a.n_alunos === 1 ? "aluno" : "alunos"}${a.n_exp ? ` + ${a.n_exp} exp.` : ""}</small><span class="chips">${chipsAula(a)}</span></span>
    <span class="vagas${a.vagas_exp <= 0 ? " cheia" : ""}"><b>${a.cancelada ? "—" : `${total}<i>/${a.linhas}</i>`}</b><small>${a.cancelada ? "cancelada" : `${a.vagas_exp} ${a.vagas_exp === 1 ? "vaga exp." : "vagas exp."}`}</small></span>
  </button>`;
}
function vistaAulas() {
  const agora = Date.now();
  const seg = `<div class="seg" role="group" aria-label="Que aulas mostrar">
    <button data-acao="filtro-aulas" data-id="proximas" aria-pressed="${filtroAulas === "proximas"}">Próximas</button>
    <button data-acao="filtro-aulas" data-id="calendario" aria-pressed="${filtroAulas === "calendario"}">Calendário</button>
    <button data-acao="filtro-aulas" data-id="passadas" aria-pressed="${filtroAulas === "passadas"}">Passadas</button></div>`;
  const lista = filtroAulas === "proximas" ? dados.aulas.filter(a => new Date(a.fim) > agora)
    : dados.aulas.filter(a => new Date(a.fim) <= agora).reverse();
  let html = `<div class="sec-cab"><h2>Aulas</h2>${seg}</div>
    <p class="nota-prazo">As aulas criam-se sozinhas a partir das <a href="#turmas">turmas</a> (8 semanas à frente). Para um feriado ou prova, abra a aula e carregue em «Cancelar esta aula».</p>`;
  if (filtroAulas === "calendario") return html + vistaCalendario();
  if (!lista.length) return html + `<div class="vazio">${filtroAulas === "proximas" ? "Não há aulas. Crie primeiro uma turma." : "Ainda não há aulas passadas (últimos 60 dias)."}</div>`;
  let mesAtual = "", bloco = "";
  for (const a of lista) {
    const p = partes(a.inicio);
    const mes = `${MESES[p.m - 1]} ${p.a}`;
    if (mes !== mesAtual) { if (bloco) html += `<div class="lista">${bloco}</div>`; bloco = ""; html += `<p class="mes">${mes}</p>`; mesAtual = mes; }
    bloco += linhaAula(a);
  }
  return html + `<div class="lista">${bloco}</div>`;
}

/* Calendário: um mês com as aulas (turmas) de cada dia. Toque num dia para ver as aulas e abrir uma. */
function vistaCalendario() {
  const hoje = dados.hoje;
  if (!calMes) calMes = hoje.slice(0, 7);
  const [A, M] = calMes.split("-").map(Number);
  const porDia = {};
  dados.aulas.forEach(a => (porDia[dataISO(a.inicio)] ||= []).push(a));
  const iso = d => `${calMes}-${String(d).padStart(2, "0")}`;
  const nDias = new Date(Date.UTC(A, M, 0)).getUTCDate();
  const vazios = (new Date(Date.UTC(A, M - 1, 1)).getUTCDay() + 6) % 7; // a semana começa à segunda
  const comAulas = Array.from({ length: nDias }, (_, i) => iso(i + 1)).filter(d => porDia[d]);
  if (!calDia || calDia.slice(0, 7) !== calMes || !porDia[calDia]) calDia = comAulas.find(d => d >= hoje) || comAulas[0] || null;
  const ponto = a => `<i class="${a.cancelada ? "cancelada" : a.vagas_exp <= 0 ? "cheia" : ""}"></i>`;
  let grelha = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map(d => `<span class="cal-sem">${d}</span>`).join("");
  grelha += "<span></span>".repeat(vazios);
  for (let d = 1; d <= nDias; d++) {
    const dia = iso(d), aulas = porDia[dia] || [];
    grelha += `<button class="cal-dia${aulas.length ? " tem" : ""}${dia === hoje ? " hoje" : ""}${dia < hoje ? " passou" : ""}" data-acao="cal-dia" data-id="${dia}"
      aria-pressed="${dia === calDia}" aria-label="${d} de ${MESES[M - 1]}: ${aulas.length ? `${aulas.length} aula(s)` : "sem aulas"}"${aulas.length ? "" : " disabled"}>
      <b>${d}</b><span class="cal-pontos">${aulas.map(ponto).join("")}</span></button>`;
  }
  const doDia = calDia ? porDia[calDia] : [];
  return `<div class="mes-nav">
    <button class="bt-icone" data-acao="cal-mes" data-id="-1" aria-label="Mês anterior">${IC.voltar}</button>
    <b>${MESES[M - 1]} ${A}</b>
    <button class="bt-icone" data-acao="cal-mes" data-id="1" aria-label="Mês seguinte">${IC.seta}</button>
  </div>
  <div class="cal">${grelha}</div>
  <p class="cal-legenda"><span><i></i>com vagas para experimentais</span><span><i class="cheia"></i>sem vagas</span><span><i class="cancelada"></i>cancelada</span></p>
  ${calDia ? `<div class="grupo"><h3>${diaLongo(calDia + "T12:00:00Z")}</h3><p>Toque numa aula para juntar um aluno, mudar alguém de dia ou ver quem vem.</p></div>
  <div class="lista">${doDia.map(linhaAula).join("")}</div>`
  : `<div class="vazio">Não há aulas neste mês. As aulas aparecem até 8 semanas à frente, a partir das <a href="#turmas">turmas</a>.</div>`}`;
}

function botoesPresenca(aulaId, { aluno, pedido, presente }) {
  const dataAttr = aluno ? `data-aluno="${aluno}"` : `data-pedido="${pedido}"`;
  return `<span class="presenca" role="group" aria-label="Presença">
    <button data-acao="presenca" data-id="${aulaId}" ${dataAttr} data-valor="true" aria-pressed="${presente === true}">Veio</button>
    <button data-acao="presenca" data-id="${aulaId}" ${dataAttr} data-valor="false" aria-pressed="${presente === false}">Faltou</button></span>`;
}
function vistaAula(a) {
  const t = turmaDe(a.turma_id);
  const pedidos = pedidosDe(a.id);
  const exp = pedidos.filter(p => p.estado === "confirmado");
  const outros = pedidos.filter(p => p.estado !== "confirmado")
    .sort((x, y) => ORDEM_ESTADOS.indexOf(x.estado) - ORDEM_ESTADOS.indexOf(y.estado));
  const alunos = a.alunos.map(alunoDe).filter(Boolean).sort((x, y) => nomeAluno(x).localeCompare(nomeAluno(y), "pt"));
  const naoVem = dados.alteracoes.filter(x => x.aula_id === a.id && x.tipo === "nao_vem");
  const total = a.n_alunos + a.n_exp;
  const presencas = aulaJaFoiOuHoje(a) && !a.cancelada;
  const nVeio = alunos.filter(al => presencaDe(a.id, al.id)?.presente).length + exp.filter(p => p.presente).length;
  let porque = "";
  if (a.cancelada) porque = "a aula está cancelada";
  else if (!dados.config.online) porque = "as marcações online estão desligadas (Definições)";
  else if (a.exp_fechadas) porque = "fechou as experimentais nesta aula";
  else if (aulaPassou(a)) porque = "a aula já começou";
  const pessoa = (al) => {
    const x = alteracaoDe(a.id, al.id);
    return `<li><div><button class="link-nome" data-acao="ir" data-id="aluno/${al.id}">${esc(nomeAluno(al))}</button>
      ${x?.tipo === "vem" ? `<span class="chip amarelo">${esc(x.nota || "extra")}</span>` : ""}${eMenor(al.data_nascimento) ? `<span class="chip">menor</span>` : ""}</div>
      <span class="li-acoes">${presencas ? botoesPresenca(a.id, { aluno: al.id, presente: presencaDe(a.id, al.id)?.presente }) : ""}
      ${!aulaPassou(a) && !a.cancelada ? `<button class="bt-icone" data-acao="mudar-dia" data-id="${a.id}" data-aluno="${al.id}" aria-label="Mudar ${esc(nomeAluno(al))} de dia" title="Não vem / mudar de dia">${IC.trocar}</button>` : ""}</span></li>`;
  };
  return `<button class="voltar" data-acao="ir" data-id="aulas">${IC.voltar}Todas as aulas</button>
  <section class="aula-detalhe">
    <h2>${diaLongo(a.inicio)}</h2>
    <div class="aula-linha">${IC.relogio}${hora(a.inicio)} – ${hora(a.fim)} ${t ? `<small>· ${esc(turmaLonga(t))}</small>` : ""}${aulaPassou(a) ? " <small>· já passou</small>" : ""}</div>
    ${a.cancelada ? `<p class="nota-cheia">Aula cancelada${a.motivo ? `: ${esc(a.motivo)}` : ""}. Não aparece no site.</p>` : `
    <div class="numeros mini">
      <div class="numero"><b>${a.n_alunos}</b><small>alunos</small></div>
      <div class="numero"><b>${a.n_exp}</b><small>experimentais</small></div>
      <div class="numero"><b>${total}<i>/${a.linhas}</i></b><small>linhas ocupadas</small></div>
      <div class="numero${a.vagas_site <= 0 ? " alerta" : ""}"><b>${a.vagas_site}</b><small>vagas no site</small></div>
    </div>
    ${medidor(total, a.linhas, a.linhas_livres <= 0)}
    <p class="nota-prazo">Vagas para experimentais = o menor entre <b>${a.linhas_livres} linhas livres</b> e o <b>limite de ${a.limite}</b> por aula${a.n_exp ? ` (menos ${a.n_exp} já confirmada${a.n_exp > 1 ? "s" : ""})` : ""} = <b>${a.vagas_exp}</b>.${porque && a.vagas_exp > 0 ? ` O site mostra 0 porque ${porque}.` : ""}</p>`}
    ${a.notas ? `<p class="comentario">${esc(a.notas)}</p>` : ""}
    <div class="acoes">
      ${!aulaPassou(a) ? (a.cancelada ? botao("aula-reabrir", "Voltar a abrir a aula", "bt-sec", a.id, IC.ok) : botao("aula-cancelar", "Cancelar esta aula", "bt-sec", a.id, IC.x)) : ""}
      ${!aulaPassou(a) && !a.cancelada ? (a.exp_fechadas ? botao("aula-abrir-exp", "Abrir experimentais no site", "bt-sec", a.id, IC.ok) : botao("aula-fechar-exp", "Fechar experimentais no site", "bt-sec", a.id, IC.cadeado)) : ""}
      ${botao("aula-notas", a.notas ? "Editar notas" : "Notas", "bt-sec", a.id, IC.lapis)}
    </div>
  </section>

  <div class="grupo"><h3>Quem vem</h3><span class="n">${total}</span>${presencas ? `<p>Marque as presenças, se quiser (é opcional). ${nVeio ? `${nVeio} já marcado(s) como presente.` : ""}</p>` : ""}</div>
  <ul class="quem-vem">
    ${alunos.map(pessoa).join("")}
    ${exp.map(p => `<li class="exp"><div><b>${esc(p.nome)} ${esc(p.apelido)}</b> <span class="chip azul">experimental</span>
      ${p.aluno_id ? `<button class="chip verde" data-acao="ir" data-id="aluno/${p.aluno_id}">já é aluno</button>` : ""}</div>
      <span class="li-acoes"><a href="tel:${esc(p.telemovel.replace(/\s/g, ""))}">${esc(p.telemovel)}</a>
      ${presencas ? botoesPresenca(a.id, { pedido: p.id, presente: p.presente }) : ""}
      ${aulaPassou(a) ? (p.aluno_id ? "" : botao("converter", "Converter em aluno", "bt-texto azul", p.id)) : botao("cancelar", "Cancelar", "bt-texto", p.id)}</span></li>`).join("")}
  </ul>
  ${!total ? `<div class="vazio">Ainda ninguém nesta aula.</div>` : ""}
  ${!aulaPassou(a) && !a.cancelada ? `<div class="acoes">${botao("juntar-aluno", "Juntar um aluno a esta aula", "bt-sec", a.id, IC.mais)}</div>` : ""}
  ${naoVem.length ? `<div class="grupo"><h3>Avisaram que não vêm</h3><span class="n">${naoVem.length}</span></div>
  <ul class="quem-vem nao">${naoVem.map(x => `<li><div><button class="link-nome" data-acao="ir" data-id="aluno/${x.aluno_id}">${esc(nomeAluno(alunoDe(x.aluno_id)))}</button>${x.nota ? ` <small>· ${esc(x.nota)}</small>` : ""}</div>
    ${!aulaPassou(a) ? `<button class="bt bt-texto azul" data-acao="desfazer-dia" data-id="${a.id}" data-aluno="${x.aluno_id}">Afinal vem</button>` : ""}</li>`).join("")}</ul>` : ""}
  <div class="grupo"><h3>Outros pedidos de experimental</h3><span class="n">${outros.length}</span></div>
  ${outros.length ? `<div class="lista">${outros.map(p => cartaoPedido(p, false)).join("")}</div>` : `<div class="vazio">Sem outros pedidos.</div>`}`;
}

/* ===================== ALUNOS ===================== */
function alunosFiltrados() {
  const txt = fAlunos.texto.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return dados.alunos.filter(al => {
    if (fAlunos.estado && al.estado !== fAlunos.estado) return false;
    if (fAlunos.modalidade && al.modalidade !== fAlunos.modalidade) return false;
    if (fAlunos.turma === "sem" && inscricoesAtuais(al).length) return false;
    if (fAlunos.turma && fAlunos.turma !== "sem" && !inscricoesAtuais(al).some(i => String(i.turma_id) === fAlunos.turma)) return false;
    if (txt) {
      const alvo = [al.nome, al.apelido, al.telemovel, al.email, al.licenca, al.clube].join(" ").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (!txt.split(/\s+/).every(p => alvo.includes(p))) return false;
    }
    return true;
  });
}
function vistaAlunos() {
  const lista = alunosFiltrados();
  const opc = (v, t, sel) => `<option value="${esc(v)}"${String(v) === String(sel) ? " selected" : ""}>${esc(t)}</option>`;
  return `<div class="sec-cab"><h2>Alunos</h2><div class="acoes">
      ${botao("exportar", "Exportar", "bt-sec", "", IC.baixar, ' title="Exportar para Excel (CSV)"')}
      ${botao("novo-aluno", "Novo aluno", "bt-pri", "", IC.mais)}</div></div>
  <div class="filtros">
    <input class="pesquisa" id="pesqAlunos" type="search" placeholder="Pesquisar nome, telefone, e-mail, licença…" value="${esc(fAlunos.texto)}" aria-label="Pesquisar alunos">
    <select id="fEstado" aria-label="Estado">${opc("ativo", "Ativos", fAlunos.estado)}${opc("pausa", "Em pausa", fAlunos.estado)}${opc("saiu", "Saíram", fAlunos.estado)}${opc("", "Todos os estados", fAlunos.estado)}</select>
    <select id="fTurma" aria-label="Turma">${opc("", "Todas as turmas", fAlunos.turma)}${dados.turmas.filter(t => t.ativa).map(t => opc(t.id, turmaLonga(t), fAlunos.turma)).join("")}${opc("sem", "Sem turma", fAlunos.turma)}</select>
    <select id="fModalidade" aria-label="Modalidade">${opc("", "Todas as modalidades", fAlunos.modalidade)}${Object.entries(MODALIDADES).map(([k, v]) => opc(k, v, fAlunos.modalidade)).join("")}</select>
  </div>
  <p class="nota-prazo" id="contaAlunos">${lista.length} ${lista.length === 1 ? "aluno" : "alunos"}</p>
  <div class="lista" id="listaAlunos">${lista.map(linhaAluno).join("") || `<div class="vazio">Nenhum aluno encontrado.</div>`}</div>`;
}
function linhaAluno(al) {
  const ins = inscricoesAtuais(al).map(i => turmaDe(i.turma_id)).filter(Boolean);
  const id = idade(al.data_nascimento);
  return `<button class="linha-aluno" data-acao="ir" data-id="aluno/${al.id}">
    <span class="avatar">${esc((al.nome[0] || "") + (al.apelido[0] || ""))}</span>
    <span class="aula-info"><b>${esc(nomeAluno(al))}</b>
      <small>${[al.modalidade && MODALIDADES[al.modalidade], id !== null && `${id} anos`, al.telemovel].filter(Boolean).map(esc).join(" · ")}</small>
      <span class="chips">${ins.map(t => `<span class="chip">${esc(turmaCurta(t))}</span>`).join("")}${al.estado !== "ativo" ? `<span class="chip ${al.estado === "saiu" ? "vermelho" : "amarelo"}">${ESTADOS_ALUNO[al.estado]}</span>` : ""}${eMenor(al.data_nascimento) ? `<span class="chip">menor</span>` : ""}</span></span>
    ${IC.seta}</button>`;
}
function vistaAluno(al) {
  const id = idade(al.data_nascimento);
  const atuais = inscricoesAtuais(al), antigas = al.inscricoes.filter(i => i.ate && i.ate < dados.hoje);
  const proximas = dados.aulas.filter(a => !aulaPassou(a) && !a.cancelada && a.alunos.includes(al.id)).slice(0, 6);
  const naoVem = dados.alteracoes.filter(x => x.aluno_id === al.id && x.tipo === "nao_vem" && aulaDe(x.aula_id) && !aulaPassou(aulaDe(x.aula_id)));
  const pres = dados.presencas.filter(p => p.aluno_id === al.id);
  const veio = pres.filter(p => p.presente).length;
  const mens = dados.mensalidades.filter(m => m.aluno_id === al.id);
  const pedido = al.pedido_id && dados.pedidos.find(p => p.id === al.pedido_id);
  const campo = (rot, val) => val ? `<div><dt>${rot}</dt><dd>${val}</dd></div>` : "";
  return `<button class="voltar" data-acao="ir" data-id="alunos">${IC.voltar}Todos os alunos</button>
  <section class="aula-detalhe">
    <div class="ficha-cab"><span class="avatar grande">${esc((al.nome[0] || "") + (al.apelido[0] || ""))}</span>
      <div><h2>${esc(nomeAluno(al))}</h2><span class="chips">${al.estado !== "ativo" ? `<span class="chip ${al.estado === "saiu" ? "vermelho" : "amarelo"}">${ESTADOS_ALUNO[al.estado]}</span>` : `<span class="chip verde">Ativo</span>`}
        ${atuais.map(i => `<span class="chip">${esc(turmaCurta(turmaDe(i.turma_id)))}${i.desde > dados.hoje ? ` a partir de ${dataCurta(i.desde)}` : ""}</span>`).join("")}</span></div></div>
    <div class="contactos">
      ${al.telemovel ? `<a href="tel:${esc(al.telemovel.replace(/\s/g, ""))}">${IC.tel}${esc(al.telemovel)}</a>` : ""}
      ${al.email ? `<a href="mailto:${esc(al.email)}">${IC.mail}${esc(al.email)}</a>` : ""}
    </div>
    <dl class="ficha">
      ${campo("Data de nascimento", al.data_nascimento && `${dataCurta(al.data_nascimento)} (${id} anos)`)}
      ${campo("Modalidade", al.modalidade && MODALIDADES[al.modalidade])}
      ${campo("Licença federativa", esc(al.licenca))}
      ${campo("Clube", esc(al.clube))}
      ${campo("Inscrição", dataCurta(al.data_inscricao))}
      ${campo("Vem", `${vezesSemana(al)}× por semana`)}
      ${campo("Mensalidade", al.mensalidade !== null && euros(al.mensalidade))}
      ${campo("Pai ou mãe", (al.enc_nome || al.enc_telemovel) && `${esc(al.enc_nome || "")}${al.enc_telemovel ? ` · <a href="tel:${esc(al.enc_telemovel.replace(/\s/g, ""))}">${esc(al.enc_telemovel)}</a>` : ""}`)}
      ${campo("Veio de", pedido && `aula experimental de ${esc(textoAula(aulaDe(pedido.aula_id)))}`)}
      ${campo("Presenças (últimos 60 dias)", pres.length && `${veio} de ${pres.length} aulas marcadas`)}
    </dl>
    ${al.notas ? `<p class="comentario">${esc(al.notas)}</p>` : ""}
    <div class="acoes">${botao("editar-aluno", "Editar ficha e turmas", "bt-pri", al.id, IC.lapis)}${botao("apagar-aluno", "Apagar ficha", "bt-texto", al.id, IC.lixo)}</div>
  </section>

  ${al.estado === "ativo" ? `<div class="grupo"><h3>Próximas aulas</h3><p>Para uma falta avisada ou para compensar noutro dia, carregue no botão das setas.</p></div>
  <ul class="quem-vem">${proximas.map(a => `<li><div><button class="link-nome" data-acao="ir" data-id="aula/${a.id}">${esc(textoAula(a))}</button>
     ${alteracaoDe(a.id, al.id)?.tipo === "vem" ? `<span class="chip amarelo">${esc(alteracaoDe(a.id, al.id).nota || "extra")}</span>` : ""}</div>
     <button class="bt-icone" data-acao="mudar-dia" data-id="${a.id}" data-aluno="${al.id}" aria-label="Não vem / mudar de dia" title="Não vem / mudar de dia">${IC.trocar}</button></li>`).join("")}
   ${naoVem.map(x => `<li class="riscado"><div><button class="link-nome" data-acao="ir" data-id="aula/${x.aula_id}">${esc(textoAula(aulaDe(x.aula_id)))}</button> <small>· não vem${x.nota ? ` (${esc(x.nota)})` : ""}</small></div>
     <button class="bt bt-texto azul" data-acao="desfazer-dia" data-id="${x.aula_id}" data-aluno="${al.id}">Afinal vem</button></li>`).join("")}</ul>
  ${!proximas.length && !naoVem.length ? `<div class="vazio">Sem aulas nas próximas semanas. Inscreva o aluno numa turma em «Editar ficha e turmas».</div>` : ""}
  <div class="acoes">${botao("juntar-aula", "Juntar a uma aula extra", "bt-sec", al.id, IC.mais)}</div>` : ""}

  ${antigas.length ? `<div class="grupo"><h3>Turmas anteriores</h3></div>
  <ul class="quem-vem nao">${antigas.map(i => `<li><div>${esc(turmaLonga(turmaDe(i.turma_id)))}</div><small>${dataCurta(i.desde)} a ${dataCurta(i.ate)}</small></li>`).join("")}</ul>` : ""}

  ${mens.length ? `<div class="grupo"><h3>Mensalidades</h3></div>
  <ul class="quem-vem nao">${mens.slice(0, 6).map(m => `<li><div>${textoMes(m.mes)} · ${euros(m.valor)}</div>${chipMens(m)}</li>`).join("")}</ul>` : ""}

  <div class="grupo"><h3>Histórico deste aluno</h3></div>
  ${histAluno ? (histAluno.length ? listaHist(histAluno) : `<div class="vazio">Sem registos.</div>`) : `<div class="vazio">A carregar…</div>`}`;
}

/* Ficha do aluno: nova, editar, ou a partir de um pedido de experimental */
function formAluno(al, pedido) {
  const novo = !al;
  const v = al || {
    nome: pedido?.nome || "", apelido: pedido?.apelido || "", telemovel: pedido?.telemovel || "", email: pedido?.email || "",
    data_nascimento: "", modalidade: "", licenca: "", clube: "EFTO", data_inscricao: dados.hoje, estado: "ativo",
    notas: pedido?.comentarios ? `Comentário no pedido: ${pedido.comentarios}` : "", enc_nome: "", enc_telemovel: "", mensalidade: null, inscricoes: [],
  };
  const atuais = new Set(inscricoesAtuais(v).map(i => i.turma_id));
  if (pedido && !atuais.size) { const t = aulaDe(pedido.aula_id)?.turma_id; if (t) atuais.add(t); }
  const turmas = dados.turmas.filter(t => t.ativa || atuais.has(t.id));
  const sel = (nome, opcoes, val) => `<select name="${nome}">${opcoes.map(([k, t]) => `<option value="${k}"${k === (val || "") ? " selected" : ""}>${t}</option>`).join("")}</select>`;
  const html = `<h3>${novo ? (pedido ? "Converter em aluno" : "Novo aluno") : "Editar ficha"}</h3>
  <form id="formAluno" novalidate class="grelha-form">
    ${pedido ? `<p class="nota-prazo">Dados vindos do pedido de experimental. Complete o que faltar (nada é obrigatório além do nome).</p>` : ""}
    <div class="duas"><label class="campo">Nome<input name="nome" value="${esc(v.nome)}" maxlength="60" required></label>
      <label class="campo">Apelido<input name="apelido" value="${esc(v.apelido)}" maxlength="60" required></label></div>
    <div class="duas"><label class="campo">Telemóvel<input name="telemovel" type="tel" value="${esc(v.telemovel)}" maxlength="20"></label>
      <label class="campo">E-mail<input name="email" type="email" value="${esc(v.email)}" maxlength="120"></label></div>
    <div class="duas"><label class="campo">Data de nascimento<input name="data_nascimento" type="date" value="${esc(v.data_nascimento || "")}" max="${dados.hoje}"></label>
      <label class="campo">Modalidade${sel("modalidade", [["", "—"], ...Object.entries(MODALIDADES)], v.modalidade)}</label></div>
    <fieldset class="campo-menor" id="campoMenor"><legend>Menor de idade: pai ou mãe <small>(opcional)</small></legend>
      <div class="duas"><label class="campo">Nome<input name="enc_nome" value="${esc(v.enc_nome || "")}" maxlength="120"></label>
      <label class="campo">Telemóvel<input name="enc_telemovel" type="tel" value="${esc(v.enc_telemovel || "")}" maxlength="20"></label></div></fieldset>
    <div class="duas"><label class="campo">N.º de licença federativa<input name="licenca" value="${esc(v.licenca || "")}" maxlength="40"></label>
      <label class="campo">Clube<input name="clube" value="${esc(v.clube || "")}" maxlength="80"></label></div>
    <div class="duas"><label class="campo">Data de inscrição<input name="data_inscricao" type="date" value="${esc(v.data_inscricao || dados.hoje)}"></label>
      <label class="campo">Estado${sel("estado", Object.entries(ESTADOS_ALUNO), v.estado)}</label></div>
    <div class="campo">Turmas <small>(1 = uma vez por semana, 2 = duas vezes)</small>
      <div class="caixas">${turmas.map(t => `<label class="caixa"><input type="checkbox" name="turma" value="${t.id}"${atuais.has(t.id) ? " checked" : ""}><span>${esc(turmaLonga(t))} <small>${t.inscritos}/${dados.config.linhas}</small></span></label>`).join("") || `<small>Ainda não há turmas.</small>`}</div></div>
    ${novo ? "" : `<label class="campo" id="campoDesde" hidden>A mudança de turma vale a partir de<input name="desde" type="date" value="${dados.hoje}"><small>As aulas antes desta data ficam como estavam.</small></label>`}
    <label class="campo">Mensalidade habitual (€) <small>(opcional)</small><input name="mensalidade" inputmode="decimal" value="${v.mensalidade ?? ""}" placeholder="ex.: 30"></label>
    <label class="campo">Notas<textarea name="notas" maxlength="2000">${esc(v.notas || "")}</textarea></label>
    ${botoesForm(novo ? "Criar ficha" : "Guardar")}
  </form>`;
  return formJanela(html, "formAluno", async f => {
    const turmasSel = [...f.querySelectorAll("[name=turma]:checked")].map(c => Number(c.value));
    const d = Object.fromEntries(["nome", "apelido", "telemovel", "email", "data_nascimento", "modalidade", "licenca", "clube",
      "data_inscricao", "estado", "notas", "enc_nome", "enc_telemovel", "mensalidade"].map(k => [k, f[k].value]));
    if (!d.nome.trim() || !d.apelido.trim()) throw new Error("Escreva o nome e o apelido.");
    if (d.mensalidade && !/^\d+([.,]\d{1,2})?$/.test(d.mensalidade.trim())) throw new Error("A mensalidade deve ser um número, ex.: 30 ou 27,50.");
    const r = await rpc("guardar_aluno", { p_id: novo ? null : al.id, p_dados: d, p_turmas: turmasSel,
      p_desde: novo ? null : f.desde.value || null, p_pedido_id: pedido ? pedido.id : null });
    if (novo) setTimeout(() => ir("aluno/" + r.id), 0);
    return novo ? (pedido ? `${d.nome} é agora aluno da escola.` : "Ficha criada.") : "Ficha guardada.";
  }, f => {
    const menor = () => { const i = f.data_nascimento.value ? idade(f.data_nascimento.value) : null; f.querySelector("#campoMenor").hidden = !(i !== null && i < 18) && !f.enc_nome.value && !f.enc_telemovel.value; };
    menor();
    f.data_nascimento.addEventListener("input", menor);
    if (!novo) f.addEventListener("change", () => {
      const agora = new Set([...f.querySelectorAll("[name=turma]:checked")].map(c => Number(c.value)));
      const mudou = agora.size !== atuais.size || [...agora].some(t => !atuais.has(t));
      f.querySelector("#campoDesde").hidden = !mudou;
    });
  });
}

function exportarCSV() {
  const lista = alunosFiltrados();
  const cab = ["Nome", "Apelido", "Telemóvel", "E-mail", "Data de nascimento", "Idade", "Modalidade", "Licença federativa", "Clube",
    "Data de inscrição", "Estado", "Turmas", "Vezes por semana", "Pai ou mãe", "Telemóvel pai/mãe", "Mensalidade", "Notas"];
  const linhas = lista.map(al => [al.nome, al.apelido, al.telemovel, al.email, dataCurta(al.data_nascimento), idade(al.data_nascimento) ?? "",
    al.modalidade ? MODALIDADES[al.modalidade] : "", al.licenca, al.clube, dataCurta(al.data_inscricao), ESTADOS_ALUNO[al.estado],
    inscricoesAtuais(al).map(i => turmaLonga(turmaDe(i.turma_id))).join(" + "), vezesSemana(al), al.enc_nome, al.enc_telemovel,
    al.mensalidade !== null ? String(al.mensalidade).replace(".", ",") : "", al.notas]);
  /* ";" e a marca BOM: o Excel em português abre logo em colunas e com acentos certos */
  const celula = c => { let s = String(c ?? ""); if (/^[=@]|^[+-](?!\d)/.test(s)) s = "'" + s; return /[;"\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const csv = [cab, ...linhas].map(l => l.map(celula).join(";")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  a.download = `alunos-efto-${dados.hoje}.csv`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  aviso(`${lista.length} alunos exportados.`);
}

/* Não vem / mudar de dia (falta avisada ou compensação noutro dia) */
function formMudarDia(aulaId, alunoId) {
  const a = aulaDe(aulaId), al = alunoDe(alunoId);
  const destinos = dados.aulas.filter(x => !aulaPassou(x) && !x.cancelada && x.id !== aulaId && !x.alunos.includes(alunoId));
  const html = `<h3>${esc(nomeAluno(al))}</h3>
  <form id="formDia" novalidate class="grelha-form">
    <p>Aula de <b>${esc(textoAula(a))}</b></p>
    <div class="caixas">
      <label class="caixa"><input type="radio" name="tipo" value="nao_vem" checked><span><b>Não vem</b> <small>(falta avisada)</small></span></label>
      <label class="caixa"><input type="radio" name="tipo" value="mover"><span><b>Passa para outro dia</b> <small>(compensação)</small></span></label>
    </div>
    <label class="campo" id="campoPara" hidden>Para que aula?<select name="para">${destinos.map(x => `<option value="${x.id}"${x.linhas_livres <= 0 ? " disabled" : ""}>${esc(textoAula(x))} — ${x.linhas_livres <= 0 ? "carreira cheia" : `${x.linhas_livres} linhas livres`}</option>`).join("")}</select></label>
    <label class="campo">Nota <small>(opcional)</small><input name="nota" maxlength="200" placeholder="ex.: está doente"></label>
    ${botoesForm("Guardar")}
  </form>`;
  return formJanela(html, "formDia", async f => {
    const nota = f.nota.value;
    if (f.tipo.value === "mover") {
      if (!f.para.value) throw new Error("Escolha a aula.");
      await rpc("mover_aluno", { p_aluno: alunoId, p_de: aulaId, p_para: Number(f.para.value), p_nota: nota || null });
      return `${al.nome} passa para ${textoAula(aulaDe(Number(f.para.value)))}.`;
    }
    await rpc("alterar_dia", { p_aluno: alunoId, p_aula: aulaId, p_tipo: "nao_vem", p_nota: nota || null });
    return `${al.nome} não vem a esta aula. A linha fica livre.`;
  }, f => f.addEventListener("change", () => { f.querySelector("#campoPara").hidden = f.tipo.value !== "mover"; }));
}
/* Juntar um aluno a uma aula (vindo da aula: escolhe o aluno; vindo do aluno: escolhe a aula) */
function formJuntar({ aulaId, alunoId }) {
  const html = aulaId ? (() => {
    const a = aulaDe(aulaId);
    const opc = dados.alunos.filter(al => al.estado === "ativo" && !a.alunos.includes(al.id));
    return `<h3>Juntar aluno</h3><form id="formJuntar" novalidate class="grelha-form">
      <p>Aula de <b>${esc(textoAula(a))}</b> · ${a.linhas_livres} linhas livres</p>
      <label class="campo">Aluno<select name="alvo">${opc.map(al => `<option value="${al.id}">${esc(nomeAluno(al))}</option>`).join("")}</select></label>
      <label class="campo">Nota <small>(opcional)</small><input name="nota" maxlength="200" placeholder="ex.: compensação da falta de segunda"></label>
      ${botoesForm("Juntar")}</form>`;
  })() : (() => {
    const al = alunoDe(alunoId);
    const opc = dados.aulas.filter(x => !aulaPassou(x) && !x.cancelada && !x.alunos.includes(alunoId));
    return `<h3>Aula extra</h3><form id="formJuntar" novalidate class="grelha-form">
      <p><b>${esc(nomeAluno(al))}</b> vem também a esta aula:</p>
      <label class="campo">Aula<select name="alvo">${opc.map(x => `<option value="${x.id}"${x.linhas_livres <= 0 ? " disabled" : ""}>${esc(textoAula(x))} — ${x.linhas_livres <= 0 ? "carreira cheia" : `${x.linhas_livres} linhas livres`}</option>`).join("")}</select></label>
      <label class="campo">Nota <small>(opcional)</small><input name="nota" maxlength="200" placeholder="ex.: compensação"></label>
      ${botoesForm("Juntar")}</form>`;
  })();
  return formJanela(html, "formJuntar", async f => {
    if (!f.alvo.value) throw new Error("Não há nada para escolher.");
    const aula = aulaId || Number(f.alvo.value), aluno = alunoId || Number(f.alvo.value);
    await rpc("alterar_dia", { p_aluno: aluno, p_aula: aula, p_tipo: "vem", p_nota: f.nota.value || "extra" });
    return `${alunoDe(aluno).nome} vem à aula de ${textoAula(aulaDe(aula))}.`;
  });
}

/* ===================== TURMAS ===================== */
function vistaTurmas() {
  const L = dados.config.linhas;
  const ativas = dados.turmas.filter(t => t.ativa), arquivadas = dados.turmas.filter(t => !t.ativa);
  const cartao = t => {
    const alunos = dados.alunos.filter(al => al.estado === "ativo" && al.inscricoes.some(i => i.turma_id === t.id && i.desde <= dados.hoje && (!i.ate || i.ate >= dados.hoje)));
    return `<article class="cartao${t.ativa ? "" : " arquivada"}">
      <div class="cartao-cab"><h4>${DIAS_ISO[t.dia_semana]} · ${h(t.hora_inicio)}–${h(t.hora_fim)}</h4>${t.ativa ? "" : `<span class="estado e-expirado">Arquivada</span>`}</div>
      ${t.nome ? `<small class="quando">${esc(t.nome)}</small>` : ""}
      <div class="ocupa"><div><span>Alunos inscritos</span><span><b>${t.inscritos}</b>/${L}</span></div>${medidor(t.inscritos, L, t.inscritos >= L)}</div>
      <p class="nota-prazo">${t.limite_exp === 0 ? "<b>Sem aulas experimentais</b> (não aparece no site para marcar)" : `Limite de experimentais: <b>${t.limite_exp ?? dados.config.limite}</b> por aula${t.limite_exp === null ? " (o geral)" : " (só desta turma)"}`}${t.comeca && t.comeca > dados.hoje ? `<br>Começa a <b>${dataCurta(t.comeca)}</b>` : ""}</p>
      ${t.notas ? `<p class="comentario">${esc(t.notas)}</p>` : ""}
      ${alunos.length ? `<details><summary>Ver os ${alunos.length} alunos</summary><ul class="nomes">${alunos.map(al => `<li><a href="#aluno/${al.id}">${esc(nomeAluno(al))}</a></li>`).join("")}</ul></details>` : ""}
      <div class="acoes">${botao("editar-turma", "Editar", "bt-sec", t.id, IC.lapis)}${t.ativa ? botao("arquivar-turma", "Arquivar", "bt-texto", t.id) : botao("ativar-turma", "Voltar a ativar", "bt-sec", t.id, IC.ok)}</div>
    </article>`;
  };
  return `<div class="sec-cab"><h2>Turmas</h2>${botao("nova-turma", "Nova turma", "bt-pri", "", IC.mais)}</div>
  <p class="nota-prazo">Cada turma é um dia da semana com horário. As aulas das próximas 8 semanas criam-se sozinhas. Para mudar o horário, basta editar a turma.</p>
  <div class="lista duas">${ativas.map(cartao).join("") || `<div class="vazio">Ainda não há turmas. Carregue em «Nova turma».</div>`}</div>
  ${arquivadas.length ? `<div class="grupo"><h3>Arquivadas</h3></div><div class="lista duas">${arquivadas.map(cartao).join("")}</div>` : ""}`;
}
/* Turnos de cada dia: segunda e quarta têm 2 turnos; terça e quinta só o 1.º (e sem experimentais) */
const TURNOS_DIA = {
  1: [["19:00", "20:30", "1.º Turno"], ["20:30", "22:00", "2.º Turno"]],
  2: [["19:00", "20:30", "1.º Turno"]],
  3: [["19:00", "20:30", "1.º Turno"], ["20:30", "22:00", "2.º Turno"]],
  4: [["19:00", "20:30", "1.º Turno"]]
};
const DIAS_SEM_EXP = [2, 4];
function formTurma(t) {
  const nova = !t;
  const v = t || { dia_semana: 1, hora_inicio: "19:00", hora_fim: "20:30", limite_exp: null, notas: "", comeca: null };
  const dias = Object.keys(TURNOS_DIA).map(Number);
  if (!dias.includes(v.dia_semana)) dias.push(v.dia_semana); // turma antiga noutro dia
  const [ha, ma] = dados.hoje.split("-").map(Number);
  const inicioMesSeguinte = ma === 12 ? `${ha + 1}-01-01` : `${ha}-${String(ma + 1).padStart(2, "0")}-01`;
  const html = `<h3>${nova ? "Nova turma" : "Editar turma"}</h3>
  <form id="formTurma" novalidate class="grelha-form">
    <label class="campo">Dia da semana<select name="dia">${dias.map(d => `<option value="${d}"${d === v.dia_semana ? " selected" : ""}>${DIAS_ISO[d]}</option>`).join("")}</select></label>
    <div class="campo">Turno<div class="atalhos" id="turnos"></div></div>
    <p class="campo">Nome <small>(automático)</small><b id="nomeTurma"></b></p>
    <label class="campo" id="campoLimite">Limite de experimentais por aula <small>(vazio = o geral, que é ${dados.config.limite})</small><input name="limite" type="number" min="0" max="50" inputmode="numeric" value="${v.limite_exp ?? ""}"></label>
    <p class="nota-prazo" id="semExp" hidden>Às terças e quintas <b>não há aulas experimentais</b>. Estas aulas não aparecem no site para marcar.</p>
    <label class="campo">Começa em<input type="date" name="comeca" value="${v.comeca || (nova ? dados.hoje : "")}"><small>As aulas desta turma só aparecem a partir deste dia.</small></label>
    <label class="campo">Notas <small>(opcional)</small><textarea name="notas" maxlength="300">${esc(v.notas || "")}</textarea></label>
    ${nova ? "" : `<p class="nota-prazo">Se mudar o turno, as aulas futuras mudam de hora. Se mudar o dia, as aulas futuras passam para o dia novo (as que já têm experimentais marcadas ficam no dia antigo).</p>`}
    ${botoesForm(nova ? "Criar turma" : "Guardar")}
  </form>`;
  let turno = null, mexeuData = false;
  return formJanela(html, "formTurma", async f => {
    if (!turno) throw new Error("Escolha o turno.");
    const dia = Number(f.dia.value), semExp = DIAS_SEM_EXP.includes(dia);
    const r = await rpc("guardar_turma", { p_id: nova ? null : t.id, p_nome: turno[2], p_dia: dia,
      p_inicio: turno[0], p_fim: turno[1], p_limite: semExp ? 0 : (f.limite.value === "" ? null : Number(f.limite.value)),
      p_notas: f.notas.value, p_comeca: f.comeca.value || null });
    return nova ? "Turma criada. As aulas já aparecem em «Aulas»." : `Turma guardada.${r.aulas_mantidas ? ` ${r.aulas_mantidas} aula(s) com experimentais ficaram no dia antigo.` : ""}`;
  }, f => {
    const desenhar = () => {
      const dia = Number(f.dia.value), lista = TURNOS_DIA[dia] || [[v.hora_inicio, v.hora_fim, v.nome || "1.º Turno"]];
      if (!turno || !lista.some(x => x[0] === turno[0])) turno = lista.find(x => x[0] === v.hora_inicio) || lista[0];
      turno = lista.find(x => x[0] === turno[0]);
      f.querySelector("#turnos").innerHTML = lista.map((x, i) => `<button type="button" data-turno="${i}" aria-pressed="${x === turno}">${x[2]} · ${h(x[0])}–${h(x[1])}</button>`).join("");
      f.querySelector("#nomeTurma").textContent = turno[2];
      const semExp = DIAS_SEM_EXP.includes(dia);
      f.querySelector("#campoLimite").hidden = semExp;
      f.querySelector("#semExp").hidden = !semExp;
      if (nova && !mexeuData) f.comeca.value = semExp && inicioMesSeguinte > dados.hoje ? inicioMesSeguinte : dados.hoje;
    };
    f.addEventListener("click", e => { const b = e.target.closest("[data-turno]"); if (b) { turno = (TURNOS_DIA[Number(f.dia.value)] || [])[Number(b.dataset.turno)] || turno; desenhar(); } });
    f.dia.addEventListener("change", desenhar);
    f.comeca.addEventListener("input", () => { mexeuData = true; });
    desenhar();
  });
}

/* ===================== MENSALIDADES ===================== */
const chipMens = m => m.estado === "pago" ? `<span class="chip verde">Paga${m.pago_em ? ` ${dataCurta(m.pago_em)}` : ""}</span>`
  : m.estado === "atraso" ? `<span class="chip vermelho">Em atraso</span>` : `<span class="chip amarelo">Por pagar</span>`;
function vistaMensalidades() {
  const doMes = dados.mensalidades.filter(m => m.mes === mesSel).sort((x, y) => nomeAluno(alunoDe(x.aluno_id)).localeCompare(nomeAluno(alunoDe(y.aluno_id)), "pt"));
  const soma = l => l.reduce((s, m) => s + Number(m.valor), 0);
  const pagas = doMes.filter(m => m.estado === "pago");
  const atraso = dados.mensalidades.filter(m => m.estado === "atraso" && m.mes !== mesSel).sort((x, y) => x.mes.localeCompare(y.mes));
  const atrasoMes = doMes.filter(m => m.estado === "atraso").length;
  const semMens = dados.alunos.filter(al => al.estado === "ativo" && al.mensalidade !== null && !doMes.some(m => m.aluno_id === al.id)).length;
  const linha = m => `<li><div><button class="link-nome" data-acao="ir" data-id="aluno/${m.aluno_id}">${esc(nomeAluno(alunoDe(m.aluno_id)))}</button>
      <small>${m.mes !== mesSel ? `${textoMes(m.mes)} · ` : ""}${euros(m.valor)}${m.notas ? ` · ${esc(m.notas)}` : ""}</small></div>
    <span class="li-acoes">${chipMens(m)}
      ${m.estado === "pago" ? `<button class="bt bt-texto azul" data-acao="mens-desfazer" data-id="${m.id}">Desfazer</button>` : botao("mens-pagar", "Paga", "bt-ok pequeno", m.id, IC.ok)}
      <button class="bt-icone" data-acao="mens-editar" data-id="${m.id}" aria-label="Editar">${IC.lapis}</button></span></li>`;
  return `<div class="sec-cab"><h2>Mensalidades</h2>${botao("mens-nova", "Adicionar", "bt-sec", "", IC.mais)}</div>
  <p class="nota-prazo">Opcional: só usa quem quiser. Fica «em atraso» a partir do dia ${dados.config.dia_limite + 1} do mês (muda-se em Definições).</p>
  ${atraso.length ? `<div class="grupo"><h3>Em atraso de outros meses</h3><span class="n vermelho">${atraso.length}</span><p>Total: <b>${euros(soma(atraso))}</b></p></div>
  <ul class="quem-vem mens">${atraso.map(linha).join("")}</ul>` : ""}
  <div class="mes-nav">
    <button class="bt-icone" data-acao="mes" data-id="-1" aria-label="Mês anterior">${IC.voltar}</button>
    <b>${textoMes(mesSel)}</b>
    <button class="bt-icone" data-acao="mes" data-id="1" aria-label="Mês seguinte">${IC.seta}</button>
  </div>
  <div class="numeros mini">
    <div class="numero"><b>${doMes.length}</b><small>mensalidades</small></div>
    <div class="numero"><b>${euros(soma(doMes)).replace(",00", "")}</b><small>total do mês</small></div>
    <div class="numero"><b>${euros(soma(pagas)).replace(",00", "")}</b><small>recebido</small></div>
    <div class="numero${atrasoMes ? " alerta" : ""}"><b>${doMes.length - pagas.length}</b><small>por receber${atrasoMes ? ` (${atrasoMes} em atraso)` : ""}</small></div>
  </div>
  ${semMens ? `<div class="acoes">${botao("mens-gerar", `Criar as mensalidades de ${textoMes(mesSel)} (${semMens} alunos)`, "bt-pri", "", IC.mais)}</div>
    <p class="nota-prazo">Cria uma mensalidade «por pagar» para cada aluno ativo com valor habitual na ficha.</p>` : ""}
  ${doMes.length ? `<ul class="quem-vem mens">${doMes.map(linha).join("")}</ul>` : `<div class="vazio">Sem mensalidades em ${textoMes(mesSel)}.</div>`}`;
}
function formMensalidade(m) {
  const nova = !m;
  const alunos = dados.alunos.filter(al => al.estado !== "saiu" || (m && al.id === m.aluno_id));
  const html = `<h3>${nova ? "Nova mensalidade" : "Editar mensalidade"}</h3>
  <form id="formMens" novalidate class="grelha-form">
    ${nova ? `<label class="campo">Aluno<select name="aluno">${alunos.map(al => `<option value="${al.id}" data-valor="${al.mensalidade ?? ""}">${esc(nomeAluno(al))}</option>`).join("")}</select></label>
    <label class="campo">Mês<input type="month" name="mes" value="${mesSel}"></label>`
    : `<p><b>${esc(nomeAluno(alunoDe(m.aluno_id)))}</b> · ${textoMes(m.mes)}</p>`}
    <label class="campo">Valor (€)<input name="valor" inputmode="decimal" value="${m ? String(m.valor).replace(".", ",") : ""}" placeholder="ex.: 30"></label>
    <label class="caixa"><input type="checkbox" name="pago"${m?.estado === "pago" ? " checked" : ""}><span>Já está paga</span></label>
    <label class="campo">Notas <small>(opcional)</small><input name="notas" maxlength="200" value="${esc(m?.notas || "")}" placeholder="ex.: pagou por MB Way"></label>
    ${botoesForm(nova ? "Adicionar" : "Guardar")}
    ${nova ? "" : `<button class="bt bt-texto" type="button" data-acao-form="apagar">Apagar esta mensalidade</button>`}
  </form>`;
  return formJanela(html, "formMens", async f => {
    const valor = f.valor.value.trim().replace(",", ".");
    if (!/^\d+(\.\d{1,2})?$/.test(valor)) throw new Error("Escreva o valor, ex.: 30 ou 27,50.");
    await rpc("guardar_mensalidade", { p_id: nova ? null : m.id, p_aluno: nova ? Number(f.aluno.value) : m.aluno_id,
      p_mes: nova ? `${f.mes.value}-01` : `${m.mes}-01`, p_valor: Number(valor), p_pago: f.pago.checked, p_notas: f.notas.value });
    return "Mensalidade guardada.";
  }, f => {
    const preencher = () => { if (nova && !f.valor.value) f.valor.value = (f.aluno.selectedOptions[0]?.dataset.valor || "").replace(".", ","); };
    if (nova) { preencher(); f.aluno.addEventListener("change", () => { f.valor.value = ""; preencher(); }); }
    f.querySelector("[data-acao-form=apagar]")?.addEventListener("click", async () => {
      try { await rpc("apagar_mensalidade", { p_id: m.id }); $("#janela").close("ok"); aviso("Mensalidade apagada."); await carregar(true); }
      catch (err) { f.querySelector(".erro-form").textContent = err.message; }
    });
  });
}

/* ===================== HISTÓRICO ===================== */
function listaHist(lista) {
  let dia = "", html = "";
  for (const x of lista) {
    const d = diaLongo(x.quando);
    if (d !== dia) { html += `${dia ? "</ul>" : ""}<p class="hist-dia">${d}</p><ul class="hist">`; dia = d; }
    html += `<li><span class="hist-ic">${IC_HIST[x.acao] || IC.relogio}</span>
      <div><p>${esc(x.detalhe)}</p><small>${hora(x.quando)} · ${esc(x.quem)}</small></div></li>`;
  }
  return html + "</ul>";
}
function vistaHistorico() {
  const opcoes = [["", "Todas as pessoas"], ...dados.equipa.map(e => [e.id, e.nome]), ["sistema", "Site e sistema"]]
    .map(([v, t]) => `<option value="${esc(v)}"${v === filtroHist ? " selected" : ""}>${esc(t)}</option>`).join("");
  const html = `<div class="sec-cab"><h2>Histórico</h2><label class="filtro"><span class="quando">Quem:</span><select id="filtroHist">${opcoes}</select></label></div>
    <p class="nota-prazo">Tudo o que se altera fica aqui: quem, o quê e quando.</p>`;
  if (!historico) return html + `<div class="vazio">A carregar…</div>`;
  if (!historico.length) return html + `<div class="vazio">Ainda não há nada registado.</div>`;
  return html + listaHist(historico);
}

/* ===================== DEFINIÇÕES E CONTA ===================== */
function vistaDefinicoes() {
  const c = dados.config;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const contas = dados.contas;
  const nAprov = contas ? contas.filter(x => x.estado === "aprovado").length : dados.equipa.length;
  return `<div class="sec-cab"><h2>Definições</h2></div>
  <section class="bloco"><h3>Marcações online de aulas experimentais</h3>
    <label class="interruptor"><input type="checkbox" id="swOnline"${c.online ? " checked" : ""}><span class="trilho"></span>
      <span><b>${c.online ? "Ligadas" : "Desligadas"}</b><small>${c.online ? "O site mostra o calendário com as vagas." : "O site não mostra o calendário: as pessoas só podem deixar o contacto e a escola liga."}</small></span></label>
  </section>
  <form class="bloco" id="formDefinicoes" novalidate>
    <h3>Carreira e vagas</h3>
    <p>As vagas de experimental de cada aula = o menor entre as linhas livres e o limite de experimentais.</p>
    <div class="duas">
      <label class="campo">Linhas da carreira<div class="passo-num"><button type="button" data-passo="-1" data-alvo="linhas" aria-label="Menos uma">−</button><input type="number" name="linhas" value="${c.linhas}" min="1" max="100" inputmode="numeric"><button type="button" data-passo="1" data-alvo="linhas" aria-label="Mais uma">+</button></div></label>
      <label class="campo">Limite geral de experimentais por aula<div class="passo-num"><button type="button" data-passo="-1" data-alvo="limite" aria-label="Menos um">−</button><input type="number" name="limite" value="${c.limite}" min="0" max="50" inputmode="numeric"><button type="button" data-passo="1" data-alvo="limite" aria-label="Mais um">+</button></div><small>Cada turma pode ter o seu (em Turmas).</small></label>
    </div>
    <label class="campo">Mensalidade fica em atraso depois do dia<input type="number" name="dia" value="${c.dia_limite}" min="1" max="28" inputmode="numeric"></label>
    <div class="acoes"><button class="bt bt-pri" type="submit">Guardar</button></div>
  </form>
  <section class="bloco"><h3>E-mail que recebe os avisos</h3>
    <p>Recebe um e-mail simples quando chega um pedido de experimental e quando uma pessoa confirma a presença.</p>
    <form id="formEmail" class="acoes"><input class="campo-email" name="email" type="email" value="${esc(c.email_avisos)}" required aria-label="E-mail dos avisos">
    <button class="bt bt-pri" type="submit">Guardar</button></form></section>
  <section class="bloco"><h3>Contas com acesso <small class="quando">${nAprov} de 10</small></h3>
    ${contas ? `<p>Quem cria conta em «Pedir acesso» aparece aqui. Só entra depois de aprovar. Máximo de 10 contas aprovadas.</p>
    <ul class="quem-vem nao">${contas.map(x => `<li><div><b>${esc(x.nome)}</b>${x.admin ? ` <span class="chip azul">administrador</span>` : ""} <small>${esc(x.email || "")}</small>
      ${x.estado !== "aprovado" ? `<span class="chip ${x.estado === "pendente" ? "amarelo" : "vermelho"}">${x.estado === "pendente" ? "à espera" : "recusada"}</span>` : ""}</div>
      <span class="li-acoes">${x.id === dados.eu.id ? `<small>(você)</small>`
        : x.estado === "pendente" ? `${botao("conta", "Aprovar", "bt-ok pequeno", x.id, "", ' data-conta="aprovar"')}${botao("conta", "Recusar", "bt-texto", x.id, "", ' data-conta="recusar"')}`
        : x.estado === "aprovado" ? botao("conta", "Remover", "bt-texto", x.id, "", ' data-conta="remover"')
        : botao("conta", "Apagar pedido", "bt-texto", x.id, "", ' data-conta="remover"')}</span></li>`).join("")}</ul>
    ${nAprov < 10 ? `<form id="formCriarConta" class="criar-conta" novalidate autocomplete="off">
      <h4>Criar conta para um colaborador</h4>
      <p>Dê-lhe o e-mail e a palavra-passe provisória. No 1.º login, o painel obriga-o a escolher uma palavra-passe só dele.</p>
      <label class="campo">Nome<input name="nome" maxlength="40" required autocomplete="off"></label>
      <label class="campo">E-mail<input name="email" type="email" required autocomplete="off"></label>
      <label class="campo">Palavra-passe provisória <small>(mínimo 8 letras ou números)</small><input name="senha" type="text" minlength="8" required autocomplete="off" spellcheck="false"></label>
      <div class="acoes"><button class="bt bt-pri" type="submit">Criar conta</button></div>
    </form>` : `<p><small>Para criar outra conta, remova primeiro uma das contas aprovadas.</small></p>`}`
    : `<p>${dados.equipa.map(e => esc(e.nome) + (e.admin ? " (administrador)" : "")).join(", ")}. Só o administrador aprova contas novas.</p>`}
  </section>
  <section class="bloco"><h3>Entrou como ${esc(dados.eu.nome)}</h3>
    <p>Cada alteração fica registada no Histórico com o nome de quem a fez.</p>
    <div class="acoes"><button class="bt bt-sec" data-acao="sair">Terminar sessão</button></div></section>
  <section class="bloco"><h3>Pôr o painel no ecrã do telemóvel</h3>
    ${pedidoInstalar ? `<button class="bt bt-pri" data-acao="instalar">Instalar agora</button>` : ""}
    ${ios ? `<ol><li>Abra esta página no <b>Safari</b>.</li><li>Toque no botão <b>Partilhar</b> (quadrado com seta para cima).</li><li>Escolha <b>Adicionar ao ecrã principal</b>.</li></ol>`
          : `<ol><li>Abra esta página no <b>Chrome</b>.</li><li>Toque no menu <b>⋮</b> (canto de cima).</li><li>Escolha <b>Instalar aplicação</b> ou <b>Adicionar ao ecrã principal</b>.</li></ol>`}
    <p>Fica com o ícone da EFTO e abre como uma app.</p></section>`;
}
function vistaMais() {
  const nAtraso = dados.mensalidades.filter(m => m.estado === "atraso").length;
  const nContas = dados.contas ? dados.contas.filter(c => c.estado === "pendente").length : 0;
  const item = (v, ic, txt, sub, n) => `<button class="item-mais" data-acao="ir" data-id="${v}"><span class="hist-ic">${ic}</span><span><b>${txt}</b><small>${sub}</small></span>${n ? `<i class="contador estatico">${n}</i>` : ""}${IC.seta}</button>`;
  return `<div class="sec-cab"><h2>Mais</h2></div>
  <div class="lista">
    ${item("turmas", IC.turmas, "Turmas", "Dias, horários e limites", 0)}
    ${item("mensalidades", IC.euro, "Mensalidades", "Pagamentos e atrasos (opcional)", nAtraso)}
    ${item("historico", IC.relogio, "Histórico", "Quem fez o quê e quando", 0)}
    ${item("definicoes", IC.config, "Definições e conta", "Interruptor online, linhas, contas", nContas)}
  </div>`;
}

/* ---------- ações ---------- */
async function executar(bt, tarefa, sucesso) {
  bt?.classList.add("a-carregar");
  try {
    await tarefa();
    if (sucesso) aviso(sucesso);
  } catch (e) {
    if (/^SEM_VAGAS:/.test(e.message)) await avisar("Sem vagas", esc(e.message.replace(/^SEM_VAGAS:\s*/, "")) + " Se for preciso, aumente o limite de experimentais (na turma ou em Definições) ou cancele outra marcação.");
    else await avisar("Não foi possível", esc(e.message));
  } finally {
    bt?.classList.remove("a-carregar");
    await carregar(true);
  }
}
const pedidoPorId = id => dados.pedidos.find(p => p.id === id);

async function acao(nome, id, bt) {
  const ds = bt?.dataset || {};
  const p = ["validar", "ok", "recusar", "cancelar", "converter"].includes(nome) ? pedidoPorId(id) : null;
  const a = p ? aulaDe(p.aula_id) : null;
  const quem = p ? `<b>${esc(p.nome)} ${esc(p.apelido)}</b>` : "";
  switch (nome) {
    case "ir": return ir(String(id));
    case "validar":
      if (a.vagas_exp <= 0) return avisar("Aula sem vagas", `A aula de ${esc(textoAula(a))} já não tem vagas para experimentais. Não dá para validar este pedido. Pode subir o limite de experimentais ou recusar o pedido.`);
      if (!await perguntar({ titulo: "Validar pedido", sim: "Validar e enviar", texto:
        `Confirma que há vaga para ${quem} na aula de <b>${esc(textoAula(a))}</b>?<br><br>Sai agora um e-mail para <b>${esc(p.email)}</b> com o botão «Confirmar presença». A pessoa tem 24 horas para confirmar.` })) return;
      return executar(bt, () => funcao("validar", { pedido_id: id }), `E-mail enviado para ${p.nome}.`);
    case "ok":
      if (a.vagas_exp <= 0) return avisar("Sem vagas", `A aula de ${esc(textoAula(a))} já não tem vagas para experimentais (${a.n_alunos} alunos, ${a.n_exp} experimentais, limite de ${a.limite}). Não é possível dar o ok final.`);
      if (!await perguntar({ titulo: "Dar o ok final", sim: "Dar o ok final", classeSim: "bt-ok", texto:
        `A marcação de ${quem} fica confirmada na aula de <b>${esc(textoAula(a))}</b>.<br><br>As vagas para experimentais passam de ${a.vagas_exp} para ${a.vagas_exp - 1}, no painel e no site.` })) return;
      return executar(bt, () => rpc("ok_final", { p_id: id }), `Marcação de ${p.nome} confirmada.`);
    case "recusar":
      if (!await perguntar({ titulo: "Recusar pedido", sim: "Recusar", classeSim: "bt-perigo", texto:
        `Recusar o pedido de ${quem} para ${esc(textoAula(a))}?<br><br>A pessoa não recebe nenhum e-mail automático: se quiser, avise-a por telefone ou e-mail.` })) return;
      return executar(bt, () => rpc("fechar_pedido", { p_id: id, p_acao: "recusar" }), "Pedido recusado.");
    case "cancelar":
      if (!await perguntar({ titulo: "Cancelar", sim: "Cancelar pedido", classeSim: "bt-perigo", nao: "Voltar", texto:
        `Cancelar o pedido de ${quem} para ${esc(textoAula(a))}?${p.estado === "confirmado" ? "<br><br>A vaga volta a ficar livre no site." : ""}<br><br>A pessoa não recebe nenhum e-mail automático: se quiser, avise-a.` })) return;
      return executar(bt, () => rpc("fechar_pedido", { p_id: id, p_acao: "cancelar" }), "Pedido cancelado.");
    case "converter": return formAluno(null, p);
    case "filtro-pedidos": filtroPedidos = bt.dataset.id; return render();
    case "filtro-aulas": filtroAulas = bt.dataset.id; return render();
    case "cal-mes": {
      let [a, m] = calMes.split("-").map(Number);
      m += Number(bt.dataset.id);
      if (m < 1) { m = 12; a--; } else if (m > 12) { m = 1; a++; }
      calMes = `${a}-${String(m).padStart(2, "0")}`; calDia = null; return render();
    }
    case "cal-dia": calDia = bt.dataset.id; return render();

    /* aulas */
    case "aula-cancelar": {
      const aula = aulaDe(id), nExp = pedidosDe(id).filter(x => ABERTOS.includes(x.estado)).length;
      const r = await janela(`<h3>Cancelar esta aula</h3><form method="dialog" id="formCancelar" class="grelha-form">
        <p>A aula de <b>${esc(textoAula(aula))}</b> deixa de aparecer no site. A turma continua igual.</p>
        ${nExp ? `<p class="nota-cheia">Há ${nExp} pedido(s) de experimental nesta aula. Ninguém é avisado automaticamente: avise essas pessoas.</p>` : ""}
        <label class="campo">Motivo <small>(opcional)</small><input name="motivo" maxlength="200" placeholder="ex.: feriado, prova"></label>
        <div class="acoes"><button class="bt bt-sec" value="nao">Voltar</button><button class="bt bt-perigo" value="sim">Cancelar a aula</button></div></form>`);
      if (r !== "sim") return;
      const motivo = document.querySelector("#formCancelar")?.motivo?.value;
      return executar(bt, () => rpc("mudar_aula", { p_id: id, p_acao: "cancelar", p_texto: motivo || null }), "Aula cancelada.");
    }
    case "aula-reabrir": return executar(bt, () => rpc("mudar_aula", { p_id: id, p_acao: "reabrir" }), "A aula voltou a abrir.");
    case "aula-fechar-exp": return executar(bt, () => rpc("mudar_aula", { p_id: id, p_acao: "fechar_exp" }), "Experimentais fechadas no site para esta aula.");
    case "aula-abrir-exp": return executar(bt, () => rpc("mudar_aula", { p_id: id, p_acao: "abrir_exp" }), "Experimentais abertas no site para esta aula.");
    case "aula-notas": {
      const aula = aulaDe(id);
      return formJanela(`<h3>Notas da aula</h3><form id="formNotas" novalidate class="grelha-form">
        <p>${esc(textoAula(aula))} · só a equipa vê</p>
        <label class="campo">Notas<textarea name="notas" maxlength="300">${esc(aula.notas || "")}</textarea></label>${botoesForm()}</form>`,
        "formNotas", async f => { await rpc("mudar_aula", { p_id: id, p_acao: "notas", p_texto: f.notas.value }); return "Notas guardadas."; });
    }
    case "presenca": {
      const valor = ds.valor === "true";
      const atual = ds.aluno ? presencaDe(id, Number(ds.aluno))?.presente : pedidoPorId(Number(ds.pedido))?.presente;
      const novo = atual === valor ? null : valor;   // tocar outra vez no mesmo apaga
      return executar(null, () => rpc("marcar_presenca", { p_aula: id, p_aluno: ds.aluno ? Number(ds.aluno) : null,
        p_pedido: ds.pedido ? Number(ds.pedido) : null, p_presente: novo }));
    }
    case "mudar-dia": return formMudarDia(id, Number(ds.aluno));
    case "desfazer-dia": return executar(bt, () => rpc("alterar_dia", { p_aluno: Number(ds.aluno), p_aula: id, p_tipo: "limpar" }), "Feito: afinal vem.");
    case "juntar-aluno": return formJuntar({ aulaId: id });
    case "juntar-aula": return formJuntar({ alunoId: id });

    /* alunos */
    case "novo-aluno": return formAluno();
    case "editar-aluno": return formAluno(alunoDe(id));
    case "apagar-aluno": {
      const al = alunoDe(id);
      if (!await perguntar({ titulo: "Apagar ficha", sim: "Apagar de vez", classeSim: "bt-perigo", texto:
        `Apagar a ficha de <b>${esc(nomeAluno(al))}</b>, com as presenças e mensalidades?<br><br>Não dá para desfazer. Se o aluno só deixou de vir, é melhor editar a ficha e pôr o estado em «Saiu».` })) return;
      return executar(bt, async () => { await rpc("apagar_aluno", { p_id: id }); ir("alunos"); }, "Ficha apagada.");
    }
    case "exportar": return exportarCSV();

    /* turmas */
    case "nova-turma": return formTurma();
    case "editar-turma": return formTurma(turmaDe(id));
    case "arquivar-turma": {
      const t = turmaDe(id);
      if (!await perguntar({ titulo: "Arquivar turma", sim: "Arquivar", classeSim: "bt-perigo", texto:
        `A turma de <b>${esc(turmaLonga(t))}</b> deixa de ter aulas (e sai do site). Pode voltar a ativá-la mais tarde.` })) return;
      return executar(bt, () => rpc("ativar_turma", { p_id: id, p_ativa: false }), "Turma arquivada.");
    }
    case "ativar-turma": return executar(bt, () => rpc("ativar_turma", { p_id: id, p_ativa: true }), "Turma ativa outra vez.");

    /* mensalidades */
    case "mes": mesSel = somaMes(mesSel, Number(id)); return render();
    case "mens-nova": return formMensalidade();
    case "mens-editar": return formMensalidade(dados.mensalidades.find(m => m.id === id));
    case "mens-pagar": case "mens-desfazer": {
      const m = dados.mensalidades.find(x => x.id === id);
      return executar(bt, () => rpc("guardar_mensalidade", { p_id: id, p_aluno: m.aluno_id, p_mes: m.mes + "-01", p_valor: m.valor,
        p_pago: nome === "mens-pagar", p_notas: m.notas }), nome === "mens-pagar" ? "Marcada como paga." : "Voltou a «por pagar».");
    }
    case "mens-gerar":
      return executar(bt, async () => { const r = await rpc("gerar_mensalidades", { p_mes: mesSel + "-01" }); aviso(`${r.criadas} mensalidades criadas.`); });

    /* contas */
    case "conta": {
      const c = dados.contas.find(x => x.id === id), op = ds.conta;
      const textos = { aprovar: [`Aprovar a conta de <b>${esc(c.nome)}</b> (${esc(c.email || "")})? Passa a ver e a alterar tudo no painel.`, "Aprovar", "bt-ok"],
        recusar: [`Recusar o pedido de acesso de <b>${esc(c.nome)}</b>?`, "Recusar", "bt-perigo"],
        remover: [`Tirar o acesso a <b>${esc(c.nome)}</b>? Deixa de conseguir entrar no painel.`, "Remover", "bt-perigo"] };
      const [t, sim, cl] = textos[op];
      if (!await perguntar({ titulo: "Contas", texto: t, sim, classeSim: cl })) return;
      return executar(bt, () => rpc("gerir_conta", { p_user: id, p_acao: op }), "Feito.");
    }
    case "sair":
      if (await perguntar({ titulo: "Terminar sessão", texto: "Vai precisar do e-mail e da palavra-passe para voltar a entrar.", sim: "Terminar sessão" })) sair();
      return;
    case "instalar":
      if (pedidoInstalar) { pedidoInstalar.prompt(); pedidoInstalar = null; render(); }
      return;
  }
}

function aoClicar(e) {
  const b = e.target.closest("[data-acao]");
  if (!b) return;
  const id = b.dataset.id;
  acao(b.dataset.acao, /^\d+$/.test(id || "") ? Number(id) : id, b);
}
$("#conteudo").addEventListener("click", e => {
  const p = e.target.closest("[data-passo]");
  if (p) { const i = p.closest("form")[p.dataset.alvo]; i.value = Math.max(Number(i.min), Math.min(Number(i.max), (Number(i.value) || 0) + Number(p.dataset.passo))); return; }
  aoClicar(e);
});
$("#conteudo").addEventListener("input", e => {
  if (e.target.id === "pesqAlunos") {
    fAlunos.texto = e.target.value;
    const lista = alunosFiltrados();
    $("#listaAlunos").innerHTML = lista.map(linhaAluno).join("") || `<div class="vazio">Nenhum aluno encontrado.</div>`;
    $("#contaAlunos").textContent = `${lista.length} ${lista.length === 1 ? "aluno" : "alunos"}`;
  }
});
$("#conteudo").addEventListener("change", async e => {
  const id = e.target.id;
  if (id === "filtroHist") { filtroHist = e.target.value; await carregarHistorico(); }
  if (id === "fEstado") { fAlunos.estado = e.target.value; render(); }
  if (id === "fTurma") { fAlunos.turma = e.target.value; render(); }
  if (id === "fModalidade") { fAlunos.modalidade = e.target.value; render(); }
  if (id === "swOnline") {
    const ligar = e.target.checked;
    if (!ligar && !await perguntar({ titulo: "Desligar marcações online", sim: "Desligar", classeSim: "bt-perigo", texto:
      "O calendário de aulas experimentais desaparece do site. As pessoas continuam a poder deixar o contacto, e a escola liga-lhes. Os pedidos já feitos não mudam." })) { e.target.checked = true; return; }
    executar(null, () => rpc("guardar_definicoes", { p_linhas: null, p_limite: null, p_online: ligar, p_dia_limite: null }),
      ligar ? "Marcações online ligadas." : "Marcações online desligadas.");
  }
});
$("#conteudo").addEventListener("submit", async e => {
  const f = e.target;
  if (f.id === "formCriarConta") { e.preventDefault(); return criarConta(f); }
  if (f.id !== "formEmail" && f.id !== "formDefinicoes") return;
  e.preventDefault();
  const bt = f.querySelector("button[type=submit]");
  bt.classList.add("a-carregar");
  try {
    if (f.id === "formEmail") {
      const r = await rpc("guardar_config", { p_email_avisos: f.email.value });
      aviso(`Os avisos passam a ir para ${r.email_avisos}.`);
    } else {
      await rpc("guardar_definicoes", { p_linhas: Number(f.linhas.value), p_limite: Number(f.limite.value), p_online: null, p_dia_limite: Number(f.dia.value) });
      aviso("Definições guardadas. As vagas foram recalculadas.");
    }
    await carregar(true);
  } catch (err) { aviso(err.message, true); }
  finally { bt.classList.remove("a-carregar"); }
});

/* O administrador cria a conta de um colaborador (a sessão do administrador NÃO muda) */
async function criarConta(f) {
  const nome = f.nome.value.trim(), email = f.email.value.trim().toLowerCase(), senha = f.senha.value;
  if (nome.length < 2) return aviso("Escreva o nome da pessoa.", true);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return aviso("Escreva um e-mail válido.", true);
  if (senha.length < 8) return aviso("A palavra-passe provisória tem de ter pelo menos 8 letras ou números.", true);
  const bt = f.querySelector("button[type=submit]");
  bt.classList.add("a-carregar");
  try {
    const r = await pedirAuth("signup", { email, password: senha, data: { nome } });   // não guarda a sessão da pessoa nova
    if (!r.ok) {
      const m = `${r.d?.error_code || ""} ${r.d?.msg || r.d?.message || r.d?.error_description || ""}`;
      throw new Error(/registered|exists/i.test(m) ? "Já existe uma conta com este e-mail. Peça à pessoa para carregar em «Pedir acesso» e aprove-a na lista."
        : /password|weak/i.test(m) ? "Palavra-passe fraca. Use pelo menos 8 letras e números."
        : /email|confirm|smtp|send/i.test(m) ? "O Supabase não deixou criar a conta: desligue «Confirm email» em Authentication → Sign In / Providers e tente outra vez."
        : "Não foi possível criar a conta. Tente outra vez.");
    }
    await rpc("criar_colaborador", { p_email: email, p_nome: nome });
    f.reset();
    await avisar("Conta criada", `<b>${esc(nome)}</b> já tem acesso. Envie-lhe:<br><br>
      Link: <b>https://escolatiroolimpico.pt/painel/</b><br>E-mail: <b>${esc(email)}</b><br>Palavra-passe provisória: a que escreveu.<br><br>
      No 1.º login, o painel pede-lhe para escolher uma palavra-passe nova.`);
  } catch (err) { aviso(err.message, true); }
  finally { bt.classList.remove("a-carregar"); await carregar(true); }
}

document.querySelector(".abas").addEventListener("click", e => {
  const b = e.target.closest("[data-vista]");
  if (b) ir(b.dataset.vista);
});
$("#btAtualizar").addEventListener("click", () => carregar());

/* atualiza sozinho: de minuto a minuto, e sempre que se volta à app */
setInterval(() => { if (document.visibilityState === "visible" && !$("#janela").open && !$("#app").hidden) carregar(true); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !$("#app").hidden) carregar(true); });

/* instalar como app */
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); pedidoInstalar = e; if (vista === "definicoes") render(); });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

/* ---------- arrancar ---------- */
if (!CFG.url || !CFG.chave) {
  document.body.innerHTML = `<div class="config-falta"><h2>Painel ainda não está ligado</h2>
    <p>Falta preencher o endereço e a chave pública do Supabase em <code>js/marcacoes-config.js</code>.</p></div>`;
} else if (sessao) {
  depoisDeEntrar().catch(err => mostrarEntrar(err.message));
} else {
  mostrarEntrar();
}
})();
