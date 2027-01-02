---
paths:
  - "e2e/**"
  - "src/**/*.spec.ts"
---
# Reglas de pruebas

- Probar comportamiento, no que "se crea". El nombre dice qué debe pasar, en español.
- Un error corregido lleva la prueba que lo habría detectado.
- No relajar ni borrar una prueba para que pase. Si cambió el comportamiento a propósito, decirlo en el resumen.
- Unitarias: sustituir `VENTANA`, `Analitica` y `ContactoService`, no el `window` global.
- E2E: nunca quitar el bloqueo de red externa. Esperar con `espera(...)`, porque Angular pinta de forma asíncrona.
- Cada prueba E2E corre en su propia sesión y en paralelo: no puede depender de otra.
