// Funciona sin internet: guarda el juego y sus sonidos la primera vez que se abre.
const VERSION = 'asfalto-1797433695851';
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","sfx/manifest.json","sfx/amb_city.mp3","sfx/amb_estadio.mp3","sfx/amb_forest.mp3","sfx/amb_obra.mp3","sfx/amb_rain.mp3","sfx/arrest.mp3","sfx/barricade_0.mp3","sfx/barricade_1.mp3","sfx/barricade_2.mp3","sfx/barricade_3.mp3","sfx/birds_1.mp3","sfx/birds_2.mp3","sfx/bombo.mp3","sfx/canto_0.mp3","sfx/canto_1.mp3","sfx/canto_2.mp3","sfx/canto_3.mp3","sfx/canto_4.mp3","sfx/canto_es_0.mp3","sfx/canto_es_1.mp3","sfx/canto_es_2.mp3","sfx/crowd_angry.mp3","sfx/crowd_calm.mp3","sfx/effort_0.mp3","sfx/effort_1.mp3","sfx/effort_2.mp3","sfx/engine.mp3","sfx/explosion.mp3","sfx/fire.mp3","sfx/fire_roar.mp3","sfx/gas_launch.mp3","sfx/glass_0.mp3","sfx/glass_1.mp3","sfx/glass_2.mp3","sfx/glass_3.mp3","sfx/glass_4.mp3","sfx/glass_5.mp3","sfx/heli.mp3","sfx/hiss_0.mp3","sfx/hiss_1.mp3","sfx/hiss_2.mp3","sfx/hit_0.mp3","sfx/hit_1.mp3","sfx/hit_2.mp3","sfx/hit_3.mp3","sfx/hit_4.mp3","sfx/metal_0.mp3","sfx/metal_1.mp3","sfx/metal_2.mp3","sfx/metal_3.mp3","sfx/molotov.mp3","sfx/palmas_a.mp3","sfx/palmas_b.mp3","sfx/petardo_0.mp3","sfx/petardo_1.mp3","sfx/petardo_2.mp3","sfx/petardo_3.mp3","sfx/petardo_4.mp3","sfx/roar.mp3","sfx/rock_0.mp3","sfx/rock_1.mp3","sfx/rock_2.mp3","sfx/scream_0.mp3","sfx/scream_1.mp3","sfx/scream_2.mp3","sfx/scream_3.mp3","sfx/shield_0.mp3","sfx/shield_1.mp3","sfx/shield_2.mp3","sfx/shield_3.mp3","sfx/shot_0.mp3","sfx/shot_1.mp3","sfx/shot_2.mp3","sfx/shot_3.mp3","sfx/shot_4.mp3","sfx/siren_0.mp3","sfx/siren_1.mp3","sfx/siren_2.mp3","sfx/step_0.mp3","sfx/step_1.mp3","sfx/step_2.mp3","sfx/step_3.mp3","sfx/thunder.mp3","sfx/volley.mp3","sfx/vox_f_0.mp3","sfx/vox_f_1.mp3","sfx/vox_f_2.mp3","sfx/vox_f_3.mp3","sfx/vox_m_0.mp3","sfx/vox_m_1.mp3","sfx/vox_m_2.mp3","sfx/vox_m_3.mp3","sfx/vox_m_4.mp3","sfx/vox_m_5.mp3","sfx/water_jet.mp3","sfx/whistle_crowd.mp3","sfx/whistle_police.mp3","sfx/whoosh_0.mp3","sfx/whoosh_1.mp3","sfx/whoosh_2.mp3"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // la página: red primero (para recibir versiones nuevas), y si no hay internet, la guardada
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put('./', cp)); return r; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
