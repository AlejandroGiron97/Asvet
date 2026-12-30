import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CatalogoComponent, Servicio } from '../../../components/catalogo/catalogo.component';

@Component({
  selector: 'app-services',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CatalogoComponent],
  template: `
    <app-catalogo titulo="Nuestros Servicios"
                  subtitulo="Excelencia veterinaria en cada detalle, cuidando a tu mascota con amor y tecnología."
                  [servicios]="servicios" />
  `
})
export class ServicesComponent {
  readonly servicios: readonly Servicio[] = [
    { titulo: 'Consulta Veterinaria', descripcion: '"Si tienes dificultades para desplazarte, contamos con servicio a domicilio o atención en nuestra sede equipada."', imagenUrl: 'img/v2/consulta_2.webp' },
    { titulo: 'Hospitalización', descripcion: '"Contamos con un área de hospitalización 24/7 diseñada para brindar confort con tecnología de punta."', imagenUrl: 'img/v2/hospi.webp' },
    { titulo: 'Cirugía', descripcion: '"Instalaciones adecuadas para esterilizaciones, profilaxis y cirugías de tejidos blandos de alta calidad."', imagenUrl: 'img/v2/cirugia.webp' },
    { titulo: 'Laboratorio', descripcion: '"Realizamos toma de muestras con resultados rápidos, ya sea en clínica o desde la comodidad de tu hogar."', imagenUrl: 'img/v2/labor.webp' },
    { titulo: 'Rayos X', descripcion: '"Disponemos de equipos de rayos X de alta calidad para garantizar un diagnóstico preciso para tu mascota."', imagenUrl: 'img/v2/rax.webp' },
    { titulo: 'Estética Canina y Felina', descripcion: '"Baño, corte, limpieza de oídos y más... ¡Dejamos a tu mejor amigo de película!"', imagenUrl: 'img/v2/pelu.webp' },
    { titulo: 'Pet Shop', descripcion: '"Amplia variedad de medicamentos, concentrados premium y accesorios de las mejores marcas."', imagenUrl: 'img/v2/shop.webp' },
    { titulo: 'Ecografía', descripcion: '"Equipos de última generación y personal calificado garantizando el mejor servicio."', imagenUrl: 'img/v2/eco.webp' }
  ];
}
