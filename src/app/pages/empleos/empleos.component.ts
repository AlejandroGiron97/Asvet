import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MENSAJES } from '@core/config/mensajes';
import { WHATSAPP_PRINCIPAL } from '@core/data/sedes';
import { VACANTES } from '@core/data/vacantes';
import { Vacante } from '@core/models/vacante';
import { urlWhatsApp } from '@core/utils/whatsapp';
import { EnlaceContactoDirective } from '@shared/enlace-contacto/enlace-contacto.directive';
import { IconoComponent } from '@shared/icono/icono.component';

@Component({
  selector: 'app-empleos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EnlaceContactoDirective, IconoComponent],
  templateUrl: './empleos.component.html'
})
export class EmpleosComponent {
  protected readonly vacantes = VACANTES;

  protected urlPostulacion(vacante: Vacante): string {
    return urlWhatsApp(WHATSAPP_PRINCIPAL, MENSAJES.vacante(vacante.cargo));
  }
}
