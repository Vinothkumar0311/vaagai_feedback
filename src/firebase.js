// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_KcQ4Dt3BfpJouQtHNXw38uJ0J3jrXYg",
  authDomain: "vaagai-f22d4.firebaseapp.com",
  projectId: "vaagai-f22d4",
  storageBucket: "vaagai-f22d4.firebasestorage.app",
  messagingSenderId: "888303040556",
  appId: "1:888303040556:web:cca536ece94556bfbf7989"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;