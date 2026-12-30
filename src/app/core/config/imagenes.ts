/**
 * El hosting guarda las imágenes un año en caché: si se reemplaza alguna,
 * hay que subirla a una carpeta nueva (v3) y cambiar esta constante.
 */
const CARPETA = 'img/v2';

export const imagen = (archivo: string): string => `${CARPETA}/${archivo}`;

export const IMAGENES = {
  logo: imagen('Asvet.webp'),
  urgencias: imagen('urgenciasNuevo.webp'),
  premio: imagen('premio.webp')
} as const;
