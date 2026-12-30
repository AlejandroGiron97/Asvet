import { inject, Injectable } from '@angular/core';
import { VENTANA } from '../utils/ventana';
import { urlWhatsApp } from '../utils/whatsapp';
import { Analitica } from './analitica';

/** Fachada para contactar a la clínica: abre WhatsApp y registra la conversión. */
@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly ventana = inject(VENTANA);
  private readonly analitica = inject(Analitica);

  abrirWhatsApp(telefono: string, mensaje: string): void {
    this.ventana.open(urlWhatsApp(telefono, mensaje), '_blank');
    this.analitica.registrarContacto();
  }
}
