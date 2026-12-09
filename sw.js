// The Ladder installer: minimal service worker so Chrome offers "Install".
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
