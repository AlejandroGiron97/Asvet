import { inject, Injectable } from '@angular/core';
import { GOOGLE_ADS_DESTINO } from '../config/analitica.config';
import { VENTANA } from '../utils/ventana';

type Gtag = (comando: 'event', evento: string, parametros: Record<string, string>) => void;

/** La aplicación depende de esta abstracción; cambiar de proveedor solo exige otra implementación. */
export abstract class Analitica {
  /** Llamar solo cuando el usuario contacta de verdad (WhatsApp o llamada). */
  abstract registrarContacto(): void;
}

@Injectable({ providedIn: 'root' })
export class GoogleAdsAnalitica extends Analitica {
  private readonly ventana = inject<Window & { gtag?: Gtag }>(VENTANA);

  override registrarContacto(): void {
    this.ventana.gtag?.('event', 'conversion', { send_to: GOOGLE_ADS_DESTINO });
  }
}
