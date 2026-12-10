// Offline support: cache the app shell and content, serve cache first, refresh in the background.
const VERSION = 'ap-tutor-v8';
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/app.js', 'js/store.js', 'js/speech.js', 'js/catalog.js',
  'content/figures.js', 'content/cells.js',
  'content/cells/membrane.js', 'content/cells/transport.js', 'content/cells/organelles.js', 'content/cells/nucleus.js',
  'content/cells/protein-synthesis.js', 'content/cells/cell-cycle.js', 'content/cells/questions.js',
  'content/cells/glossary.js', 'content/cells/spicy.js',
  'content/tissues.js', 'content/tissues/epithelial.js', 'content/tissues/connective.js', 'content/tissues/muscle-nervous.js',
  'content/tissues/membranes-repair.js', 'content/tissues/questions.js', 'content/tissues/glossary.js', 'content/tissues/spicy.js',
  'content/integumentary.js', 'content/integumentary/layers.js', 'content/integumentary/accessory.js', 'content/integumentary/functions-disorders.js',
  'content/integumentary/questions.js', 'content/integumentary/glossary.js', 'content/integumentary/spicy.js',
  'content/skeletal.js', 'content/skeletal/bone-tissue.js', 'content/skeletal/growth-repair.js', 'content/skeletal/axial.js', 'content/skeletal/appendicular.js',
  'content/skeletal/joints.js', 'content/skeletal/questions.js', 'content/skeletal/glossary.js', 'content/skeletal/spicy.js',
  'content/muscular.js', 'content/muscular/muscle-structure.js', 'content/muscular/contraction.js', 'content/muscular/cardiac-smooth.js',
  'content/muscular/muscle-groups.js', 'content/muscular/questions.js', 'content/muscular/glossary.js', 'content/muscular/spicy.js',
  'content/nervous.js', 'content/nervous/nervous-tissue.js', 'content/nervous/neurophysiology.js', 'content/nervous/brain.js',
  'content/nervous/spinal-cord.js', 'content/nervous/autonomic.js', 'content/nervous/senses.js',
  'content/nervous/questions.js', 'content/nervous/glossary.js', 'content/nervous/spicy.js',
  'content/endocrine.js', 'content/endocrine/hormones.js', 'content/endocrine/pituitary.js', 'content/endocrine/thyroid-parathyroid.js',
  'content/endocrine/adrenal.js', 'content/endocrine/pancreas.js',
  'content/endocrine/questions.js', 'content/endocrine/glossary.js', 'content/endocrine/spicy.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request).then((res) => {
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
