import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJl63JRDjGkNxWQO2fgXDHgBj1peOEXrQ",
  authDomain: "delwar-1997.firebaseapp.com",
  databaseURL: "https://delwar-1997-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "delwar-1997",
  storageBucket: "delwar-1997.firebasestorage.app",
  messagingSenderId: "131706911033",
  appId: "1:131706911033:web:76ae72ca13df9f52fad0e8",
  measurementId: "G-X1E1K90M54"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };