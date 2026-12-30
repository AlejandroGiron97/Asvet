import { ChangeDetectionStrategy, Component, DOCUMENT, effect, ElementRef, inject, model, viewChild } from '@angular/core';
import { MENSAJES } from '@core/config/mensajes';
import { SEDES } from '@core/data/sedes';
import { Sede } from '@core/models/sede';
import { ContactoService } from '@core/services/contacto.service';
import { IconoComponent } from '../icono/icono.component';

@Component({
  selector: 'app-modal-agenda',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent],
  templateUrl: './modal-agenda.component.html'
})
export class ModalAgendaComponent {
  private readonly contacto = inject(ContactoService);
  private readonly documento = inject(DOCUMENT);
  private readonly dialogo = viewChild<ElementRef<HTMLDialogElement>>('dialogo');

  /** Servicio que se va a agendar. Vacío: el modal está cerrado. */
  readonly servicio = model('');

  protected readonly sedes = SEDES;

  constructor() {
    // showModal() retiene el foco dentro del diálogo; al cerrar vuelve a donde estaba
    effect(alLimpiar => {
      const dialogo = this.dialogo()?.nativeElement;
      if (!dialogo) return;
      const previo = this.documento.activeElement as HTMLElement | null;
      dialogo.showModal();
      alLimpiar(() => previo?.focus({ preventScroll: true }));
    });
  }

  protected agendar(sede: Sede): void {
    const servicio = this.servicio();
    // Un doble clic puede llegar antes de que el modal se quite de la pantalla
    if (!servicio) return;
    this.cerrar();
    this.contacto.abrirWhatsApp(sede.whatsapp, MENSAJES.servicio(servicio));
  }

  protected cerrar(): void {
    this.servicio.set('');
  }
}
