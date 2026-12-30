import { ChangeDetectionStrategy, Component, effect, ElementRef, inject, input, output, viewChild } from '@angular/core';
import { Sede, SEDES, urlWhatsApp } from '../../core/contacto';
import { ConversionService } from '../../services/conversion.service';
import { IconoComponent } from '../icono/icono.component';

@Component({
  selector: 'app-modal-agenda',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent],
  templateUrl: './modal-agenda.component.html'
})
export class ModalAgendaComponent {
  private conversion = inject(ConversionService);

  mostrar = input(false);
  servicioSeleccionado = input('');
  cerrar = output<void>();

  readonly sedes = SEDES;
  private dialogo = viewChild<ElementRef<HTMLDialogElement>>('dialogo');

  constructor() {
    // showModal() retiene el foco dentro del diálogo; al cerrar vuelve a donde estaba
    effect(limpiar => {
      const dialogo = this.dialogo()?.nativeElement;
      if (!dialogo) return;
      const previo = document.activeElement as HTMLElement | null;
      dialogo.showModal();
      limpiar(() => previo?.focus({ preventScroll: true }));
    });
  }

  agendarPorWhatsApp(sede: Sede): void {
    window.open(urlWhatsApp(sede.whatsapp, `Hola, deseo agendar el servicio de ${this.servicioSeleccionado()}.`), '_blank');
    this.conversion.registrar();
    this.cerrar.emit();
  }
}
