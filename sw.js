// Generated at build time. Do not edit.
const CACHE = 'swaraverse-c70bc674'
const PRECACHE = ["./","./assets/index-CC1avkPv.js","./assets/About-bj0AXbL7.js","./assets/Chords-KgWqqxxJ.js","./assets/CircleOfFifths-DJ5Rnuvc.js","./assets/EarTraining-BL3fxY7M.js","./assets/EchoRound-BN7TJs7w.js","./assets/LessonView-CiBZczH9.js","./assets/MelakartaExplorer-Soxh1_kD.js","./assets/MelodyDetective-BHP2II7W.js","./assets/RagaOptions-dJYBmnlV.js","./assets/Ragas-AV4UmTcK.js","./assets/ScaleLab-2sMJln50.js","./assets/SongLab-B3NgS1jY.js","./assets/SwaraStaircase-C_4ogxg9.js","./assets/daily-CerYR9Nv.js","./assets/levels-DFMVjkQg.js","./assets/melakarta-B9bb86wN.js","./assets/ragaCompare-DqgjQDfC.js","./assets/ragas-CSMOTnmw.js","./assets/react-CBJ9EJVE.js","./assets/rolldown-runtime-DRW34idl.js","./assets/routes-DZHCpbRE.js","./assets/usePianoPlayer-C7ja6GMj.js","./assets/varisai-BJs5EtV7.js","./assets/Chords-KFrhOLXw.css","./assets/CircleOfFifths-CORziru-.css","./assets/EarTraining-BULsDW2G.css","./assets/LessonView-B4dr9DPC.css","./assets/MelakartaExplorer-B--SxFkj.css","./assets/MelodyDetective-YN373gGf.css","./assets/Ragas-Dvu97tTj.css","./assets/ScaleLab-CRJVSv08.css","./assets/SongLab-CPW7Gv9m.css","./assets/SwaraStaircase-CvEyC9Rh.css","./assets/index-B5KpfSGF.css","./favicon.svg","./icon-maskable.svg","./icon.svg","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/maskable-512.png","./manifest.webmanifest"]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('swaraverse-') && k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(
      // no-cache: ask the server every time instead of reusing the browser's
      // copy (GitHub Pages lets it be reused for 10 minutes after a deploy).
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          const copy = response.clone()
          caches.open(CACHE).then((cache) => cache.put('./', copy))
          return response
        })
        .catch(() => caches.match('./')),
    )
    return
  }
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        }),
    ),
  )
})
