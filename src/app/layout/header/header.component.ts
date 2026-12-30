import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IMAGENES } from '@core/config/imagenes';
import { ScrollService } from '@core/services/scroll.service';
import { IconoComponent } from '@shared/icono/icono.component';
import { Enlace, ENLACE_INICIO, ENLACES } from './enlaces';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  private readonly router = inject(Router);
  private readonly scroll = inject(ScrollService);

  protected readonly imagenes = IMAGENES;
  protected readonly inicio = ENLACE_INICIO;
  protected readonly enlaces = ENLACES;
  protected readonly menuAbierto = signal(false);

  protected alternarMenu(): void {
    this.menuAbierto.update(abierto => !abierto);
  }

  protected href({ ruta, seccion }: Enlace): string {
    return `/${ruta}${seccion ? `#${seccion}` : ''}`;
  }

  protected async navegar(evento: MouseEvent, { ruta, seccion }: Enlace): Promise<void> {
    // Ctrl/Cmd/Shift + clic abre en otra pestaña, como cualquier enlace
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    this.menuAbierto.set(false);

    await this.router.navigate(['/', ruta].filter(Boolean), { fragment: seccion });
    if (seccion) this.scroll.irASeccion(seccion);
    else this.scroll.irArriba();
  }
}
