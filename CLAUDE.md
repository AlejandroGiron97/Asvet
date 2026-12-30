# ASVET — web de clínica veterinaria (Manizales y Pereira)

Angular 21 LTS sin zone.js, Tailwind 3, sin backend. Sitio: asvets.com. Responder en español.

## Reglas fijas
- `main` es producción: nunca hacer commit, merge ni push ahí sin que el usuario lo pida expresamente.
- El repositorio es público: nada de claves, datos de clientes ni capturas con costos.
- No generar conversiones reales: probar en local con el E2E, que bloquea Google Ads y WhatsApp.
- No dar una tarea por terminada sin `npm run verificar` en verde.

## Comandos
- `npm start`: desarrollo.
- `npm run verificar`: unitarios + E2E en paralelo; muestra solo fallas y resumen (~1 min).
- Después de cambiar entre `main` (Angular 19) y las demás ramas: `npm ci`.

## Mapa de `src/app`
- `core/config`: rutas, SEO, imágenes, mensajes, analítica. `core/data`: sedes, servicios, vacantes.
- `core/services`, `core/utils`, `core/models`. `shared`: componentes comunes. `layout`: header y footer. `pages`: páginas.
- Colores: `tailwind.config.js`.

## Leer solo si hace falta
- `docs/ia/arquitectura.md`: patrones y dónde cambiar cada cosa.
- `docs/ia/decisiones.md`: por qué algo es como es. Leer antes de revertir algo que parezca raro.
- `docs/ia/pendientes.md`: qué falta y quién lo tiene.
- Las reglas de código y de pruebas (`.claude/rules`) se cargan solas al abrir esos archivos.

## Ahorro de tokens
- Buscar con Grep/Glob y leer solo el tramo necesario. No leer `dist`, `node_modules`, `package-lock.json`, `e2e/resultados` ni `shared/icono/iconos.ts` completo.
- Cambios de uno o dos archivos: hacerlos directo, sin agentes.
- Cambios grandes: `desarrollador` → `pruebas` → `revisor`, una pasada de cada uno. Pasarles rutas y objetivo, no el contenido de los archivos.
- Al terminar algo que deje una decisión o un pendiente: skill `cerrar-tarea`.
- Este archivo no pasa de 60 líneas: el detalle va en `docs/ia`. No usar imports con `@`, porque se cargan siempre.
