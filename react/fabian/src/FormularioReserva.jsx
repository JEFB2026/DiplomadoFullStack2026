import { useState } from "react";
import { aulas } from "./datos.js";

function FormularioReserva() {
  const [nombre, setNombre] = useState("A103");
  const [personas, setPersonas] = useState("");
  const [mensaje, setMensaje] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    const aula = aulas.find((a) => a.nombre === nombre);

    if (personas === "") {
      setMensaje("Escriba cuántas personas van");
    } else if (!aula.libre) {
      setMensaje("Aula ocupada");
    } else if (Number(personas) > aula.capacidad) {
      setMensaje("Sin cupo");
    } else {
      setMensaje("Reserva enviada");
    }
  }

  return (
    <form onSubmit={enviar}>
      <h2>Reservar un aula</h2>
      <label htmlFor="aula">Aula</label>
      <select id="aula" value={nombre} onChange={(e) => setNombre(e.target.value)}>
        {aulas.map((a) => (
          <option key={a.nombre} value={a.nombre}>{a.nombre}</option>
        ))}
      </select>
      <label htmlFor="personas">Personas</label>
      <input
        type="number"
        id="personas"
        min="1"
        value={personas}
        onChange={(e) => setPersonas(e.target.value)}
      />
      <button type="submit">Reservar</button>
      <p role="status">{mensaje}</p>
    </form>
  );
}

export default FormularioReserva;