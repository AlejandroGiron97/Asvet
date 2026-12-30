import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tarjeta-servicio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tarjeta-servicio.component.html'
})
export class TarjetaServicioComponent {
  readonly titulo = input.required<string>();
  readonly descripcion = input.required<string>();
  readonly imagen = input.required<string>();
  /** Nivel del encabezado según la jerarquía de la página. */
  readonly nivel = input<2 | 3>(3);
  readonly agendar = output<string>();
}
