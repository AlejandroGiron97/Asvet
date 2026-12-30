import { Injectable } from '@angular/core';
import { prefiereMenosMovimiento } from '../core/carrusel';

const TIEMPO_AJUSTE_MS = 2000;

const comportamiento = (): ScrollBehavior => prefiereMenosMovimiento() ? 'auto' : 'smooth';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private cancelarAnterior?: () => void;

  /**
   * Lleva a una sección. Las secciones usan @defer y cambian de alto al cargar,
   * así que durante un momento se corrige la posición, salvo que el usuario se mueva.
   */
  irASeccion(id: string): void {
    this.cancelarAnterior?.();

    const ir = () => document.getElementById(id)?.scrollIntoView({ behavior: comportamiento(), block: 'start' });
    const observador = new ResizeObserver(ir);
    const eventos = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    const cancelar = () => {
      observador.disconnect();
      clearTimeout(inicio);
      clearTimeout(fin);
      eventos.forEach(e => window.removeEventListener(e, cancelar));
    };

    // Espera a que Angular pinte la página de destino; observe() ya dispara el primer scroll.
    const inicio = setTimeout(() => observador.observe(document.body));
    const fin = setTimeout(cancelar, TIEMPO_AJUSTE_MS);
    eventos.forEach(e => window.addEventListener(e, cancelar, { passive: true }));
    this.cancelarAnterior = cancelar;
  }

  arriba(): void {
    this.cancelarAnterior?.();
    window.scrollTo({ top: 0, behavior: comportamiento() });
  }
}
