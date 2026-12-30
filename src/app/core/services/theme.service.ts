import { DOCUMENT, inject, Injectable } from '@angular/core';

const HORA_INICIO_NOCHE = 18;
const HORA_FIN_NOCHE = 6;
/** Debe coincidir con darkMode en tailwind.config.js. */
const CLASE_OSCURO = 'dark';

export const esDeNoche = (hora: number): boolean => hora >= HORA_INICIO_NOCHE || hora < HORA_FIN_NOCHE;

/** Aplica el tema oscuro de 6 p. m. a 6 a. m. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly documento = inject(DOCUMENT);

  aplicarSegunHora(): void {
    this.documento.documentElement.classList.toggle(CLASE_OSCURO, esDeNoche(new Date().getHours()));
  }
}
