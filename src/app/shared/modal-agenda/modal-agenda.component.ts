import { ChangeDetectionStrategy, Component, DOCUMENT, effect, ElementRef, inject, input, output, viewChild } from '@angular/core';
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

  readonly mostrar = input(false);
  readonly servicioSeleccionado = input('');
  readonly cerrar = output<void>();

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
    this.contacto.abrirWhatsApp(sede.whatsapp, MENSAJES.servicio(this.servicioSeleccionado()));
    this.cerrar.emit();
  }
}
