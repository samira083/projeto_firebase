import express from 'express';
import cors from 'cors';
import { registerUser, loginUser } from './auth.mjs';
import { config } from 'dotenv';
config(); // lê variáveis do .env

const app = express();
app.use(cors());
app.use(express.json());

// Rota de registro
app.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ error: "Email e senha são obrigatórios!" });

    const result = await registerUser(email, password);
    res.status(result.success ? 201 : 400).json(result);
});

// Rota de login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
    return res.status(400).json({ error: "Email e senha são obrigatórios!" });

    const result = await loginUser(email, password);
    res.status(result.success ? 200 : 401).json(result);
});

// Iniciar servidor usando porta do .env
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
