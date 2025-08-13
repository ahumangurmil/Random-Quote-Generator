// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBZZOlvNVpCAtW43b1CoIusOZv4Pq67qAY",
  authDomain: "minimal-words.firebaseapp.com",
  projectId: "minimal-words",
  storageBucket: "minimal-words.firebasestorage.app",
  messagingSenderId: "40726658476",
  appId: "1:40726658476:web:fe08b4880d27663be0ce09"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);
