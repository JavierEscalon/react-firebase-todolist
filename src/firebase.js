// Importe de funciones que necesitan de los SDKs
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Agrega los SDKs para los productos de Firebase que quieras usar
// https://firebase.google.com/docs/web/setup#available-libraries

// La configuración de Firebase de la app web, usando las variables de entorno
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la instancia de la base de datos para usarla en otros archivos
export const db = getFirestore(app);