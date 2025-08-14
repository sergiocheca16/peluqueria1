import express from "express";

const router = express.Router();

// Usuario y contraseña del dueño (en producción deberían ir en variables de entorno)
const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    // En un sistema real se generaría un JWT, aquí solo enviamos un token simple
    return res.json({ token: "token_secreto_peluqueria" });
  }

  res.status(401).json({ error: "Credenciales incorrectas" });
});

export default router;
