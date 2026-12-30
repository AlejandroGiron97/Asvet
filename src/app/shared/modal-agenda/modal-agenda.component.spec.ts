import { TestBed } from '@angular/core/testing';
import { MENSAJES } from '@core/config/mensajes';
import { SEDES } from '@core/data/sedes';
import { ContactoService } from '@core/services/contacto.service';
import { ModalAgendaComponent } from './modal-agenda.component';

describe('ModalAgendaComponent', () => {
  it('contacta a la sede elegida y se cierra', async () => {
    const contacto = jasmine.createSpyObj<ContactoService>('ContactoService', ['abrirWhatsApp']);
    TestBed.configureTestingModule({ providers: [{ provide: ContactoService, useValue: contacto }] });
    const fixture = TestBed.createComponent(ModalAgendaComponent);
    const cerrado = jasmine.createSpy('cerrar');
    fixture.componentInstance.cerrar.subscribe(cerrado);
    fixture.componentRef.setInput('mostrar', true);
    fixture.componentRef.setInput('servicioSeleccionado', 'Cirugía');
    await fixture.whenStable();
    expect(contacto.abrirWhatsApp).not.toHaveBeenCalled();

    const pereira = SEDES.find(sede => sede.id === 'pereira')!;
    const botones: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    botones.find(boton => boton.textContent?.includes(pereira.nombre))!.click();

    expect(contacto.abrirWhatsApp).toHaveBeenCalledOnceWith(pereira.whatsapp, MENSAJES.servicio('Cirugía'));
    expect(cerrado).toHaveBeenCalledTimes(1);
  });
});
