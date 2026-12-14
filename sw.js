// Offline-Cache für den Elektroplaner. Die Seite selbst kommt zuerst aus dem Netz (damit Updates ankommen),
// alles andere aus dem Cache. GitHub-API-Aufrufe werden nie gecacht.
const CACHE = 'elektroplaner-0.8.9';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png',
  // Hilfe und Wissen (0.8.9): beim Hinzufügen eines Artikels hier mit eintragen
  './hilfe/index.json', './hilfe/arbeitsschritte.md', './hilfe/gesten-und-werkzeuge.md', './hilfe/projekte-und-vorlagen.md', './hilfe/ist-soll-umbau.md', './hilfe/waende-und-raeume.md', './hilfe/feste-masse.md', './hilfe/elemente-setzen.md', './hilfe/stromkreise-und-verteiler.md', './hilfe/ausgabe.md', './hilfe/notizen.md', './hilfe/hinweise.md', './hilfe/sicherung-und-sync.md', './hilfe/installationszonen.md', './hilfe/leitungen-und-querschnitte.md', './hilfe/schaltung-aus.md', './hilfe/schaltung-serie.md', './hilfe/schaltung-wechsel.md', './hilfe/schaltung-kreuz.md', './hilfe/schaltung-doppelwechsel.md', './hilfe/schaltung-taster.md', './hilfe/abzweigdosen.md', './hilfe/rcd-und-fi-ls.md', './hilfe/leerrohre-und-fuellgrad.md', './hilfe/ausstattungswerte.md', './hilfe/klingel-und-netzwerk.md', './hilfe/leitungslaenge.md', './hilfe/buendel-und-schlitze.md', './hilfe/dosenbelegung.md', './hilfe/leistung-je-stromkreis.md', './hilfe/verteiler-und-te.md', './hilfe/firefox-und-browser.md', './hilfe/neues-geraet.md', './hilfe/testversion.md'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.hostname === 'api.github.com') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); }
    return r;
  })));
});
