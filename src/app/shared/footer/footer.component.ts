import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { urlWhatsApp, WHATSAPP_PRINCIPAL } from '../../core/contacto';
import { ConversionService } from '../../services/conversion.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  private conversion = inject(ConversionService);

  readonly anio = new Date().getFullYear();
  enviando = signal(false);
  enviado = signal(false);
  errorFormulario = signal(false);

  // Recibimos el evento y directamente las cajas de texto del HTML
  enviarPQR(event: Event, motivoElement: HTMLInputElement, mensajeElement: HTMLTextAreaElement) {
    // 1. Evitamos que la página se recargue
    event.preventDefault();

    const motivo = motivoElement.value.trim();
    const mensaje = mensajeElement.value.trim();

    // 2. 🔥 VALIDACIÓN: Si falta alguno, activamos el error visual y no hacemos nada más
    if (!motivo || !mensaje) {
      this.errorFormulario.set(true);
      return;
    }

    // 3. Si todo está bien, quitamos el error y mostramos que está "cargando"
    this.errorFormulario.set(false);
    this.enviando.set(true);

    // 4. Armamos el texto para WhatsApp (Motivo en mayúsculas y negrita)
    const textoArmado = `*${motivo.toUpperCase()}*\n\n${mensaje}`;
    const url = urlWhatsApp(WHATSAPP_PRINCIPAL, textoArmado);

    // 5. Pequeña pausa (UX) para que se vea el botón "Abriendo WhatsApp... ⏳"
    setTimeout(() => {
      this.enviando.set(false);
      this.enviado.set(true);

      // Abre WhatsApp en una pestaña nueva
      window.open(url, '_blank');

      // Conversión Google Ads — formulario PQR enviado
      this.conversion.registrar();

      // Después de 3 segundos, ocultamos el check verde y vaciamos las cajas de texto
      setTimeout(() => {
        this.enviado.set(false);
        motivoElement.value = '';
        mensajeElement.value = '';
      }, 3000);

    }, 600);
  }
}
