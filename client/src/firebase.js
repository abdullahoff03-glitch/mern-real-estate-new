import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-esate-fb9af.firebaseapp.com",
  projectId: "mern-esate-fb9af",
  storageBucket: "mern-esate-fb9af.firebasestorage.app",
  messagingSenderId: "377410525482",
  appId: "1:377410525482:web:ee968a25cc0cd911fee653",
  measurementId: "G-5LXS38P8R7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);