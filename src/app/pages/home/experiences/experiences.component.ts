import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RESENAS } from '@core/data/galerias';
import { crearCarrusel } from '@core/utils/carrusel';
import { enGrupos } from '@core/utils/en-grupos';
import { BotonPausaComponent } from '@shared/boton-pausa/boton-pausa.component';
import { IconoComponent } from '@shared/icono/icono.component';
import { TituloSeccionComponent } from '@shared/titulo-seccion/titulo-seccion.component';

const RESENAS_POR_SLIDE = 2;

@Component({
  selector: 'app-experiences',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BotonPausaComponent, IconoComponent, TituloSeccionComponent],
  templateUrl: './experiences.component.html'
})
export class ExperiencesComponent {
  readonly slides = enGrupos(RESENAS, RESENAS_POR_SLIDE);
  readonly carrusel = crearCarrusel(this.slides.length);
}
