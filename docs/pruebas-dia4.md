Pruebas del Día 4: listado, filtro y formulario
Probó: Bryan Díaz (rol 4 · Pruebas)
Versión probada: main en el commit 31d9633 (18 de diciembre de 2026, ya con los PR #26 a #29 fusionados)
Cómo: Google Chrome, consola abierta (F12), abriendo Views/index.html y Views/reserva.html (y Views/aulas-fabian.html, que también está en main)
Resultados
ID	Página	Qué se hizo	Esperado	Obtenido	Estado
P01	Listado	Abrir la página	5 tarjetas generadas desde datos.js	5 tarjetas: A101, A102, A103, B201, C305; contador «5 aulas»	Pasa
P02	Listado	Buscar «1»	A101, A102, A103 y B201	A101, A102, A103, B201; contador «4 aulas»	Pasa
P03	Listado	Buscar «b2»	Solo B201	B201; contador «1 aula»	Pasa
P04	Listado	Buscar «B2» (mayúscula)	Solo B201	B201; contador «1 aula»	Pasa
P05	Listado	Buscar «a»	A101, A102 y A103	A101, A102, A103; contador «3 aulas»	Pasa
P06	Listado	Buscar «zzz»	Ninguna tarjeta y «Sin resultados»	ninguna; contador «0 aulas»; mensaje «Sin resultados»	Pasa
P07	Listado	Capacidad mínima 30	A101, A103 y C305	A101, A103, C305; contador «3 aulas»	Pasa
P08	Listado	Nombre «a» + capacidad 30	A101 y A103	A101, A103; contador «2 aulas»	Pasa
P09	Listado	Capacidad mínima 999	Ninguna tarjeta y «Sin resultados»	ninguna; contador «0 aulas»; mensaje «Sin resultados»	Pasa
P10	Listado	Buscar «c3»	Solo C305 y contador «1 aula»	C305; contador «1 aula»	Pasa
P11	Listado	Casilla «Solo aulas libres»	A101, A103 y B201	A101, A103, B201; contador «3 aulas»	Pasa
P12	Listado	Solo libres + capacidad 25	A101 y A103	A101, A103; contador «2 aulas»	Pasa
P13	Listado	Borrar todos los filtros	Vuelven las 5 aulas y «5 aulas»	A101, A102, A103, B201, C305; contador «5 aulas»	Pasa
P14	Listado	Consola de Chrome (F12)	Sin errores en rojo	sin errores	Pasa
P15	Listado	Menú y botones «Reservar»	Todos los enlaces llevan a una página que existe	INICIO→index.html; Reservas→reserva.html; Aulas→index.html; Cerrar Sesión→login.html	todos existen
F01	Reserva	A103 (30 puestos, libre) con 20 personas	«Reserva enviada», sin recargar	«Reserva enviada»	Pasa
F02	Reserva	A103 con 40 personas	«Sin cupo», sin recargar	«Sin cupo»	Pasa
F03	Reserva	C305 (ocupada) con 5 personas	«Aula ocupada», sin recargar	«Aula ocupada»	Pasa
F04	Reserva	A103 con 30 personas (igual a la capacidad)	«Reserva enviada», sin recargar	«Reserva enviada»	Pasa
F05	Reserva	A103 con 31 personas (una más que la capacidad)	«Sin cupo», sin recargar	«Sin cupo»	Pasa
F06	Reserva	B201 con 5 personas (la guía lo pone como «ocupada», pero en datos.js está libre)	«Reserva enviada», sin recargar	«Reserva enviada»	Pasa
F07	Reserva	C305 con 40 personas (ocupada y a la vez dentro de la capacidad)	«Aula ocupada», sin recargar	«Aula ocupada»	Pasa
F08	Reserva	Enviar sin fecha	El navegador pide la fecha y no sale ningún mensaje de reserva	Sin fecha: el navegador no deja enviar y avisa en el campo Fecha; no sale mensaje de reserva	Pasa
F09	Reserva	0 personas	El navegador lo rechaza (mínimo 1)	0 personas: el navegador no deja enviar y avisa en el campo Personas; no sale mensaje de reserva	Pasa
F10	Reserva	Aulas del menú desplegable	Las 5 aulas de datos.js	A103, B201, C305	Falla
F11	Reserva	Clic en «Reservar» de la tarjeta A101	El formulario abre con A101 elegida	abre con A103 elegida	Falla
F12	Reserva	Consola de Chrome (F12)	Sin errores en rojo	sin errores	Pasa
P16	Extra	Aulas-fabian.html (página extra): «b2» y «zzz»	B201 y «Sin resultados»	«b2»: B201; «zzz»: «Sin resultados»; errores: 0	Pasa
C01	Listado	Index.html con JavaScript desactivado	Sin tarjetas escritas a mano (la guía pide borrarlas)	3 tarjetas escritas a mano en el HTML (A101, A102, A103, «Capacidad: 30»)	Falla

Resumen: 29 pruebas · 26 pasan · 3 fallan. El listado desde datos, el buscador, la capacidad mínima, «solo libres», el contador y la validación del formulario cumplen lo que pide la guía. Las tres fallas no están en el código de validación ni en el de filtro: son datos y enlaces entre las dos páginas