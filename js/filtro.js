const buscador = document.querySelector("#buscador");
const capacidad = document.querySelector("#capacidad");
const mensajeLista = document.querySelector("#mensaje-lista");
const contador = document.querySelector("#contador");

function actualizarContador(cantidad) {
  if (cantidad === 1) {
    contador.textContent = "1 aula";
  } else {
    contador.textContent = cantidad + " aulas";
  }
}

function filtrar() {
  const texto = buscador.value.toLowerCase();
  const minimo = Number(capacidad.value);

  const filtradas = aulas.filter(function (aula) {
    const coincideCodigo = aula.codigo.toLowerCase().includes(texto);
    const tieneCupo = aula.capacidad >= minimo;
    return coincideCodigo && tieneCupo;
  });

  mostrar(filtradas);
  actualizarContador(filtradas.length);

  if (filtradas.length === 0) {
    mensajeLista.textContent = "Sin resultados";
  } else {
    mensajeLista.textContent = "";
  }
}

buscador.addEventListener("input", filtrar);
capacidad.addEventListener("input", filtrar);

actualizarContador(aulas.length);