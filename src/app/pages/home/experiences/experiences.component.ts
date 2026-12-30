import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TituloSeccionComponent } from '../../../components/titulo-seccion/titulo-seccion.component';
import { Carrusel } from '../../../core/carrusel';

const TOTAL_RESENAS = 12;
const POR_SLIDE = 2;

@Component({
  selector: 'app-experiences',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TituloSeccionComponent],
  templateUrl: './experiences.component.html'
})
export class ExperiencesComponent {
  private readonly resenas = Array.from({ length: TOTAL_RESENAS }, (_, i) => `img/v2/comen_${i + 1}.webp`);

  readonly slides = Array.from(
    { length: Math.ceil(this.resenas.length / POR_SLIDE) },
    (_, i) => this.resenas.slice(i * POR_SLIDE, (i + 1) * POR_SLIDE)
  );
  readonly carrusel = new Carrusel(this.slides.length);
}
