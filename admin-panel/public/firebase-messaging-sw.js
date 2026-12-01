importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDD6lK9ZLwIk3looUvg8zRvKIydtm7LqRg",
  authDomain: "hiringproject-33da9.firebaseapp.com",
  projectId: "hiringproject-33da9",
  storageBucket: "hiringproject-33da9.firebasestorage.app",
  messagingSenderId: "243725623244",
  appId: "1:243725623244:web:f17ccf989f11e7bac80769"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon.ico'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
