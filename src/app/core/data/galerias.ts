import { imagen } from '../config/imagenes';

const TOTAL_HERO = 4;
const TOTAL_RESENAS = 12;

const serie = <T>(total: number, crear: (numero: number) => T): readonly T[] =>
  Array.from({ length: total }, (_, i) => crear(i + 1));

export const HERO = serie(TOTAL_HERO, n => ({
  escritorio: imagen(`hero_${n}O.webp`),
  movil: imagen(`hero_${n}O_movil.webp`)
}));

/** Capturas de reseñas de clientes. */
export const RESENAS = serie(TOTAL_RESENAS, n => imagen(`comen_${n}.webp`));
