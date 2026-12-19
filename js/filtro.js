const buscador = document.querySelector("#buscador");

buscador.addEventListener("input", function () {
  const texto = buscador.value.toLowerCase();

  const filtradas = aulas.filter(function (aula) {
    return aula.codigo.toLowerCase().includes(texto);
  });

  mostrar(filtradas);
});
