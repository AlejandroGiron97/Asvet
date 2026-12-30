import { TestBed } from '@angular/core/testing';
import { ConversionService } from '../../services/conversion.service';
import { ModalAgendaComponent } from './modal-agenda.component';

describe('ModalAgendaComponent', () => {
  it('abre WhatsApp de la sede elegida, registra una conversión y se cierra', () => {
    const conversion = jasmine.createSpyObj<ConversionService>('ConversionService', ['registrar']);
    TestBed.configureTestingModule({
      imports: [ModalAgendaComponent],
      providers: [{ provide: ConversionService, useValue: conversion }]
    });
    const abrir = spyOn(window, 'open');
    const fixture = TestBed.createComponent(ModalAgendaComponent);
    fixture.componentRef.setInput('mostrar', true);
    fixture.componentRef.setInput('servicioSeleccionado', 'Cirugía');
    let cierres = 0;
    fixture.componentInstance.cerrar.subscribe(() => cierres++);
    fixture.detectChanges();
    expect(conversion.registrar).not.toHaveBeenCalled();

    const botones: HTMLButtonElement[] = [...fixture.nativeElement.querySelectorAll('button')];
    botones.find(b => b.textContent?.includes('Pereira'))!.click();

    expect(abrir).toHaveBeenCalledOnceWith(
      'https://wa.me/573007493929?text=' + encodeURIComponent('Hola, deseo agendar el servicio de Cirugía.'), '_blank');
    expect(conversion.registrar).toHaveBeenCalledTimes(1);
    expect(cierres).toBe(1);
  });
});
