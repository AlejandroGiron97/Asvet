import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Component } from '@angular/core';
import { SEO, SITIO_URL } from '../config/seo';
import { seoDeRuta, SeoStrategy } from './seo.strategy';

@Component({ template: '' })
class PaginaComponent {}

describe('SeoStrategy', () => {
  it('actualiza título, descripción y canonical al navegar', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'empleos', component: PaginaComponent, ...seoDeRuta(SEO.empleos) }]),
        { provide: TitleStrategy, useExisting: SeoStrategy }
      ]
    });
    const documento = TestBed.inject(DOCUMENT);
    const canonical = documento.head.appendChild(Object.assign(documento.createElement('link'), { rel: 'canonical' }));

    await (await RouterTestingHarness.create()).navigateByUrl('/empleos');

    expect(TestBed.inject(Title).getTitle()).toBe(SEO.empleos.titulo);
    expect(TestBed.inject(Meta).getTag('name=description')?.content).toBe(SEO.empleos.descripcion);
    expect(canonical.href).toBe(`${SITIO_URL}/empleos`);
    canonical.remove();
  });
});
