// Offline support: cache the app shell and content, serve cache first, refresh in the background.
const VERSION = 'ap-tutor-v26';
const ASSETS = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'img/megan/wave.webp', 'img/megan/coffee.webp', 'img/megan/face.webp', 'img/megan/portrait.webp',
  'js/app.js', 'js/store.js', 'js/sync.js', 'js/vendor/qrcode.js', 'js/speech.js', 'js/catalog.js', 'js/words.js',
  'content/figures.js', 'content/practice/practical.js', 'content/practice/cases.js', 'content/practice/teas.js', 'content/wordparts.js', 'content/wordlessons.js', 'content/wordmap.js', 'content/cells.js',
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
  'content/blood.js', 'content/blood/composition.js', 'content/blood/erythrocytes.js', 'content/blood/leukocytes.js',
  'content/blood/hemostasis.js', 'content/blood/blood-types.js',
  'content/blood/questions.js', 'content/blood/glossary.js', 'content/blood/spicy.js',
  'content/heart.js', 'content/heart/anatomy.js', 'content/heart/conduction.js', 'content/heart/cardiac-output.js',
  'content/heart/questions.js', 'content/heart/glossary.js', 'content/heart/spicy.js',
  'content/vessels.js', 'content/vessels/structure.js', 'content/vessels/blood-pressure.js', 'content/vessels/circulatory-routes.js',
  'content/vessels/questions.js', 'content/vessels/glossary.js', 'content/vessels/spicy.js',
  'content/immune.js', 'content/immune/lymphatic-innate.js', 'content/immune/adaptive.js', 'content/immune/disorders.js',
  'content/immune/questions.js', 'content/immune/glossary.js', 'content/immune/spicy.js',
  'content/respiratory.js', 'content/respiratory/anatomy.js', 'content/respiratory/ventilation.js', 'content/respiratory/control-disorders.js',
  'content/respiratory/questions.js', 'content/respiratory/glossary.js', 'content/respiratory/spicy.js',
  'content/digestive.js', 'content/digestive/gi-overview.js', 'content/digestive/stomach-intestine.js', 'content/digestive/accessory-colon.js',
  'content/digestive/digestion-absorption.js', 'content/digestive/metabolism.js',
  'content/digestive/questions.js', 'content/digestive/glossary.js', 'content/digestive/spicy.js',
  'content/urinary.js', 'content/urinary/kidney-anatomy.js', 'content/urinary/urine-formation.js', 'content/urinary/urine-regulation.js',
  'content/urinary/questions.js', 'content/urinary/glossary.js', 'content/urinary/spicy.js',
  'content/fluids.js', 'content/fluids/fluid-electrolytes.js', 'content/fluids/acid-base.js',
  'content/fluids/questions.js', 'content/fluids/glossary.js', 'content/fluids/spicy.js',
  'content/reproductive.js', 'content/reproductive/male.js', 'content/reproductive/female.js', 'content/reproductive/development.js',
  'content/reproductive/questions.js', 'content/reproductive/glossary.js', 'content/reproductive/spicy.js',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== AUDIO_CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = new URL(e.request.url);
  if (url.pathname.includes('/audio/') || url.pathname.includes('/video/')) { e.respondWith(audio(e.request, url)); return; }
  // Pictures rarely change: serve them from the cache first. Everything else (pages, code, lessons)
  // goes to the network first so updates show up on the next open, and falls back to the cache offline.
  const cacheFirst = url.pathname.includes('/img/') || url.pathname.includes('/icons/');
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const network = fetch(e.request, { cache: 'no-cache' }).then((res) => {
        if (res.status === 200) cache.put(e.request, res.clone()).catch(() => {});
        return res;
      });
      if (cacheFirst) {
        const cached = await cache.match(e.request, { ignoreSearch: true });
        if (cached) { network.catch(() => {}); return cached; }
      }
      return network.catch(async () => (await cache.match(e.request, { ignoreSearch: true })) || Response.error());
    })
  );
});

// Pronunciation clips: cache whole files on first play (kept across app updates), and answer
// Safari's byte-range requests with a 206 so audio plays offline on iPhone.
const AUDIO_CACHE = 'ap-tutor-audio';
const saving = new Set();
async function audio(request, url) {
  if (url.pathname.endsWith('.json')) return fetch(request).catch(() => caches.match(request, { ignoreSearch: true }).then((r) => r || Response.error()));
  const cache = await caches.open(AUDIO_CACHE);
  const key = url.origin + url.pathname + url.search;
  let res = await cache.match(key);
  const range = request.headers.get('range');
  if (!res && range) {
    // Not cached yet (long episodes are 10+ MB): stream from the network right away and
    // save the whole file in the background so it plays offline next time.
    // One download per file, even though the player sends several range requests.
    if (!saving.has(key)) {
      saving.add(key);
      fetch(key).then((full) => full.status === 200 && cache.put(key, full)).catch(() => {}).finally(() => saving.delete(key));
    }
    // Rebuild the response so it matches the ones served from the cache below. Chrome stops a
    // player with an error if some ranges come straight from the network and later ones do not.
    return fetch(request).then((r) => new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers })).catch(() => Response.error());
  }
  if (!res) {
    try {
      res = await fetch(key);
    } catch (err) { return Response.error(); }
    if (res.status !== 200) return res;
    await cache.put(key, res.clone()).catch(() => {});
  }
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? Number(m[1]) : 0;
  const end = m[2] ? Math.min(Number(m[2]), buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': res.headers.get('Content-Type') || (url.pathname.endsWith('.m4a') ? 'audio/mp4' : 'audio/mpeg'), 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' },
  });
}
