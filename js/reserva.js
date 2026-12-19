const formulario = document.querySelector(".formulario");
const mensaje = document.querySelector("#mensaje");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const codigo = document.querySelector("#aula").value;
  const personas = Number(document.querySelector("#personas").value);
  const aula = aulas.find((a) => a.codigo === codigo);

  if (!aula.libre) {
    mensaje.textContent = "Aula ocupada";
  } else if (personas > aula.capacidad) {
    mensaje.textContent = "Sin cupo";
  } else {
    mensaje.textContent = "Reserva enviada";
  }
});