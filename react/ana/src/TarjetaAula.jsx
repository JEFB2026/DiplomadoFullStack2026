function TarjetaAula({ aula }) {
  const estado = aula.libre ? "Libre" : "Ocupada";

  return (
    <article className="tarjeta">
      <h3>Aula {aula.nombre}</h3>
      <p>
        Capacidad: {aula.capacidad} puestos · {estado}
      </p>
    </article>
  );
}

export default TarjetaAula;
