/* =========================================================
   LIGAÇÃO AO SISTEMA DE MARCAÇÕES (Supabase + Cloudflare Turnstile)
   Usado pelo formulário de Contactos, pelo painel (/painel) e por confirmar.html.

   Os 3 valores abaixo são PÚBLICOS (foram feitos para ficar no site):
     url       = endereço do projeto Supabase (Project Settings → API → Project URL)
     chave     = chave pública "anon" / "publishable" (NUNCA a "service_role" / "secret")
     turnstile = chave do site do Cloudflare Turnstile ("Site Key", NUNCA a "Secret Key")

   Enquanto "url" estiver vazio, o site continua com o pedido simples por e-mail (Web3Forms)
   e o painel mostra um aviso.

   No computador, com o servidor de teste (porta 8791), usa sozinho os valores de teste.
   ========================================================= */
window.EFTO_MARCACOES = (function () {
  var teste = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && location.port === "8791";
  if (teste) {
    return { url: location.origin + "/sb", chave: "anon-teste", turnstile: "1x00000000000000000000AA", teste: true };
  }
  return {
    url: "https://ikwdgmcvlpyaikejcxfo.supabase.co",
    chave: "sb_publishable_cz27ultlizjslOxR5s7aww_6g9VvRbn",
    turnstile: "",  // ex.: "0x4AAAAAAA..."
  };
})();
