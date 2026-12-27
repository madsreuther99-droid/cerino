// Wakes up when Cerino has news and fetches the message itself
const t = new URL(self.location).searchParams.get('t');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil(fetch('/api/inbox?t=' + t).then(r => r.json()).then(j => Promise.all((j.l.length ? j.l : [{ title: 'Cerino', body: 'There is news in the app.' }]).map(m => self.registration.showNotification(m.title, { body: m.body, icon: 'icon.png', data: m.url || '/' }))))));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.openWindow(e.notification.data)); });
