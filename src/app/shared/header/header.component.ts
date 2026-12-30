import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollService } from '../../services/scroll.service';

interface Enlace {
  texto: string;
  emoji: string;
  href: string;
  ruta: string;
  seccion?: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  private router = inject(Router);
  private scroll = inject(ScrollService);

  menuAbierto = signal(false);

  readonly enlaces: readonly Enlace[] = [
    { texto: 'Inicio', emoji: '🏠', href: '/', ruta: '/' },
    { texto: 'Servicios', emoji: '🐾', href: '/#servicios', ruta: '/', seccion: 'servicios' },
    { texto: 'Especialidades', emoji: '🩺', href: '/especializaciones', ruta: '/especializaciones' },
    { texto: 'Nuestras Sedes', emoji: '🏥', href: '/#sedes', ruta: '/', seccion: 'sedes' },
    { texto: 'Trabaja con nosotros', emoji: '💼', href: '/empleos', ruta: '/empleos' }
  ];

  toggleMenu(): void { this.menuAbierto.update(v => !v); }

  async navegar(evento: MouseEvent, enlace: Enlace): Promise<void> {
    // Ctrl/Cmd/Shift + clic abre en otra pestaña, como cualquier enlace
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    this.menuAbierto.set(false);

    await this.router.navigate([enlace.ruta], { fragment: enlace.seccion });
    if (enlace.seccion) this.scroll.irASeccion(enlace.seccion);
    else this.scroll.arriba();
  }
}
