Retrospectiva del Sprint 1

Equipo: JEFB · Proyecto: ReservaFESC · Fecha: 19 de diciembre de 2026
Plantilla creada por: Bryan Díaz (rol 4 · Retrospectiva). 

Iniciar

Lo que todavía no hacemos y nos conviene empezar.

-Esperar la aprobación del revisor antes de fusionar un pull request, y dejar la aprobación visible en GitHub.
-Usar los mismos datos de aulas (js/datos.js) en todas las versiones del proyecto, incluida la de React.
-Anotar en Jira, al abrir un pull request, el enlace y qué tarjeta cierra.

Parar

Lo que nos hizo perder tiempo o rompió una regla.

-Hacer commit directo a main (por ejemplo, los commits de CNAME del 18 de diciembre a las 11:18 p. m.); todo cambio va por rama y pull request.
-Duplicar código para lo mismo (filtro.js y filtro-fabian.js hacen el mismo trabajo).
-Dejar tarjetas escritas a mano en index.html cuando ya se generan desde datos.js.

Continuar

Lo que funcionó y no hay que cambiar.

-Una rama por rol y un archivo por persona: casi no hubo conflictos de Git.
-Pull requests con descripción y capturas, y mensajes de commit en inglés con la forma tipo: descripción.
-Probar sobre main ya fusionado y dejar el resultado en docs/pruebas-dia4.md (29 pruebas: 26 pasan, 3 fallan).
-La bitácora de IA, para que cada uso quede explicado y verificado.

Acuerdos

Cada acuerdo dice qué, quién y para cuándo. 

Qué	Quién	Para cuándo
-Mostrar las 5 aulas de datos.js en el menú de reserva.html	||Emmely||	Antes de la primera sesión del Módulo 2
-Que el botón «Reservar» de cada tarjeta abra el formulario con esa aula elegida	||Juan Felipe||	Antes de la primera sesión del Módulo 2
-Borrar las 3 tarjetas escritas a mano de index.html	||Juan Felipe||	Antes de la primera sesión del Módulo 2
-Dejar un solo filtro (filtro.js) y borrar filtro-fabian.js y aulas-fabian.html si ya no se usan	||Fabián|| Antes de la primera sesión del Módulo 2
-Repetir las pruebas de docs/pruebas-dia4.md sobre el sitio publicado y confirmar que las 3 fallas desaparecieron ||Bryan||	Un día después de que se fusionen las correcciones