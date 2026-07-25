import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDep5fUBTPlZX9mKT9YYjdSufSsERJ2XZw",
  authDomain: "thematic-leaf-99pl1.firebaseapp.com",
  projectId: "thematic-leaf-99pl1",
  storageBucket: "thematic-leaf-99pl1.firebasestorage.app",
  messagingSenderId: "436762580840",
  appId: "1:436762580840:web:d7bfb2d2c47a917f66a8dd"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, "ai-studio-bilanciopersonal-3157d9f1-f20b-4771-8ad0-f36d25f4f447");
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
