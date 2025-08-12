// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "loginonecart-ee985.firebaseapp.com",
  projectId: "loginonecart-ee985",
  storageBucket: "loginonecart-ee985.firebasestorage.app",
  messagingSenderId: "23611555353",
  appId: "1:23611555353:web:9c56ac756ee895764eb488"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth , provider}