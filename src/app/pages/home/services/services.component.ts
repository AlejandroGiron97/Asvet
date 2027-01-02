import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SERVICIOS } from '@core/data/servicios';
import { CatalogoComponent } from '@shared/catalogo/catalogo.component';

@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CatalogoComponent],
  template: `
    <app-catalogo titulo="Nuestros Servicios"
                  subtitulo="Excelencia veterinaria en cada detalle, cuidando a tu mascota con amor y tecnología."
                  [servicios]="servicios" />
  `
})
export class ServicesComponent {
  protected readonly servicios = SERVICIOS;
}
