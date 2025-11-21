// Importar funciones necesarias
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // 🔥 Firestore
import { getAnalytics } from "firebase/analytics";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyABw2D8IS31khBqIlAtH32C0Zgh34zXmzw",
  authDomain: "tareas-647da.firebaseapp.com",
  projectId: "tareas-647da",
  storageBucket: "tareas-647da.firebasestorage.app",
  messagingSenderId: "804879392424",
  appId: "1:804879392424:web:5640d1937c3fd2eb9e6c9d",
  measurementId: "G-BSKR94EMWR"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 🔥 Inicializar Firestore y exportarlo
export const db = getFirestore(app);