import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IMAGENES } from '@core/config/imagenes';
import { REDES } from '@core/data/redes';
import { IconoComponent } from '@shared/icono/icono.component';
import { FormularioPqrComponent } from './formulario-pqr/formulario-pqr.component';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent, FormularioPqrComponent],
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  protected readonly imagenes = IMAGENES;
  protected readonly redes = REDES;
  protected readonly anio = new Date().getFullYear();
}
