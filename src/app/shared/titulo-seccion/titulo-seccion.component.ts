import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-titulo-seccion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block text-center mb-10 md:mb-16' },
  template: `
    @if (principal()) {
      <h1 class="text-3xl md:text-5xl font-extrabold text-marca-texto dark:text-marca-claro tracking-tight">{{ titulo() }}</h1>
    } @else {
      <h2 class="text-3xl md:text-5xl font-extrabold text-marca-texto dark:text-marca-claro tracking-tight">{{ titulo() }}</h2>
    }
    @if (subtitulo()) {
      <p class="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">{{ subtitulo() }}</p>
    }
    <div class="mt-6 w-24 h-1.5 bg-acento mx-auto rounded-full"></div>
  `
})
export class TituloSeccionComponent {
  readonly titulo = input.required<string>();
  readonly subtitulo = input('');
  /** true si es el título de la página (h1). */
  readonly principal = input(false);
}
