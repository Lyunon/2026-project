/* firebase-messaging-sw.js — 사이트 최상위(/)에 있어야 함
 * 대시보드 탭이 닫혀 있거나 백그라운드일 때 FCM 알림을 띄워준다. */
importScripts("https://www.gstatic.com/firebasejs/10.13.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyB9NL0E9WohYB-Z-71IPk1ceXdQC3WI-Oc",
  authDomain: "sleep-monitoring-f630c.firebaseapp.com",
  databaseURL: "https://sleep-monitoring-f630c-default-rtdb.firebaseio.com",
  projectId: "sleep-monitoring-f630c",
  storageBucket: "sleep-monitoring-f630c.firebasestorage.app",
  messagingSenderId: "973448794977",
  appId: "1:973448794977:web:444ffdf1c65f1ab144eb20",
});

const messaging = firebase.messaging();

// 서버는 data 전용 메시지를 보내므로 여기서 직접 알림을 만든다
messaging.onBackgroundMessage((payload) => {
  const d = payload.data || {};
  self.registration.showNotification(d.title || "알림", {
    body: d.body || "",
    tag:  d.alertType || "alert",               // 같은 종류는 덮어쓰기
    renotify: true,
    requireInteraction: d.priority === "urgent", // 긴급은 닫을 때까지 유지
    data: { url: d.url || "/" },
  });
});

// 알림 클릭 → 열려 있는 대시보드로 이동, 없으면 새로 열기
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of all) {
      if (new URL(c.url).origin === self.location.origin) return c.focus();
    }
    return clients.openWindow(event.notification.data?.url || "/");
  })());
});
