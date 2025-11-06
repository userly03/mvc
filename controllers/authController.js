import express from "express";
import { createUser, getUser } from "../models/userModel.js";

export const authRouter = express.Router();

authRouter.get("/login", (req, res) => {
  res.sendFile("login.html", { root: "views" });
});

authRouter.get("/register", (req, res) => {
  res.sendFile("register.html", { root: "views" });
});

authRouter.post("/register", express.urlencoded({ extended: true }), async (req, res) => {
  const { username, password } = req.body;
  try {
    await createUser(username, password);
    // Redirigir al login automáticamente
    res.redirect(`/login?msg=Registrado correctamente, inicia sesión`);
  } catch {
    res.redirect(`/register?error=Usuario ya existe`);
  }
});

authRouter.post("/login", express.urlencoded({ extended: true }), async (req, res) => {
  const { username, password } = req.body;
  const user = await getUser(username, password);
  if (user) {
    // Enviamos el nombre y el ID en la URL
    res.redirect(`/tasks?user=${user.id}&name=${encodeURIComponent(user.username)}`);
  } else {
    res.redirect(`/login?error=Credenciales incorrectas`);
  }
});

