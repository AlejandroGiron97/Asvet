import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tarjeta-servicio',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tarjeta-servicio.component.html'
})
export class TarjetaServicioComponent {
  titulo = input('');
  nivel = input<2 | 3>(3);
  descripcion = input('');
  imagenUrl = input('');
  agendar = output<string>();
}
