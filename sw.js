// Keeps Word Tracer working offline. Bump VERSION after changing any file.
// Saved stars, stickers and progress live in the page's own storage, not in these caches,
// so updating never erases them.
const VERSION = 'word-tracer-v6';
const MUSIC = 'word-tracer-music-1';
importScripts('voice.js');
const FILES = ['./', './index.html', './glyphs.js', './cues.js', './voice.js', './manifest.webmanifest', './andika.woff2',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
const VOICE = Array.from({length: self.VOICE_BUNDLES || 0}, (_, i) => `./audio/voice-${i}.json`);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting())
    .then(() => caches.open(VERSION)).then(c => Promise.all(VOICE.map(f => c.add(new Request(f, {cache: 'reload'})).catch(() => {}))))
    .then(() => caches.open(MUSIC)).then(c => c.match('./audio/music.mp3').then(hit => hit || c.add(new Request('./audio/music.mp3', {cache: 'reload'})).catch(() => {}))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('word-tracer-') && k !== VERSION && k !== MUSIC).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // the page itself: open the saved copy right away (like the math app), so it starts even where the
  // network is blocked or slow, such as inside Samsung Kids. New versions arrive through a new sw.js,
  // which saves fresh copies of every file and then reloads the app once.
  if (e.request.mode === 'navigate'){
    e.respondWith(caches.match('./index.html').then(hit => hit || fetch(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
