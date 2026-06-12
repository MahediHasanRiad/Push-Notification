importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDX-IBFG99IZs-7VhP__TjRGfpWEX_YIYA",
  authDomain: "test-notification-a590c.firebaseapp.com",
  projectId: "test-notification-a590c",
  storageBucket: "test-notification-a590c.firebasestorage.app",
  messagingSenderId: "504361762810",
  appId: "1:504361762810:web:645f9e8737da8620eaae43",
  measurementId: "G-ZD6GH1RK2L"
})


const messaging = firebase.messaging()

// handle background message when app is closed
messaging.onBackgroundMessaging((payload) => {
    console.log('Background Messages', payload)

    const {title, body} = payload.notification

    self.registration.showNotification(title, body)
})