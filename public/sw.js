// Finnish Academy — çevrimdışı kabuk.
// Uygulama dosyalarını önbelleğe alır. Ses kayıtları yalnızca kullanıcı
// indirdiğinde ayrı bir önbellekte saklanır. API önbelleğe alınmaz.
// Yollar servis çalışanının kapsamına göre kurulur: kökte "/" veya
// GitHub Pages alt dizininde "/Finnish-Academy/".

const CACHE = 'fa-shell-v1'
const AUDIO_CACHE = 'fa-audio-v1'
const SCOPE = new URL('./', self.location.href).pathname
const SHELL = [
  SCOPE,
  `${SCOPE}index.html`,
  `${SCOPE}manifest.webmanifest`,
  `${SCOPE}icon.svg`,
  `${SCOPE}icon-192.png`,
  `${SCOPE}icon-512.png`,
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE && key !== AUDIO_CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname.startsWith('/api/')) return

  // İndirilen ses kaydı önce yerel önbellekten çalar; yoksa ağdan gelir.
  if (url.pathname.startsWith(`${SCOPE}audio/`)) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then((cache) => cache.match(request).then((cached) => cached ?? fetch(request))),
    )
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone()
          void caches.open(CACHE).then((cache) => cache.put(`${SCOPE}index.html`, copy))
          return response
        })
        .catch(() => caches.match(`${SCOPE}index.html`).then((cached) => cached ?? Response.error())),
    )
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            void caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => Response.error())
    }),
  )
})
