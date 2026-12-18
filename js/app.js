function mostrar(listaDeAulas) {
  const contenedor = document.getElementById("lista-aulas");
  if (!contenedor) return;

  contenedor.textContent = "";

  for (const aula of listaDeAulas) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const titulo = document.createElement("h3");
    titulo.textContent = `Aula ${aula.codigo}`;

    const estado = aula.libre ? "Libre" : "Ocupada";
    const info = document.createElement("p");
    info.textContent = `Capacidad: ${aula.capacidad} puestos · ${estado}`;

    const enlace = document.createElement("a");
    enlace.href = "reserva.html";
    enlace.className = "boton";
    enlace.textContent = "Reservar";

    tarjeta.appendChild(titulo);
    tarjeta.appendChild(info);
    tarjeta.appendChild(enlace);
    contenedor.appendChild(tarjeta);
  }
}

mostrar(aulas);
