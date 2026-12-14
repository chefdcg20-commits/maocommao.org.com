// Recebe a notificacao e abre a area da familia ao tocar.
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { /* mensagem sem JSON */ }
  event.waitUntil(self.registration.showNotification(data.title || "Mão Com Mão", {
    body: data.body || "Há uma novidade na área da família.",
    icon: "/images/logo-mao-com-mao-circular-carteirinha.png",
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.includes("/familia"));
    return open ? open.focus() : self.clients.openWindow("/familia/");
  }));
});
