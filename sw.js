const store = 'kortijn-private-v1';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
async function catalog(request) {
  const cache = await caches.open(store);
  let response;
  try { response = await fetch(request, {cache:'no-store'}); }
  catch {
    return await cache.match('/') || new Response('Connect to the internet for your first sign-in.', {status:503});
  }
  if (response.headers.get('X-Kortijn-Catalog') === 'yes') {
    await cache.put('/', response.clone());
  } else if (response.status < 500) {
    await cache.delete('/');
  } else {
    return await cache.match('/') || response;
  }
  return response;
}
self.addEventListener('fetch', event => {
  const url=new URL(event.request.url);
  if(url.origin===self.location.origin && url.pathname==='/' && event.request.method==='GET')
    event.respondWith(catalog(event.request));
});
