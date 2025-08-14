import { Router } from "express";
import servicios from "../data/servicios.json" with { type: "json" };

const router = Router();

// Obtener todos los servicios
router.get("/", (req, res) => {
  res.json(servicios);
});

export default router;
