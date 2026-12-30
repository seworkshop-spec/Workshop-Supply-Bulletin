/* DT Complaint Report - service worker (keeps the app installable and opens it even when offline) */
const C = 'dt-report-v71';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'])).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(refreshOld));
});
/* Old app versions cannot update themselves. Every open window is asked once; a window that answers (new version) updates itself when idle,
   a window that does not answer (old version) is reloaded so it picks up the new version without anybody doing anything. */
function refreshOld() {
  return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => Promise.all(list.map(c => new Promise(res => {
    let done = false;
    const mc = new MessageChannel();
    mc.port1.onmessage = () => { done = true; res(); };
    try { c.postMessage({ t: 'wb-ping' }, [mc.port2]); } catch (e) { return res(); }
    setTimeout(() => { if (!done) { try { c.navigate(c.url).catch(() => {}); } catch (e) {} } res(); }, 2000);
  }))));
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;           // Google Sheet sync etc. is never cached
  e.respondWith(
    fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
