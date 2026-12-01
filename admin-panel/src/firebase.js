import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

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
export default app;
