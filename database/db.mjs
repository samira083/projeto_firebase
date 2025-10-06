import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Configuração do Firebase - usando valores diretos para evitar problemas com variáveis de ambiente
const firebaseConfig = {
  apiKey: "AIzaSyCoHC_A0QhETEcWZqU9H0VJptgsSeD6Yw4",
  authDomain: "projeto-faculdade-fa2cc.firebaseapp.com",
  databaseURL: "https://projeto-faculdade-fa2cc-default-rtdb.firebaseio.com",
  projectId: "projeto-faculdade-fa2cc",
  storageBucket: "projeto-faculdade-fa2cc.firebasestorage.app",
  messagingSenderId: "636391311683",
  appId: "1:636391311683:web:d89f8911d79a0dd73747f6"
};

// Inicializar o Firebase
const app = initializeApp(firebaseConfig);

// Exportar a instância do banco de dados
export const db = getDatabase(app);