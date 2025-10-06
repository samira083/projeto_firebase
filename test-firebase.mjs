import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCoHC_A0QhETEcWZqU9H0VJptgsSeD6Yw4",
  authDomain: "projeto-faculdade-fa2cc.firebaseapp.com",
  databaseURL: "https://projeto-faculdade-fa2cc-default-rtdb.firebaseio.com",
  projectId: "projeto-faculdade-fa2cc",
  storageBucket: "projeto-faculdade-fa2cc.firebasestorage.app",
  messagingSenderId: "636391311683",
  appId: "1:636391311683:web:d89f8911d79a0dd73747f6"
};

try {
  console.log("Tentando inicializar o Firebase...");
  console.log("Configuração:", JSON.stringify(firebaseConfig, null, 2));
  
  const app = initializeApp(firebaseConfig);
  console.log("Firebase inicializado com sucesso!");
  
  const db = getDatabase(app);
  console.log("Banco de dados obtido com sucesso!");
} catch (error) {
  console.error("Erro ao inicializar o Firebase:", error.message);
}