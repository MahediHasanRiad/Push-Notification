// this is page for show notification 

importScripts(
  'https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js'
);

importScripts(
  'https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js'
);

const firebaseConfig = {
  apiKey: "AIzaSyCMZBLn2i-rCZk4i7i4vtuiFKV2P0odcKA",
  authDomain: "test-push-notification-1ae52.firebaseapp.com",
  projectId: "test-push-notification-1ae52",
  storageBucket: "test-push-notification-1ae52.firebasestorage.app",
  messagingSenderId: "999945692254",
  appId: "1:999945692254:web:3821676e11f8594ee740cf",
  measurementId: "G-05RY311BL6",
};

firebase.initializeApp(firebaseConfig)
const messaging = firebase.messaging()