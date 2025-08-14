/*import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import reservasRoutes from "./routes/reservas.js";
import authRoutes from "./routes/auth.js";
import serviciosRoutes from "./routes/servicios.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/reservas", reservasRoutes);
app.use("/api", authRoutes);
app.use("/api/servicios", serviciosRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀✅ Servidor escuchando en http://localhost:${PORT}`);
});*/

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import reservasRoutes from "./routes/reservas.js";
import authRoutes from "./routes/auth.js";
import serviciosRoutes from "./routes/servicios.js";

dotenv.config();
const app = express();

// Lista de orígenes permitidos
const allowedOrigins = [
  "http://localhost:3000",           // desarrollo CRA
  "http://localhost:5173",           // desarrollo Vite
  "https://TU-SITIO.netlify.app",    // dominio Netlify (cambiar cuando lo tengas)
  "https://www.TU-DOMINIO.com"       // dominio propio si lo usas
];

// Middleware CORS
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("CORS no permitido"), false);
  }
}));

// Middleware para JSON
app.use(express.json());

// Rutas
app.use("/api/reservas", reservasRoutes);
app.use("/api", authRoutes);
app.use("/api/servicios", serviciosRoutes);

// Puerto (Railway asigna process.env.PORT)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀✅ Servidor escuchando en puerto ${PORT}`);
});
