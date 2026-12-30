import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TituloSeccionComponent } from '../../../components/titulo-seccion/titulo-seccion.component';
import { Carrusel } from '../../../core/carrusel';

interface Experience {
  url: string;
  comment: string;
}

const POR_SLIDE = 2;

@Component({
  selector: 'app-experiences',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TituloSeccionComponent],
  templateUrl: './experiences.component.html'
})
export class ExperiencesComponent {
  private readonly customerExperiences: readonly Experience[] = [
    { url: 'img/v2/comen_1.webp', comment: 'Excelente servicio, muy recomendado.' },
    { url: 'img/v2/comen_2.webp', comment: 'Profesionales y atentos.' },
    { url: 'img/v2/comen_3.webp', comment: 'Me encantó la atención.' },
    { url: 'img/v2/comen_4.webp', comment: 'Servicio de calidad.' },
    { url: 'img/v2/comen_5.webp', comment: 'Muy satisfecho con el cuidado.' },
    { url: 'img/v2/comen_6.webp', comment: 'Recomiendo ampliamente.' },
    { url: 'img/v2/comen_7.webp', comment: 'Excelente veterinaria.' },
    { url: 'img/v2/comen_8.webp', comment: 'Muy buen trato y explicación clara del tratamiento.' },
    { url: 'img/v2/comen_9.webp', comment: 'Se nota la experiencia y el amor por los animales.' },
    { url: 'img/v2/comen_10.webp', comment: 'Instalaciones limpias y servicio muy profesional.' },
    { url: 'img/v2/comen_11.webp', comment: 'Me dieron mucha confianza desde la primera consulta.' },
    { url: 'img/v2/comen_12.webp', comment: 'Excelente atención, volveré sin duda.' }
  ];

  readonly slides = Array.from(
    { length: Math.ceil(this.customerExperiences.length / POR_SLIDE) },
    (_, i) => this.customerExperiences.slice(i * POR_SLIDE, (i + 1) * POR_SLIDE)
  );
  readonly carrusel = new Carrusel(this.slides.length);
}
