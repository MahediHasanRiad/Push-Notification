import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDX-IBFG99IZs-7VhP__TjRGfpWEX_YIYA",
  authDomain: "test-notification-a590c.firebaseapp.com",
  projectId: "test-notification-a590c",
  storageBucket: "test-notification-a590c.firebasestorage.app",
  messagingSenderId: "504361762810",
  appId: "1:504361762810:web:645f9e8737da8620eaae43",
  measurementId: "G-ZD6GH1RK2L"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app)

const vapidKey = 'BC2jKwZg7mY5Gen_yiA2D5sPRsPxSWhmuFOkamCHMBIHDiGEAlsT4MWbTxhFfYLRtMcptBv5865Ro3BxkkTih1M'

export async function messagePermission() {

    try {
        // 1. request permission
        const permisssion = await Notification.requestPermission()
        if(permisssion !== 'granted'){
            console.log('Notification Permission Denied !!!')
            return null
        }
    
        // 2. register service worker /** if the app close then also show the notification */
        const registration = await navigator.serviceWorker.register('../../public/firebase-messaging-sw.js')
    
        // 3. get FCM token
        const token = await getToken(messaging, {vapidKey, serviceWorkerRegistration: registration})
        return token
    } 
    catch (error) {
        console.log(error)
        throw error
    }
}