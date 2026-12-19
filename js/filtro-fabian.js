const campoNombre = document.querySelector("#nombre");
const campoMinimo = document.querySelector("#minimo");
const aviso = document.querySelector("#aviso");

function buscarAulas() {
  const nombre = campoNombre.value.trim().toUpperCase();
  const minimo = Number(campoMinimo.value);

  const encontradas = aulas.filter(
    (aula) => aula.codigo.includes(nombre) && aula.capacidad >= minimo
  );

  mostrar(encontradas);
  aviso.textContent = encontradas.length === 0 ? "Sin resultados" : "";
}

campoNombre.addEventListener("input", buscarAulas);
campoMinimo.addEventListener("input", buscarAulas);