import { config } from 'dotenv';
config();

console.log("Variáveis de ambiente:");
console.log("API_KEY:", process.env.API_KEY ? "Definida" : "Não definida");
console.log("AUTH_DOMAIN:", process.env.AUTH_DOMAIN ? "Definida" : "Não definida");
console.log("DATABASE_URL:", process.env.DATABASE_URL ? "Definida" : "Não definida");
console.log("PROJECT_ID:", process.env.PROJECT_ID ? "Definida" : "Não definida");
console.log("STORAGE_BUCKET:", process.env.STORAGE_BUCKET ? "Definida" : "Não definida");
console.log("MESSAGING_SENDER_ID:", process.env.MESSAGING_SENDER_ID ? "Definida" : "Não definida");
console.log("APP_ID:", process.env.APP_ID ? "Definida" : "Não definida");