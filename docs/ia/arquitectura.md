# Arquitectura

Dependencias en un solo sentido: `pages` y `layout` → `shared` → `core`.

## Dónde cambiar cada cosa
| Cambio | Archivo |
|---|---|
| Teléfono, dirección o sede | `core/data/sedes.ts` y los datos estructurados de `src/index.html` (el E2E comprueba que coincidan) |
| Servicio o especialidad | `core/data/servicios.ts`, `core/data/especialidades.ts` |
| Vacante | `core/data/vacantes.ts` |
| Texto con que se abre WhatsApp | `core/config/mensajes.ts` |
| Título o descripción para Google | `core/config/seo.ts` |
| Página nueva | `core/config/rutas.ts`, `core/config/seo.ts`, `app.routes.ts`, `layout/header/enlaces.ts`, `public/sitemap.xml` |
| Ícono | `shared/icono/iconos.ts` |
| Etiqueta de Google Ads | `core/config/analitica.config.ts` |
| Hero o reseñas | `core/data/galerias.ts` |

## Patrones en uso
- **Fachada** `ContactoService`: abre WhatsApp y registra la conversión en un solo paso; `abrirWhatsAppSinConversion` para lo que no es una cita.
- **Adaptador** `Analitica` → `GoogleAdsAnalitica`: cambiar de proveedor es otra implementación en `app.config.ts`.
- **Fábrica** `crearCarrusel(total)`: avance automático, pausa y limpieza al destruirse.
- **Estrategia** `SeoStrategy`: título, descripción y canonical por ruta.
- **Registro** `ICONOS`: nombres de ícono tipados.
- **Estados explícitos** en `FormularioPqrComponent`: editando, incompleto, enviando, enviado.
- **Directiva** `appEnlaceContacto`: registra la conversión en enlaces de WhatsApp y teléfono.
