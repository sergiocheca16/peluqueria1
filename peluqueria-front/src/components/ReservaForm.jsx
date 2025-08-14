import { useState, useEffect } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { es } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";

registerLocale("es", es);

export default function ReservaForm() {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState(new Date());
  const [hora, setHora] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [horasDisponibles, setHorasDisponibles] = useState([]);
  const [todasLasHoras, setTodasLasHoras] = useState([]);

  // Generar todas las horas posibles (9:00 a 20:30)
  useEffect(() => {
    const horas = [];
    for (let h = 9; h <= 20; h++) {
      horas.push(`${h.toString().padStart(2, "0")}:00`);
      horas.push(`${h.toString().padStart(2, "0")}:30`);
    }
    setTodasLasHoras(horas);
  }, []);

  // Filtrar horas disponibles según fecha elegida, pero solo cuando todasLasHoras ya esté cargado
  useEffect(() => {
    if (todasLasHoras.length === 0) return; // Esperar a cargar horas

    const fechaStr = fecha.toISOString().split("T")[0];
    fetch(`/api/reservas/fecha/${fechaStr}`)
      .then(res => res.json())
      .then(reservas => {
        const horasOcupadas = reservas.map(r => r.hora);
        const libres = todasLasHoras.filter(h => !horasOcupadas.includes(h));
        setHorasDisponibles(libres);
        setHora(""); // Resetear hora para que no quede seleccionada una que ya no esté disponible
      });
  }, [fecha, todasLasHoras]);

  const enviarReserva = e => {
    e.preventDefault();
    const fechaStr = fecha.toISOString().split("T")[0];
    fetch("/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, fecha: fechaStr, hora }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setMensaje(data.error);
        } else {
          setMensaje("Reserva creada con éxito");
          setNombre("");
          setHora("");
        }
      });
  };

  return (
    <div className="page-section" id="reserva-cita">
      <h2>RESERVAR CITA</h2>
    <form onSubmit={enviarReserva} style={{ maxWidth: "400px" }}>
      <input
        type="text"
        placeholder="Tu nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
        style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }}
      />

      <DatePicker
        selected={fecha}
        onChange={date => setFecha(date)}
        dateFormat="dd 'de' MMMM 'de' yyyy"
        minDate={new Date()}
        locale="es"
        inline
        className="react-datepicker"
      />

      <select
        value={hora}
        onChange={e => setHora(e.target.value)}
        required
        style={{ display: "block", width: "100%", marginBottom: 10, padding: 8 }}
      >
        <option value="">Selecciona hora</option>
        {horasDisponibles.map((h, i) => (
          <option key={i} value={h}>
            {h}
          </option>
        ))}
      </select>

      <button type="submit" className="reservar-btn">
        Reservar
      </button>

      {mensaje && <p style={{ marginTop: 10 }}>{mensaje}</p>}
    </form>
    </div>
  );
}
