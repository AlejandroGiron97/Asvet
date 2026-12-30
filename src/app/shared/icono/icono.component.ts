import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { buscarIcono, NombreIcono } from './iconos';

@Component({
  selector: 'app-icono',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex shrink-0', 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"
         [class]="tamano()"
         [attr.fill]="icono().relleno ? 'currentColor' : 'none'"
         [attr.stroke]="icono().relleno ? 'none' : 'currentColor'"
         [attr.stroke-width]="grosor()">
      <path [attr.d]="icono().trazo"/>
    </svg>
  `
})
export class IconoComponent {
  readonly nombre = input.required<NombreIcono>();
  readonly tamano = input('w-5 h-5');
  readonly grosor = input(2);

  protected readonly icono = computed(() => buscarIcono(this.nombre()));
}
