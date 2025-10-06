import { config } from 'dotenv';
config(); // Carrega variáveis do .env

import express from 'express';
import cors from 'cors';
import { registerUser, loginUser } from '../../auth.mjs';


const app = express();
app.use(cors());
app.use(express.json());

// Rota de registro
app.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password)
      return res.status(400).json({ error: "Email e senha são obrigatórios!" });

    const result = await registerUser(email, password);
    res.status(result.success ? 201 : 400).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rota de login
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password)
      return res.status(400).json({ error: "Email e senha são obrigatórios!" });

    const result = await loginUser(email, password);
    res.status(result.success ? 200 : 401).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});