import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Silueta animada que ocupa el lugar de una sección mientras carga. */
@Component({
  selector: 'app-esqueleto-seccion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block', 'aria-hidden': 'true' },
  template: `
    <div class="py-16 md:py-24 bg-gray-50/90 dark:bg-gray-900/90">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-10 w-64 max-w-full bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-16 animate-pulse"></div>
        <div [class]="'grid gap-4 md:gap-8 ' + rejilla()">
          @for (tarjeta of tarjetas(); track tarjeta) {
            <div class="bg-white dark:bg-gray-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-sm">
              <div [class]="'bg-gray-200 dark:bg-gray-700 animate-pulse ' + altoImagen()"></div>
              <div class="p-4 md:p-6 space-y-3">
                <div class="h-5 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
                <div class="h-9 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class EsqueletoSeccionComponent {
  readonly cantidad = input.required<number>();
  readonly rejilla = input('md:grid-cols-2');
  readonly altoImagen = input('h-52');

  protected readonly tarjetas = computed(() => Array.from({ length: this.cantidad() }, (_, i) => i));
}
