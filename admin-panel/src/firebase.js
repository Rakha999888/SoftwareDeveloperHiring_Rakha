import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDD6lK9ZLwIk3looUvg8zRvKIydtm7LqRg",
  authDomain: "hiringproject-33da9.firebaseapp.com",
  projectId: "hiringproject-33da9",
  storageBucket: "hiringproject-33da9.firebasestorage.app",
  messagingSenderId: "243725623244",
  appId: "1:243725623244:web:f17ccf989f11e7bac80769",
  measurementId: "G-02E7Z1F3G9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const messaging = typeof window !== 'undefined' ? getMessaging(app) : null;

export const requestForToken = async () => {
  try {
    if (!messaging) return null;
    const currentToken = await getToken(messaging, { vapidKey: 'YOUR_VAPID_KEY_HERE' });
    if (currentToken) {
      console.log('FCM Device Token:', currentToken);
      return currentToken;
    }
  } catch (err) {
    console.log('An error occurred while retrieving token. ', err);
  }
  return null;
};

export default app;
