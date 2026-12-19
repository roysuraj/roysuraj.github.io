// Keep Vite's hashed bundles cacheable. Revalidate the app shell and version
// same-origin public assets without touching user data or other apps' caches.
const revision = new URL(self.location.href).searchParams.get("v");
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request, { cache: "no-store" }));
  } else if (revision && /^\/(kolkata|images|sounds|fonts)\//.test(url.pathname) && !url.search) {
    url.searchParams.set("v", revision);
    event.respondWith(fetch(new Request(url.href, request), {cache:"no-cache"}));
  }
});
