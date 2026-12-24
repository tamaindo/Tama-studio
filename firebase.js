// Menghubungkan website ke proyek Firebase "tama-studio-store".
// File lain cukup menulis: import { auth, db } from "./firebase.js";

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Config web ini memang boleh terlihat publik, ini bukan kata sandi.
// Yang menjaga data adalah Security Rules (firestore.rules).
const firebaseConfig = {
  apiKey: "AIzaSyDTICqFxzA0NRguZsgZg0qZn5hel3bp1AE",
  authDomain: "tama-studio-store.firebaseapp.com",
  databaseURL: "https://tama-studio-store-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tama-studio-store",
  storageBucket: "tama-studio-store.firebasestorage.app",
  messagingSenderId: "188712433495",
  appId: "1:188712433495:web:a48db391758bd716b7f012",
  measurementId: "G-QQ1Q2YSP3X"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Jendela login Google/GitHub tampil dalam bahasa Indonesia.
auth.languageCode = "id";
