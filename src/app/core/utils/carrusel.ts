import { DestroyRef, inject, Signal, signal } from '@angular/core';
import { prefiereMenosMovimiento, VENTANA } from './ventana';

const INTERVALO_MS = 5000;

export interface Carrusel {
  readonly indice: Signal<number>;
  readonly pausado: Signal<boolean>;
  siguiente(): void;
  anterior(): void;
  irA(indice: number): void;
  alternarPausa(): void;
}

/** Crea un carrusel que avanza solo y se detiene al destruir el componente. Usar en un contexto de inyección. */
export function crearCarrusel(total: number): Carrusel {
  const indice = signal(0);
  const pausado = signal(prefiereMenosMovimiento(inject(VENTANA)));
  let temporizador: ReturnType<typeof setInterval> | undefined;

  const detener = () => clearInterval(temporizador);
  const reiniciar = () => {
    detener();
    if (!pausado()) temporizador = setInterval(siguiente, INTERVALO_MS);
  };
  const irA = (nuevo: number) => {
    indice.set((nuevo + total) % total);
    reiniciar();
  };
  const siguiente = () => irA(indice() + 1);
  const anterior = () => irA(indice() - 1);
  const alternarPausa = () => {
    pausado.update(valor => !valor);
    reiniciar();
  };

  reiniciar();
  inject(DestroyRef).onDestroy(detener);

  return { indice: indice.asReadonly(), pausado: pausado.asReadonly(), siguiente, anterior, irA, alternarPausa };
}
