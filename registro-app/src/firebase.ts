// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCGRvOcxtNjaIY2HkYvWFtx-M3_KroRe-I",
  authDomain: "registro-entrenamientos-c854c.firebaseapp.com",
  projectId: "registro-entrenamientos-c854c",
  storageBucket: "registro-entrenamientos-c854c.firebasestorage.app",
  messagingSenderId: "154113654657",
  appId: "1:154113654657:web:c7a8ca7cd2d0b0f471b280"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
