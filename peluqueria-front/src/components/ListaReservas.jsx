import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ListaReservas() {
  const [reservas, setReservas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token !== "token_secreto_peluqueria") {
      navigate("/login");
      return;
    }

    fetch("/api/reservas")
      .then(res => res.json())
      .then(data => {
        
        const ordenadas = data.sort((a, b) => {
          if (a.fecha < b.fecha) return -1;
          if (a.fecha > b.fecha) return 1;
          if (a.hora < b.hora) return -1;
          if (a.hora > b.hora) return 1;
          return 0;
        });
        setReservas(ordenadas);
      });
  }, [navigate]);

  return (
    <div className="page-container">
    <div className="page-section">
      <h2>Lista de reservas</h2>
      {reservas.length === 0 ? (
        <p>No hay reservas aún</p>
      ) : (
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Nombre</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Fecha</th>
              <th style={{ border: "1px solid #ccc", padding: "8px" }}>Hora</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map(r => (
              <tr key={r.id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{r.nombre}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{new Date(r.fecha).toLocaleDateString("es-ES")}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{r.hora}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
    </div>
  );
}
