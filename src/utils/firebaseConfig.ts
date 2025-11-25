// src/utils/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";

// Configuración de Firebase para la app DeUna
const firebaseConfig = {
  apiKey: "AIzaSyDZCo3Qte73Xjcw3BaOI-aUMB09jz5nPt4",
  authDomain: "deuna-e0f33.firebaseapp.com",
  projectId: "deuna-e0f33",
  storageBucket: "deuna-e0f33.firebasestorage.app",
  messagingSenderId: "904116769805",
  appId: "1:904116769805:web:074d15cf11d14adafaf144",
  databaseURL: "https://deuna-e0f33-default-rtdb.firebaseio.com",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Exportar servicios que usaremos
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);
export const storage = getStorage(app);

export default app;
