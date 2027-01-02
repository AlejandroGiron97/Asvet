# Decisiones

- **Angular 21 y no 22:** el usuario pidió la versión LTS. Soporte hasta junio de 2027.
- **Imágenes en `img/v2`:** el hosting las guarda un año en caché. Para reemplazar una hay que cambiar de carpeta o de nombre.
- **La conversión se registra al contactar, no al abrir el modal:** antes una cita contaba doble.
- **`ScrollService` corrige la posición durante 2 s:** las secciones con `@defer` cambian de alto al cargar y el menú no llegaba a su destino.
- **`main` con `min-h-screen`:** evita que el footer salte mientras carga la página.
- **Un solo tono verde para WhatsApp (`#0F7A6D`):** el verde oficial con texto blanco no cumple el contraste AA.
- **Reseñas sin frase debajo:** las frases no coincidían con lo que escribió cada cliente.
- **`app-icono` usa `flex`, no `inline-flex`:** en línea hereda el alto del texto y agranda los botones.
- **Lighthouse en móvil varía mucho entre corridas:** comparar siempre alternando versiones y con el portátil conectado a la corriente.
- **El modal y la PQR revisan su estado antes de enviar:** sin zone.js el botón se deshabilita unos milisegundos después del clic, y un doble clic abría WhatsApp dos veces.
- **Hojas de vida y PQR no cuentan como conversión:** no son clientes nuevos y desviaban los anuncios.
- **Despliegue a mano en SiteGround:** lo nuevo primero, `index.html` al final, vaciar la caché y solo entonces borrar los JS viejos; la caché sigue entregando el `index.html` anterior. No borrar `.htaccess`: no está en el repo.
- **Especializaciones se sigue cargando aparte:** incluirla en el paquete inicial subía el puntaje de Lighthouse a ratos, pero con red y procesador lentos de verdad no mejoró (3,8 s contra 3,9 s).
