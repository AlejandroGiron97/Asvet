import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ScrollService } from '../../services/scroll.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  it('muestra una sola sede con /#pereira y ambas con /#sedes', () => {
    const fragment = new BehaviorSubject<string | null>('pereira');
    const scroll = jasmine.createSpyObj<ScrollService>('ScrollService', ['irASeccion']);
    TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { fragment } },
        { provide: ScrollService, useValue: scroll }
      ]
    });
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.sedeActiva()).toBe('pereira');
    expect(scroll.irASeccion).toHaveBeenCalledWith('sedes');

    fragment.next('sedes');
    expect(fixture.componentInstance.sedeActiva()).toBe('ambas');

    fixture.destroy();
    expect(fragment.observed).toBeFalse(); // sin fuga de suscripción
  });
});
