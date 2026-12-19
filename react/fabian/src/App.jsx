import { useState } from "react";
import { aulas } from "./datos.js";
import TarjetaAula from "./TarjetaAula.jsx";
import FormularioReserva from "./FormularioReserva.jsx";

function App() {
  const [texto, setTexto] = useState("");

  const filtradas = aulas.filter((a) =>
    a.nombre.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <main>
      <h1>ReservaFESC</h1>
      <label htmlFor="buscador">Buscar aula</label>
      <input
        type="search"
        id="buscador"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p role="status">
        {filtradas.length === 0
          ? "No hay aulas que coincidan."
          : `${filtradas.length} ${filtradas.length === 1 ? "aula" : "aulas"}`}
      </p>
      <section className="aulas">
        {filtradas.map((aula) => (
          <TarjetaAula key={aula.nombre} aula={aula} />
        ))}
      </section>
      <FormularioReserva />
    </main>
  );
}

export default App;