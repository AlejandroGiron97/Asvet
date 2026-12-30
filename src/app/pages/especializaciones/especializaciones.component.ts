import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CatalogoComponent, Servicio } from '../../components/catalogo/catalogo.component';

@Component({
  selector: 'app-especializaciones',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CatalogoComponent],
  template: `
    <app-catalogo titulo="Especialidades Médicas"
                  subtitulo="Atención especializada para casos complejos, garantizando la salud y bienestar de tu mascota."
                  [principal]="true"
                  [servicios]="especializaciones" />
  `
})
export class EspecializacionesComponent {
  readonly especializaciones: readonly Servicio[] = [
    { titulo: 'Ortopedia', descripcion: '"Tratamiento de fracturas, problemas articulares y afecciones del sistema musculoesquelético."', imagenUrl: 'img/v2/orto.webp' },
    { titulo: 'Neurología', descripcion: '"Atención especializada en problemas del sistema nervioso, convulsiones y columna vertebral."', imagenUrl: 'img/v2/neuro.webp' },
    { titulo: 'Dermatología', descripcion: '"Cuidado experto para problemas de piel, alergias crónicas y enfermedades del pelaje."', imagenUrl: 'img/v2/derma.webp' },
    { titulo: 'Cardiología', descripcion: '"Diagnóstico y tratamiento de enfermedades del corazón y sistema circulatorio."', imagenUrl: 'img/v2/cardio.webp' },
    { titulo: 'Oftalmología', descripcion: '"Cuidado experto para problemas oculares, enfermedades de la visión y afecciones como infecciones, irritaciones y cataratas."', imagenUrl: 'img/v2/ofta.webp' },
    { titulo: 'Oncología', descripcion: '"Diagnóstico y tratamiento del cáncer, incluyendo tumores y su manejo integral."', imagenUrl: 'img/v2/onco.webp' },
    { titulo: 'Nutrición', descripcion: '"Planificación y control de la alimentación para mantener la salud y el bienestar."', imagenUrl: 'img/v2/nutri.webp' },
    { titulo: 'Nefrología', descripcion: '"Diagnóstico y tratamiento de enfermedades renales y del sistema urinario."', imagenUrl: 'img/v2/nefro.webp' },
    { titulo: 'Etología', descripcion: '"Estudio y manejo del comportamiento animal para mejorar su bienestar y convivencia."', imagenUrl: 'img/v2/etolo.webp' },
    { titulo: 'Gastroenterología', descripcion: '"Diagnóstico y tratamiento de enfermedades del sistema digestivo."', imagenUrl: 'img/v2/gastro.webp' },
    { titulo: 'Medicina Interna', descripcion: '"Diagnóstico y tratamiento integral de enfermedades internas."', imagenUrl: 'img/v2/mediInter.webp' },
    { titulo: 'Odontología', descripcion: '"Cuidado y tratamiento de la salud dental, incluyendo limpieza, prevención y enfermedades bucales."', imagenUrl: 'img/v2/denta.webp' },
  ];
}
