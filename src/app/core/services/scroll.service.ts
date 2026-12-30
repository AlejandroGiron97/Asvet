import { DOCUMENT, inject, Injectable } from '@angular/core';
import { prefiereMenosMovimiento, VENTANA } from '../utils/ventana';

const TIEMPO_AJUSTE_MS = 2000;
const EVENTOS_DEL_USUARIO = ['wheel', 'touchstart', 'keydown', 'mousedown'] as const;

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly documento = inject(DOCUMENT);
  private readonly ventana = inject(VENTANA);
  private cancelarAjuste?: () => void;

  /**
   * Lleva a una sección. Las secciones usan @defer y cambian de alto al cargar,
   * así que durante un momento se corrige la posición, salvo que el usuario se mueva.
   */
  irASeccion(id: string): void {
    this.cancelarAjuste?.();

    const observador = new ResizeObserver(() =>
      this.documento.getElementById(id)?.scrollIntoView({ behavior: this.comportamiento(), block: 'start' })
    );
    const escucha = new AbortController();
    const cancelar = () => {
      observador.disconnect();
      clearTimeout(inicio);
      clearTimeout(fin);
      escucha.abort();
    };

    // Espera a que Angular pinte la página de destino; observe() ya dispara el primer scroll.
    const inicio = setTimeout(() => observador.observe(this.documento.body));
    const fin = setTimeout(cancelar, TIEMPO_AJUSTE_MS);
    EVENTOS_DEL_USUARIO.forEach(evento =>
      this.ventana.addEventListener(evento, cancelar, { passive: true, signal: escucha.signal })
    );
    this.cancelarAjuste = cancelar;
  }

  irArriba(): void {
    this.cancelarAjuste?.();
    this.ventana.scrollTo({ top: 0, behavior: this.comportamiento() });
  }

  private comportamiento(): ScrollBehavior {
    return prefiereMenosMovimiento(this.ventana) ? 'auto' : 'smooth';
  }
}
