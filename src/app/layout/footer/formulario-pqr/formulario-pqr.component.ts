import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { MENSAJES } from '@core/config/mensajes';
import { WHATSAPP_PRINCIPAL } from '@core/data/sedes';
import { ContactoService } from '@core/services/contacto.service';
import { IconoComponent } from '@shared/icono/icono.component';

type Estado = 'editando' | 'incompleto' | 'enviando' | 'enviado';

/** Pausa para que se alcance a leer "Abriendo WhatsApp...". */
const ESPERA_APERTURA_MS = 600;
const DURACION_CONFIRMACION_MS = 3000;

const BORDE_NORMAL = 'border-marca/50 focus:border-acento focus:ring-acento';
const BORDE_ERROR = 'border-red-500 focus:border-red-500 focus:ring-red-500';

@Component({
  selector: 'app-formulario-pqr',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconoComponent],
  templateUrl: './formulario-pqr.component.html'
})
export class FormularioPqrComponent {
  private readonly contacto = inject(ContactoService);
  private readonly formulario = viewChild.required<ElementRef<HTMLFormElement>>('formulario');

  protected readonly estado = signal<Estado>('editando');
  protected readonly ocupado = computed(() => this.estado() === 'enviando' || this.estado() === 'enviado');
  protected readonly clasesBorde = computed(() => this.estado() === 'incompleto' ? BORDE_ERROR : BORDE_NORMAL);

  protected corregir(): void {
    if (this.estado() === 'incompleto') this.estado.set('editando');
  }

  protected enviar(evento: Event, motivo: string, mensaje: string): void {
    evento.preventDefault();
    // Un doble clic puede llegar antes de que el botón se pinte deshabilitado
    if (this.ocupado()) return;

    const [motivoLimpio, mensajeLimpio] = [motivo.trim(), mensaje.trim()];

    if (!motivoLimpio || !mensajeLimpio) {
      this.estado.set('incompleto');
      return;
    }

    this.estado.set('enviando');
    setTimeout(() => this.abrirWhatsApp(MENSAJES.pqr(motivoLimpio, mensajeLimpio)), ESPERA_APERTURA_MS);
  }

  private abrirWhatsApp(mensaje: string): void {
    this.estado.set('enviado');
    this.contacto.abrirWhatsAppSinConversion(WHATSAPP_PRINCIPAL, mensaje);
    setTimeout(() => this.reiniciar(), DURACION_CONFIRMACION_MS);
  }

  private reiniciar(): void {
    this.formulario().nativeElement.reset();
    this.estado.set('editando');
  }
}
