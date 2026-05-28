import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDb29HQYQs-UGteBaxak518xMFyaETmySY",
  authDomain: "macrozone-5fa2b.firebaseapp.com",
  projectId: "macrozone-5fa2b",
  storageBucket: "macrozone-5fa2b.firebasestorage.app",
  messagingSenderId: "18099246123",
  appId: "1:18099246123:web:2dfb603d8a402a63d3066e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
