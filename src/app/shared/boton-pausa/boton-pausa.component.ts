import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Carrusel } from '@core/utils/carrusel';
import { IconoComponent } from '../icono/icono.component';

/** Pausa o reanuda un carrusel (requisito de accesibilidad WCAG 2.2.2). */
@Component({
  selector: 'app-boton-pausa',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contents' },
  imports: [IconoComponent],
  template: `
    <button type="button" (click)="carrusel().alternarPausa()" [attr.aria-label]="etiqueta()" [class]="clases()">
      <app-icono [nombre]="carrusel().pausado() ? 'reanudar' : 'pausar'" tamano="w-4 h-4" />
    </button>
  `
})
export class BotonPausaComponent {
  readonly carrusel = input.required<Carrusel>();
  /** Lo que se pausa, para el lector de pantalla: "imágenes", "reseñas"... */
  readonly contenido = input.required<string>();
  readonly clases = input('');

  protected readonly etiqueta = computed(() => `${this.carrusel().pausado() ? 'Reanudar' : 'Pausar'} ${this.contenido()}`);
}
