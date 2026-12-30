import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { IconoComponent } from '../../../components/icono/icono.component';
import { TituloSeccionComponent } from '../../../components/titulo-seccion/titulo-seccion.component';
import { SedeId, SEDES, urlCita } from '../../../core/contacto';
import { ConversionService } from '../../../services/conversion.service';

@Component({
  selector: 'app-locations',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent, TituloSeccionComponent],
  templateUrl: './locations.component.html'
})
export class LocationsComponent {
  protected conversion = inject(ConversionService);

  sedeSeleccionada = input<SedeId | 'ambas'>('ambas');
  sedes = computed(() => {
    const id = this.sedeSeleccionada();
    return id === 'ambas' ? SEDES : SEDES.filter(s => s.id === id);
  });

  readonly urlCita = urlCita;
}
