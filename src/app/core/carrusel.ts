import { DestroyRef, inject, signal } from '@angular/core';

const INTERVALO_MS = 5000;

export const prefiereMenosMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Estado y avance automático de un carrusel. Crear en un contexto de inyección (campo del componente). */
export class Carrusel {
  readonly indice = signal(0);
  readonly pausado = signal(prefiereMenosMovimiento());
  private intervalId?: ReturnType<typeof setInterval>;

  constructor(private readonly total: number) {
    this.reiniciar();
    inject(DestroyRef).onDestroy(() => clearInterval(this.intervalId));
  }

  siguiente(): void { this.irA(this.indice() + 1); }
  anterior(): void { this.irA(this.indice() - 1); }

  irA(indice: number): void {
    this.indice.set((indice + this.total) % this.total);
    this.reiniciar();
  }

  alternarPausa(): void {
    this.pausado.update(p => !p);
    this.reiniciar();
  }

  private reiniciar(): void {
    clearInterval(this.intervalId);
    if (!this.pausado()) this.intervalId = setInterval(() => this.siguiente(), INTERVALO_MS);
  }
}
