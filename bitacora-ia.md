# Bitácora de uso de IA

**Persona:** (tu nombre completo)
**Equipo:** (nombre del equipo)

Este archivo vive en el repositorio del equipo, en `docs/bitacora-ia.md`. Cada integrante tiene su propia sección y la mantiene al día. Los cambios se suben con commits propios, por ejemplo: `docs: add prompt log entry`.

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

### 2026-12-07 · Claude · Semáforo: Amarillo
- **Qué pregunté:** «Me sale el error `failed to push some refs` al hacer git push. ¿Qué significa?»
- **Qué respondió (resumen):** que mi rama local no tiene los últimos cambios del remoto y que debía traerlos con `git pull`.
- **Qué verifiqué o corregí:** leí el mensaje completo de Git, que decía lo mismo. Ejecuté `git pull`, resolví un conflicto en el README y volví a hacer push.
- **Qué aprendí:** el push se rechaza cuando el remoto tiene commits que yo no tengo.

### 2026-12-09 · Claude · Semáforo: Verde
- **Qué pregunté:** «Genera un arreglo JavaScript con 5 aulas de ejemplo: id, nombre y capacidad.»
- **Qué respondió (resumen):** un arreglo con cinco objetos y datos inventados.
- **Qué verifiqué o corregí:** cambié los nombres para que coincidan con los de la FESC, revisé que los `id` no se repitan y que la capacidad sea un número.
- **Qué aprendí:** conviene revisar siempre los tipos de datos antes de usarlos en el formulario.

---

## (Juan Felipe Rojas Escalante)

### 2026-12-17 · Figma AI · Semáforo: Amarillo
- **Qué pregunté:** «Adapta las vistas de escritorio del proyecto RESERVA-FESC a formato móvil manteniendo la jerarquía visual y los elementos principales.» ([Diseño en Figma](https://www.figma.com/design/ufV0yJMFZs1qZz0gvEhQth/RESERVA-FESC?node-id=0-1&p=f&t=k2OYJxZgV7CJ8cxo-0))
- **Qué respondió (resumen):** generó una propuesta de las vistas adaptadas a pantalla móvil, reorganizando los componentes en una sola columna y ajustando tamaños de texto, botones y espaciados.
- **Qué verifiqué o corregí:** revisé cada pantalla móvil generada para asegurar que no se perdieran campos ni acciones del diseño original, ajusté alineaciones, márgenes y tamaños táctiles de botones/enlaces, y comprobé la consistencia con la identidad de la FESC.
- **Qué aprendí:** Ninguna Novedad.
