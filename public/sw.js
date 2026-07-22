// public/sw.js
self.addEventListener("install", (e) => {
  console.log("[ILA Service Worker] Installed");
});

// A basic fetch event is required by mobile browsers to trigger the Install prompt
self.addEventListener("fetch", (e) => {
  // We aren't doing complex offline caching yet, just passing requests through natively
  return;
});
