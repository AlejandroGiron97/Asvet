import { TestBed } from '@angular/core/testing';
import { MENSAJES } from '@core/config/mensajes';
import { WHATSAPP_PRINCIPAL } from '@core/data/sedes';
import { ContactoService } from '@core/services/contacto.service';
import { FormularioPqrComponent } from './formulario-pqr.component';

describe('FormularioPqrComponent', () => {
  const contacto = jasmine.createSpyObj<ContactoService>('ContactoService', ['abrirWhatsAppSinConversion']);

  function crear() {
    contacto.abrirWhatsAppSinConversion.calls.reset();
    TestBed.configureTestingModule({ providers: [{ provide: ContactoService, useValue: contacto }] });
    const fixture = TestBed.createComponent(FormularioPqrComponent);
    fixture.detectChanges();
    const html: HTMLElement = fixture.nativeElement;
    return { fixture, html, motivo: html.querySelector('input')!, mensaje: html.querySelector('textarea')! };
  }

  beforeEach(() => jasmine.clock().install());
  afterEach(() => jasmine.clock().uninstall());

  it('avisa si faltan datos y no abre WhatsApp', () => {
    const { fixture, html, motivo } = crear();
    motivo.value = '   ';
    html.querySelector('button')!.click();
    fixture.detectChanges();
    jasmine.clock().tick(1000);
    expect(html.querySelector('[role=alert]')).toBeTruthy();
    expect(contacto.abrirWhatsAppSinConversion).not.toHaveBeenCalled();
  });

  it('envía el mensaje y luego limpia el formulario', () => {
    const { fixture, html, motivo, mensaje } = crear();
    motivo.value = 'sugerencia';
    mensaje.value = 'Más parqueaderos';
    html.querySelector('button')!.click();
    fixture.detectChanges();
    jasmine.clock().tick(600);
    expect(contacto.abrirWhatsAppSinConversion).toHaveBeenCalledOnceWith(WHATSAPP_PRINCIPAL, MENSAJES.pqr('sugerencia', 'Más parqueaderos'));
    jasmine.clock().tick(3000);
    expect([motivo.value, mensaje.value]).toEqual(['', '']);
  });
});
