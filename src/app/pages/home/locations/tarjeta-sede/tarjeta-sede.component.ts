import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MENSAJES } from '@core/config/mensajes';
import { Sede } from '@core/models/sede';
import { urlWhatsApp } from '@core/utils/whatsapp';
import { EnlaceContactoDirective } from '@shared/enlace-contacto/enlace-contacto.directive';
import { IconoComponent } from '@shared/icono/icono.component';

@Component({
  selector: 'app-tarjeta-sede',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EnlaceContactoDirective, IconoComponent],
  host: { class: 'flex' },
  templateUrl: './tarjeta-sede.component.html'
})
export class TarjetaSedeComponent {
  readonly sede = input.required<Sede>();

  protected readonly urlCita = computed(() => urlWhatsApp(this.sede().whatsapp, MENSAJES.cita(this.sede())));
  protected readonly telefonos = computed(() => [
    { tipo: 'Celular', ...this.sede().celular },
    { tipo: 'Fijo', ...this.sede().fijo }
  ]);
}
