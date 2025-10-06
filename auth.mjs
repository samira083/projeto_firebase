import { db } from "./database/db.mjs";
import { get, ref, set, push } from "firebase/database";
import bcrypt from "bcrypt";

export async function registerUser(email, password) {
  try {
    const usersRef = ref(db, 'users');
    const snapshot = await get(usersRef);

    if (snapshot.exists()) {
      const users = snapshot.val();
      const userExists = Object.values(users).some(user => user.email === email);
      if (userExists) throw new Error("Usuário já existe!");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUserRef = push(usersRef);
    await set(newUserRef, { 
      email, 
      password: hashedPassword, 
      createdAt: Date.now() 
    });

    return { success: true, message: "Usuário criado com sucesso!" };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

export async function loginUser(email, password) {
  try {
    const usersRef = ref(db, 'users');
    const snapshot = await get(usersRef);

    if (!snapshot.exists()) throw new Error("Nenhum usuário cadastrado!");

    const users = snapshot.val();
    const user = Object.values(users).find(u => u.email === email);
    if (!user) throw new Error("Credenciais inválidas!");

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) throw new Error("Credenciais inválidas!");

    return {
      success: true,
      message: "Login bem-sucedido!",
      user: { email: user.email, createdAt: user.createdAt }
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}