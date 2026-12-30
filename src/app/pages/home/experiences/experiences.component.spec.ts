import { TestBed } from '@angular/core/testing';
import { ExperiencesComponent } from './experiences.component';

describe('ExperiencesComponent', () => {
  it('da la vuelta al pasar del primer grupo al último', () => {
    TestBed.configureTestingModule({ imports: [ExperiencesComponent] });
    const fixture = TestBed.createComponent(ExperiencesComponent);
    fixture.detectChanges();
    const c = fixture.componentInstance;
    c.carrusel.anterior();
    expect(c.carrusel.indice()).toBe(c.slides.length - 1);
    c.carrusel.siguiente();
    expect(c.carrusel.indice()).toBe(0);
    fixture.destroy();
  });
});
