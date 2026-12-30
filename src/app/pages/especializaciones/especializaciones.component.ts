import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ESPECIALIDADES } from '@core/data/especialidades';
import { CatalogoComponent } from '@shared/catalogo/catalogo.component';

@Component({
  selector: 'app-especializaciones',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CatalogoComponent],
  template: `
    <app-catalogo titulo="Especialidades Médicas"
                  subtitulo="Atención especializada para casos complejos, garantizando la salud y bienestar de tu mascota."
                  [principal]="true"
                  [servicios]="especialidades" />
  `
})
export class EspecializacionesComponent {
  protected readonly especialidades = ESPECIALIDADES;
}
