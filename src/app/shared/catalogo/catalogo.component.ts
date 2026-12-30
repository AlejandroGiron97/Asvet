import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Servicio } from '@core/models/servicio';
import { ModalAgendaComponent } from '../modal-agenda/modal-agenda.component';
import { TarjetaServicioComponent } from '../tarjeta-servicio/tarjeta-servicio.component';
import { TituloSeccionComponent } from '../titulo-seccion/titulo-seccion.component';

/** Cuadrícula de servicios con su modal para agendar. */
@Component({
  selector: 'app-catalogo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalAgendaComponent, TarjetaServicioComponent, TituloSeccionComponent],
  template: `
    <section class="py-16 md:py-24 bg-gray-50/90 dark:bg-gray-900/90 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <app-titulo-seccion [titulo]="titulo()" [subtitulo]="subtitulo()" [principal]="principal()" />
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          @for (servicio of servicios(); track servicio.titulo) {
            <app-tarjeta-servicio [titulo]="servicio.titulo"
                                  [nivel]="principal() ? 2 : 3"
                                  [descripcion]="servicio.descripcion"
                                  [imagen]="servicio.imagen"
                                  (agendar)="seleccionado.set($event)" />
          }
        </div>
      </div>
    </section>

    <app-modal-agenda [mostrar]="!!seleccionado()"
                      [servicioSeleccionado]="seleccionado()"
                      (cerrar)="seleccionado.set('')" />
  `
})
export class CatalogoComponent {
  readonly titulo = input.required<string>();
  readonly subtitulo = input('');
  /** true si el catálogo es el contenido principal de la página. */
  readonly principal = input(false);
  readonly servicios = input.required<readonly Servicio[]>();
  protected readonly seleccionado = signal('');
}
