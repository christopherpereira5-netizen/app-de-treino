// Uso sem internet. A lista e a versão são preenchidas na hora do build (vite.config.ts).
const VERSAO = 'cba4889ea9', LISTA = ["./","./manifest.webmanifest","./icones/192.png","./assets/Personagem-B1by3jdV.js","./assets/Prato3D-R2uGxTIu.js","./assets/bricolage-grotesque-latin-wdth-normal-B1IhGIEF.woff2","./assets/estudio-DQMkHU3P.js","./assets/figtree-latin-wght-normal-BotCrtXF.woff2","./assets/index-DY0CqhfD.css","./assets/index-jnQnnRqM.js","./assets/pose-CkwWq3c1.js","./assets/three.module-UQnHHtiB.js"], BASE = 'app-treino-', FIXO = BASE + VERSAO, PECAS = BASE + 'corpos'
self.addEventListener('install', ev => ev.waitUntil(caches.open(FIXO).then(c => c.addAll(LISTA.map(u => new Request(u, { cache: 'reload' }))))))
self.addEventListener('activate', ev => ev.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith(BASE) && k !== FIXO && k !== PECAS).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('message', ev => { if (ev.data === 'trocar') self.skipWaiting() })
self.addEventListener('fetch', ev => {
  const r = ev.request, u = new URL(r.url); if (r.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return
  if (r.mode === 'navigate') {
    // só a página do app abre sem internet; outros endereços seguem para a página 404
    if (u.pathname !== new URL(self.registration.scope).pathname && !u.pathname.endsWith('/index.html')) return
    ev.respondWith(fetch(r, { signal: AbortSignal.timeout(4000) }).then(x => { if (!x.ok) throw 0; return x }).catch(() => caches.match('./', { cacheName: FIXO }).then(x => x || fetch(r)))); return
  }
  const peca = u.pathname.includes('/corpos/')
  ev.respondWith(caches.open(peca ? PECAS : FIXO).then(async c => {
    const ja = await c.match(r); if (ja) return ja
    const x = await fetch(r)
    if (x.ok && (peca || u.pathname.includes('/assets/'))) { if (peca) for (const k of await c.keys()) if (new URL(k.url).search !== u.search) await c.delete(k); await c.put(r, x.clone()) }
    return x
  }))
})
