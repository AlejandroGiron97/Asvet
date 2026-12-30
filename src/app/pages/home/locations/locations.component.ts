import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SEDES } from '@core/data/sedes';
import { SedeId } from '@core/models/sede';
import { TituloSeccionComponent } from '@shared/titulo-seccion/titulo-seccion.component';
import { TarjetaSedeComponent } from './tarjeta-sede/tarjeta-sede.component';

@Component({
  selector: 'app-locations',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TarjetaSedeComponent, TituloSeccionComponent],
  template: `
    <section class="py-16 md:py-24 bg-gray-50/90 dark:bg-gray-900/90 transition-colors duration-300">
      <div class="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
        <app-titulo-seccion titulo="Visítanos" subtitulo="Encuentra la sede más cercana para la atención de tu mascota." />
        <div [class]="sedes().length > 1 ? 'grid grid-cols-1 xl:grid-cols-2 gap-12' : 'max-w-5xl mx-auto'">
          @for (sede of sedes(); track sede.id) {
            <app-tarjeta-sede [sede]="sede" />
          }
        </div>
      </div>
    </section>
  `
})
export class LocationsComponent {
  /** null muestra todas las sedes. */
  readonly sedeSeleccionada = input<SedeId | null>(null);

  protected readonly sedes = computed(() => {
    const id = this.sedeSeleccionada();
    return id ? SEDES.filter(sede => sede.id === id) : SEDES;
  });
}
