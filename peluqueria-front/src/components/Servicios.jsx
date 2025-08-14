import { useEffect, useState } from "react";

export default function Servicios() {
  const [servicios, setServicios] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);

  useEffect(() => {
    fetch("/api/servicios")
      .then(res => res.json())
      .then(data => setServicios(data))
      .catch(err => console.error("Error cargando servicios:", err));
  }, []);

  return (
    <div className="page-section servicios-container">
      <h2>SERVICIOS</h2>
      <div className="servicios-layout">
        {/* Lista de servicios */}
        <ul className="servicios-lista">
          {servicios.map(s => (
            <li
              key={s.id}
              onClick={() => setSeleccionado(s)}
              className={seleccionado?.id === s.id ? "activo" : ""}
            >
              {s.nombre} - {s.precio}€
            </li>
          ))}
        </ul>

        {/* Imagen del servicio seleccionado */}
        <div className="servicio-imagen">
          {seleccionado ? (
            <img
              src={seleccionado.imagen}
              alt={seleccionado.nombre}
            />
          ) : (
            <img src="/images/cortepelo.png" alt="logo"></img>
          )}
        </div>
      </div>
    </div>
  );
}
