import { DOCUMENT, inject, InjectionToken } from '@angular/core';

/** window inyectable, para poder sustituirlo en los tests. */
export const VENTANA = new InjectionToken<Window>('Ventana', {
  providedIn: 'root',
  factory: () => {
    const ventana = inject(DOCUMENT).defaultView;
    if (!ventana) throw new Error('La aplicación necesita un navegador');
    return ventana;
  }
});

const MENOS_MOVIMIENTO = '(prefers-reduced-motion: reduce)';

export const prefiereMenosMovimiento = (ventana: Window): boolean => ventana.matchMedia(MENOS_MOVIMIENTO).matches;
