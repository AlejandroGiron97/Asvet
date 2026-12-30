import { Directive, inject } from '@angular/core';
import { Analitica } from '@core/services/analitica';

/** Registra una conversión al pulsar un enlace de WhatsApp o de teléfono. */
@Directive({
  selector: 'a[appEnlaceContacto]',
  host: { '(click)': 'analitica.registrarContacto()' }
})
export class EnlaceContactoDirective {
  protected readonly analitica = inject(Analitica);
}
