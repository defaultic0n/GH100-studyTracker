const CACHE_NAME = 'gh100-v1';
const FILES = [
  'index.html','manifest.json','icons/icon-192.png','icons/icon-512.png',
  'topic-day1.html','topic-day1-slides.html',
  'topic-day2.html','topic-day2-slides.html',
  'topic-day3.html','topic-day3-slides.html',
  'topic-day4.html','topic-day4-slides.html',
  'topic-day5.html','topic-day5-slides.html',
  'topic-day6.html','topic-day6-slides.html',
  'topic-day7.html','topic-day7-slides.html',
  'topic-day8.html','topic-day8-slides.html',
  'topic-day9.html','topic-day9-slides.html',
  'topic-day10.html','topic-day10-slides.html',
  'topic-day11.html','topic-day11-slides.html',
  'topic-day12.html','topic-day12-slides.html',
  'topic-day13.html','topic-day13-slides.html',
  'topic-day14.html','topic-day14-slides.html',
  'topic-day15.html','topic-day15-slides.html',
  'topic-day16.html','topic-day16-slides.html',
  'topic-day17.html','topic-day17-slides.html',
  'topic-day18.html','topic-day18-slides.html',
  'topic-day19.html','topic-day19-slides.html',
  'topic-day20.html','topic-day20-slides.html'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const clone = res.clone();
      caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
      return res;
    }))
  );
});
