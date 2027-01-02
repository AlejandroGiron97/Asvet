---
name: cerrar-tarea
description: Guarda en docs/ia las decisiones y pendientes de la tarea terminada y mantiene compacto CLAUDE.md.
---
1. Decide si hay algo que valga la pena guardar. Si el código o el historial de git ya lo dicen, no guardes nada y termina.
2. Escribe donde corresponda, una línea por idea, actualizando la existente en vez de duplicarla:
   - Por qué se hizo algo que no es evidente: `docs/ia/decisiones.md`.
   - Lo que falta y quién lo tiene: `docs/ia/pendientes.md`. Borra lo ya resuelto.
   - Un patrón o un lugar nuevo para cambiar algo: `docs/ia/arquitectura.md`.
   - Una regla de código o de pruebas: `.claude/rules`.
3. Toca `CLAUDE.md` solo si cambió un comando, una regla fija o el mapa.
4. Límites: `CLAUDE.md` 60 líneas; cada archivo de `docs/ia` 80. Si uno se pasa, resume o borra lo viejo antes de agregar.

El repositorio es público: no guardes claves, datos personales ni costos.
