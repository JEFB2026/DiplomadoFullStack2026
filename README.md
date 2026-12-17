# ReservaFESC - Equipo JEFB

Proyecto integrador del Diplomado en Desarrollo Web Full Stack (diciembre 2026 – febrero 2027).

La idea es hacer una página web donde se puedan reservar las aulas de la FESC, ver qué salones están libres y en qué horarios.

## Reparto del equipo

Para no pisarnos los archivos, cada rol trabaja en su propia rama y en archivos distintos.

| Rol | Responsable | Rama | Archivos | Qué hace |
|-----|-------------|------|----------|----------|
| 1 · Listado | Juan Felipe Rojas Escalante | `Features/html-listado` | `Views/html-listado.html` | Paso 2: la página del listado de aulas (HU1). |
| 2 · Formulario | Emmely Lorena Gutiérrez | `feature/html-formulario` | `Views/reserva.html` | Paso 3: la página del formulario de reserva (HU3). |
| 3 · README y revisión | Fabián Rodríguez | `feature/docs-diseño` | `README.md` | Agrega la sección «Diseño» con el enlace de Figma (paso 5) y revisa los PR de los roles 1 y 2. |
| 4 · Pruebas | Brayan Díaz | `feature/docs-pruebas` | `docs/pruebas-dia2.md` | Cuando las dos páginas estén fusionadas, las abre desde `main`, prueba los enlaces del menú y de «Reservar» y anota lo que probó y lo que encontró. |

Los roles 1 y 2 validan su propio archivo (paso 4) y ponen su captura en su propio pull request.

## Reglas del equipo

Seguimos las reglas de la guía del Laboratorio 1:

1. `main` siempre debe funcionar: nadie hace commit directo a `main`.
2. Cada tarea vive en una rama `feature/<tema>`.
3. Nadie fusiona su propio pull request; se necesita al menos una aprobación.
4. Los mensajes de commit van en inglés con la forma `tipo: descripción`.
5. Nunca se suben contraseñas, claves ni archivos `.env`.

## Con qué lo hacemos

Diseñamos las pantallas en Figma y el código lo hacemos con HTML, CSS, JavaScript, React y Bootstrap. Usamos Node.js, Antigravity IDE y GitHub para trabajar en equipo, con metodología ágil.

## Qué queremos lograr

Tener un prototipo que funcione para reservar aulas y consultar su disponibilidad. Para eso vamos a:

1. Definir qué necesita el sistema.
2. Diseñar cómo se van a ver las pantallas.
3. Programar el sistema según lo que pide el laboratorio y lo que necesitan los usuarios.

## Cómo ejecutar el proyecto

1. Clonar el repositorio: `git clone https://github.com/JEFB2026/DiplomadoFullStack2026.git`
2. Entrar a la carpeta: `cd DiplomadoFullStack2026`
3. Abrir `Views/html-listado.html` en el navegador.

## Diseño

Aquí está el diseño en Figma: [ver diseño](https://www.figma.com/design/ufV0yJMFZs1qZz0gvEhQth/RESERVA-FESC?node-id=0-1&t=7lHhQKFNFZwMYqEa-1)