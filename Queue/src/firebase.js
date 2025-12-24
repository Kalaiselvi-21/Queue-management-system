// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBx71-UIrKvqW-GPpEed120bYgn_Oo0h6E",
  authDomain: "queue-cd426.firebaseapp.com",
  projectId: "queue-cd426",
  storageBucket: "queue-cd426.firebasestorage.app",
  messagingSenderId: "355116000050",
  appId: "1:355116000050:web:62fe816146ea30b344ad2b",
  measurementId: "G-K9M9Q398MR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);