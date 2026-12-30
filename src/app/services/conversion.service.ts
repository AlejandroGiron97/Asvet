import { Injectable } from '@angular/core';

// TODO: Google Ads suele pedir 'AW-ID/etiqueta'; falta la etiqueta de la acción de conversión.
const DESTINO_CONVERSION = 'AW-317889940';

type Gtag = (comando: 'event', evento: string, params: Record<string, string>) => void;

@Injectable({ providedIn: 'root' })
export class ConversionService {
  /** Llamar solo cuando el usuario contacta de verdad (WhatsApp o llamada). */
  registrar(): void {
    (window as Window & { gtag?: Gtag }).gtag?.('event', 'conversion', { send_to: DESTINO_CONVERSION });
  }
}
