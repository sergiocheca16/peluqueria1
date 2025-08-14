import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import reservasRoutes from "./routes/reservas.js";
import authRoutes from "./routes/auth.js";
import serviciosRoutes from "./routes/servicios.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/reservas", reservasRoutes);
app.use("/api", authRoutes);
app.use("/api/servicios", serviciosRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀✅ Servidor escuchando en http://localhost:${PORT}`);
});
