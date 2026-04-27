
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyB8guqg7ulWTv-hH0NLjnOocjTTGI08Ycg",
  authDomain: "smart-app-efccb.firebaseapp.com",
  projectId: "smart-app-efccb",
  storageBucket: "smart-app-efccb.firebasestorage.app",
  messagingSenderId: "880379619172",
  appId: "1:880379619172:web:114a66bf7a476af24ffc71",
  measurementId: "G-2NL6NF7603"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
