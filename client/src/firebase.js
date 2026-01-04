// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "its-deal.firebaseapp.com",
  projectId: "its-deal",
  storageBucket: "its-deal.firebasestorage.app",
  messagingSenderId: "573697684832",
  appId: "1:573697684832:web:db914b6eebfa5f5c77da05"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);