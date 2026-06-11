import { getMessaging } from "firebase/messaging";
import firebase from "firebase/compat/app";
import { getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCMZBLn2i-rCZk4i7i4vtuiFKV2P0odcKA",
  authDomain: "test-push-notification-1ae52.firebaseapp.com",
  projectId: "test-push-notification-1ae52",
  storageBucket: "test-push-notification-1ae52.firebasestorage.app",
  messagingSenderId: "999945692254",
  appId: "1:999945692254:web:3821676e11f8594ee740cf",
  measurementId: "G-05RY311BL6",
};

const app = firebase.initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

const vapidKey =
  "BFpcUMcbuV8aQctC7nbCwBs3vdzNszX_M4QewZJxHLWqqm2_WdoMpHL-g741sIOKMI5-kJseSJBM5c9tqVEOCro";

export async function requestPermission() {
  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    const token = await getToken(messaging, { vapidKey });
    console.log('token', token)
    return token
  }else {
    throw new Error('Error during fetch token')
  }
}
