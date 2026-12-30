import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { urlWhatsApp, WHATSAPP_PRINCIPAL } from '../../core/contacto';
import { ConversionService } from '../../services/conversion.service';
import { IconoComponent } from '../icono/icono.component';

@Component({
  selector: 'app-empleos',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent],
  templateUrl: './empleos.component.html'
})
export class EmpleosComponent {
  protected conversion = inject(ConversionService);

  readonly vacantes = [
    {
      titulo: 'Médico(a) Veterinario',
      descripcion: 'Buscamos profesionales apasionados para atención clínica, diagnóstico y urgencias. Si tienes vocación de servicio, ¡queremos conocerte!',
      imagen: 'img/v2/medvet.webp',
      alt: 'Médico Veterinario',
      url: urlWhatsApp(WHATSAPP_PRINCIPAL, 'Hola, quiero aplicar a la vacante de Médico Veterinario')
    },
    {
      titulo: 'Auxiliar de Veterinaria',
      descripcion: 'Buscamos apoyo para el área médica. Si tienes experiencia en manejo de pacientes, toma de muestras y hospitalización, este es tu lugar.',
      imagen: 'img/v2/auxvet.webp',
      alt: 'Auxiliar Veterinario',
      url: urlWhatsApp(WHATSAPP_PRINCIPAL, 'Hola, quiero aplicar a la vacante de Auxiliar Veterinario')
    }
  ];
}
