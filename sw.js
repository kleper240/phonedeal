// Réseau d'abord, copie locale sinon. Les taux ne passent jamais par ce cache.
const C = 'phonedeal-v3'
self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil((async () => {
    const c = await caches.open(C)
    const html = await (await fetch('./', { cache: 'no-store' })).text()
    const assets = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m => m[1])
    await c.addAll(['./', ...new Set(assets)])
  })())
})
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('phonedeal-') && k !== C) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith((async () => {
    const c = await caches.open(C)
    try {
      const r = await fetch(e.request, { signal: AbortSignal.timeout(5000) })
      if (r.ok) c.put(e.request, r.clone())
      return r
    } catch {
      return await c.match(e.request, { ignoreSearch: true, ignoreVary: true }) || (e.request.mode === 'navigate' && await c.match('./', { ignoreVary: true })) || Response.error()
    }
  })())
})
