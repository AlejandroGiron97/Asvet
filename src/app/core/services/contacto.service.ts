import { inject, Injectable } from '@angular/core';
import { VENTANA } from '../utils/ventana';
import { urlWhatsApp } from '../utils/whatsapp';
import { Analitica } from './analitica';

/** Fachada para contactar a la clínica: abre WhatsApp y, si es un posible cliente, registra la conversión. */
@Injectable({ providedIn: 'root' })
export class ContactoService {
  private readonly ventana = inject(VENTANA);
  private readonly analitica = inject(Analitica);

  abrirWhatsApp(telefono: string, mensaje: string): void {
    this.abrirWhatsAppSinConversion(telefono, mensaje);
    this.analitica.registrarContacto();
  }

  /** Para contactos que no son una cita: contarlos desviaría los anuncios. */
  abrirWhatsAppSinConversion(telefono: string, mensaje: string): void {
    this.ventana.open(urlWhatsApp(telefono, mensaje), '_blank');
  }
}
