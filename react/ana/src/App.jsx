import { useState } from "react";
import { aulas } from "./datos";
import TarjetaAula from "./TarjetaAula";

function App() {
  const [texto, setTexto] = useState("");

  const filtradas = aulas.filter((aula) =>
    aula.nombre.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <main>
      <h1>Listado de aulas</h1>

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
          : `${filtradas.length} aulas`}
      </p>

      <section className="aulas">
        {filtradas.map((aula) => (
          <TarjetaAula key={aula.nombre} aula={aula} />
        ))}
      </section>
    </main>
  );
}

export default App;
