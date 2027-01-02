import { TestBed } from '@angular/core/testing';
import { GOOGLE_ADS_DESTINO } from '../config/analitica.config';
import { VENTANA } from '../utils/ventana';
import { Analitica, GoogleAdsAnalitica } from './analitica';
import { ContactoService } from './contacto.service';

describe('ContactoService', () => {
  function crear(ventana: object): ContactoService {
    TestBed.configureTestingModule({
      providers: [{ provide: VENTANA, useValue: ventana }, { provide: Analitica, useExisting: GoogleAdsAnalitica }]
    });
    return TestBed.inject(ContactoService);
  }

  it('abre WhatsApp con el mensaje codificado y registra una sola conversión', () => {
    const ventana = { open: jasmine.createSpy('open'), gtag: jasmine.createSpy('gtag') };
    crear(ventana).abrirWhatsApp('573000000000', 'Hola ñ & más');
    expect(ventana.open).toHaveBeenCalledOnceWith('https://wa.me/573000000000?text=Hola%20%C3%B1%20%26%20m%C3%A1s', '_blank');
    expect(ventana.gtag).toHaveBeenCalledOnceWith('event', 'conversion', { send_to: GOOGLE_ADS_DESTINO });
  });

  it('abre WhatsApp sin registrar conversión cuando no es una cita', () => {
    const ventana = { open: jasmine.createSpy('open'), gtag: jasmine.createSpy('gtag') };
    crear(ventana).abrirWhatsAppSinConversion('573000000000', 'Hola');
    expect(ventana.open).toHaveBeenCalledOnceWith('https://wa.me/573000000000?text=Hola', '_blank');
    expect(ventana.gtag).not.toHaveBeenCalled();
  });

  it('sigue abriendo WhatsApp si un bloqueador quitó gtag', () => {
    const ventana = { open: jasmine.createSpy('open') };
    crear(ventana).abrirWhatsApp('573000000000', 'Hola');
    expect(ventana.open).toHaveBeenCalledTimes(1);
  });
});
