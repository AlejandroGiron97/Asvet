export function enGrupos<T>(elementos: readonly T[], tamano: number): readonly (readonly T[])[] {
  return Array.from(
    { length: Math.ceil(elementos.length / tamano) },
    (_, i) => elementos.slice(i * tamano, (i + 1) * tamano)
  );
}
