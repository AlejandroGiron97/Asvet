---
paths:
  - "src/**/*.{ts,html,scss}"
---
# Reglas de código

**Sin textos ni números mágicos**
- Rutas, secciones, SEO, imágenes y mensajes: `core/config`. Teléfonos, servicios y vacantes: `core/data`.
- Tiempos y límites: constante con unidad en el nombre (`INTERVALO_MS`) arriba del archivo que la usa.
- Valores cerrados: uniones de tipos o `as const satisfies`, no `string`. Nada de `any`.
- El texto visible que aparece una sola vez puede quedarse en su plantilla.

**Nombres**
- En español y descriptivos; selectores y carpetas existentes en inglés (`app-services`) se conservan.
- Funciones con verbo (`abrirWhatsApp`), booleanos que se lean como pregunta (`pausado`, `esSedeId`), sin abreviaturas.
- El comentario explica por qué, no qué.

**Angular**
- `OnPush`, `input()`, `output()`, `signal`, `computed`; `inject()` en vez de constructor. Sin `standalone: true`.
- No hay zone.js: todo estado que se pinta debe ser una señal.
- Un `subscribe` solo si `toSignal` no sirve, y siempre con `takeUntilDestroyed`.
- Miembros usados solo por la plantilla: `protected readonly`. Alias `@core`, `@shared`, `@layout`.
- `window` se inyecta con `VENTANA`, `document` con `DOCUMENT`.

**Diseño**
- Una responsabilidad por clase. Extraer algo común cuando se repite de verdad, no por si acaso.
- Usar un patrón solo si quita duplicación o acoplamiento. Los que ya existen están en `docs/ia/arquitectura.md`.
- `core` no importa de `shared`, `layout` ni `pages`; `shared` no importa de `layout` ni `pages`.

**Interfaz**
- Solo colores de la paleta (`marca`, `acento`, `whatsapp`), cada uno con su variante `dark:`.
- Imágenes en WebP, al tamaño en que se ven, con `width`, `height`, `alt` y `loading="lazy"` si no son lo primero visible.
- Botones con `type="button"`, y `aria-label` si solo llevan ícono. Contraste mínimo AA.
