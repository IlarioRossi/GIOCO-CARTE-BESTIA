/* Creato da crea_sito.ps1 a partire da APP APPLE\sw.modello.js: non modificare la copia in SITO.
   Conserva il gioco sul telefono, cosi' funziona anche senza internet.
   A ogni versione cambia VERSIONE: il telefono se ne accorge e scarica i file nuovi. */
const PREFISSO = 'bestia5-';
const VERSIONE = PREFISSO + 'V46-35ffa06a';
const FILE = ['index.html', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSIONE);
  await c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys())
    if (k.startsWith(PREFISSO) && k !== VERSIONE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSIONE);
    const salvato = await c.match(r.mode === 'navigate' ? 'index.html' : r, { ignoreSearch: true });
    return salvato || fetch(r);
  })());
});
