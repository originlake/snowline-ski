const base = self.registration.scope
const prefix = 'snowline-app:' + new URL(base).pathname + ':'
const version = prefix + '1'
const files = ['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png','icons/icon-32.png']
const paths = new Set(files.map(f => new URL(f,base).href))
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(k => k.startsWith(prefix) && k !== version)
    await Promise.all(old.map(k => caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  if (url.href === base + 'index.html') url.href = base
  if (!paths.has(url.href)) return
  const key = url.href
  const fresh = (async () => {
    const res = await fetch(request)
    if (res.ok && !res.redirected && (key !== base || res.headers.get('Content-Type')?.includes('text/html'))) {
      const copy = res.clone()
      await caches.open(version).then(c => c.put(key, copy)).catch(() => {})
    }
    if (res.status >= 500) return (await caches.match(key, {cacheName:version})) || res
    return res
  })()
  event.waitUntil(fresh.then(()=>{},()=>{}))
  event.respondWith((async () => {
    const saved = await caches.match(key,{cacheName:version})
    if (!saved) return fresh
    if (key !== base) return saved
    return Promise.race([fresh.catch(() => saved),new Promise(resolve => setTimeout(()=>resolve(saved),2400))])
  })())
})
