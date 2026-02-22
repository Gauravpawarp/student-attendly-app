// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAnKPKHKLr63oAwy4r273AkRyTLgsofMus",
  authDomain: "student-attendance-syste-8d619.firebaseapp.com",
  projectId: "student-attendance-syste-8d619",
  storageBucket: "student-attendance-syste-8d619.firebasestorage.app",
  messagingSenderId: "651217290958",
  appId: "1:644959257570:web:7455bc83f4254747f5efbb",
  measurementId: "G-RHJRLW5PFL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);