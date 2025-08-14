import { Router } from "express";
import fs from "fs";
import path from "path";
import reservas from "../data/reservas.json" with { type: "json" };

const router = Router();
const reservasFilePath = path.resolve("src/data/reservas.json");

// Función para guardar reservas en el JSON
function guardarReservas(data) {
  fs.writeFileSync(reservasFilePath, JSON.stringify(data, null, 2));
}

// 🔹 Función que elimina reservas pasadas
function limpiarReservasAntiguas() {
  const ahora = new Date();

  // Filtra las que estén hoy o en el futuro
  const reservasFiltradas = reservas.filter(r => {
    const fechaHora = new Date(`${r.fecha} ${r.hora}`);
    const diferenciaHoras = (ahora - fechaHora) / (1000 * 60 * 60); // diferencia en horas

    // Mantener si es futura o si pasó hace menos de 1 hora
    return diferenciaHoras < 1;
  });
  
  // Si hubo cambios, guardamos
  if (reservasFiltradas.length !== reservas.length) {
    guardarReservas(reservasFiltradas);
  }

  return reservasFiltradas;
}

// GET todas las reservas
router.get("/", (req, res) => {
  const reservasLimpias = limpiarReservasAntiguas();
  res.json(reservasLimpias);
});

// POST nueva reserva
router.post("/", (req, res) => {
  const nuevaReserva = { id: Date.now(), ...req.body };
  reservas.push(nuevaReserva);
  guardarReservas(reservas);
  res.status(201).json(nuevaReserva);
});

// GET reservas por fecha (YYYY-MM-DD)
router.get("/fecha/:fecha", (req, res) => {
  const fechaBuscada = req.params.fecha;
  const reservasLimpias = limpiarReservasAntiguas();
  const reservasFiltradas = reservasLimpias.filter(r => r.fecha === fechaBuscada);
  res.json(reservasFiltradas);
});


export default router;

