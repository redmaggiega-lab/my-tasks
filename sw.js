// This helper runs in the background for the app.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

// Tapping a notification opens the app
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then(function (pages) {
      return pages.length ? pages[0].focus() : self.clients.openWindow("./");
    })
  );
});
