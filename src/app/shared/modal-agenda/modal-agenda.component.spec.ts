import { TestBed } from '@angular/core/testing';
import { MENSAJES } from '@core/config/mensajes';
import { SEDES } from '@core/data/sedes';
import { ContactoService } from '@core/services/contacto.service';
import { ModalAgendaComponent } from './modal-agenda.component';

describe('ModalAgendaComponent', () => {
  it('con doble clic contacta una sola vez a la sede elegida y se cierra', async () => {
    const contacto = jasmine.createSpyObj<ContactoService>('ContactoService', ['abrirWhatsApp']);
    TestBed.configureTestingModule({ providers: [{ provide: ContactoService, useValue: contacto }] });
    const fixture = TestBed.createComponent(ModalAgendaComponent);
    fixture.componentRef.setInput('servicio', 'Cirugía');
    await fixture.whenStable();
    expect(contacto.abrirWhatsApp).not.toHaveBeenCalled();

    const pereira = SEDES.find(sede => sede.id === 'pereira')!;
    const botones: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    const botonPereira = botones.find(boton => boton.textContent?.includes(pereira.nombre))!;
    botonPereira.click();
    botonPereira.click();

    expect(contacto.abrirWhatsApp).toHaveBeenCalledOnceWith(pereira.whatsapp, MENSAJES.servicio('Cirugía'));

    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('dialog')).toBeNull();
  });
});
