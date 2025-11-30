// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyALZ7hPpvXYklllGJ7GNG5Kpc5ONnaQr_o",
  authDomain: "smart-deals-c57a0.firebaseapp.com",
  projectId: "smart-deals-c57a0",
  storageBucket: "smart-deals-c57a0.firebasestorage.app",
  messagingSenderId: "251539733288",
  appId: "1:251539733288:web:5e702b26b103ac97e32e1d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);