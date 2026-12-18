# Bitácora de uso de IA

## Reglas

1. Escribe la entrada **cuando uses la IA**, no al final del día.
2. Una entrada por cada uso importante. No hace falta registrar cada pregunta pequeña.
3. Lo más importante es lo que **verificaste o corregiste**. Si no puedes explicar lo que la IA te dio, no lo entregues.
4. Cualquier código entregado se defiende oralmente, con o sin IA.

## Semáforo

- **Rojo:** se hace a mano, sin IA. No se registra, porque no se usa.
- **Amarillo:** la IA explica o revisa, pero tú decides y escribes.
- **Verde:** la IA acelera algo que ya dominas (datos de prueba, código repetitivo, documentación). Siempre lo revisas y lo entiendes.

## Formato de cada entrada

Copia este bloque, pégalo debajo de tu nombre y llénalo:

```
### AAAA-MM-DD · Herramienta · Semáforo: Amarillo o Verde
- **Qué pregunté:**
- **Qué respondió (resumen):**
- **Qué verifiqué o corregí:**
- **Qué aprendí:**
```

## Ejemplos

## (Juan Felipe Rojas Escalante)

### 2026-12-17 · Figma AI · Semáforo: Amarillo
- **Qué pregunté:** «Adapta las vistas de escritorio del proyecto RESERVA-FESC a formato móvil manteniendo la jerarquía visual y los elementos principales.» ([Diseño en Figma](https://www.figma.com/design/ufV0yJMFZs1qZz0gvEhQth/RESERVA-FESC?node-id=0-1&p=f&t=k2OYJxZgV7CJ8cxo-0))
- **Qué respondió (resumen):** generó una propuesta de las vistas adaptadas a pantalla móvil, reorganizando los componentes en una sola columna y ajustando tamaños de texto, botones y espaciados.
- **Qué verifiqué o corregí:** revisé cada pantalla móvil generada para asegurar que no se perdieran campos ni acciones del diseño original, ajusté alineaciones, márgenes y tamaños táctiles de botones/enlaces, y comprobé la consistencia con la identidad de la FESC.
- **Qué aprendí:** Ninguna Novedad.

## (Emmely Lorena Gutiérrez)

### 2026-12-16 · Claude · Semáforo: Amarillo
- **Qué pregunté:** cómo darle estilo al formulario de reserva (`reserva.html`) usando las variables de color que ya tenía la sección 1 de `styles.css`, sin tocar las secciones de mis compañeros.
- **Qué respondió (resumen):** propuso la clase `.formulario` (tarjeta blanca con borde superior rojo), estilos para `label`, `input` y `select`, y un estado `:focus` visible para los campos.
- **Qué verifiqué o corregí:** dejé todo dentro de la sección 4 para no generar conflictos en Git, abrí la página en el navegador para comprobar que el foco se viera al navegar con Tab, y subí el cambio en el PR #12.
- **Qué aprendí:** que separar el CSS por secciones permite que varias personas trabajen en el mismo archivo sin pisarse, y que `:focus` es importante para la accesibilidad.
