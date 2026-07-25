import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously, createUserWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDep5fUBTPlZX9mKT9YYjdSufSsERJ2XZw",
  authDomain: "thematic-leaf-99pl1.firebaseapp.com",
  projectId: "thematic-leaf-99pl1",
  storageBucket: "thematic-leaf-99pl1.firebasestorage.app",
  messagingSenderId: "436762580840",
  appId: "1:436762580840:web:d7bfb2d2c47a917f66a8dd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function test() {
  try {
    const userCred = await createUserWithEmailAndPassword(auth, "test@example.com", "password123");
    console.log("Email/Password success:", userCred.user.uid);
  } catch (e) {
    console.error("Email/Password failed:", e.code, e.message);
  }
  
  try {
    const userCred = await signInAnonymously(auth);
    console.log("Anonymous success:", userCred.user.uid);
  } catch (e) {
    console.error("Anonymous failed:", e.code, e.message);
  }
}
test();
