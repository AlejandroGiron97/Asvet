import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { SECCIONES } from '@core/config/rutas';
import { Analitica } from '@core/services/analitica';
import { ScrollService } from '@core/services/scroll.service';
import { BehaviorSubject } from 'rxjs';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  it('muestra una sola sede con /#pereira y todas con /#sedes', async () => {
    const fragment = new BehaviorSubject<string | null>('pereira');
    const scroll = jasmine.createSpyObj<ScrollService>('ScrollService', ['irASeccion']);
    TestBed.configureTestingModule({
      providers: [
        { provide: ActivatedRoute, useValue: { fragment } },
        { provide: ScrollService, useValue: scroll },
        { provide: Analitica, useValue: { registrarContacto: () => undefined } }
      ]
    });
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.sedeActiva()).toBe('pereira');
    expect(scroll.irASeccion).toHaveBeenCalledWith(SECCIONES.sedes);

    fragment.next(SECCIONES.sedes);
    expect(fixture.componentInstance.sedeActiva()).toBeNull();

    fixture.destroy();
    expect(fragment.observed).toBeFalse();
  });
});
