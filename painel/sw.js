/* Service worker do painel: permite instalar o painel como app no telemóvel.
   Guarda só os ficheiros do próprio painel (aspeto e código), para abrir depressa.
   Os dados (pedidos, aulas) vêm SEMPRE da internet e nunca ficam guardados aqui. */
const VERSAO = "efto-painel-v8";
const FICHEIROS = ["./", "painel.css?v=5", "painel.js?v=7", "../js/marcacoes-config.js?v=1", "../fontes/fontes.css",
                   "../imagens/logos/logo-branco.webp", "../imagens/icones/icone-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* primeiro tenta a internet (para ter sempre a versão nova); sem internet, usa a cópia */
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/sb/")) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && FICHEIROS.some(f => new URL(f, self.registration.scope).href === url.href)) {
        const copia = r.clone();
        caches.open(VERSAO).then(c => c.put(e.request, copia));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
