import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAnKPKHKLr63oAwy4r273AkRyTLgsofMus",
  authDomain: "student-attendance-syste-8d619.firebaseapp.com",
  projectId: "student-attendance-syste-8d619",
  storageBucket: "student-attendance-syste-8d619.firebasestorage.app",
  messagingSenderId: "651217290958",
  appId: "1:644959257570:web:7455bc83f4254747f5efbb",
  measurementId: "G-RHJRLW5PFL"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);
